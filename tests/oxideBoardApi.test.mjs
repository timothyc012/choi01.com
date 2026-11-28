import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createServer } from 'vite';
import { OXIDE_OWNER_PREFIX, oxideOwnerId } from '../functions/_lib/oxideBoardRepo.ts';

let server;
let onRequestGet;
let onRequestPost;
let onRequestPut;

const EMPTY = { version: 'oxide-canvas-v1', camera: { x: 0, y: 0, zoom: 1 }, elements: [] };
const TINY_RASTER = {
  version: 'oxide-canvas-v1',
  camera: { x: 0, y: 0, zoom: 1 },
  elements: [{ kind: 'image', id: 'image-one', x: 20, y: 25, w: 40, h: 30, url: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScL3zwAAAABJRU5ErkJggg==' }],
};
const CHANGED = TINY_RASTER;

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (-(crc & 1) & 0xedb88320);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const head = Buffer.alloc(8); head.writeUInt32BE(data.length, 0); head.write(type, 4, 4, 'ascii');
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const tail = Buffer.alloc(4); tail.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([head, data, tail]);
}

/** A valid PNG with a large harmless text chunk, rather than a fake data URL. */
function largeRasterUrl() {
  const ihdr = Buffer.from([0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0, 0, 0]);
  const idat = Buffer.from('eJxjYGBgAAAABAAB', 'base64');
  const comment = Buffer.concat([Buffer.from('Comment\0', 'ascii'), Buffer.alloc(1_100_000, 0x61)]);
  const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), pngChunk('IHDR', ihdr), pngChunk('tEXt', comment), pngChunk('IDAT', idat), pngChunk('IEND', Buffer.alloc(0))]);
  return `data:image/png;base64,${png.toString('base64')}`;
}

before(async () => {
  server = await createServer({
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
    optimizeDeps: { noDiscovery: true },
  });
  ({ onRequestGet, onRequestPost } = await server.ssrLoadModule('/functions/api/oxide-board.ts'));
  ({ onRequestPut } = await server.ssrLoadModule('/functions/api/oxide-board/[id].ts'));
});

after(async () => { await server?.close(); });

/** A deliberately small in-memory D1 implementation for native rows in boards. */
function fakeD1(rows = [], legacyRows = []) {
  const statement = sql => {
    let args = [];
    return {
      bind(...values) { args = values; return this; },
      async first() {
        if (sql.startsWith('SELECT id, owner_id, snapshot, revision')) {
          const [owner] = args;
          return rows.find(row => row.owner_id === owner) ?? null;
        }
        if (sql.startsWith('SELECT id FROM boards')) {
          const [id, owner] = args;
          const row = rows.find(candidate => candidate.id === id && candidate.owner_id === owner);
          return row ? { id: row.id } : null;
        }
        throw new Error(`unexpected first(): ${sql}`);
      },
      async run() {
        if (sql.startsWith('INSERT INTO boards')) {
          const [id, owner, snapshot, created, updated] = args;
          if (sql.includes('SELECT 1 FROM boards')) {
            const [, , , , , legacyOwner, expectedRevision] = args;
            if (!legacyRows.some(row => row.owner_id === legacyOwner && row.revision === expectedRevision)) return { meta: { changes: 0 } };
          }
          if (rows.some(row => row.owner_id === owner)) return { meta: { changes: 0 } };
          rows.push({ id, owner_id: owner, snapshot, revision: 1, created_at: created, updated_at: updated });
          return { meta: { changes: 1 } };
        }
        if (sql.startsWith('UPDATE boards')) {
          const [snapshot, updated, id, owner, expected] = args;
          const row = rows.find(candidate => candidate.id === id && candidate.owner_id === owner && candidate.revision === expected);
          if (!row) return { meta: { changes: 0 } };
          row.snapshot = snapshot;
          row.revision += 1;
          row.updated_at = updated;
          return { meta: { changes: 1 } };
        }
        throw new Error(`unexpected run(): ${sql}`);
      },
    };
  };
  return { rows, legacyRows, prepare: statement };
}

function envFor(email, DB) {
  return { DB, DEV_USER_EMAIL: email, ALLOWED_EMAILS: 'alice@example.com,bob@example.com' };
}

