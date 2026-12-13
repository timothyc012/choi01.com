import { PageBlockEditor } from './PageBlockEditor';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useCanvasAuth } from './canvas/useCanvasAuth';
import { AuthControls } from './canvas/AuthControls';
import { emptyOxideSnapshot, parseOxideSnapshot } from './canvas/oxideSnapshot';
import { downloadOxideAssets, uploadOxideAssets } from './canvas/oxideAssets';
import { rasterMermaid } from './diagram/rasterMermaid';
import './page-notes.css';

type Canvas = { load(value: unknown): void | Promise<void>; read(): unknown; onChange(fn: () => void): () => void; setMermaidHooks(render: (source: string) => Promise<string>, edit: (id: string, source: string) => void): void };
type Summary = { id: string; title: string; revision: number; updatedAt: string };
type Document = Summary & { body: string; snapshot: unknown };
type Status = 'loading' | 'saved' | 'dirty' | 'saving' | 'error' | 'conflict';

function download(value: unknown) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(value, null, 2)], {type: 'application/json'}));
  const link = document.createElement('a'); link.href = url; link.download = 'page-notes-recovery.json'; link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

export function PageNotes() {
  const auth = useCanvasAuth('notes');
  const owner = auth.user?.id ?? null;
  const ownerRef = useRef(owner); ownerRef.current = owner;
  const iframe = useRef<HTMLIFrameElement>(null);
  const canvas = useRef<Canvas | null>(null);
  const unsubscribe = useRef<(() => void) | null>(null);
  const current = useRef<Document | null>(null);
  const currentOwner = useRef<string | null>(null);
  const version = useRef(0);
  const dirty = useRef(false);
  const ignore = useRef(false);
  const pending = useRef<Promise<void> | null>(null);
  const timer = useRef<number | null>(null);
  const mounted = useRef(true);
  const generation = useRef(0);
  const cache = useRef(new Map<string, number>());
  const [docs, setDocs] = useState<Summary[]>([]);
  const [doc, setDoc] = useState<Document | null>(null);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<'page' | 'edgeless'>(() => new URLSearchParams(window.location.search).get('mode') === 'edgeless' ? 'edgeless' : 'page');
  const [status, setStatus] = useState<Status>('loading');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [listOpen, setListOpen] = useState(true);

  const operation = useCallback((expected: string | null) => async (path: string, init?: RequestInit) => {
    if (!expected || ownerRef.current !== expected) throw new Error('로그인이 만료되었거나 로그인 계정이 변경되었습니다.');
    const headers = new Headers(init?.headers); headers.set('X-Oxide-Expected-Owner', expected); headers.set('X-Oxide-Asset-Refs', '1');
    const response = await fetch(path, {...init, headers, credentials: 'same-origin'});
    if (ownerRef.current !== expected) throw new Error('로그인 계정이 변경되었습니다.');
    return response;
  }, []);
  const checked = useCallback(async (response: Response) => {
    if (response.status === 409) throw new Error('CONFLICT');
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) throw new Error('로그인이 만료되었거나 접근 권한이 없습니다. 현재 작업을 파일로 저장해 주세요.');
      const body = await response.json().catch(() => ({})) as {error?: string};
      throw new Error(body.error || `요청에 실패했습니다 (${response.status}).`);
    }
    return response;
  }, []);
  const getDoc = useCallback(async (id: string, expected: string | null) => {
    const call = operation(expected);
    const response = await checked(await call(`/api/page-documents/${encodeURIComponent(id)}`));
    const row = await response.json() as Document;
    row.snapshot = parseOxideSnapshot(await downloadOxideAssets(row.snapshot, call, cache.current, expected || ''));
    if (ownerRef.current !== expected) throw new Error('로그인 계정이 변경되었습니다.');
    return row;
  }, [operation, checked]);
  const refresh = useCallback(async (expected: string | null = ownerRef.current) => {
    const call = operation(expected);
    const response = await checked(await call('/api/page-documents'));
    const result = await response.json() as {documents: Summary[]}; if (ownerRef.current !== expected) throw new Error('로그인 계정이 변경되었습니다.'); setDocs(result.documents);
  }, [operation, checked]);
  const clearTimer = () => { if (timer.current !== null) window.clearTimeout(timer.current); timer.current = null; };
  const saveRef = useRef<() => Promise<void>>(async () => {});
  const save = useCallback(async () => {
    clearTimer();
    if (pending.current) { await pending.current; if (dirty.current) return saveRef.current(); return; }
    const record = current.current;
    if (!record || !dirty.current) return;
    const startedVersion = version.current; const startedGeneration = generation.current; const startedOwner = ownerRef.current;
    if (!startedOwner || currentOwner.current !== startedOwner || ownerRef.current !== startedOwner) throw new Error('로그인 계정이 변경되었습니다.');
    const draft = {...record, snapshot: canvas.current?.read() ?? record.snapshot};
    const call = operation(startedOwner);
    setStatus('saving');
    const task = (async () => {
      try {
        const snapshot = await uploadOxideAssets(draft.snapshot, call, cache.current, startedOwner || '');
        const response = await checked(await call(`/api/page-documents/${encodeURIComponent(draft.id)}`, {method:'PUT', headers:{'content-type':'application/json'}, body:JSON.stringify({expectedRevision:draft.revision, title:draft.title, body:draft.body, snapshot})}));
        const saved = await response.json() as {id: string; revision: number};
        if (startedGeneration !== generation.current || startedOwner !== ownerRef.current || current.current?.id !== draft.id) return;
        current.current = {...current.current, revision:saved.revision};
        setDoc(current.current); dirty.current = version.current !== startedVersion;
        setStatus(dirty.current ? 'dirty' : 'saved'); setMessage('');
        setDocs(items => items.map(item => item.id === draft.id ? {...item, title: draft.title, revision:saved.revision} : item));
      } catch (error) {
        if (startedGeneration !== generation.current) throw error;
        dirty.current = true;
        const text = error instanceof Error ? error.message : String(error);
        setStatus(text === 'CONFLICT' ? 'conflict' : 'error');
        setMessage(text === 'CONFLICT' ? '다른 기기에서 먼저 저장했습니다. 현재 작업을 파일로 저장한 후 최신 내용을 다시 열어 주세요.' : text);
        throw error;
      }
    })();
    pending.current = task;
    try { await task; } finally { pending.current = null; }
    if (dirty.current) await saveRef.current();
  }, [operation, checked]);
  saveRef.current = save;
  const changed = useCallback(() => {
    if (ignore.current || !current.current) return;
    version.current++; dirty.current = true; setStatus(previous => previous === 'conflict' ? previous : 'dirty'); clearTimer();
    timer.current = window.setTimeout(() => { void saveRef.current().catch(() => {}); }, 1500);
  }, []);
  const bind = useCallback(() => {
    const start = Date.now();
    const attempt = () => {
      const api = iframe.current?.contentWindow?.OxideHostedCanvas as Canvas | undefined;
      if (api && typeof api.load === 'function' && typeof api.read === 'function' && typeof api.onChange === 'function') {
        canvas.current = api; api.setMermaidHooks(rasterMermaid, () => {}); unsubscribe.current?.(); unsubscribe.current = api.onChange(changed); setReady(true);
      } else if (Date.now() - start < 5000 && mounted.current) window.setTimeout(attempt, 30);
      else if (mounted.current) setMessage('캔버스를 시작하지 못했습니다. 새로고침해 주세요.');
    }; attempt();
  }, [changed]);
  const load = useCallback(async (row: Document, expected: string | null, token: number) => {
    if (!expected || ownerRef.current !== expected || generation.current !== token) throw new Error('로그인 계정이 변경되었습니다.');
    if (!canvas.current) throw new Error('캔버스를 시작하는 중입니다.');
    ignore.current = true;
    try { await canvas.current.load(parseOxideSnapshot(row.snapshot)); } finally { queueMicrotask(() => {ignore.current = false;}); }
    if (ownerRef.current !== expected || generation.current !== token) throw new Error('로그인 계정이 변경되었습니다.');
    currentOwner.current = expected; current.current = row; setDoc(row); dirty.current = false; version.current++; setStatus('saved'); setMessage('');
    const url = new URL(window.location.href); url.searchParams.set('doc', row.id); window.history.replaceState(null, '', url);
  }, []);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; clearTimer(); unsubscribe.current?.(); };
  }, []);
  useEffect(() => {
    generation.current++; current.current = null; currentOwner.current = null; setDoc(null); setDocs([]); dirty.current = false; clearTimer();
    if (!owner || !ready) return;
    let active = true; setStatus('loading');
    const token = generation.current;
    const id = new URLSearchParams(window.location.search).get('doc');
    void (async () => {
      await refresh(owner);
      if (!active || token !== generation.current) return;
      if (id && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
        const row = await getDoc(id, owner);
        if (!active || token !== generation.current) return;
        await load(row, owner, token); setListOpen(false);
      } else setStatus('saved');
    })().catch(error => {if (active && token === generation.current) {setStatus('error'); setMessage(String(error));}});
    return () => { active = false; };
  }, [owner, ready, refresh, getDoc, load]);
  useEffect(() => {
    const before = (event: BeforeUnloadEvent) => { if (dirty.current || pending.current) {event.preventDefault(); event.returnValue = ''; } };
    const hide = () => {if (document.visibilityState === 'hidden') void saveRef.current().catch(() => {});};
    window.addEventListener('beforeunload', before); document.addEventListener('visibilitychange', hide);
    return () => {window.removeEventListener('beforeunload', before); document.removeEventListener('visibilitychange', hide);};
  }, []);
  const navigate = async (action: () => Promise<void>) => {
    if (busy || status === 'conflict') return;
    const expected = ownerRef.current, token = generation.current;
    setBusy(true);
    try { await saveRef.current(); if (!expected || ownerRef.current !== expected || generation.current !== token) throw new Error('로그인 계정이 변경되었습니다.'); await action(); }
    catch (error) { if (error instanceof Error && error.message !== 'CONFLICT') {setMessage(error.message); setStatus('error');} }
    finally {setBusy(false);}
  };
  const open = (id: string) => void navigate(async () => { const expected = ownerRef.current, token = generation.current; const row = await getDoc(id, expected); await load(row, expected, token); setListOpen(false); });
  const create = () => void navigate(async () => {
    const expected = ownerRef.current, token = generation.current; const call = operation(expected);
    const response = await checked(await call('/api/page-documents', {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({title:'제목 없음',body:'',snapshot:emptyOxideSnapshot()})}));
    const row = await response.json() as Document; await load(row, expected, token); await refresh(expected); setListOpen(false);
  });
  const remove = () => {
    const selected = current.current;
    if (!selected || !window.confirm(`“${selected.title.trim() || '제목 없음'}” 문서를 삭제할까요? 본문과 Edgeless 캔버스가 함께 삭제되며 되돌릴 수 없습니다.`)) return;
    void navigate(async () => {
      const record = current.current;
      const expected = ownerRef.current;
      if (record?.id !== selected.id || currentOwner.current !== expected) return;
      const response = await operation(expected)(`/api/page-documents/${encodeURIComponent(record.id)}`, {
        method: 'DELETE',
        headers: {'If-Match': `"${record.revision}"`},
      });
      if (response.status === 409) {
        setStatus('conflict');
        setMessage('다른 기기에서 먼저 저장했습니다. 최신 내용을 불러온 후 문서를 다시 확인해 주세요.');
        return;
      }
      await checked(response);
      clearTimer();
      current.current = null;
      currentOwner.current = null;
      dirty.current = false;
      setDoc(null);
      setDocs(items => items.filter(item => item.id !== record.id));
      setListOpen(true);
      setStatus('saved');
      setMessage('');
      const url = new URL(window.location.href);
      url.searchParams.delete('doc');
      window.history.replaceState(null, '', url);
    });
  };
  const update = (field: 'title' | 'body', value: string) => { if (!current.current || currentOwner.current !== ownerRef.current) return; current.current = {...current.current, [field]:value}; setDoc(current.current); changed(); };
  const recovery = () => { if (current.current) download({...current.current, snapshot:canvas.current?.read() ?? current.current.snapshot}); };
  const locked = busy || status === 'loading' || status === 'conflict';
  const statusText = ({loading:'불러오는 중…',saved:'저장됨',dirty:'저장 대기',saving:'저장 중…',error:'저장 또는 불러오기 실패',conflict:'저장 충돌'})[status];
  return <main className="notes-app">
    <header className="notes-bar"><a href="/canvas/">← 캔버스</a><strong>Page 노트</strong><span role="status">{owner ? statusText : '로그인 필요'}</span><div className="notes-bar-actions"><AuthControls auth={auth} persistence={{flush: async () => {await saveRef.current(); if (dirty.current) throw new Error('저장되지 않은 변경이 있습니다.');}}} /></div></header>
    {!owner && <section className="notes-signin"><h1>Page 노트</h1><p>로그인하면 문서별 텍스트와 캔버스를 함께 저장합니다.</p>{auth.notice && <p role="alert">{auth.notice}</p>}{!auth.loading && !auth.configured && <p>로그인 서비스를 사용할 수 없습니다. 기존 캔버스에서 게스트로 작업할 수 있습니다.</p>}</section>}
    <div className="notes-workspace" hidden={!owner}>
      <aside className={`notes-sidebar ${listOpen ? 'is-open' : ''}`}><div className="notes-sidebar-head"><strong>내 문서</strong><button onClick={create} disabled={!ready || locked}>＋ 새 문서</button></div><div className="notes-list">{docs.map(item => <button key={item.id} className={doc?.id === item.id ? 'is-selected' : ''} onClick={() => open(item.id)} disabled={locked}>{item.title || '제목 없음'}</button>)}{docs.length === 0 && <p>새 문서를 만들어 시작하세요.</p>}</div></aside>
      <section className="notes-content"><div className="notes-toolbar"><button onClick={() => setListOpen(!listOpen)} aria-expanded={listOpen}>문서 목록</button>{doc && <><div className="notes-modes" role="group" aria-label="문서 보기"><button aria-pressed={mode === 'page'} onClick={() => void navigate(async () => {setMode('page'); const url = new URL(window.location.href); url.searchParams.set('mode', 'page'); window.history.replaceState(null, '', url);})} disabled={locked}>Page</button><button aria-pressed={mode === 'edgeless'} onClick={() => void navigate(async () => {setMode('edgeless'); const url = new URL(window.location.href); url.searchParams.set('mode', 'edgeless'); window.history.replaceState(null, '', url);})} disabled={locked}>Edgeless</button></div><button onClick={() => void navigate(async () => {})} disabled={locked || status === 'saving'}>저장</button><button onClick={recovery}>작업 파일 저장</button><button onClick={remove} disabled={locked}>문서 삭제</button></>}</div>
        {message && <div className="notes-error" role="alert">{message} {doc && <button onClick={recovery}>현재 작업 파일 저장</button>}{status === 'error' && <button onClick={() => doc ? void navigate(async () => {}) : void refresh().then(() => {setStatus('saved'); setMessage('');}).catch(error => setMessage(String(error)))}>{doc ? '다시 저장' : '다시 불러오기'}</button>}{status === 'conflict' && <button onClick={() => { if (window.confirm('현재 작업을 파일로 저장했나요? 최신 서버 내용으로 바꿉니다.')) {const expected = ownerRef.current, token = generation.current; setBusy(true); void getDoc(doc!.id, expected).then(row => load(row, expected, token)).catch(error => { setMessage(String(error)); setStatus('conflict'); }).finally(() => setBusy(false));} }}>최신 내용 불러오기</button>}</div>}
        {!doc && <div className="notes-empty"><h1>문서를 선택하세요</h1><p>Page에서 텍스트를 쓰고 Edgeless에서 같은 문서의 캔버스를 사용할 수 있습니다.</p></div>}
        <div className="notes-editor" hidden={!doc || mode !== 'page'}><label>제목<input aria-label="문서 제목" value={doc?.title ?? ''} onChange={event => update('title',event.target.value)} disabled={locked} /></label>{doc && <PageBlockEditor key={doc.id} value={doc.body} onChange={value => update('body', value)} disabled={locked} />}</div>
        <div className="notes-canvas" hidden={!doc || mode !== 'edgeless'}><iframe ref={iframe} src="/oxide-editor/index.html" title="문서 캔버스" onLoad={bind} />{locked && <div className="notes-lock">저장 또는 불러오는 중…</div>}</div>
      </section>
    </div>
  </main>;
}
