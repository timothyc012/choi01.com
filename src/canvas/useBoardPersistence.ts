import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import type { InfiniteCanvasHandle } from 'chois-canvas/react';
import {
  BoardConflictError,
  loadOwnBoard,
  saveBoard,
  type BoardClient,
  type BoardRef,
} from './boardStorage';
import { type BoardDraftStore, draftRestoreKind, draftRestoreMessage } from './boardDraft';

export type BoardSaveStatus =
  | 'off'       // not logged in, or no backend configured
  | 'loading'   // fetching the board after login
  | 'saved'
  | 'dirty'     // edited, save scheduled
  | 'saving'
  | 'conflict'  // another device saved first; waiting for the user's choice
  | 'error';

export interface BoardPersistence {
  readonly status: BoardSaveStatus;
  readonly savedAt: Date | null;
  readonly errorMessage: string | null;
  /** Call from the canvas `onDirty`; schedules a debounced save. */
  markDirty: () => void;
  /** Save now if anything is pending. */
  flush: () => Promise<void>;
  /** 'reload' takes the other device's version; 'overwrite' saves ours on top of it. */
  resolveConflict: (choice: 'reload' | 'overwrite') => Promise<void>;
  /** The board on the canvas, once it has been loaded; null when signed out or still loading. */
  readonly boardId: string | null;
  /**
   * Another device saved `revision` and this device already holds everything
   * that save contained (see boardRealtime.ts). Saves continue from it, so
   * they do not report a conflict. Never moves backwards.
   */
  adoptRevision: (revision: number) => void;
}

interface Options {
  readonly client: BoardClient | null;
  readonly userId: string | null;
  readonly canvasRef: RefObject<InfiniteCanvasHandle | null>;
  /** Asked when both the guest canvas and the stored board have content, and before restoring a draft. */
  readonly confirmReplace: (message: string) => boolean;
  /** Local safety copy of unsaved edits; null where IndexedDB is unavailable. */
  readonly draftStore?: BoardDraftStore | null;
  /** Called after each successful save with the board's new revision. */
  readonly onSaved?: (revision: number) => void;
}

const SAVE_DELAY_MS = 1500;
/** How long to wait before retrying a save that met a stroke in progress. */
const INTERACTION_RETRY_MS = 400;
const DRAFT_DELAY_MS = 600;

/**
 * Keeps the signed-in user's board in sync with the server.
 *
 * Edits are saved 1.5 s after the last change and immediately when the page is
 * hidden. A scheduled save that meets a stroke still under the pen waits for
 * it, so saving never competes with writing. Every save carries the last seen
 * revision; when the server reports that another device moved past it,
 * nothing is overwritten and the caller is asked to choose. Unsaved edits
 * also leave a local draft (see boardDraft.ts) that a later visit can restore.
 */
