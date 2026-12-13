import type { D1Like } from './boardRepo';
import { OxideBoardInputError, readOxideBoardJson } from './oxideBoardInput';
import { parseStoredSnapshot } from './oxideAssets';

interface Row { id: string; owner_id: string; title: string; body: string; snapshot: string; revision: number; created_at: string; updated_at: string }
const columns = 'id, owner_id, title, body, snapshot, revision, created_at, updated_at';
export function publicDocument(row: Row) {
  return { id: row.id, title: row.title, body: row.body, snapshot: JSON.parse(row.snapshot), revision: row.revision, createdAt: row.created_at, updatedAt: row.updated_at };
}
export async function parseDocument(request: Request, db: D1Like, owner: string, update: boolean) {
  const raw = await readOxideBoardJson(request);
  const data = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw as Record<string, unknown> : {};
  if (typeof data.title !== 'string' || data.title.length > 200 || typeof data.body !== 'string') throw new OxideBoardInputError(400, 'title must be at most 200 characters and body must be text');
  if (update && (typeof data.expectedRevision !== 'number' || !Number.isSafeInteger(data.expectedRevision) || data.expectedRevision < 1)) throw new OxideBoardInputError(400, 'expectedRevision must be a positive integer');
  const snapshot = await parseStoredSnapshot(db, owner, data.snapshot);
  // D1's per-row limit includes all text columns, not just the canvas.
  if (new TextEncoder().encode(data.title + data.body + JSON.stringify(snapshot)).byteLength > 1_980_000) throw new OxideBoardInputError(413, 'document exceeds the storage limit');
  return { title: data.title, body: data.body, snapshot: JSON.stringify(snapshot), expectedRevision: data.expectedRevision as number };
}
export async function listDocuments(db: D1Like, owner: string) {
  const statement = db.prepare('SELECT id, title, revision, created_at, updated_at FROM page_documents WHERE owner_id = ? ORDER BY updated_at DESC, id ASC').bind(owner) as unknown as { all<T>(): Promise<{ results: T[] }> };
  const { results } = await statement.all<Pick<Row, 'id' | 'title' | 'revision' | 'created_at' | 'updated_at'>>();
  return results.map(row => ({ id: row.id, title: row.title, revision: row.revision, createdAt: row.created_at, updatedAt: row.updated_at }));
}
export async function getDocument(db: D1Like, owner: string, id: string) {
  const row = await db.prepare(`SELECT ${columns} FROM page_documents WHERE owner_id = ? AND id = ?`).bind(owner, id).first<Row>();
  return row ? publicDocument(row) : null;
}
export async function createDocument(db: D1Like, owner: string, data: Awaited<ReturnType<typeof parseDocument>>) {
  const id = crypto.randomUUID(), stamp = new Date().toISOString();
  // A single statement makes the per-owner limit safe under concurrent creates.
  const result = await db.prepare('INSERT INTO page_documents (id, owner_id, title, body, snapshot, revision, created_at, updated_at) SELECT ?, ?, ?, ?, ?, 1, ?, ? WHERE (SELECT COUNT(*) FROM page_documents WHERE owner_id = ?) < 500').bind(id, owner, data.title, data.body, data.snapshot, stamp, stamp, owner).run();
  if (!result.meta.changes) return null;
  return publicDocument({ id, owner_id: owner, title: data.title, body: data.body, snapshot: data.snapshot, revision: 1, created_at: stamp, updated_at: stamp });
}
export async function updateDocument(db: D1Like, owner: string, id: string, data: Awaited<ReturnType<typeof parseDocument>>) {
  const result = await db.prepare('UPDATE page_documents SET title = ?, body = ?, snapshot = ?, revision = revision + 1, updated_at = ? WHERE owner_id = ? AND id = ? AND revision = ?').bind(data.title, data.body, data.snapshot, new Date().toISOString(), owner, id, data.expectedRevision).run();
  if (result.meta.changes) return 'updated';
  return await db.prepare('SELECT id FROM page_documents WHERE owner_id = ? AND id = ?').bind(owner, id).first() ? 'conflict' : 'missing';
}

export async function deleteDocument(db: D1Like, owner: string, id: string, expectedRevision: number) {
  const result = await db.prepare(
    'DELETE FROM page_documents WHERE owner_id = ? AND id = ? AND revision = ?',
  ).bind(owner, id, expectedRevision).run();
  if (result.meta.changes) return 'deleted';
  return await db.prepare('SELECT id FROM page_documents WHERE owner_id = ? AND id = ?')
    .bind(owner, id).first() ? 'conflict' : 'missing';
}
