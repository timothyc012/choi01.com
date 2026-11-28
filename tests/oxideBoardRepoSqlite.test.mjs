import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { createOxideBoard, getOwnOxideBoard, OXIDE_OWNER_PREFIX, oxideOwnerId } from '../functions/_lib/oxideBoardRepo.ts';

function sqliteD1() {
  const sqlite = new DatabaseSync(':memory:');
  // Native storage must remain compatible with the two migrations already
  // deployed to D1; this deliberately does not create a new Oxide table.
  sqlite.exec(readFileSync(new URL('../migrations/0001_boards.sql', import.meta.url), 'utf8'));
  sqlite.exec(readFileSync(new URL('../migrations/0002_enforce_single_board_owner.sql', import.meta.url), 'utf8'));
  return {
    sqlite,
    prepare(sql) {
      let values = [];
      return {
        bind(...next) { values = next; return this; },
        async first() { return sqlite.prepare(sql).get(...values) ?? null; },
        async run() {
          const result = sqlite.prepare(sql).run(...values);
          return { meta: { changes: Number(result.changes) } };
        },
      };
    },
  };
}

const snapshot = { version: 'oxide-canvas-v1', camera: { x: 0, y: 0, zoom: 1 }, elements: [] };
const stamp = '2026-11-28T12:00:00.000Z';

test('conditional native creation atomically refuses a stale legacy revision without mutating either table', async () => {
  const db = sqliteD1();
  const original = '{"version":"canvas-v1","shapes":[{"id":"keep-me"}]}' ;
  db.sqlite.prepare('INSERT INTO boards (id, owner_id, snapshot, revision, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)').run('legacy-1', 'alice@example.com', original, 5, stamp, stamp);
  const nativeOwner = await oxideOwnerId('alice@example.com');

  const result = await createOxideBoard(db, nativeOwner, snapshot, { expectedLegacyRevision: 4, legacyOwnerId: 'alice@example.com' }, new Date(stamp));

  assert.deepEqual(result, { kind: 'legacy-conflict' });
  assert.equal(await getOwnOxideBoard(db, nativeOwner), null);
  const legacy = db.sqlite.prepare('SELECT snapshot, revision FROM boards WHERE owner_id = ?').get('alice@example.com');
  assert.equal(legacy.snapshot, original);
  assert.equal(legacy.revision, 5);
});

test('conditional native creation inserts only when the accepted legacy revision still matches', async () => {
  const db = sqliteD1();
  const original = '{"version":"canvas-v1","shapes":[]}' ;
  db.sqlite.prepare('INSERT INTO boards (id, owner_id, snapshot, revision, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)').run('legacy-1', 'alice@example.com', original, 5, stamp, stamp);
  const nativeOwner = await oxideOwnerId('alice@example.com');

  const result = await createOxideBoard(db, nativeOwner, snapshot, { expectedLegacyRevision: 5, legacyOwnerId: 'alice@example.com' }, new Date(stamp));

  assert.equal(result.kind, 'created');
  assert.deepEqual((await getOwnOxideBoard(db, nativeOwner))?.snapshot, snapshot);
  const legacy = db.sqlite.prepare('SELECT snapshot, revision FROM boards WHERE owner_id = ?').get('alice@example.com');
  assert.equal(legacy.snapshot, original);
  assert.equal(legacy.revision, 5);
});

test('the native SHA-256 namespace cannot collide with an email-owned legacy row', async () => {
  const db = sqliteD1();
  const legacy = '{"version":"canvas-v1","shapes":[]}' ;
  db.sqlite.prepare('INSERT INTO boards (id, owner_id, snapshot, revision, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)').run('legacy-1', 'alice@example.com', legacy, 3, stamp, stamp);
  const nativeOwner = await oxideOwnerId('ALICE@example.com');
  assert.equal(nativeOwner, await oxideOwnerId('alice@example.com'));
  assert.match(nativeOwner, new RegExp(`^${OXIDE_OWNER_PREFIX}[a-f0-9]{64}$`));
  assert.equal(nativeOwner.includes('@'), false);

  const created = await createOxideBoard(db, nativeOwner, snapshot, {}, new Date(stamp));
  const raced = await createOxideBoard(db, nativeOwner, { ...snapshot, elements: [{ id: 'different' }] }, {}, new Date(stamp));

  assert.equal(created.kind, 'created');
  assert.equal(raced.kind, 'exists');
  assert.equal(db.sqlite.prepare('SELECT count(*) AS count FROM boards').get().count, 2);
  assert.equal(db.sqlite.prepare('SELECT snapshot FROM boards WHERE owner_id = ?').get('alice@example.com').snapshot, legacy);
  assert.deepEqual((await getOwnOxideBoard(db, nativeOwner))?.snapshot, snapshot);
});
