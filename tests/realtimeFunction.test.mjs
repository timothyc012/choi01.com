import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createServer } from 'vite';
import { ownsBoard } from '../functions/_lib/boardRepo.ts';

let server;
let onRequestGet;

before(async () => {
  server = await createServer({
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
    optimizeDeps: { noDiscovery: true },
  });
  ({ onRequestGet } = await server.ssrLoadModule('/functions/api/realtime/[id].ts'));
});

after(async () => { await server?.close(); });

function fakeD1(firstResult) {
  return {
    prepare() {
      return {
        bind() { return this; },
        async first() { return firstResult; },
        async run() { return { meta: { changes: 1 } }; },
      };
    },
  };
}

/** A deployed binding that must not be reached by requests refused earlier. */
const unreachableRoom = {
  idFromName() { throw new Error('room must not be reached'); },
  get() { throw new Error('room must not be reached'); },
};

test('ownsBoard is true only for the matching owner', async () => {
  assert.equal(await ownsBoard(fakeD1({ id: 'board-1' }), 'owner@example.com', 'board-1'), true);
  assert.equal(await ownsBoard(fakeD1(null), 'owner@example.com', 'board-1'), false);
});

test('realtime requires a websocket upgrade', async () => {
  const response = await onRequestGet({
    request: new Request('https://choi01.com/api/realtime/board-1'),
    env: { DB: fakeD1({ id: 'board-1' }), BOARD_ROOM: unreachableRoom },
    params: { id: 'board-1' },
  });
  assert.equal(response.status, 426);
});

test('realtime rejects unauthenticated requests with 401', async () => {
  const response = await onRequestGet({
    request: new Request('https://choi01.com/api/realtime/board-1', { headers: { Upgrade: 'websocket' } }),
    env: { DB: fakeD1({ id: 'board-1' }), BOARD_ROOM: unreachableRoom },
    params: { id: 'board-1' },
  });
  assert.equal(response.status, 401);
});

test('realtime returns 503 when the relay Worker binding is not deployed', async () => {
  const response = await onRequestGet({
    request: new Request('https://choi01.com/api/realtime/board-1', { headers: { Upgrade: 'websocket' } }),
    env: { DB: fakeD1({ id: 'board-1' }), DEV_USER_EMAIL: 'owner@example.com' },
    params: { id: 'board-1' },
  });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: 'realtime not available' });
});

test('realtime refuses a handshake from another origin (cross-site WebSocket hijacking)', async () => {
  const response = await onRequestGet({
    request: new Request('https://choi01.com/api/realtime/board-1', { headers: { Upgrade: 'websocket', Origin: 'https://evil.example' } }),
    env: { DB: fakeD1({ id: 'board-1' }), DEV_USER_EMAIL: 'owner@example.com', BOARD_ROOM: unreachableRoom },
    params: { id: 'board-1' },
  });
  assert.equal(response.status, 403);
});

test('realtime forwards to an owner-scoped room without cookies, with an expiry', async () => {
  const seen = {};
  const BOARD_ROOM = {
    idFromName(name) { seen.name = name; return { name }; },
    get() {
      return {
        async fetch(forwarded) {
          seen.cookie = forwarded.headers.get('Cookie');
          seen.upgrade = forwarded.headers.get('Upgrade');
          seen.expires = Number(forwarded.headers.get('X-Realtime-Expires'));
          return new Response('ok');
        },
      };
    },
  };
  const response = await onRequestGet({
    request: new Request('https://choi01.com/api/realtime/board-1', {
      headers: { Upgrade: 'WebSocket', Origin: 'https://choi01.com', Cookie: 'CF_Authorization=secret' },
    }),
    env: { DB: fakeD1({ id: 'board-1' }), DEV_USER_EMAIL: 'owner@example.com', BOARD_ROOM },
    params: { id: 'board-1' },
  });
  assert.equal(await response.text(), 'ok', 'a mixed-case Upgrade header is accepted');
  assert.equal(seen.name, 'owner@example.com\u0000board-1');
  assert.equal(seen.cookie, null, 'the cookie does not reach the room');
  assert.equal(seen.upgrade, 'websocket');
  assert.ok(seen.expires > Date.now(), 'the room learns when this connection expires');
});
test('a plain GET probe reads 503 before deploy and 426 after, without logging in', async () => {
  const probe = new Request('https://choi01.com/api/realtime/board-1');
  const before = await onRequestGet({ request: probe, env: { DB: fakeD1(null) }, params: { id: 'board-1' } });
  assert.equal(before.status, 503);
  const after = await onRequestGet({ request: probe, env: { DB: fakeD1(null), BOARD_ROOM: unreachableRoom }, params: { id: 'board-1' } });
  assert.equal(after.status, 426);
});
