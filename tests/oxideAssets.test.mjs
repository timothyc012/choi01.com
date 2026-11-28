import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DatabaseSync } from 'node:sqlite';
import { randomBytes } from 'node:crypto';
import { deflateSync } from 'node:zlib';
import { createServer } from 'vite';

function crc32(bytes) { let crc = 0xffffffff; for (const byte of bytes) { crc ^= byte; for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (-(crc & 1) & 0xedb88320); } return (crc ^ 0xffffffff) >>> 0; }
function chunk(type, data) { const body = Buffer.concat([Buffer.from(type), data]); const length = Buffer.alloc(4), crc = Buffer.alloc(4); length.writeUInt32BE(data.length); crc.writeUInt32BE(crc32(body)); return Buffer.concat([length, body, crc]); }
function realPng() { const width = 1024, height = 800; const header = Buffer.alloc(13); header.writeUInt32BE(width); header.writeUInt32BE(height, 4); header[8] = 8; header[9] = 2; const raw = Buffer.alloc((width * 3 + 1) * height); for (let y = 0; y < height; y++) randomBytes(width * 3).copy(raw, y * (width * 3 + 1) + 1); return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', header), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]).toString('base64'); }

test('owner-scoped chunk storage supports large and many small images, and preserves portable bytes', async () => {
  const server = await createServer({ logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
  try {
    const { putChunk, readChunk, chunkDigest, parseStoredSnapshot } = await server.ssrLoadModule('/functions/_lib/oxideAssets.ts');
    const { uploadOxideAssets, downloadOxideAssets } = await server.ssrLoadModule('/src/canvas/oxideAssets.ts');
    const sql = new DatabaseSync(':memory:');
    sql.exec('CREATE TABLE boards (id TEXT PRIMARY KEY, owner_id TEXT UNIQUE NOT NULL, title TEXT NOT NULL DEFAULT "board", snapshot TEXT NOT NULL, revision INTEGER NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL)');
    sql.exec('CREATE TABLE page_documents (owner_id TEXT NOT NULL, snapshot TEXT NOT NULL)');
    const db = { prepare(query) { return { bind(...args) { const stmt = sql.prepare(query); return { async run() { return { meta: { changes: Number(stmt.run(...args).changes) } }; }, async first() { return stmt.get(...args) ?? null; }, async all() { return { results: stmt.all(...args) }; } }; } }; } };
    const image = (id, data) => ({ kind: 'image', id, x: 0, y: 0, w: 1, h: 1, url: 'data:image/png;base64,' + data });
    const snapshot = { version: 'oxide-canvas-v1', camera: { x: 0, y: 0, zoom: 1 }, elements: [image('large', realPng()), ...Array.from({ length: 8 }, (_, i) => image('small' + i, 'A'.repeat(320_000) + Buffer.from(String(i)).toString('base64')))] };
    let uploads = 0;
    const call = async (path, init) => {
      const id = path.split('/').pop();
      if (init?.method === 'PUT') { uploads++; await putChunk(db, 'owner-a', id, init.body); return new Response(null, { status: 204 }); }
      const part = await readChunk(db, 'owner-a', id); return part === null ? new Response(null, { status: 404 }) : new Response(part);
    };
    const cache = new Map();
    const stored = await uploadOxideAssets(snapshot, call, cache, 'owner-a');
    assert.ok(JSON.stringify(stored).length < 20_000);
    const reloadedCache = new Map();
    const hydrated = await downloadOxideAssets(await parseStoredSnapshot(db, 'owner-a', stored), call, reloadedCache, 'owner-a');
    assert.deepEqual(hydrated.elements.map(item => item.url), snapshot.elements.map(item => item.url));
    const count = uploads;
    await uploadOxideAssets(hydrated, call, reloadedCache, 'owner-a');
    assert.equal(uploads, count, 'verified downloads seed subsequent saves');
    await uploadOxideAssets(snapshot, call, cache, 'owner-a');
    assert.equal(uploads, count);
    await uploadOxideAssets(snapshot, call, reloadedCache, 'owner-b');
    assert.ok(uploads > count, 'another owner must not reuse cached upload authorization');
    await assert.rejects(parseStoredSnapshot(db, 'owner-b', stored), /missing or invalid/);
    assert.equal(await readChunk(db, 'owner-b', await chunkDigest(snapshot.elements[0].url.slice(0, 500000))), null);
    const orphan = 'AAAA', orphanId = await chunkDigest(orphan);
    await putChunk(db, 'owner-a', orphanId, orphan);
    sql.prepare('INSERT INTO boards (id, owner_id, snapshot, revision, created_at, updated_at) VALUES (?, ?, ?, 1, ?, ?)').run('board', 'owner-a', JSON.stringify(stored), '2020-01-01', '2020-01-01');
    sql.prepare('UPDATE boards SET updated_at = ? WHERE owner_id != ?').run('2020-01-01', 'owner-a');
    const newPart = 'BBBB'; await putChunk(db, 'owner-a', await chunkDigest(newPart), newPart);
    assert.equal(await readChunk(db, 'owner-a', orphanId), null);
    assert.deepEqual((await downloadOxideAssets(await parseStoredSnapshot(db, 'owner-a', stored), call)).elements.map(item => item.url), snapshot.elements.map(item => item.url));
    sql.close();
  } finally { await server.close(); }
});

test('an account switch during upload aborts the logical save', async () => {
  const server = await createServer({ logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
  try {
    const { createOxideBoardClient } = await server.ssrLoadModule('/src/canvas/oxideBoardClient.ts');
    let owner = 'first@example.com'; const paths = [];
    const client = createOxideBoardClient(async (path, init) => {
      paths.push(path);
      assert.equal(new Headers(init.headers).get('X-Oxide-Expected-Owner'), 'first@example.com');
      owner = 'second@example.com';
      return new Response(null, { status: 204 });
    }, () => owner);
    await assert.rejects(client.create({ version: 'oxide-canvas-v1', camera: { x: 0, y: 0, zoom: 1 }, elements: [{ kind: 'image', id: 'a', x: 0, y: 0, w: 1, h: 1, url: 'data:image/png;base64,' + 'A'.repeat(1_600_000) }] }), /account changed/i);
    assert.equal(paths.length, 1);
    assert.match(paths[0], /^\/api\/oxide-asset\//);
  } finally { await server.close(); }
});


test('small image boards remain inline without chunk uploads', async () => {
  const server = await createServer({ logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
  try {
    const { uploadOxideAssets } = await server.ssrLoadModule('/src/canvas/oxideAssets.ts');
    const board = { elements: Array.from({ length: 500 }, (_, i) => ({ kind: 'image', id: String(i), url: 'data:image/png;base64,AAAA' })) };
    let calls = 0;
    assert.equal(await uploadOxideAssets(board, async () => { calls++; return new Response(); }), board);
    assert.equal(calls, 0);
  } finally { await server.close(); }
});
