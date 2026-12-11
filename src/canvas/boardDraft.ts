/**
 * Local safety copy of a signed-in board.
 *
 * Saves go to the server 1.5 s after the last edit. If that request fails,
 * or iPad Safari discards the tab first, the edits used to exist only in
 * memory. Each edit now also leaves a draft in IndexedDB on this device; a
 * successful save clears it, and the next visit offers to restore one that
 * is still there. Nothing here talks to the server.
 */
export interface BoardDraft {
  readonly userId: string;
  readonly boardId: string;
  /** Server revision the draft was based on. */
  readonly baseRevision: number;
  readonly snapshot: unknown;
  readonly savedAt: number;
}

export interface BoardDraftStore {
  read(userId: string): Promise<BoardDraft | null>;
  write(draft: BoardDraft): Promise<void>;
  clear(userId: string): Promise<void>;
}

export type DraftRestoreKind = 'none' | 'same-base' | 'diverged';

/**
 * Whether a stored draft is worth offering for this board.
 * `same-base`: nobody saved since the draft was taken, so restoring loses nothing.
 * `diverged`: another device saved afterwards; restoring overwrites that save.
 */
export function draftRestoreKind(draft: BoardDraft | null, board: { id: string; revision: number }): DraftRestoreKind {
  if (!draft || draft.boardId !== board.id) return 'none';
  const shapes = (draft.snapshot as { shapes?: unknown } | null)?.shapes;
  if (!Array.isArray(shapes)) return 'none';
  return draft.baseRevision === board.revision ? 'same-base' : 'diverged';
}

export function draftRestoreMessage(kind: Exclude<DraftRestoreKind, 'none'>, savedAt: number): string {
  const when = new Date(savedAt).toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  return kind === 'same-base'
    ? `이 기기에 저장되지 않은 변경(${when})이 남아 있습니다. 복원할까요?`
    : `이 기기에 저장되지 않은 변경(${when})이 있지만, 그 뒤 다른 기기에서 보드가 저장됐습니다.\n복원하면 다른 기기의 변경을 덮어씁니다. 복원할까요?`;
}

const DB_NAME = 'choi01-canvas-drafts';
const STORE = 'drafts';

function openDatabase(factory: IDBFactory): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = factory.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE)) request.result.createObjectStore(STORE, { keyPath: 'userId' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function run<T>(db: Promise<IDBDatabase>, mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return db.then(database => new Promise<T>((resolve, reject) => {
    const request = action(database.transaction(STORE, mode).objectStore(STORE));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  }));
}

/** IndexedDB-backed store, or null where the browser offers no IndexedDB. */
export function createIndexedDbDraftStore(factory: IDBFactory | undefined = globalThis.indexedDB): BoardDraftStore | null {
  if (!factory) return null;
  let db: Promise<IDBDatabase> | null = null;
  const database = () => (db ??= openDatabase(factory));
  // A draft is a convenience: storage errors are swallowed, never shown.
  return {
    read: userId => run<BoardDraft | undefined>(database(), 'readonly', store => store.get(userId))
      .then(draft => draft ?? null, () => null),
    write: draft => run(database(), 'readwrite', store => store.put(draft)).then(() => undefined, () => undefined),
    clear: userId => run(database(), 'readwrite', store => store.delete(userId)).then(() => undefined, () => undefined),
  };
}
