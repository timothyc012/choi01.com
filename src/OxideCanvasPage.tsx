import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Download, FolderOpen, ImagePlus, GitBranch, LoaderCircle, Save, TriangleAlert } from 'lucide-react';
import { AuthControls } from './canvas/AuthControls';
import { createOxideBoardClient, OxideBoardConflictError, type OxideBoardRow } from './canvas/oxideBoardClient';
import { useCanvasAuth } from './canvas/useCanvasAuth';
import { emptyOxideSnapshot, migrateCanvasV1, OxideMigrationError, parseOxideSnapshot } from './canvas/oxideSnapshot';
import { readCanvasAttachment } from './canvasAttachments';
import './oxide-canvas.css';
import './diagram/oxide-diagram.css';
import { DiagramComposer } from './diagram/DiagramComposer';
import { DiagramSourceDrawer } from './diagram/DiagramSourceDrawer';
import { rasterMermaid } from './diagram/rasterMermaid';

type HostedCanvas = {
  load(snapshot: unknown): void | Promise<void>;
  read(): unknown;
  onChange(callback: () => void): () => void;
  setMermaidHooks(render: (source: string) => Promise<string>, edit: (id: string, source: string) => void): void;
  addMermaid(source: string): Promise<void>;
  updateMermaid(id: string, source: string): Promise<void>;
  addImages(images: readonly { name: string; dataUrl: string; aspectRatio: number }[]): void | Promise<void>;
};
type SaveState = 'guest' | 'loading' | 'ready' | 'dirty' | 'saving' | 'saved' | 'conflict' | 'error';
type PendingMigration = { readonly snapshot: unknown; readonly warnings: readonly string[]; readonly original: unknown; readonly source: 'server' | 'file'; readonly legacyRevision?: number };
type BlockedMigration = { readonly original: unknown; readonly issues: readonly string[] };

