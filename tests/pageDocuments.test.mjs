import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { test, before, after } from 'node:test';
import { createServer } from 'vite';
let server, createDocument, getDocument, listDocuments, updateDocument, putChunk, chunkDigest;
before(async () => {
  server = await createServer({ logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
  ({ createDocument, getDocument, listDocuments, updateDocument } = await server.ssrLoadModule('/functions/_lib/pageDocuments.ts'));
  ({ putChunk, chunkDigest } = await server.ssrLoadModule('/functions/_lib/oxideAssets.ts'));
});
after(async () => { await server?.close(); });

function db() {
  const sqlite = new DatabaseSync(':memory:');
  for (const name of ['0001_boards.sql', '0002_enforce_single_board_owner.sql', '0003_page_documents.sql']) sqlite.exec(readFileSync(new URL(`../migrations/${name}`, import.meta.url), 'utf8'));
  return { sqlite, prepare(sql) { let values = []; return { bind(...args) { values = args; return this; }, async first() { return sqlite.prepare(sql).get(...values) ?? null; }, async run() { return { meta: { changes: Number(sqlite.prepare(sql).run(...values).changes) } }; }, async all() { return { results: sqlite.prepare(sql).all(...values) }; } }; } };
}
const snapshot = JSON.stringify({ version: 'oxide-canvas-v1', camera: { x: 0, y: 0, zoom: 1 }, elements: [] });
const doc = (title, body = '') => ({ title, body, snapshot, expectedRevision: 1 });

test('documents are isolated by owner and stale saves cannot replace newer content', async () => {
  const d = db();
  const a = await createDocument(d, 'alice', doc('A', 'first'));
  const b = await createDocument(d, 'alice', doc('B'));
  await createDocument(d, 'bob', doc('private'));
  assert.equal((await listDocuments(d, 'alice')).length, 2);
  assert.equal(await getDocument(d, 'bob', a.id), null);
  assert.equal(await updateDocument(d, 'bob', a.id, doc('stolen')), 'missing');
  assert.equal(await updateDocument(d, 'alice', a.id, doc('new', 'new body')), 'updated');
  assert.equal(await updateDocument(d, 'alice', a.id, doc('stale')), 'conflict');
  assert.equal((await getDocument(d, 'alice', a.id)).body, 'new body');
  assert.equal((await getDocument(d, 'alice', b.id)).title, 'B');
});

test('attachment cleanup preserves old chunks referenced by page documents', async () => {
  const d = db(), owner = 'alice';
  const value = 'data:image/png;base64,AAAA';
  const id = await chunkDigest(value);
  await putChunk(d, owner, id, value);
  await createDocument(d, owner, { ...doc('image'), snapshot: JSON.stringify({ elements: [{ kind: 'image', url: `oxide-asset-v1:${id}` }] }) });
  d.sqlite.prepare('UPDATE boards SET updated_at = ?').run('2000-01-01T00:00:00.000Z');
  const other = 'data:image/png;base64,AAAB';
  await putChunk(d, owner, await chunkDigest(other), other);
  assert.ok(d.sqlite.prepare('SELECT id FROM boards WHERE owner_id = ?').get(`oxide-asset:${owner}:${id}`));
});

test('delete requires the current revision and removes only the selected document', async () => {
  const d = db();
  const email = 'alice@example.com';
  const { oxideOwnerId } = await server.ssrLoadModule('/functions/_lib/oxideBoardRepo.ts');
  const item = await server.ssrLoadModule('/functions/api/page-documents/[id].ts');
  const owner = await oxideOwnerId(email);
  const selected = await createDocument(d, owner, doc('To delete'));
  const other = await createDocument(d, owner, doc('To keep'));
  await updateDocument(d, owner, selected.id, doc('Saved on another device'));
  const remove = (revision) => item.onRequestDelete({
    request: new Request(`https://choi01.com/api/page-documents/${selected.id}`, {
      method: 'DELETE',
      headers: { 'X-Oxide-Expected-Owner': email, 'If-Match': revision },
    }),
    env: { DB: d, DEV_USER_EMAIL: email, ALLOWED_EMAILS: email },
    params: { id: selected.id },
  });
  assert.equal((await remove('invalid')).status, 400);
  assert.equal((await remove('"1"')).status, 409);
  assert.equal((await getDocument(d, owner, selected.id)).title, 'Saved on another device');
  assert.equal((await remove('"2"')).status, 204);
  assert.equal(await getDocument(d, owner, selected.id), null);
  assert.deepEqual((await listDocuments(d, owner)).map(item => item.id), [other.id]);
});

test('guest and stale account requests cannot reach document storage', async () => {
  const collection = await server.ssrLoadModule('/functions/api/page-documents.ts');
  const item = await server.ssrLoadModule('/functions/api/page-documents/[id].ts');
  const DB = { prepare() { throw new Error('unauthorized request reached storage'); } };
  const request = () => new Request('https://choi01.com/api/page-documents', { headers: { 'X-Oxide-Expected-Owner': 'alice@example.com' } });
  assert.equal((await collection.onRequestGet({ request: request(), env: { DB } })).status, 401);
  const env = { DB, DEV_USER_EMAIL: 'bob@example.com', ALLOWED_EMAILS: 'alice@example.com,bob@example.com' };
  assert.equal((await collection.onRequestGet({ request: request(), env })).status, 403);
  assert.equal((await collection.onRequestPost({ request: request(), env })).status, 403);
  assert.equal((await item.onRequestGet({ request: request(), env, params: { id: 'x' } })).status, 403);
  assert.equal((await item.onRequestPut({ request: request(), env, params: { id: 'x' } })).status, 403);
  assert.equal((await item.onRequestDelete({ request: request(), env, params: { id: 'x' } })).status, 403);
});
