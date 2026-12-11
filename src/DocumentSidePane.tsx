import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import type { PDFDocumentProxy } from 'pdfjs-dist';

/**
 * A read-only document beside the canvas, as in GoodNotes' split view: the
 * PDF or image scrolls on the left while you write on the right.
 *
 * The file never leaves this device. Pages are rendered lazily as they
 * scroll into view, at the pane's width × zoom, so a long PDF stays light.
 */
export interface DocumentSidePaneProps {
  readonly file: File;
  readonly onClose: () => void;
}

interface PdfPageInfo { readonly width: number; readonly height: number }
type PdfDocument = PDFDocumentProxy;

const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 3];
const MAX_DOCUMENT_PAGES = 500;

function isPdf(file: File): boolean {
  return file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
}

export function DocumentSidePane({ file, onClose }: DocumentSidePaneProps) {
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [pages, setPages] = useState<readonly PdfPageInfo[]>([]);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [bodyWidth, setBodyWidth] = useState(0);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const documentRef = useRef<PdfDocument | null>(null);

  // Track the pane's width so pages render sharp at whatever size it has.
  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const update = () => setBodyWidth(body.clientWidth);
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(update);
    observer.observe(body);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    setPages([]);
    setImageUrl(null);
    if (!isPdf(file)) {
      const url = URL.createObjectURL(file);
      setImageUrl(url);
      return () => URL.revokeObjectURL(url);
    }
    let task: { destroy: () => Promise<void> } | null = null;
    (async () => {
      try {
        const pdfjs = await import('pdfjs-dist');
        const { default: workerUrl } = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
        pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
        const loading = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
        task = loading;
        const document = await loading.promise;
        if (cancelled) return;
        documentRef.current = document;
        const count = Math.min(document.numPages, MAX_DOCUMENT_PAGES);
        const sizes: PdfPageInfo[] = [];
        for (let index = 1; index <= count; index++) {
          const viewport = (await document.getPage(index)).getViewport({ scale: 1 });
          sizes.push({ width: viewport.width, height: viewport.height });
        }
        if (!cancelled) setPages(sizes);
      } catch (caught) {
        if (cancelled) return;
        setError(caught instanceof Error && caught.name === 'PasswordException'
          ? '암호가 걸린 PDF는 열 수 없습니다. 암호를 해제한 파일로 다시 열어 주세요.'
          : '이 문서를 열 수 없습니다. PDF나 이미지 파일인지 확인해 주세요.');
      }
    })();
    return () => {
      cancelled = true;
      documentRef.current = null;
      void task?.destroy();
    };
  }, [file]);

  const changeZoom = (direction: 1 | -1) => {
    const index = ZOOM_STEPS.findIndex(step => step >= zoom - 1e-6);
    const next = ZOOM_STEPS[Math.max(0, Math.min(ZOOM_STEPS.length - 1, index + direction))];
    setZoom(next);
  };
  const pageWidth = Math.max(120, (bodyWidth - 24) * zoom);

  return (
    <aside className="gc-doc-pane" aria-label={`문서 보기: ${file.name}`} data-gc-doc-pane="true">
      <div className="gc-doc-header">
        <span className="gc-doc-title" title={file.name}>{file.name}</span>
        <button type="button" className="gc-doc-button" aria-label="축소" title="축소" onClick={() => changeZoom(-1)} disabled={zoom <= ZOOM_STEPS[0]}><Minus className="gc-icon" /></button>
        <span className="gc-doc-zoom" aria-live="polite">{Math.round(zoom * 100)}%</span>
        <button type="button" className="gc-doc-button" aria-label="확대" title="확대" onClick={() => changeZoom(1)} disabled={zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}><Plus className="gc-icon" /></button>
        <button type="button" className="gc-doc-button" aria-label="문서 닫기" title="문서 닫기" onClick={onClose}><X className="gc-icon" /></button>
      </div>
      <div className="gc-doc-body" ref={bodyRef}>
        {error && <p className="gc-doc-error" role="alert">{error}</p>}
        {imageUrl && <img className="gc-doc-image" src={imageUrl} alt={file.name} style={{ width: pageWidth }} />}
        {pages.map((page, index) => (
          <PdfPageView
            key={index}
            pageNumber={index + 1}
            info={page}
            width={pageWidth}
            documentRef={documentRef}
            root={bodyRef}
          />
        ))}
        {!error && !imageUrl && pages.length === 0 && <p className="gc-doc-loading">문서를 여는 중…</p>}
      </div>
    </aside>
  );
}

interface PdfPageViewProps {
  readonly pageNumber: number;
  readonly info: PdfPageInfo;
  readonly width: number;
  readonly documentRef: React.RefObject<PdfDocument | null>;
  readonly root: React.RefObject<HTMLDivElement | null>;
}

/** One page: a sized placeholder that renders only once it nears the viewport. */
function PdfPageView({ pageNumber, info, width, documentRef, root }: PdfPageViewProps) {
  const holderRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [near, setNear] = useState(false);
  const height = width * (info.height / info.width);

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder || typeof IntersectionObserver === 'undefined') { setNear(true); return; }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) setNear(entry.isIntersecting);
    }, { root: root.current, rootMargin: '600px 0px' });
    observer.observe(holder);
    return () => observer.disconnect();
  }, [root]);

  const render = useCallback(async (signal: { cancelled: boolean }) => {
    const document = documentRef.current;
    const canvas = canvasRef.current;
    if (!document || !canvas) return;
    const page = await document.getPage(pageNumber);
    if (signal.cancelled) return;
    // Sharp on Retina, capped so a zoomed page stays within canvas limits.
    const scale = Math.min(width * Math.min(window.devicePixelRatio || 1, 2) / info.width, 4096 / info.width);
    const viewport = page.getViewport({ scale });
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    const context = canvas.getContext('2d');
    if (!context) return;
    await page.render({ canvas, canvasContext: context, viewport }).promise;
    page.cleanup();
  }, [documentRef, info.width, pageNumber, width]);

  useEffect(() => {
    if (!near) return;
    const signal = { cancelled: false };
    // Width changes come in bursts while the divider moves; render once it settles.
    const timer = setTimeout(() => { void render(signal).catch(() => {}); }, 120);
    return () => { signal.cancelled = true; clearTimeout(timer); };
  }, [near, render]);

  return (
    <div className="gc-doc-page" ref={holderRef} style={{ width, height }} aria-label={`${pageNumber}페이지`}>
      {near && <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />}
    </div>
  );
}
