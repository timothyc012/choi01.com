import type { D1Like } from './boardRepo';

interface Row {
  id: string;
  owner_id: string;
  snapshot: string;
  revision: number;
  created_at: string;
  updated_at: string;
}

export interface OxideBoardRecord {
  readonly id: string;
  readonly owner_id: string;
  readonly snapshot: unknown;
  readonly revision: number;
  readonly created_at: string;
  readonly updated_at: string;
}

const COLUMNS = 'id, owner_id, snapshot, revision, created_at, updated_at';
export const OXIDE_OWNER_PREFIX = 'oxide-canvas-v1:';

/**
 * Native rows share the deployed `boards` table but never share a legacy
 * owner id. Verified email addresses contain `@`; this reserved SHA-256 key
 * does not, and it reveals no email if the D1 database is inspected.
 */
export async function oxideOwnerId(email: string): Promise<string> {
  const bytes = new TextEncoder().encode(email.trim().toLowerCase());
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hex = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
  return `${OXIDE_OWNER_PREFIX}${hex}`;
}

function toRecord(row: Row): OxideBoardRecord {
  return { ...row, snapshot: JSON.parse(row.snapshot) };
}

/** Returns only the native Oxide board owned by `ownerId`. */
export async function getOwnOxideBoard(db: D1Like, ownerId: string): Promise<OxideBoardRecord | null> {
  const row = await db
    .prepare(`SELECT ${COLUMNS} FROM boards WHERE owner_id = ? LIMIT 1`)
    .bind(ownerId)
    .first<Row>();
  return row ? toRecord(row) : null;
}

export type CreateOxideBoardResult =
  | { readonly kind: 'created'; readonly board: OxideBoardRecord }
  | { readonly kind: 'exists'; readonly board: OxideBoardRecord }
  | { readonly kind: 'legacy-conflict' };

/**
 * The unique owner index is the concurrency guard. Unlike the old board repo,
 * callers must distinguish a raced first write from a success so a losing
 * device never reports that its different snapshot was persisted.
 */
export async function createOxideBoard(
  db: D1Like,
  ownerId: string,
  snapshot: unknown,
  options: { readonly expectedLegacyRevision?: number; readonly legacyOwnerId?: string } = {},
  now = new Date(),
): Promise<CreateOxideBoardResult> {
  const id = crypto.randomUUID();
  const stamp = now.toISOString();
  const inserted = options.expectedLegacyRevision === undefined
    ? await db
      .prepare('INSERT INTO boards (id, owner_id, snapshot, revision, created_at, updated_at) VALUES (?, ?, ?, 1, ?, ?) ON CONFLICT(owner_id) DO NOTHING')
      .bind(id, ownerId, JSON.stringify(snapshot), stamp, stamp)
      .run()
    // The conditional SELECT and INSERT run as one SQLite statement. A user
    // who accepted a legacy import can never overwrite a newer legacy save
    // observed after their migration prompt.
    : await db
      .prepare('INSERT INTO boards (id, owner_id, snapshot, revision, created_at, updated_at) SELECT ?, ?, ?, 1, ?, ? WHERE EXISTS (SELECT 1 FROM boards WHERE owner_id = ? AND revision = ?) ON CONFLICT(owner_id) DO NOTHING')
      .bind(id, ownerId, JSON.stringify(snapshot), stamp, stamp, options.legacyOwnerId, options.expectedLegacyRevision)
      .run();
  if (inserted.meta.changes === 1) {
    return {
      kind: 'created',
      board: { id, owner_id: ownerId, snapshot, revision: 1, created_at: stamp, updated_at: stamp },
    };
  }
  const board = await getOwnOxideBoard(db, ownerId);
  if (board) return { kind: 'exists', board };
  if (options.expectedLegacyRevision !== undefined) return { kind: 'legacy-conflict' };
  throw new Error('oxide board creation did not persist');
}

export type UpdateOxideBoardResult =
  | { readonly kind: 'updated'; readonly id: string; readonly revision: number }
  | { readonly kind: 'conflict' }
  | { readonly kind: 'missing' };

export async function updateOxideBoard(
  db: D1Like,
  ownerId: string,
  id: string,
  expectedRevision: number,
  snapshot: unknown,
  now = new Date(),
): Promise<UpdateOxideBoardResult> {
  const result = await db
    .prepare('UPDATE boards SET snapshot = ?, revision = revision + 1, updated_at = ? WHERE id = ? AND owner_id = ? AND revision = ?')
    .bind(JSON.stringify(snapshot), now.toISOString(), id, ownerId, expectedRevision)
    .run();
  if (result.meta.changes === 1) return { kind: 'updated', id, revision: expectedRevision + 1 };
  const exists = await db
    .prepare('SELECT id FROM boards WHERE id = ? AND owner_id = ?')
    .bind(id, ownerId)
    .first<{ id: string }>();
  return exists ? { kind: 'conflict' } : { kind: 'missing' };
}