function isEmpty(snapshot: unknown): boolean { return JSON.stringify(snapshot) === JSON.stringify(emptyOxideSnapshot()); }
function fileStamp(): string { const d = new Date(); const p = (n: number) => String(n).padStart(2, '0'); return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`; }
function downloadJson(value: unknown, name: string) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a'); link.href = url; link.download = name; link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}
function sameOwner(left: string | null | undefined, right: string | null | undefined): boolean {
  return !!left && !!right && left.trim().toLowerCase() === right.trim().toLowerCase();
}

/** Public host for the same-origin Oxide editor. It owns browser/file I/O; the iframe owns whiteboard editing. */
export function OxideCanvasPage() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const apiRef = useRef<HostedCanvas | null>(null);
  const boardRef = useRef<Pick<OxideBoardRow, 'id' | 'revision'> | null>(null);
  const dirtyRef = useRef(false);
  const guestDirtyRef = useRef(false);
  const changeVersionRef = useRef(0);
  const ownerIdRef = useRef<string | null>(null);
  const ownerGenerationRef = useRef(0);
  const legacyRevisionRef = useRef<number | undefined>(undefined);
  const canvasGenerationRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const savingRef = useRef<Promise<void> | null>(null);
  const saveRef = useRef<() => Promise<void>>(async () => {});
  const ignoreChangesRef = useRef(false);
  const unsubscribeRef = useRef<(() => void) | null>(null);
  const loadToken = useRef(0);
  const importRef = useRef<HTMLInputElement>(null);
  const attachmentRef = useRef<HTMLInputElement>(null);
  const auth = useCanvasAuth();
  const ownerId = auth.user?.id ?? null;
  // The iframe listener is registered once. Refs keep it tied to the current
  // identity instead of the identity that happened to exist on frame load.
  ownerIdRef.current = ownerId;
  const clientRef = useRef(createOxideBoardClient(fetch, () => ownerIdRef.current));
  const [composerOpen, setComposerOpen] = useState(false);
  const [diagramEdit, setDiagramEdit] = useState<{id: string; source: string; generation: number} | null>(null);
  const [surfaceReady, setSurfaceReady] = useState(false);
  const [surfaceError, setSurfaceError] = useState<string | null>(null);
  const [state, setState] = useState<SaveState>('guest');
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [recoverableError, setRecoverableError] = useState(false);
  const [pendingMigration, setPendingMigration] = useState<PendingMigration | null>(null);
  const [blockedMigration, setBlockedMigration] = useState<BlockedMigration | null>(null);
  const [attachmentBusy, setAttachmentBusy] = useState(false);
  const [importBusy, setImportBusy] = useState(false);
  const [guestDirty, setGuestDirty] = useState(false);
  // Becomes the active identity only after its native/legacy state has been
  // read. This closes the small post-/api/me, pre-effect editing window.
  const [hydratedOwnerId, setHydratedOwnerId] = useState<string | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);

  const clearTimer = useCallback(() => { if (timerRef.current !== null) window.clearTimeout(timerRef.current); timerRef.current = null; }, []);
  const read = useCallback(() => apiRef.current?.read(), []);
  const load = useCallback(async (snapshot: unknown) => {
    const api = apiRef.current; if (!api) return;
    // Any asynchronous file/PDF result captured before this replacement is stale.
    canvasGenerationRef.current += 1;
    setComposerOpen(false); setDiagramEdit(null);
    ignoreChangesRef.current = true;
    try { await api.load(parseOxideSnapshot(snapshot)); }
    finally { queueMicrotask(() => { ignoreChangesRef.current = false; }); }
  }, []);

  const save = useCallback(async () => {
    const api = apiRef.current;
    const ownerAtStart = ownerIdRef.current;
    if (!api || !dirtyRef.current || !ownerAtStart) return;
    if (savingRef.current) return savingRef.current;
    const snapshot = api.read();
    const generationAtStart = ownerGenerationRef.current;
    const versionAtStart = changeVersionRef.current;
    const boardAtStart = boardRef.current;
    const legacyRevision = legacyRevisionRef.current;
    dirtyRef.current = false; setState('saving');
    let completed = false;
    const run = (async () => {
      try {
        const board = boardAtStart ? await clientRef.current.update(boardAtStart.id, boardAtStart.revision, snapshot) : await clientRef.current.create(snapshot, legacyRevision);
        if (ownerIdRef.current !== ownerAtStart || ownerGenerationRef.current !== generationAtStart) return;
        boardRef.current = board; legacyRevisionRef.current = undefined; completed = true;
        setHydratedOwnerId(ownerAtStart);
        dirtyRef.current = changeVersionRef.current !== versionAtStart;
        setSavedAt(new Date()); setError(null); setRecoverableError(false); setState(dirtyRef.current ? 'dirty' : 'saved');
      } catch (cause) {
        if (ownerIdRef.current !== ownerAtStart || ownerGenerationRef.current !== generationAtStart) return;
        dirtyRef.current = true;
        if (cause instanceof OxideBoardConflictError) setState('conflict');
        else { setError(cause instanceof Error ? cause.message : String(cause)); setRecoverableError(true); setState('error'); }
      } finally {
        savingRef.current = null;
        // An edit made during this request has a newer version. Queue exactly
        // one follow-up save; failures and conflicts deliberately do not loop.
        if (completed && dirtyRef.current && ownerIdRef.current === ownerAtStart && ownerGenerationRef.current === generationAtStart) {
          timerRef.current = window.setTimeout(() => { timerRef.current = null; void saveRef.current(); }, 0);
        }
      }
    })();
    savingRef.current = run; return run;
  }, []);
  saveRef.current = save;

  const markDirty = useCallback(() => {
    if (ignoreChangesRef.current) return;
    changeVersionRef.current += 1;
    if (!ownerIdRef.current) { guestDirtyRef.current = true; setGuestDirty(true); setState('guest'); return; }
    dirtyRef.current = true; setState(previous => previous === 'conflict' ? previous : 'dirty'); clearTimer();
    timerRef.current = window.setTimeout(() => { timerRef.current = null; void saveRef.current(); }, 1500);
  }, [clearTimer]);
  const flush = useCallback(async () => {
    clearTimer(); await saveRef.current();
    // A change that arrived during the in-flight request must be flushed too.
    if (dirtyRef.current && ownerIdRef.current) await saveRef.current();
  }, [clearTimer]);

  const bindSurface = useCallback(() => {
    unsubscribeRef.current?.(); unsubscribeRef.current = null;
    const started = Date.now();
    const attempt = () => {
      const candidate = iframeRef.current?.contentWindow?.OxideHostedCanvas as HostedCanvas | undefined;
      if (candidate && typeof candidate.load === 'function' && typeof candidate.read === 'function' && typeof candidate.onChange === 'function') {
        candidate.setMermaidHooks(rasterMermaid, (id, source) => setDiagramEdit({id, source, generation: canvasGenerationRef.current}));
        apiRef.current = candidate; unsubscribeRef.current = candidate.onChange(markDirty); setSurfaceReady(true); setSurfaceError(null); return;
      }
      if (Date.now() - started > 5000) { setSurfaceError('화이트보드 도구를 시작하지 못했습니다. 새로고침 후 다시 시도해 주세요.'); return; }
      window.setTimeout(attempt, 30);
    };
    attempt();
  }, [markDirty]);

  // Each identity gets a new reference/token. Old async responses cannot load or save into a new owner session.
  useEffect(() => {
    if (!surfaceReady) return;
    const token = ++loadToken.current;
    const generation = ++ownerGenerationRef.current;
    boardRef.current = null; dirtyRef.current = false; legacyRevisionRef.current = undefined; clearTimer(); setError(null); setRecoverableError(false); setSavedAt(null); setPendingMigration(null); setBlockedMigration(null); setHydratedOwnerId(null);
    // Never leave a prior account's pixels visible while the next owner's
    // request is in flight or has failed.
    void load(emptyOxideSnapshot());
    if (!auth.configured || !ownerId) { setState('guest'); return; }
    setState('loading');
    (async () => {
      try {
        const native = await clientRef.current.get(); if (token !== loadToken.current || generation !== ownerGenerationRef.current) return;
        if (native) { boardRef.current = { id: native.id, revision: native.revision }; await load(native.snapshot); if (token !== loadToken.current || generation !== ownerGenerationRef.current) return; setHydratedOwnerId(ownerId); setState('saved'); setSavedAt(new Date()); return; }
        const legacy = await clientRef.current.getLegacy(); if (token !== loadToken.current || generation !== ownerGenerationRef.current) return;
        if (legacy && !sameOwner(legacy.owner_id, ownerId)) throw new Error('현재 로그인 계정과 일치하지 않는 이전 보드를 받았습니다. 다시 로그인해 주세요.');
        if (!legacy) { await load(emptyOxideSnapshot()); setHydratedOwnerId(ownerId); setState('ready'); return; }
        try {
          const migrated = migrateCanvasV1(legacy.snapshot);
          setPendingMigration({ ...migrated, original: legacy.snapshot, source: 'server', legacyRevision: legacy.revision }); setState('ready');
        } catch (cause) {
          if (!(cause instanceof OxideMigrationError)) throw cause;
          setBlockedMigration({ original: legacy.snapshot, issues: cause.issues }); setState('ready');
        }
      } catch (cause) {
        if (token !== loadToken.current || generation !== ownerGenerationRef.current) return;
        setError(cause instanceof Error ? cause.message : String(cause)); setRecoverableError(false); setState('error');
      }
    })();
  }, [auth.configured, clearTimer, load, loadAttempt, ownerId, surfaceReady]);

  useEffect(() => () => { clearTimer(); unsubscribeRef.current?.(); }, [clearTimer]);
  useEffect(() => {
    const onHide = () => { if (document.visibilityState === 'hidden') void flush(); };
    window.addEventListener('pagehide', onHide); document.addEventListener('visibilitychange', onHide);
    return () => { window.removeEventListener('pagehide', onHide); document.removeEventListener('visibilitychange', onHide); };
  }, [flush]);
  useEffect(() => {
    const beforeUnload = (event: BeforeUnloadEvent) => { if (guestDirtyRef.current || dirtyRef.current || state === 'saving' || state === 'conflict' || (state === 'error' && !recoverableError)) { event.preventDefault(); event.returnValue = ''; } };
    window.addEventListener('beforeunload', beforeUnload); return () => window.removeEventListener('beforeunload', beforeUnload);
  }, [recoverableError, state]);

  const acceptMigration = useCallback(async () => {
    if (!pendingMigration) return;
    const generationAtStart = ownerGenerationRef.current;
    await load(pendingMigration.snapshot); setPendingMigration(null);
    if (generationAtStart !== ownerGenerationRef.current) return;
    if (pendingMigration.source === 'server' && ownerIdRef.current) {
      // Keep this guard through every failed retry of the first native POST.
      legacyRevisionRef.current = pendingMigration.legacyRevision;
      changeVersionRef.current += 1; dirtyRef.current = true; await flush();
    } else markDirty();
  }, [flush, load, markDirty, pendingMigration]);

  const handleOpen = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0]; event.currentTarget.value = ''; if (!file) return;
    const ownerAtStart = ownerIdRef.current, generationAtStart = ownerGenerationRef.current, canvasAtStart = canvasGenerationRef.current;
    setImportBusy(true);
    try {
      const original = JSON.parse(await file.text());
      if (ownerAtStart !== ownerIdRef.current || generationAtStart !== ownerGenerationRef.current || canvasAtStart !== canvasGenerationRef.current) return;
      try {
        const native = parseOxideSnapshot(original);
        if (!isEmpty(read()) && !window.confirm('현재 보드는 불러온 파일로 교체됩니다. 계속할까요?')) return;
        await load(native); markDirty();
      } catch {
        try {
          const migrated = migrateCanvasV1(original);
          if (!isEmpty(read()) && !window.confirm('현재 보드는 불러온 파일로 교체됩니다. 계속할까요?')) return;
          setPendingMigration({ ...migrated, original, source: 'file' });
        } catch (cause) {
          if (!(cause instanceof OxideMigrationError)) throw cause;
          setBlockedMigration({ original, issues: cause.issues });
        }
      }
    } catch (cause) { window.alert(`파일을 불러오지 못했습니다.\n${cause instanceof Error ? cause.message : String(cause)}`); }
    finally { setImportBusy(false); }
  }, [load, markDirty, read]);

  const attach = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0]; event.currentTarget.value = ''; if (!file || !apiRef.current) return;
    const ownerAtStart = ownerIdRef.current, generationAtStart = ownerGenerationRef.current, canvasAtStart = canvasGenerationRef.current;
    setAttachmentBusy(true); setError(null);
    try {
      const attachments = await readCanvasAttachment(file);
      if (ownerAtStart !== ownerIdRef.current || generationAtStart !== ownerGenerationRef.current || canvasAtStart !== canvasGenerationRef.current) {
        setError('계정 또는 보드가 바뀌어 첨부를 취소했습니다.'); return;
      }
      await apiRef.current.addImages(attachments.map(item => ({ name: item.fileName, dataUrl: item.src, aspectRatio: item.w / item.h })));
      if (canvasAtStart !== canvasGenerationRef.current) return;
      markDirty();
    } catch (cause) { setError(cause instanceof Error ? cause.message : '파일을 읽지 못했습니다.'); setRecoverableError(true); setState('error'); }
    finally { setAttachmentBusy(false); }
  }, [markDirty]);

  const resolveConflict = useCallback(async (choice: 'reload' | 'overwrite') => {
    try {
      const ownerAtStart = ownerIdRef.current, generationAtStart = ownerGenerationRef.current, versionAtStart = changeVersionRef.current;
      const current = await clientRef.current.get();
      if (ownerAtStart !== ownerIdRef.current || generationAtStart !== ownerGenerationRef.current) return;
      if (!current) {
        if (legacyRevisionRef.current !== undefined) {
          // A guarded first migration lost its legacy race. Keep the local
          // snapshot on screen; the dialog offers an explicit file download
          // before the user chooses to inspect the new legacy version.
          setError('구형 보드가 마이그레이션 승인 뒤 변경되었습니다. 현재 작업은 그대로 유지됩니다. 먼저 파일로 저장한 뒤 최신 구형 보드를 다시 확인해 주세요.');
          setState('conflict');
          return;
        }
        throw new Error('저장된 보드를 찾지 못했습니다. 다시 로그인해 주세요.');
      }
      if (choice === 'reload') {
        boardRef.current = { id: current.id, revision: current.revision };
        if (changeVersionRef.current !== versionAtStart) { dirtyRef.current = true; setState('dirty'); return; }
        dirtyRef.current = false; await load(current.snapshot); setState('saved'); setSavedAt(new Date()); return;
      }
      const ours = read(); if (!ours) return;
      const saved = await clientRef.current.update(current.id, current.revision, ours);
      if (ownerAtStart !== ownerIdRef.current || generationAtStart !== ownerGenerationRef.current) return;
      boardRef.current = saved; dirtyRef.current = changeVersionRef.current !== versionAtStart; setState(dirtyRef.current ? 'dirty' : 'saved'); setSavedAt(new Date());
      if (dirtyRef.current) window.setTimeout(() => void saveRef.current(), 0);
    } catch (cause) {
      dirtyRef.current = true;
      if (cause instanceof OxideBoardConflictError) setState('conflict'); else { setError(cause instanceof Error ? cause.message : String(cause)); setRecoverableError(true); setState('error'); }
    }
  }, [load, read]);

  const reloadChangedLegacy = useCallback(async () => {
    if (!window.confirm('현재 화면의 작업을 먼저 파일로 저장했는지 확인해 주세요. 최신 구형 보드를 다시 확인할까요?')) return;
    const ownerAtStart = ownerIdRef.current, generationAtStart = ownerGenerationRef.current;
    let original: unknown;
    try {
      const legacy = await clientRef.current.getLegacy();
      if (ownerAtStart !== ownerIdRef.current || generationAtStart !== ownerGenerationRef.current) return;
      if (!legacy) throw new Error('구형 보드를 찾지 못했습니다.');
      if (!sameOwner(legacy.owner_id, ownerAtStart)) throw new Error('현재 로그인 계정과 일치하지 않는 이전 보드를 받았습니다. 다시 로그인해 주세요.');
      original = legacy.snapshot;
      const migrated = migrateCanvasV1(legacy.snapshot);
      dirtyRef.current = false; legacyRevisionRef.current = undefined; boardRef.current = null;
      await load(emptyOxideSnapshot());
      setError(null); setPendingMigration({ ...migrated, original: legacy.snapshot, source: 'server', legacyRevision: legacy.revision }); setState('ready');
    } catch (cause) {
      if (cause instanceof OxideMigrationError && original) { setBlockedMigration({ original, issues: cause.issues }); setState('ready'); }
      else { setError(cause instanceof Error ? cause.message : String(cause)); setRecoverableError(false); }
    }
  }, [load, read]);

  const statusText = state === 'guest' ? (guestDirty ? '게스트 · 닫기 전 파일로 저장' : '게스트 · 이 탭에서만 유지') : state === 'loading' ? '불러오는 중…' : state === 'ready' ? '저장할 준비됨' : state === 'dirty' ? '변경됨 · 저장 대기' : state === 'saving' ? '저장 중…' : state === 'saved' ? `저장됨${savedAt ? ` · ${savedAt.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}` : ''}` : state === 'conflict' ? '다른 기기와 충돌' : '저장 실패';
  const editingLocked = auth.loading || (ownerId !== null && hydratedOwnerId !== ownerId) || state === 'loading' || state === 'conflict' || (state === 'error' && !recoverableError) || pendingMigration !== null || blockedMigration !== null || attachmentBusy || importBusy;
  const downloadCurrent = () => {
    const snapshot = read(); if (!snapshot) return;
    downloadJson(snapshot, `choi01-oxide-${fileStamp()}.json`);
    if (!ownerIdRef.current) { guestDirtyRef.current = false; setGuestDirty(false); }
  };
  const canExportRecovery = surfaceReady && (state === 'error' || state === 'conflict');
  const retry = () => {
    setError(null);
    if (ownerId && hydratedOwnerId !== ownerId) { setLoadAttempt(attempt => attempt + 1); return; }
    if (ownerId && dirtyRef.current) { setState('dirty'); void flush(); }
    else if (ownerId) { setRecoverableError(false); setState('saved'); }
    else { setRecoverableError(false); setState('guest'); }
  };
  const dismissBlockedMigration = () => {
    setBlockedMigration(null);
    setError('이전 보드는 Oxide에서 안전하게 열 수 없습니다. 기존 캔버스를 이용하거나 원본 파일을 보관해 주세요.'); setRecoverableError(false);
    setState('error');
  };
  // The editor lives in a same-origin iframe, so its focused document does
  // not bubble shortcuts to the host. Bind both documents and keep the old
  // canvas contract: Ctrl/⌘+S downloads JSON, Ctrl/⌘+O opens JSON.
  useEffect(() => {
    if (!surfaceReady) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.isComposing || event.keyCode === 229 || editingLocked || pendingMigration || blockedMigration) return;
      if (!(event.metaKey || event.ctrlKey)) return;
      const key = event.key.toLowerCase();
      if (key === 's') {
        event.preventDefault();
        downloadCurrent();
      } else if (key === 'o') {
        event.preventDefault();
        importRef.current?.click();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const frameWindow = iframeRef.current?.contentWindow;
    frameWindow?.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      frameWindow?.removeEventListener('keydown', onKeyDown);
    };
  }, [blockedMigration, downloadCurrent, editingLocked, pendingMigration, surfaceReady]);
  return <main className="oxide-host">
    <header className="oxide-host__bar"><a href="/" className="oxide-host__home" title="Choi01 Lab 홈으로"><ArrowLeft size={18} /><span>Choi01 Lab</span></a><a className="oxide-host__classic" href="/canvas-notes/" title="문서별 Page와 캔버스">Page 노트</a><a className="oxide-host__classic" href="/canvas-classic/" title="기존 캔버스 및 이전 JSON 파일 열기">기존 캔버스</a><div className="oxide-host__title"><strong>Oxide 캔버스</strong><span className={`oxide-host__status is-${state}`} role="status" aria-live="polite">{statusText}</span></div><div className="oxide-host__actions">
      <AuthControls auth={auth} persistence={{
        flush: async () => { await flush(); if (dirtyRef.current) throw new Error('현재 변경을 안전하게 저장하지 못했습니다. 오류를 해결하거나 파일로 저장해 주세요.'); },
        beforeSignIn: () => {
          if (!guestDirtyRef.current) return true;
          window.alert('게스트 작업은 로그인한 계정으로 자동 전송되지 않습니다. 먼저 파일로 저장한 뒤 로그인해 주세요.');
          return false;
        },
      }} />
      <input ref={importRef} className="oxide-host__hidden" type="file" accept=".json,application/json" onChange={handleOpen} /><button type="button" disabled={editingLocked} onClick={() => importRef.current?.click()}><FolderOpen size={17} />파일 열기</button>
      <button type="button" onClick={downloadCurrent} disabled={!surfaceReady || (editingLocked && !canExportRecovery)}><Download size={17} />파일로 저장</button>
      <button type="button" disabled={!surfaceReady || editingLocked} onClick={() => setComposerOpen(true)}><GitBranch size={17} />다이어그램</button>
      <input ref={attachmentRef} className="oxide-host__hidden" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" onChange={attach} /><button type="button" onClick={() => attachmentRef.current?.click()} disabled={!surfaceReady || attachmentBusy || editingLocked}>{attachmentBusy ? <LoaderCircle className="spin" size={17} /> : <ImagePlus size={17} />}첨부</button>
      {auth.user && <button type="button" className="oxide-host__save" disabled={state === 'saving' || editingLocked} onClick={() => void flush()}><Save size={17} />저장</button>}
    </div></header>
    {auth.notice && <div className="oxide-host__notice" role="alert">{auth.notice}</div>}
    {surfaceError && <div className="oxide-host__overlay" role="alert"><TriangleAlert /><p>{surfaceError}</p></div>}
    <iframe ref={iframeRef} className="oxide-host__frame" src="/oxide-editor/index.html" title="Oxide infinite canvas" onLoad={bindSurface} />
    <DiagramComposer open={composerOpen && !editingLocked} onClose={() => setComposerOpen(false)} onCreate={source => { void apiRef.current?.addMermaid(source).catch(cause => setError(String(cause))); }} />
    {diagramEdit && !editingLocked && <DiagramSourceDrawer source={diagramEdit.source} onClose={() => setDiagramEdit(null)} onChange={source => { if (diagramEdit.generation !== canvasGenerationRef.current) return; setDiagramEdit({...diagramEdit, source}); void apiRef.current?.updateMermaid(diagramEdit.id, source).catch(cause => setError(String(cause))); }} />}
    {editingLocked && !surfaceError && <div className="oxide-host__input-lock" aria-live="polite">{auth.loading || state === 'loading' ? '보드를 확인하는 중…' : state === 'error' ? '보드를 안전하게 불러오지 못했습니다. 다시 시도하거나 기존 캔버스를 이용해 주세요.' : state === 'conflict' ? '저장 충돌을 해결하는 중…' : attachmentBusy ? '첨부 파일을 처리하는 중…' : importBusy ? '작업 파일을 여는 중…' : '마이그레이션 결정을 기다리는 중…'}</div>}
    {error && <aside className="oxide-host__error" role="alert"><span>{error}</span><button type="button" onClick={downloadCurrent} disabled={!surfaceReady}><Download size={16} />현재 작업 저장</button><button type="button" onClick={retry}>다시 시도</button></aside>}
    {state === 'conflict' && <div className="oxide-host__modal" role="alertdialog" aria-label="저장 충돌"><section><h2>다른 기기에서 저장된 내용이 있습니다</h2><p>현재 화면의 변경은 유지됩니다. 어느 버전을 사용할지 선택해 주세요.</p><div>{legacyRevisionRef.current !== undefined && !boardRef.current ? <><button type="button" onClick={downloadCurrent}>현재 작업 파일로 저장</button><button type="button" onClick={() => void reloadChangedLegacy()}>최신 구형 보드 다시 확인</button></> : <><button type="button" onClick={downloadCurrent}>현재 작업 파일로 저장</button><button type="button" onClick={() => void resolveConflict('reload')}>다른 기기 내용 불러오기</button><button type="button" className="oxide-host__save" onClick={() => void resolveConflict('overwrite')}>내 내용으로 덮어쓰기</button></>}</div></section></div>}
    {pendingMigration && <div className="oxide-host__modal" role="dialog" aria-label="구형 보드 가져오기"><section><h2>구형 캔버스 파일입니다</h2><p>원본은 보존됩니다. Oxide에서 지원되는 요소만 새 보드로 복사합니다.</p>{pendingMigration.warnings.length > 0 && <ul>{pendingMigration.warnings.map((warning, index) => <li key={`${index}-${warning}`}>{warning}</li>)}</ul>}<div><button type="button" onClick={() => downloadJson(pendingMigration.original, `choi01-classic-original-${fileStamp()}.json`)}>원본 다운로드</button><a href="/canvas-classic/" target="_blank" rel="noreferrer">기존 캔버스에서 열기</a><button type="button" className="oxide-host__save" onClick={() => void acceptMigration()}>Oxide로 가져오기</button></div></section></div>}
    {blockedMigration && <div className="oxide-host__modal" role="alertdialog" aria-label="구형 보드 호환 불가"><section><h2>이 보드는 Oxide로 안전하게 옮길 수 없습니다</h2><p>지원하지 않는 요소를 임의로 바꾸지 않았습니다. 원본 파일을 보관하거나 기존 캔버스에서 계속 열어 주세요.</p><ul>{blockedMigration.issues.map((issue, index) => <li key={`${index}-${issue}`}>{issue}</li>)}</ul><div><button type="button" onClick={() => downloadJson(blockedMigration.original, `choi01-classic-original-${fileStamp()}.json`)}>원본 다운로드</button><a href="/canvas-classic/" target="_blank" rel="noreferrer">기존 캔버스에서 열기</a><button type="button" onClick={dismissBlockedMigration}>닫기</button></div></section></div>}
  </main>;
}

declare global { interface Window { OxideHostedCanvas?: HostedCanvas; } }