export function useBoardPersistence({ client, userId, canvasRef, confirmReplace, draftStore = null, onSaved }: Options): BoardPersistence {
  const [status, setStatus] = useState<BoardSaveStatus>('off');
  const [boardId, setBoardId] = useState<string | null>(null);
  const onSavedRef = useRef(onSaved);
  onSavedRef.current = onSaved;
  // Read through a ref: a caller passing a new function each render must not
  // re-run the login effect (and reload the board) on every render.
  const confirmReplaceRef = useRef(confirmReplace);
  confirmReplaceRef.current = confirmReplace;
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const boardRef = useRef<BoardRef | null>(null);
  const dirtyRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const draftTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const savingRef = useRef<Promise<void> | null>(null);
  const userIdRef = useRef(userId);
  userIdRef.current = userId;
  const draftStoreRef = useRef(draftStore);
  draftStoreRef.current = draftStore;

  const clearTimer = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const writeDraft = useCallback(() => {
    const store = draftStoreRef.current;
    const board = boardRef.current;
    const owner = userIdRef.current;
    const handle = canvasRef.current;
    if (!store || !board || !owner || !handle || !dirtyRef.current) return;
    void store.write({ userId: owner, boardId: board.id, baseRevision: board.revision, snapshot: handle.getSnapshot(), savedAt: Date.now() });
  }, [canvasRef]);

  const scheduleDraft = useCallback(() => {
    if (!draftStoreRef.current) return;
    if (draftTimerRef.current !== null) clearTimeout(draftTimerRef.current);
    draftTimerRef.current = setTimeout(function tick() {
      // Copying the board mid-stroke would compete with the pen; wait for it.
      if (canvasRef.current?.isInteracting?.()) {
        draftTimerRef.current = setTimeout(tick, INTERACTION_RETRY_MS);
        return;
      }
      draftTimerRef.current = null;
      writeDraft();
    }, DRAFT_DELAY_MS);
  }, [canvasRef, writeDraft]);

  const save = useCallback(async (force = false) => {
    if (!client || !boardRef.current || !dirtyRef.current) return;
    if (savingRef.current) return savingRef.current;
    const handle = canvasRef.current;
    if (!handle) return;
    if (!force && handle.isInteracting?.()) {
      // A stroke is under the pen: try again shortly instead of snapshotting now.
      clearTimer();
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        void save();
      }, INTERACTION_RETRY_MS);
      return;
    }
    const board = boardRef.current;
    dirtyRef.current = false;
    setStatus('saving');
    const run = (async () => {
      try {
        const next = await saveBoard(client, board, handle.getSnapshot());
        // Edits made while the request was in flight stay pending.
        if (boardRef.current?.id === board.id) boardRef.current = next;
        onSavedRef.current?.(next.revision);
        setSavedAt(new Date());
        setErrorMessage(null);
        setStatus(dirtyRef.current ? 'dirty' : 'saved');
        const owner = userIdRef.current;
        if (!dirtyRef.current && owner) void draftStoreRef.current?.clear(owner);
      } catch (err) {
        dirtyRef.current = true;
        if (err instanceof BoardConflictError) {
          setStatus('conflict');
        } else {
          setErrorMessage(err instanceof Error ? err.message : String(err));
          setStatus('error');
        }
      } finally {
        savingRef.current = null;
      }
    })();
    savingRef.current = run;
    return run;
  }, [client, canvasRef]);

  const markDirty = useCallback(() => {
    if (!client || !boardRef.current) return;
    dirtyRef.current = true;
    setStatus(prev => (prev === 'conflict' ? prev : 'dirty'));
    clearTimer();
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      void save();
    }, SAVE_DELAY_MS);
    scheduleDraft();
  }, [client, save, scheduleDraft]);

  /** Save now, even mid-gesture: used when the page is about to go away. */
  const flush = useCallback(async () => {
    clearTimer();
    writeDraft();
    await save(true);
  }, [save, writeDraft]);

  // Login: fetch (or create) the board and put it on the canvas.
  useEffect(() => {
    boardRef.current = null;
    dirtyRef.current = false;
    clearTimer();
    setBoardId(null);
    if (!client || !userId) {
      setStatus('off');
      setSavedAt(null);
      return;
    }
    let cancelled = false;
    setStatus('loading');
    (async () => {
      try {
        const board = await loadOwnBoard(client, userId);
        if (cancelled) return;
        const handle = canvasRef.current;
        boardRef.current = { id: board.id, revision: board.revision };
        // Edits this device never got to the server come back first.
        const store = draftStoreRef.current;
        const draft = store ? await store.read(userId) : null;
        if (cancelled) return;
        const restore = draftRestoreKind(draft, board);
        if (draft && restore !== 'none') {
          if (handle && confirmReplaceRef.current(draftRestoreMessage(restore, draft.savedAt))) {
            handle.loadSnapshot(draft.snapshot);
            dirtyRef.current = true;
            setStatus('dirty');
            setBoardId(board.id);
            await save(true);
            return;
          }
          await store?.clear(userId);
        }
        const guestHasContent = (handle?.getSnapshot().shapes.length ?? 0) > 0;
        const storedHasContent = board.snapshot.shapes.length > 0;
        if (guestHasContent && (!storedHasContent || !confirmReplaceRef.current(
          '저장된 보드가 있습니다. 지금 화면의 내용을 버리고 저장된 보드를 불러올까요?\n"취소"를 누르면 지금 화면의 내용이 보드로 저장됩니다.',
        ))) {
          // Keep what is on screen and make it the first save.
          dirtyRef.current = true;
          setStatus('dirty');
          setBoardId(board.id);
          await save();
          return;
        }
        handle?.loadSnapshot(board.snapshot);
        setSavedAt(new Date());
        setErrorMessage(null);
        setStatus('saved');
        setBoardId(board.id);
      } catch (err) {
        if (cancelled) return;
        setErrorMessage(err instanceof Error ? err.message : String(err));
        setStatus('error');
      }
    })();
    return () => { cancelled = true; };
  }, [client, userId, canvasRef, save]);

  const resolveConflict = useCallback(async (choice: 'reload' | 'overwrite') => {
    if (!client || !userId || !boardRef.current) return;
    try {
      const latest = await loadOwnBoard(client, userId);
      boardRef.current = { id: latest.id, revision: latest.revision };
      if (choice === 'reload') {
        canvasRef.current?.loadSnapshot(latest.snapshot);
        // The local version was given up on purpose; do not offer it again.
        await draftStoreRef.current?.clear(userId);
        dirtyRef.current = false;
        setSavedAt(new Date());
        setStatus('saved');
        return;
      }
      dirtyRef.current = true;
      await save();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : String(err));
      setStatus('error');
    }
  }, [client, userId, canvasRef, save]);

  // Leaving or backgrounding the tab saves whatever is pending right away.
  useEffect(() => {
    const onHide = () => { if (document.visibilityState === 'hidden') void flush(); };
    window.addEventListener('pagehide', onHide);
    document.addEventListener('visibilitychange', onHide);
    return () => {
      window.removeEventListener('pagehide', onHide);
      document.removeEventListener('visibilitychange', onHide);
      clearTimer();
      if (draftTimerRef.current !== null) clearTimeout(draftTimerRef.current);
      draftTimerRef.current = null;
    };
  }, [flush]);

  const adoptRevision = useCallback((revision: number) => {
    const board = boardRef.current;
    if (!board || !Number.isInteger(revision) || revision <= board.revision) return;
    boardRef.current = { ...board, revision };
  }, []);

  return { status, savedAt, errorMessage, markDirty, flush, resolveConflict, boardId, adoptRevision };
}