function request(path, init) {
  return new Request(`https://choi01.com${path}`, init);
}

test('a guest cannot read or write oxide boards before reaching D1', async () => {
  const neverDB = { prepare() { throw new Error('guest must not reach D1'); } };
  const get = await onRequestGet({ request: request('/api/oxide-board'), env: { DB: neverDB } });
  const post = await onRequestPost({ request: request('/api/oxide-board', { method: 'POST', body: JSON.stringify(EMPTY) }), env: { DB: neverDB } });
  const put = await onRequestPut({ request: request('/api/oxide-board/board-1', { method: 'PUT', body: JSON.stringify({ expectedRevision: 1, snapshot: EMPTY }) }), env: { DB: neverDB }, params: { id: 'board-1' } });

  assert.equal(get.status, 401);
  assert.equal(post.status, 401);
  assert.equal(put.status, 401);
});

test('a stale tab cannot use a newly switched Access account to touch native boards', async () => {
  const neverDB = { prepare() { throw new Error('expected-owner mismatch must not reach D1'); } };
  const env = envFor('bob@example.com', neverDB);
  const headers = { 'X-Oxide-Expected-Owner': ' Alice@Example.Com ' };
  const get = await onRequestGet({ request: request('/api/oxide-board', { headers }), env });
  const post = await onRequestPost({ request: request('/api/oxide-board', { method: 'POST', headers, body: JSON.stringify(EMPTY) }), env });
  const put = await onRequestPut({
    request: request('/api/oxide-board/board-1', { method: 'PUT', headers, body: JSON.stringify({ expectedRevision: 1, snapshot: EMPTY }) }),
    env,
    params: { id: 'board-1' },
  });

  assert.equal(get.status, 403);
  assert.equal(post.status, 403);
  assert.equal(put.status, 403);
});

test('separate verified identities cannot read or overwrite each other’s oxide board', async () => {
  const DB = fakeD1();
  const alice = envFor('alice@example.com', DB);
  const bob = envFor('bob@example.com', DB);
  const created = await onRequestPost({ request: request('/api/oxide-board', { method: 'POST', body: JSON.stringify(EMPTY) }), env: alice });
  assert.equal(created.status, 201);
  const board = await created.json();
  assert.equal(DB.rows[0].owner_id, await oxideOwnerId('alice@example.com'), 'the server derives a private native owner key');
  assert.match(DB.rows[0].owner_id, new RegExp(`^${OXIDE_OWNER_PREFIX}[a-f0-9]{64}$`));
  assert.equal(DB.rows[0].owner_id.includes('@'), false);

  const read = await onRequestGet({ request: request('/api/oxide-board'), env: bob });
  assert.equal(read.status, 404);
  const overwrite = await onRequestPut({
    request: request(`/api/oxide-board/${board.id}`, { method: 'PUT', body: JSON.stringify({ expectedRevision: 1, snapshot: CHANGED, owner_id: 'alice@example.com' }) }),
    env: bob,
    params: { id: board.id },
  });
  assert.equal(overwrite.status, 404);
  assert.deepEqual(JSON.parse(DB.rows[0].snapshot), EMPTY);
});

test('a stale oxide save reports conflict and does not overwrite the winning snapshot', async () => {
  const DB = fakeD1();
  const env = envFor('alice@example.com', DB);
  const created = await onRequestPost({ request: request('/api/oxide-board', { method: 'POST', body: JSON.stringify(EMPTY) }), env });
  const board = await created.json();
  const winner = await onRequestPut({
    request: request(`/api/oxide-board/${board.id}`, { method: 'PUT', body: JSON.stringify({ expectedRevision: 1, snapshot: CHANGED }) }),
    env,
    params: { id: board.id },
  });
  assert.equal(winner.status, 200);
  const stale = await onRequestPut({
    request: request(`/api/oxide-board/${board.id}`, { method: 'PUT', body: JSON.stringify({ expectedRevision: 1, snapshot: EMPTY }) }),
    env,
    params: { id: board.id },
  });
  assert.equal(stale.status, 409);
  assert.deepEqual(JSON.parse(DB.rows[0].snapshot), CHANGED);
});

