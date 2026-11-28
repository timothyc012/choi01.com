import type { D1Like } from './boardRepo';
import { MAX_OXIDE_SNAPSHOT_BYTES, OxideBoardInputError, parseOxideSnapshotValue } from './oxideBoardInput';

const PREFIX = 'oxide-asset-v1:';
const MAX_CHUNK = 500_000;
const MAX_CHUNKS = 68;
const MAX_OWNER_CHUNKS = 1024;
const ownerKey = (owner: string, id: string) => `oxide-asset:${owner}:${id}`;
const hex = (bytes: ArrayBuffer) => Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
export async function chunkDigest(value: string): Promise<string> { return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))); }
export function validChunkId(id: string) { return /^[a-f0-9]{64}$/.test(id); }
export async function readChunk(db: D1Like, owner: string, id: string): Promise<string | null> {
  const row = await db.prepare('SELECT snapshot FROM boards WHERE owner_id = ? LIMIT 1').bind(ownerKey(owner, id)).first<{ snapshot: string }>();
  return row?.snapshot ?? null;
}
export async function putChunk(db: D1Like, owner: string, id: string, value: string): Promise<boolean> {
  if (!validChunkId(id) || value.length < 1 || value.length > MAX_CHUNK || !/^(?:data:image\/(?:png|jpeg|webp);base64,)?[A-Za-z0-9+/]*={0,2}$/.test(value) || await chunkDigest(value) !== id) throw new OxideBoardInputError(400, 'invalid attachment chunk');
  const stamp = new Date().toISOString();
  const metadata = JSON.stringify({ length: value.length, mime: /^data:image\/(png|jpeg|webp);base64,/.exec(value)?.[1] ?? null, padding: value.endsWith('==') ? 2 : value.endsWith('=') ? 1 : 0 });
  // Old, unreferenced staging rows can be reclaimed. A save refreshes all its
  // chunks before validating and publishing the board, protecting in-flight saves.
  const cutoff = new Date(Date.now() - 2 * 86400_000).toISOString();
  await db.prepare('DELETE FROM boards WHERE owner_id >= ? AND owner_id < ? AND updated_at < ? AND NOT EXISTS (SELECT 1 FROM boards AS board WHERE board.owner_id = ? AND instr(board.snapshot, substr(boards.owner_id, -64)) > 0) AND NOT EXISTS (SELECT 1 FROM page_documents AS doc WHERE doc.owner_id = ? AND instr(doc.snapshot, substr(boards.owner_id, -64)) > 0)').bind(`oxide-asset:${owner}:`, `oxide-asset:${owner}:~`, cutoff, owner, owner).run();
  const result = await db.prepare('INSERT INTO boards (id, owner_id, snapshot, title, revision, created_at, updated_at) SELECT ?, ?, ?, ?, 1, ?, ? WHERE (SELECT COUNT(*) FROM boards WHERE owner_id >= ? AND owner_id < ?) < ? ON CONFLICT(owner_id) DO UPDATE SET updated_at = excluded.updated_at WHERE boards.snapshot = excluded.snapshot').bind(crypto.randomUUID(), ownerKey(owner, id), value, metadata, stamp, stamp, `oxide-asset:${owner}:`, `oxide-asset:${owner}:~`, MAX_OWNER_CHUNKS).run();
  // Existing chunks remain reusable even at quota.
  if (result.meta.changes) return true;
  const existing = await readChunk(db, owner, id);
  if (existing !== value) return false;
  await db.prepare('UPDATE boards SET updated_at = ? WHERE owner_id = ?').bind(stamp, ownerKey(owner, id)).run();
  return true;
}

/** Validate a compact snapshot using the ordinary portable parser and retain only verified references. */
export async function parseStoredSnapshot(db: D1Like, owner: string, raw: unknown): Promise<unknown> {
  if (!raw || typeof raw !== 'object') return parseOxideSnapshotValue(raw);
  const root = raw as { elements?: unknown[] };
  if (!Array.isArray(root.elements)) return parseOxideSnapshotValue(raw);
  const refs = new Map<number, string>();
  const referenceIds = new Map<number, string[]>();
  const allIds = new Set<string>();
  const elements = [...root.elements];
  for (let i = 0; i < elements.length; i++) {
    const item = elements[i];
    if (!item || typeof item !== 'object') continue;
    const element = item as { kind?: unknown; url?: unknown };
    if (element.kind !== 'image' || typeof element.url !== 'string' || !element.url.startsWith(PREFIX)) continue;
    const ids = element.url.slice(PREFIX.length).split('.');
    if (!ids.length || ids.length > MAX_CHUNKS || ids.some(id => !validChunkId(id))) throw new OxideBoardInputError(400, 'invalid attachment reference');
    ids.forEach(id => allIds.add(id));
    refs.set(i, element.url); referenceIds.set(i, ids);
  }
  if (allIds.size > MAX_OWNER_CHUNKS) throw new OxideBoardInputError(413, 'too many attachment chunks');
  type Metadata = { length: number; mime: string | null; padding: number };
  const metadata = new Map<string, Metadata>();
  if (allIds.size) {
    const keys = [...allIds].map(id => ownerKey(owner, id));
    // Pin all referenced chunks and read only their validated immutable metadata.
    const statement = db.prepare('UPDATE boards SET updated_at = ? WHERE owner_id IN (SELECT value FROM json_each(?)) RETURNING owner_id, title').bind(new Date().toISOString(), JSON.stringify(keys)) as unknown as { all<T>(): Promise<{ results: T[] }> };
    const rows = await statement.all<{ owner_id: string; title: string }>();
    for (const row of rows.results) {
      try { metadata.set(row.owner_id, JSON.parse(row.title) as Metadata); }
      catch { throw new OxideBoardInputError(400, 'invalid attachment metadata'); }
    }
  }
  let totalChars = 0;
  for (const [index, ids] of referenceIds) {
    let assetChars = 0; let mime = '';
    for (let j = 0; j < ids.length; j++) {
      const info = metadata.get(ownerKey(owner, ids[j]));
      if (!info || !Number.isInteger(info.length) || info.length < 1 || info.length > MAX_CHUNK || (j < ids.length - 1 && (info.length !== MAX_CHUNK || info.padding !== 0)) || (j > 0 && info.mime !== null)) throw new OxideBoardInputError(400, 'attachment chunk missing or invalid');
      if (j === 0) { if (!info.mime || !['png', 'jpeg', 'webp'].includes(info.mime)) throw new OxideBoardInputError(400, 'invalid attachment MIME'); mime = info.mime; }
      assetChars += info.length;
    }
    const headerLength = `data:image/${mime};base64,`.length;
    if (assetChars > 32 * 1024 * 1024 || (assetChars - headerLength) % 4 !== 0) throw new OxideBoardInputError(400, 'invalid attachment data');
    totalChars += assetChars;
    elements[index] = { ...(elements[index] as object), url: `data:image/${mime};base64,AA==` };
  }
  const parsed = parseOxideSnapshotValue({ ...root, elements }) as { elements: Array<Record<string, unknown>> };
  if (totalChars + new TextEncoder().encode(JSON.stringify(parsed)).byteLength > 48 * 1024 * 1024) throw new OxideBoardInputError(413, 'expanded board is too large');
  for (const [index, value] of refs) parsed.elements[index] = { ...parsed.elements[index], url: value };
  if (new TextEncoder().encode(JSON.stringify(parsed)).byteLength > MAX_OXIDE_SNAPSHOT_BYTES) throw new OxideBoardInputError(413, 'oxide board manifest exceeds the D1 storage limit');
  return parsed;
}
