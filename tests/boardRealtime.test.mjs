import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

let server;
let realtime;

before(async () => {
  server = await createServer({ logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
  realtime = await server.ssrLoadModule('/src/canvas/boardRealtime.ts');
});
after(async () => { await server?.close(); });

/** Deterministic timers: tick(ms) runs every callback that falls due, in order. */
function fakeClock() {
  let now = 1_000;
  let nextId = 1;
  const timers = new Map();
  return {
    now: () => now,
    setTimeout(callback, ms) { const id = nextId++; timers.set(id, { at: now + ms, callback }); return id; },
    clearTimeout(id) { timers.delete(id); },
    tick(ms) {
      const until = now + ms;
      for (;;) {
        const due = [...timers.entries()].filter(([, timer]) => timer.at <= until).sort((a, b) => a[1].at - b[1].at)[0];
        if (!due) break;
        timers.delete(due[0]);
        now = due[1].at;
        due[1].callback();
      }
      now = until;
    },
  };
}

const note = (id, x = 0, text = id) => ({ id, type: 'note', x, y: 0, w: 180, h: 180, color: 'yellow', text });

class FakeSocket {
  static all = [];
  constructor(url) {
    this.url = url;
    this.readyState = 0;
    this.sent = [];
    this.closedWith = null;
    this.onopen = this.onmessage = this.onclose = this.onerror = null;
    FakeSocket.all.push(this);
  }
  send(text) { this.sent.push(JSON.parse(text)); }
  close(code) { this.closedWith = code; this.readyState = 3; }
  open() { this.readyState = 1; this.onopen?.({}); }
  receive(message) { this.onmessage?.({ data: JSON.stringify(message) }); }
  drop() { this.readyState = 3; this.onclose?.({ code: 1006 }); }
}

/** A stand-in for the canvas handle: holds shapes and applies remote changes. */
function fakeCanvas(initial) {
  const canvas = {
    shapes: initial,
    applied: [],
    skip: new Set(),
    getSnapshot: () => ({ shapes: canvas.shapes }),
    applyRemoteChanges(changes) {
      canvas.applied.push(changes);
      const skipped = [];
      let next = canvas.shapes.filter(shape => !changes.removes.includes(shape.id) || canvas.skip.has(shape.id));
      for (const shape of changes.upserts) {
        if (canvas.skip.has(shape.id)) { skipped.push(shape.id); continue; }
        // The real canvas stores validated copies, never the incoming objects.
        const copy = { ...shape };
        const index = next.findIndex(item => item.id === shape.id);
        next = index >= 0 ? next.map(item => (item.id === shape.id ? copy : item)) : [...next, copy];
      }
      canvas.shapes = next;
      return { applied: changes.upserts.length + changes.removes.length - skipped.length, skipped, rejected: [] };
    },
  };
  return canvas;
}

function connect({ status = 426, canvas = fakeCanvas([note('a')]), onRevision, onRemoteApplied, statuses } = {}) {
  FakeSocket.all = [];
  const clock = fakeClock();
  const states = [];
  const connection = realtime.connectBoardRealtime({
    boardId: 'board 1',
    canvas: () => canvas,
    deviceName: 'iPad',
    onState: state => states.push(state),
    onRevision,
    onRemoteApplied,
    origin: 'https://choi01.com',
    createSocket: url => new FakeSocket(url),
    fetchImpl: async () => ({ status: statuses ? statuses.shift() ?? status : status }),
    clock,
  });
  return { connection, canvas, states, clock, last: () => states.at(-1) };
}

const flushPromises = () => new Promise(resolve => setImmediate(resolve));

describe('connectBoardRealtime', () => {
  it('stays off without opening a socket when the probe says realtime is not deployed', async () => {
    const { last, connection } = connect({ status: 503 });
    await flushPromises();
    assert.equal(last().status, 'off');
    assert.equal(FakeSocket.all.length, 0);
    connection.close();
  });

  it('connects to the board URL and goes live on open', async () => {
    const { last, connection } = connect();
    await flushPromises();
    assert.equal(FakeSocket.all.length, 1);
    assert.equal(FakeSocket.all[0].url, 'wss://choi01.com/api/realtime/board%201');
    FakeSocket.all[0].open();
    assert.equal(last().status, 'live');
    connection.close();
    assert.equal(FakeSocket.all[0].closedWith, 1000, 'close() closes the socket');
  });

  it('sends a debounced diff of local edits, once', async () => {
      const { connection, canvas, clock } = connect();
      await flushPromises();
      const socket = FakeSocket.all[0];
      socket.open();
      canvas.shapes = [note('a', 50), note('b')];
      connection.notifyLocalChange();
      connection.notifyLocalChange();
      clock.tick(100);
      assert.equal(socket.sent.length, 0, 'debounced');
      clock.tick(60);
      assert.equal(socket.sent.length, 1);
      assert.equal(socket.sent[0].type, 'changes');
      assert.deepEqual(socket.sent[0].upserts.map(shape => [shape.id, shape.x]), [['a', 50], ['b', 0]]);
      assert.deepEqual(socket.sent[0].removes, []);
      connection.notifyLocalChange();
      clock.tick(200);
      assert.equal(socket.sent.length, 1, 'nothing new, nothing sent');
      connection.close();
  });

  it('applies incoming changes and never echoes them back', async () => {
      let refreshed = 0;
      const { connection, canvas, clock } = connect({ onRemoteApplied: () => { refreshed += 1; } });
      await flushPromises();
      const socket = FakeSocket.all[0];
      socket.open();
      socket.receive({ type: 'changes', clientId: 'peer', upserts: [note('remote', 300)], removes: [] });
      assert.equal(canvas.applied.length, 1);
      assert.ok(canvas.shapes.some(shape => shape.id === 'remote'));
      assert.equal(refreshed, 1);
      connection.notifyLocalChange();
      clock.tick(200);
      assert.equal(socket.sent.length, 0, 'the remote note is not sent back');
      connection.close();
  });

  it('a shape held back for the open editor is sent from the local version later', async () => {
      const { connection, canvas, clock } = connect();
      await flushPromises();
      const socket = FakeSocket.all[0];
      socket.open();
      canvas.skip.add('a');
      canvas.shapes = [note('a', 0, 'typing')];
      socket.receive({ type: 'changes', clientId: 'peer', upserts: [note('a', 0, 'theirs')], removes: [] });
      connection.notifyLocalChange();
      clock.tick(200);
      assert.equal(socket.sent.length, 1);
      assert.equal(socket.sent[0].upserts[0].text, 'typing');
      connection.close();
  });

  it('throttles presence to one message per 50 ms, keeping the latest position', async () => {
      const { connection, clock } = connect();
      await flushPromises();
      const socket = FakeSocket.all[0];
      socket.open();
      clock.tick(100);
      for (let x = 0; x < 10; x += 1) connection.sendCursor({ x, y: 1 });
      assert.equal(socket.sent.length, 1, 'the first is sent at once');
      clock.tick(50);
      assert.equal(socket.sent.length, 2, 'then one trailing message');
      assert.deepEqual(socket.sent[1], { type: 'presence', x: 9, y: 1, name: 'iPad' });
      connection.close();
  });

  it('after a save, sends pending edits first and then the revision; adopts revisions from others', async () => {
      const revisions = [];
      const { connection, canvas, clock } = connect({ onRevision: revision => revisions.push(revision) });
      await flushPromises();
      const socket = FakeSocket.all[0];
      socket.open();
      canvas.shapes = [note('a', 9)];
      connection.notifyLocalChange();
      connection.announceSaved(7);
      assert.equal(socket.sent.length, 2);
      assert.equal(socket.sent[0].upserts[0].x, 9, 'the edit goes out before the revision');
      assert.deepEqual(socket.sent[1], { type: 'changes', upserts: [], removes: [], baseRevision: 7 });
      socket.receive({ type: 'changes', clientId: 'peer', upserts: [], removes: [], baseRevision: 8 });
      assert.deepEqual(revisions, [8]);
      connection.close();
  });

  it('counts peers from welcome, join and leave, and shows their cursors', async () => {
    const { connection, last } = connect();
    await flushPromises();
    const socket = FakeSocket.all[0];
    socket.open();
    socket.receive({ type: 'welcome', clientId: 'me', color: '#111111', peers: [{ clientId: 'p1', color: '#e6194b' }] });
    assert.equal(last().peers, 1);
    socket.receive({ type: 'join', clientId: 'p2', color: '#3cb44b' });
    assert.equal(last().peers, 2);
    socket.receive({ type: 'presence', clientId: 'p1', color: '#e6194b', x: 10, y: 20, name: 'Mac' });
    assert.deepEqual(last().cursors.map(cursor => [cursor.name, cursor.x, cursor.y]), [['Mac', 10, 20]]);
    socket.receive({ type: 'leave', clientId: 'p1' });
    socket.receive({ type: 'leave', clientId: 'p1' });
    assert.equal(last().peers, 1, 'a repeated leave is harmless');
    assert.deepEqual(last().cursors, []);
    connection.close();
  });

  it('retries after a 502 probe instead of giving up', async () => {
    const { last, connection, clock } = connect({ statuses: [502] });
    await flushPromises();
    assert.equal(last().status, 'connecting');
    assert.equal(FakeSocket.all.length, 0);
    clock.tick(realtime.RECONNECT_DELAYS_MS[0]);
    await flushPromises();
    assert.equal(FakeSocket.all.length, 1, 'the second probe said 426');
    connection.close();
  });

  it('a socket that is accepted and closed at once keeps backing off', async () => {
    const { last, connection, clock } = connect();
    await flushPromises();
    for (const delay of realtime.RECONNECT_DELAYS_MS) {
      const socket = FakeSocket.all.at(-1);
      socket.open();
      socket.drop();
      clock.tick(delay);
      await flushPromises();
    }
    FakeSocket.all.at(-1).open();
    FakeSocket.all.at(-1).drop();
    assert.equal(last().status, 'off', 'no reconnect loop every second');
    connection.close();
  });

  it('flushes pending edits when closed', async () => {
    const { connection, canvas } = connect();
    await flushPromises();
    const socket = FakeSocket.all[0];
    socket.open();
    canvas.shapes = [note('a', 77)];
    connection.notifyLocalChange();
    connection.close();
    assert.equal(socket.sent.length, 1);
    assert.equal(socket.sent[0].upserts[0].x, 77);
  });

  it('retries a failing connection with backoff and then gives up without throwing', async () => {
      const { last, connection, clock } = connect();
      await flushPromises();
      for (const delay of realtime.RECONNECT_DELAYS_MS) {
        FakeSocket.all.at(-1).drop();
        assert.equal(last().status, 'connecting');
        clock.tick(delay);
        await flushPromises();
      }
      const sockets = FakeSocket.all.length;
      FakeSocket.all.at(-1).drop();
      assert.equal(last().status, 'off');
      clock.tick(60_000);
      await flushPromises();
      assert.equal(FakeSocket.all.length, sockets, 'no more attempts');
      connection.revive();
      await flushPromises();
      assert.equal(FakeSocket.all.length, sockets + 1, 'revive tries again when the page comes back');
      connection.close();
  });
});

describe('changeFrames', () => {
  it('keeps small changes in one frame', () => {
    const frames = realtime.changeFrames({ upserts: [note('a')], removes: ['b'] });
    assert.equal(frames.length, 1);
  });

  it('splits by count and size, and leaves out a shape too large for any frame', () => {
    const many = Array.from({ length: 4500 }, (_, index) => note(`n${index}`));
    const huge = { ...note('huge'), src: 'data:image/png;base64,' + 'A'.repeat(300 * 1024) };
    const frames = realtime.changeFrames({ upserts: [...many, huge], removes: Array.from({ length: 2500 }, (_, index) => `r${index}`) }).map(frame => JSON.parse(frame));
    assert.ok(frames.every(frame => frame.upserts.length <= 2000 && frame.removes.length <= 2000));
    assert.equal(frames.reduce((sum, frame) => sum + frame.upserts.length, 0), 4500, 'every note but the huge one');
    assert.equal(frames.reduce((sum, frame) => sum + frame.removes.length, 0), 2500);
    assert.ok(frames.every(frame => new TextEncoder().encode(JSON.stringify(frame)).length <= realtime.MAX_FRAME_BYTES));
  });
});

describe('deviceLabel', () => {
  it('names iPad (including iPadOS desktop mode), Mac and Windows', () => {
    assert.equal(realtime.deviceLabel('Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)'), 'iPad');
    assert.equal(realtime.deviceLabel('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5), 'iPad');
    assert.equal(realtime.deviceLabel('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 0), 'Mac');
    assert.equal(realtime.deviceLabel('Mozilla/5.0 (Windows NT 10.0; Win64; x64)'), 'Windows');
    assert.equal(realtime.deviceLabel('Mozilla/5.0 (X11; Linux x86_64)'), '기기');
  });
});