test('a small valid inline raster round-trips for its authenticated owner', async () => {
  const DB = fakeD1();
  const env = envFor('alice@example.com', DB);
  const created = await onRequestPost({ request: request('/api/oxide-board', { method: 'POST', body: JSON.stringify(TINY_RASTER) }), env });
  assert.equal(created.status, 201);
  const read = await onRequestGet({ request: request('/api/oxide-board'), env });
  assert.equal(read.status, 200);
  assert.deepEqual((await read.json()).snapshot, TINY_RASTER);
  assert.deepEqual(JSON.parse(DB.rows[0].snapshot), TINY_RASTER);
});

test('a valid 1.1MB inline PNG persists and reloads below the D1-safe board limit', async () => {
  const snapshot = { ...EMPTY, elements: [{ kind: 'image', id: 'large-image', x: 0, y: 0, w: 1, h: 1, url: largeRasterUrl() }] };
  assert.ok(Buffer.byteLength(JSON.stringify(snapshot)) > 1_100_000);
  const DB = fakeD1();
  const env = envFor('alice@example.com', DB);

  const created = await onRequestPost({ request: request('/api/oxide-board', { method: 'POST', body: JSON.stringify(snapshot) }), env });
  assert.equal(created.status, 201);
  const read = await onRequestGet({ request: request('/api/oxide-board'), env });
  assert.equal(read.status, 200);
  assert.deepEqual((await read.json()).snapshot, snapshot);
});

test('an oversized request is rejected before it can create an oxide board', async () => {
  const DB = fakeD1();
  const response = await onRequestPost({
    request: request('/api/oxide-board', { method: 'POST', body: JSON.stringify('x'.repeat(1_991_025)) }),
    env: envFor('alice@example.com', DB),
  });

  assert.equal(response.status, 413);
  assert.match((await response.json()).error, /too large/i);
  assert.equal(DB.rows.length, 0);
});

test('concurrent first saves do not claim both distinct snapshots were saved', async () => {
  const DB = fakeD1();
  const env = envFor('alice@example.com', DB);
  const first = await onRequestPost({ request: request('/api/oxide-board', { method: 'POST', body: JSON.stringify(EMPTY) }), env });
  const second = await onRequestPost({ request: request('/api/oxide-board', { method: 'POST', body: JSON.stringify(CHANGED) }), env });

  assert.equal(first.status, 201);
  assert.equal(second.status, 409);
  assert.equal(DB.rows.length, 1);
  assert.deepEqual(JSON.parse(DB.rows[0].snapshot), EMPTY);
});

test('oxide board writes leave a legacy boards record byte-for-byte untouched', async () => {
  const legacySnapshot = '{"version":"canvas-v1","shapes":[{"id":"legacy"}]}' ;
  const legacy = { id: 'legacy-board', owner_id: 'alice@example.com', snapshot: legacySnapshot, revision: 7, created_at: '2026-01-01T00:00:00.000Z', updated_at: '2026-01-02T00:00:00.000Z' };
  const DB = fakeD1([], [legacy]);

  const result = await onRequestPost({ request: request('/api/oxide-board', { method: 'POST', body: JSON.stringify(EMPTY) }), env: envFor('alice@example.com', DB) });
  assert.equal(result.status, 201);
  assert.deepEqual(DB.legacyRows, [legacy]);
  assert.equal(DB.legacyRows[0].snapshot, legacySnapshot);
});

test('first native migration is rejected atomically when the checked legacy revision is stale', async () => {
  const legacy = { id: 'legacy-board', owner_id: 'alice@example.com', snapshot: '{"version":"canvas-v1"}', revision: 8, created_at: '2026-01-01T00:00:00.000Z', updated_at: '2026-01-02T00:00:00.000Z' };
  const DB = fakeD1([], [legacy]);
  const response = await onRequestPost({
    request: request('/api/oxide-board', { method: 'POST', headers: { 'X-Oxide-Legacy-Revision': '7' }, body: JSON.stringify(EMPTY) }),
    env: envFor('alice@example.com', DB),
  });

  assert.equal(response.status, 409);
  assert.equal(DB.rows.length, 0);
  assert.deepEqual(DB.legacyRows, [legacy]);
});
