import { TextVerticalAlignment } from './TextVerticalAlignment';
import React, { useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowUp, Copy, Group, Link, Lock, LockOpen, MessageSquare, Minus, MoreHorizontal, Plus,
  Tag, ThumbsUp, X,
  AlignCenter, AlignLeft, AlignRight, ClipboardCopy, ImageDown, ScanText, Trash2,
  AlignStartVertical, AlignCenterVertical, AlignEndVertical,
  AlignStartHorizontal, AlignCenterHorizontal, AlignEndHorizontal,
  AlignHorizontalSpaceAround, AlignVerticalSpaceAround, Rows, Workflow,
} from 'lucide-react';
import { selectedSwatchRing } from './CanvasPenPalette';
import { CANVAS_COLORS, CANVAS_COLOR_KEYS, CANVAS_META_LIMITS as L, validateCanvasLinkUrl } from '../core/index.ts';

/** Cut to at most `max` UTF-16 units without splitting a character (an emoji, say). */
function truncateWhole(value: string, max: number): string {
  let out = '';
  for (const character of value) {
    if (out.length + character.length > max) break;
    out += character;
  }
  return out;
}
import type { CanvasColorKey, CanvasStrokeWidth } from '../core/index.ts';
import type { CanvasShape } from './InfiniteCanvas';
import type { AlignMode, DistributeMode } from './canvasAlign';
import { isMindMapNode } from './canvasMindMap';
import { bounds, effectiveFill, effectiveStroke } from './canvasGeometry';
import { fontSizeForShape, textAlignForShape } from './canvasText';
import { floatingBarPosition } from './canvasFloatingBarPosition';
import { CANVAS_UI_COLORS } from './theme';
import type { CanvasSelectionActions } from './useCanvasSelectionActions';

interface Camera { x: number; y: number; z: number }

interface CanvasFloatingBarProps {
  /** Everything the bar acts on: one shape, or the whole multi-selection. */
  selection: readonly CanvasShape[];
  selectionActions: CanvasSelectionActions;
  camera: Camera;
  canvasSize: { width: number; height: number };
  isDarkMode: boolean;
  setActiveColor: (color: CanvasColorKey) => void;
  patchSelected: (patch: Partial<CanvasShape>) => void;
  onOpenInspector: () => void;
  /** Present when the host can recognize handwriting: turns the selected ink into text. */
  onConvertInk?: () => void;
  convertingInk?: boolean;
  /** Present when the host can save images: renders the selection to a PNG. */
  onSaveImage?: () => void;
  savingImage?: boolean;
  /** Present when the browser can put images on the clipboard. */
  onCopyImage?: () => void;
  /** Mind-map branching, wired by the parent so the bar and keys share one path. */
  addMindMapChild: () => void;
  addMindMapSibling: () => void;
  /** Author recorded on new comments; empty when the host does not supply one. */
  currentUserName?: string;
}

const STROKE_WIDTHS = [2, 4, 6, 8] as const satisfies readonly CanvasStrokeWidth[];
const TEXTUAL_BAR: Partial<Record<CanvasShape['type'], true>> = {
  note: true, card: true, text: true, rect: true, ellipse: true,
  triangle: true, diamond: true, hexagon: true, star: true,
};

function assertNeverBarShape(shape: never): never {
  throw new Error(`Unhandled canvas shape: ${String(shape)}.`);
}

type StrokeWidthShape = CanvasShape & { readonly strokeWidth?: CanvasStrokeWidth };

function barSupportsStrokeWidth(shape: CanvasShape): shape is StrokeWidthShape {
  switch (shape.type) {
    case 'arrow':
    case 'draw':
    case 'frame':
    case 'rect':
    case 'ellipse':
    case 'triangle':
    case 'diamond':
    case 'hexagon':
    case 'star':
      return true;
    case 'note':
    case 'card':
    case 'text':
    case 'image':
      return false;
    default:
      return assertNeverBarShape(shape);
  }
}

const ALIGN_ACTIONS: ReadonlyArray<{ mode: AlignMode; Icon: typeof Copy; label: string }> = [
  { mode: 'left', Icon: AlignStartVertical, label: '왼쪽 맞춤' },
  { mode: 'center', Icon: AlignCenterVertical, label: '가운데 맞춤' },
  { mode: 'right', Icon: AlignEndVertical, label: '오른쪽 맞춤' },
  { mode: 'top', Icon: AlignStartHorizontal, label: '위쪽 맞춤' },
  { mode: 'middle', Icon: AlignCenterHorizontal, label: '중간 맞춤' },
  { mode: 'bottom', Icon: AlignEndHorizontal, label: '아래쪽 맞춤' },
];

const DISTRIBUTE_ACTIONS: ReadonlyArray<{ mode: DistributeMode; Icon: typeof Copy; label: string }> = [
  { mode: 'horizontal', Icon: AlignHorizontalSpaceAround, label: '가로 간격 같게' },
  { mode: 'vertical', Icon: AlignVerticalSpaceAround, label: '세로 간격 같게' },
];

/**
 * Compact action strip that floats over the selection in screen space. It
 * shares the inspector's action surface (`patchSelected` and the selection
 * actions) so the two can never disagree about a command.
 */
export function CanvasFloatingBar({
  selection, selectionActions, camera, canvasSize, isDarkMode,
  setActiveColor, patchSelected, onOpenInspector, onConvertInk, convertingInk, onSaveImage, savingImage, onCopyImage,
  addMindMapChild, addMindMapSibling, currentUserName,
}: CanvasFloatingBarProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const [barSize, setBarSize] = useState({ width: 320, height: 44 });
  useLayoutEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const update = () => {
      const rect = bar.getBoundingClientRect();
      const width = Math.max(1, Math.ceil(rect.width));
      const height = Math.max(1, Math.ceil(rect.height));
      setBarSize(previous => (previous.width === width && previous.height === height
        ? previous
        : { width, height }));
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(update);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [selection]);

  const allLocked = selection.every(shape => !!shape.locked);
  const allDraw = selection.every(shape => shape.type === 'draw');
  const single = selection.length === 1 ? selection[0] : null;
  const multi = selection.length > 1;
  const unlocked = selection.filter(shape => !shape.locked);
  const canAlign = unlocked.length >= 2;
  // A group counts as one unit; every free shape is its own unit.
  const canDistribute = new Set(unlocked.map(shape => shape.groupId ?? shape.id)).size >= 3;
  const textual = single !== null && TEXTUAL_BAR[single.type] === true;
  // Branch buttons only where branching can act: one unlocked mind-map node.
  const mindMapNode = single !== null && !single.locked && isMindMapNode(single.type);
  // Miro-style metadata applies to a single DOM shape, never ink or arrows.
  // Locked shapes keep their metadata unchanged, like the rest of their content.
  const metaShape = single !== null && !single.locked && single.type !== 'draw' && single.type !== 'arrow' ? single : null;
  const hasStrokeWidth = selection.every(barSupportsStrokeWidth);

  const selectionRect = selection.reduce(
    (box, shape) => {
      const b = bounds(shape);
      return {
        minX: Math.min(box.minX, b.minX),
        minY: Math.min(box.minY, b.minY),
        maxX: Math.max(box.maxX, b.maxX),
        maxY: Math.max(box.maxY, b.maxY),
      };
    },
    bounds(selection[0]),
  );
  const screenRect = {
    minX: (selectionRect.minX - camera.x) * camera.z,
    minY: (selectionRect.minY - camera.y) * camera.z,
    maxX: (selectionRect.maxX - camera.x) * camera.z,
    maxY: (selectionRect.maxY - camera.y) * camera.z,
  };
  const hasRotationHandle = !allLocked && (multi || single?.type !== 'arrow');
  const position = floatingBarPosition(screenRect, canvasSize, barSize, { hasRotationHandle });

  const [showPalette, setShowPalette] = useState(false);
  const [showAlign, setShowAlign] = useState(false);
  const [metaPopover, setMetaPopover] = useState<'link' | 'tags' | 'votes' | 'comments' | null>(null);
  const [linkDraft, setLinkDraft] = useState('');
  const [linkError, setLinkError] = useState<string | null>(null);
  const [tagDraft, setTagDraft] = useState('');
  const [commentDraft, setCommentDraft] = useState('');
  /** Why the last tag/comment was not added (a limit), shown in the open popover. */
  const [metaNotice, setMetaNotice] = useState<string | null>(null);
  // Close popovers when a different set of shapes is selected. Editing the
  // same shapes (a vote, a tag, a colour) produces a new selection array but
  // must keep the open popover, so key on the ids, not the array.
  const selectionKey = selection.map(shape => shape.id).join('\u0000');
  useLayoutEffect(() => {
    setShowPalette(false);
    setShowAlign(false);
    setMetaPopover(null);
    // Half-typed text belongs to the shape it was typed for.
    setTagDraft('');
    setCommentDraft('');
    setLinkDraft('');
    setLinkError(null);
    setMetaNotice(null);
  }, [selectionKey]);

  const toggleMeta = (kind: 'link' | 'tags' | 'votes' | 'comments') => {
    if (kind === 'link') {
      setLinkDraft(metaShape?.link ?? '');
      setLinkError(null);
    }
    setMetaNotice(null);
    setMetaPopover(previous => (previous === kind ? null : kind));
  };

  /** Enter submits, except while a Korean (IME) syllable is still being composed. */
  const isSubmitKey = (event: React.KeyboardEvent<HTMLInputElement>) =>
    event.key === 'Enter' && !event.nativeEvent.isComposing && event.keyCode !== 229;

  const saveLink = () => {
    try {
      const validated = validateCanvasLinkUrl(linkDraft);
      patchSelected({ link: validated });
      setLinkError(null);
      setMetaPopover(null);
    } catch {
      setLinkError('http 또는 https 주소만 저장할 수 있어요.');
    }
  };

  const openLinkNow = () => {
    const url = metaShape?.link;
    if (!url) return;
    // Re-check at the moment of opening: a link may arrive by a route that skipped parsing.
    let safe: string;
    try { safe = validateCanvasLinkUrl(url); } catch { setLinkError('열 수 없는 주소예요.'); return; }
    window.open(safe, '_blank', 'noopener,noreferrer');
  };

  const addTag = () => {
    // NFC so the same Hangul word typed two ways is one tag.
    const tag = tagDraft.trim().normalize('NFC');
    const existing = metaShape?.tags ?? [];
    if (!tag) return;
    if (tag.length > L.tagLength) { setMetaNotice(`태그는 ${L.tagLength}자까지예요.`); return; }
    if (existing.includes(tag)) { setTagDraft(''); return; }
    if (existing.length >= L.tags) { setMetaNotice(`태그는 ${L.tags}개까지예요.`); return; }
    setMetaNotice(null);
    patchSelected({ tags: [...existing, tag] });
    setTagDraft('');
  };

  const removeTag = (tag: string) => {
    const next = (metaShape?.tags ?? []).filter(t => t !== tag);
    patchSelected({ tags: next.length > 0 ? next : undefined });
  };

  const addComment = () => {
    const text = commentDraft.trim();
    if (!text) return;
    if (text.length > L.commentLength) { setMetaNotice(`댓글은 ${L.commentLength}자까지예요.`); return; }
    // The document keeps only the first L.comments; more would vanish on the next load.
    if ((metaShape?.comments?.length ?? 0) >= L.comments) { setMetaNotice(`댓글은 ${L.comments}개까지예요. 오래된 댓글을 지운 뒤 다시 써 주세요.`); return; }
    setMetaNotice(null);
    patchSelected({
      comments: [...(metaShape?.comments ?? []), {
        id: `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`,
        text,
        createdAt: new Date().toISOString(),
        author: currentUserName ? truncateWhole(currentUserName, L.commentAuthorLength) : undefined,
      }],
    });
    setCommentDraft('');
  };

  const removeComment = (id: string) => {
    const next = (metaShape?.comments ?? []).filter(comment => comment.id !== id);
    patchSelected({ comments: next.length > 0 ? next : undefined });
  };

  const formatCommentTime = (iso: string) => {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const hh = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
    return `${mm}.${dd} ${hh}:${min}`;
  };

  const btn = isDarkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100';
  const iconBtn = (
    label: string,
    onClick: () => void,
    Icon: typeof Copy,
    options: { disabled?: boolean; active?: boolean } = {},
  ) => (
    <button
      key={label}
      type="button"
      title={label}
      aria-label={label}
      disabled={options.disabled}
      onClick={onClick}
      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${options.active ? 'bg-blue-600 text-white' : btn}`}
    ><Icon className="w-4 h-4" /></button>
  );
  const textBtn = (label: string, title: string, onClick: () => void, active = false, disabled = false) => (
    <button
      key={`${title}-${label}`}
      type="button"
      title={title}
      aria-label={title}
      disabled={disabled}
      onClick={onClick}
      className={`h-10 min-w-10 px-2 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${active ? 'bg-blue-600 text-white' : btn}`}
    >{label}</button>
  );

  const applyPresetColor = (key: CanvasColorKey) => {
    setActiveColor(key);
    if (allDraw) patchSelected({ color: key, strokeColor: undefined });
    else patchSelected({ color: key, fillColor: undefined });
    setShowPalette(false);
  };
  // A preset counts as current only when every selected shape uses it with no
  // custom colour overriding it.
  const presetKeys = new Set(selection.map(shape => (
    (allDraw ? shape.strokeColor : shape.fillColor) ? null : shape.color ?? null
  )));
  const currentPreset = presetKeys.size === 1 ? [...presetKeys][0] : null;
  const swatchPreview = allDraw
    ? effectiveStroke(selection[0])
    : effectiveFill(selection[0]);

  const size = single ? fontSizeForShape(single) : 14;
  const arrow = single?.type === 'arrow' ? single : null;
  const startCap = arrow ? (arrow.arrowStart ?? 'none') : 'none';
  const endCap = arrow ? (arrow.arrowEnd ?? 'arrow') : 'arrow';
  const routing = arrow?.routing ?? 'straight';
  const widths = new Set(selection.filter(barSupportsStrokeWidth).map(shape => shape.strokeWidth));
  const strokeWidth = widths.size === 1 ? [...widths][0] : undefined;

  const colorControl = (
    <div className="relative">
      <button
        type="button"
        title="색상"
        aria-label="색상"
        disabled={allLocked}
        onClick={() => setShowPalette(value => !value)}
        className={`w-10 h-10 rounded-lg flex items-center justify-center disabled:opacity-30 ${btn}`}
      >
        <span
          aria-hidden="true"
          className="block w-5 h-5 rounded-full border"
          style={{
            background: swatchPreview,
            borderColor: isDarkMode ? CANVAS_UI_COLORS.slate600 : CANVAS_UI_COLORS.slate300,
          }}
        />
      </button>
      {showPalette && !allLocked && (
        <div
          data-canvas-color-popover
          className={`absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}
          style={{ top: position.placement === 'above' ? '100%' : undefined, bottom: position.placement === 'below' ? '100%' : undefined }}
        >
          <div className="canvas-color-presets" aria-label="기본 색상" style={{ width: 180 }}>
            {allDraw && (
              <button
                type="button"
                aria-label="흰색"
                aria-pressed={selection.every(shape => shape.strokeColor === '#ffffff')}
                className="canvas-color-preset"
                style={{ background: '#ffffff', borderColor: '#94a3b8' }}
                onClick={() => {
                  patchSelected({ strokeColor: '#ffffff' });
                  setShowPalette(false);
                }}
              />
            )}
            {CANVAS_COLOR_KEYS.map(key => {
              const isCurrent = currentPreset === key;
              return (
                <button
                  key={key}
                  type="button"
                  title={CANVAS_COLORS[key].label}
                  aria-label={`색 ${CANVAS_COLORS[key].label}`}
                  aria-pressed={isCurrent}
                  onClick={() => applyPresetColor(key)}
                  className="canvas-color-preset"
                  style={{
                    background: allDraw ? CANVAS_COLORS[key].border : CANVAS_COLORS[key].bg,
                    borderColor: CANVAS_COLORS[key].border,
                    ...(isCurrent ? selectedSwatchRing(CANVAS_COLORS[key].border, isDarkMode) : {}),
                  }}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  const alignControl = canAlign && (
    <div className="relative">
      <button
        type="button"
        title="정렬"
        aria-label="정렬"
        onClick={() => setShowAlign(value => !value)}
        className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${btn}`}
      ><AlignCenterVertical className="w-4 h-4" /></button>
      {showAlign && (
        <div
          data-canvas-align-popover
          className={`absolute left-0 z-50 p-2 rounded-xl border shadow-xl ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}
          style={{ top: position.placement === 'above' ? '100%' : undefined, bottom: position.placement === 'below' ? '100%' : undefined }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ display: 'flex', gap: 4 }}>
              {ALIGN_ACTIONS.slice(0, 3).map(({ mode, Icon, label }) => (
                <button
                  key={mode}
                  type="button"
                  title={label}
                  aria-label={label}
                  onClick={() => { selectionActions.alignSelected(mode); setShowAlign(false); }}
                  className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${btn}`}
                ><Icon className="w-4 h-4" /></button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {ALIGN_ACTIONS.slice(3).map(({ mode, Icon, label }) => (
                <button
                  key={mode}
                  type="button"
                  title={label}
                  aria-label={label}
                  onClick={() => { selectionActions.alignSelected(mode); setShowAlign(false); }}
                  className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${btn}`}
                ><Icon className="w-4 h-4" /></button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {DISTRIBUTE_ACTIONS.map(({ mode, Icon, label }) => (
                <button
                  key={mode}
                  type="button"
                  title={label}
                  aria-label={label}
                  disabled={!canDistribute}
                  onClick={() => { selectionActions.distributeSelected(mode); setShowAlign(false); }}
                  className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${btn}`}
                ><Icon className="w-4 h-4" /></button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const strokeWidthControls = hasStrokeWidth && (
    <>
      {STROKE_WIDTHS.map(width => textBtn(
        String(width),
        `굵기 ${width}`,
        () => patchSelected({ strokeWidth: width }),
        strokeWidth === width,
        allLocked,
      ))}
    </>
  );

  const metaPopoverClass = `absolute z-50 p-2 rounded-xl border shadow-xl ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`;
  const metaPopoverStyle = (side: 'left' | 'right'): React.CSSProperties => ({
    top: position.placement === 'above' ? '100%' : undefined,
    bottom: position.placement === 'below' ? '100%' : undefined,
    ...(side === 'right' ? { right: 0 } : { left: 0 }),
  });
  /** Esc closes the open metadata popover (inputs keep everything else). */
  const closeOnEscape = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') { event.stopPropagation(); setMetaPopover(null); }
  };
  const metaInputStyle: React.CSSProperties = {
    width: '100%',
    height: 30,
    padding: '0 8px',
    border: `1px solid ${isDarkMode ? '#334155' : '#e2e8f0'}`,
    borderRadius: 7,
    background: isDarkMode ? '#0f172a' : '#ffffff',
    color: isDarkMode ? '#e2e8f0' : '#0f172a',
    fontSize: 13,
    boxSizing: 'border-box',
  };
  const metaButtonStyle: React.CSSProperties = {
    height: 28,
    padding: '0 10px',
    borderRadius: 6,
    border: `1px solid ${isDarkMode ? '#334155' : '#e2e8f0'}`,
    background: isDarkMode ? '#1e293b' : '#ffffff',
    color: isDarkMode ? '#e2e8f0' : '#0f172a',
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
  };

  const linkControl = metaShape && (
    <div className="relative">
      {iconBtn('링크', () => toggleMeta('link'), Link)}
      {metaPopover === 'link' && (
        <div data-canvas-link-popover role="dialog" aria-label="링크" className={`${metaPopoverClass} w-56`} style={metaPopoverStyle('left')} onKeyDown={closeOnEscape}>
          <input
            data-canvas-link-input
            type="url"
            autoFocus
            maxLength={L.linkLength}
            value={linkDraft}
            placeholder="https://example.com"
            aria-label="링크 주소"
            onChange={event => setLinkDraft(event.target.value)}
            onKeyDown={event => { if (isSubmitKey(event)) saveLink(); }}
            style={metaInputStyle}
          />
          {linkError && <div role="alert" className="text-[11px] text-rose-500 mt-1">{linkError}</div>}
          <div className="flex gap-1 mt-2">
            <button data-canvas-link-save type="button" onClick={saveLink} style={metaButtonStyle}>저장</button>
            <button data-canvas-link-open type="button" disabled={!metaShape.link} onClick={openLinkNow} style={{ ...metaButtonStyle, opacity: metaShape.link ? 1 : 0.4 }}>열기</button>
            <button data-canvas-link-delete type="button" disabled={!metaShape.link} onClick={() => { patchSelected({ link: undefined }); setMetaPopover(null); }} style={{ ...metaButtonStyle, opacity: metaShape.link ? 1 : 0.4 }}>삭제</button>
          </div>
        </div>
      )}
    </div>
  );

  const tagsControl = metaShape && (
    <div className="relative">
      {iconBtn('태그', () => toggleMeta('tags'), Tag)}
      {metaPopover === 'tags' && (
        <div data-canvas-tags-popover role="dialog" aria-label="태그" className={`${metaPopoverClass} w-56`} style={metaPopoverStyle('left')} onKeyDown={closeOnEscape}>
          {(metaShape.tags?.length ?? 0) > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {metaShape.tags!.map(tag => (
                <span key={tag} className="flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px]" style={{ background: isDarkMode ? '#334155' : '#e2e8f0', color: isDarkMode ? '#e2e8f0' : '#0f172a' }}>
                  {tag}
                  <button type="button" aria-label={`${tag} 태그 삭제`} onClick={() => removeTag(tag)} className="flex items-center justify-center" style={{ cursor: 'pointer' }}><X className="w-3 h-3" /></button>
                </span>
              ))}
            </div>
          )}
          <input
            data-canvas-tag-input
            type="text"
            autoFocus
            maxLength={L.tagLength}
            value={tagDraft}
            placeholder="태그 입력 후 Enter"
            aria-label="태그 입력"
            onChange={event => setTagDraft(event.target.value)}
            onKeyDown={event => { if (isSubmitKey(event)) addTag(); }}
            style={metaInputStyle}
          />
          {metaNotice && <div role="status" className="text-[11px] text-rose-500 mt-1">{metaNotice}</div>}
        </div>
      )}
    </div>
  );

  const votesControl = metaShape && (
    <div className="relative">
      {iconBtn('투표', () => toggleMeta('votes'), ThumbsUp)}
      {metaPopover === 'votes' && (
        <div data-canvas-votes-popover role="dialog" aria-label="투표" className={`${metaPopoverClass} flex items-center gap-2`} style={metaPopoverStyle('right')} onKeyDown={closeOnEscape}>
          <button data-canvas-vote-minus type="button" aria-label="투표 줄이기" onClick={() => { if ((metaShape.votes ?? 0) > 0) patchSelected({ votes: (metaShape.votes ?? 0) - 1 }); }} style={metaButtonStyle}><Minus className="w-4 h-4" /></button>
          <span data-canvas-votes-count="true" role="status" aria-live="polite" aria-label={`투표 ${metaShape.votes ?? 0}표`} className="min-w-6 text-center text-sm font-bold tabular-nums">{metaShape.votes ?? 0}</span>
          <button data-canvas-vote-plus type="button" aria-label="투표 늘리기" onClick={() => { if ((metaShape.votes ?? 0) < L.votes) patchSelected({ votes: (metaShape.votes ?? 0) + 1 }); }} style={metaButtonStyle}><Plus className="w-4 h-4" /></button>
        </div>
      )}
    </div>
  );

  const commentsControl = metaShape && (
    <div className="relative">
      {iconBtn('댓글', () => toggleMeta('comments'), MessageSquare)}
      {metaPopover === 'comments' && (
        <div data-canvas-comments-popover role="dialog" aria-label="댓글" className={`${metaPopoverClass} w-64`} style={metaPopoverStyle('right')} onKeyDown={closeOnEscape}>
          <div className="max-h-48 overflow-y-auto flex flex-col gap-2">
            {(metaShape.comments?.length ?? 0) === 0 && <div className="text-[11px] opacity-60">아직 댓글이 없어요.</div>}
            {metaShape.comments?.map(comment => (
              <div key={comment.id} data-canvas-comment="true" className="rounded-lg p-2" style={{ background: isDarkMode ? 'rgba(148,163,184,0.15)' : '#f1f5f9' }}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold">{comment.author || '익명'}</span>
                  <span className="text-[10px] opacity-60">{formatCommentTime(comment.createdAt)}</span>
                </div>
                <div className="text-xs whitespace-pre-wrap break-words mt-0.5">{comment.text}</div>
                <button type="button" aria-label={`${comment.author || '익명'} ${formatCommentTime(comment.createdAt)} 댓글 삭제`} onClick={() => removeComment(comment.id)} className="text-[10px] underline opacity-60 hover:opacity-100 mt-1" style={{ cursor: 'pointer' }}>삭제</button>
              </div>
            ))}
          </div>
          <div className="flex gap-1 mt-2">
            <input
              data-canvas-comment-input
              type="text"
              autoFocus
              maxLength={L.commentLength}
              value={commentDraft}
              placeholder="댓글 입력"
              aria-label="댓글 입력"
              onChange={event => setCommentDraft(event.target.value)}
              onKeyDown={event => { if (isSubmitKey(event)) addComment(); }}
              style={metaInputStyle}
            />
            <button data-canvas-comment-submit type="button" aria-label="댓글 등록" onClick={addComment} className="shrink-0" style={metaButtonStyle}>등록</button>
          </div>
          {metaNotice && <div role="status" className="text-[11px] text-rose-500 mt-1">{metaNotice}</div>}
        </div>
      )}
    </div>
  );

  return (
    <div
      ref={barRef}
      data-canvas-floating-bar
      role="toolbar"
      aria-label="선택 개체 도구"
      className={`absolute z-40 pointer-events-auto flex items-center gap-1 px-1 rounded-xl border shadow-xl backdrop-blur-sm ${isDarkMode ? 'bg-slate-900/95 border-slate-700 text-slate-200' : 'bg-white/95 border-slate-200 text-slate-700'}`}
      style={{ left: `max(${position.left}px, var(--canvas-selection-inset, 8px))`, top: position.top }}
      onPointerDown={event => {
        event.stopPropagation();
        const target = event.target instanceof Element ? event.target : null;
        if (!target?.closest('input, select, textarea')) event.preventDefault();
      }}
      onClick={event => event.stopPropagation()}
    >
      {allLocked ? (
        <>
          {iconBtn('잠금 해제', selectionActions.toggleLocked, LockOpen)}
          {colorControl}
          {iconBtn('복제', () => {}, Copy, { disabled: true })}
          {iconBtn('자세한 설정', () => {}, MoreHorizontal, { disabled: true })}
        </>
      ) : (
        <>
          {colorControl}
          {alignControl}
          {textual && (
            <>
              {textBtn('−', '글씨 작게', () => patchSelected({ fontSize: Math.max(8, size - 2) }))}
              <span className="w-8 text-center text-xs font-semibold tabular-nums">{size}</span>
              {textBtn('＋', '글씨 크게', () => patchSelected({ fontSize: Math.min(96, size + 2) }))}
              {([
                ['left', AlignLeft, '왼쪽 정렬'],
                ['center', AlignCenter, '가운데 정렬'],
                ['right', AlignRight, '오른쪽 정렬'],
              ] as const).map(([align, Icon, label]) => (
                <button
                  key={align}
                  type="button"
                  title={label}
                  aria-label={label}
                  onClick={() => patchSelected({ textAlign: align })}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${textAlignForShape(single) === align ? 'bg-blue-600 text-white' : btn}`}
                ><Icon className="w-4 h-4" /></button>
              ))}
              <TextVerticalAlignment shape={single} patchSelected={patchSelected} btn={btn} />
            </>
          )}
          {mindMapNode && (
            <>
              {iconBtn('하위 가지 추가 (Alt+→)', addMindMapChild, Workflow)}
              {iconBtn('같은 단계 추가 (Alt+↓)', addMindMapSibling, Rows)}
            </>
          )}
          {arrow && (
            <>
              {textBtn('직선', '직선', () => patchSelected({ routing: 'straight', bend: 0, orthogonalVariant: undefined, orthogonalWaypoints: undefined }), routing === 'straight')}
              {textBtn('곡선', '곡선', () => patchSelected({ routing: 'curved', bend: arrow.bend || 60, orthogonalVariant: undefined, orthogonalWaypoints: undefined }), routing === 'curved')}
              {textBtn('꺾임', '꺾임', () => patchSelected({ routing: 'orthogonal', bend: 0, orthogonalVariant: undefined, orthogonalWaypoints: undefined }), routing === 'orthogonal')}
              {textBtn(
                startCap === 'none' ? '○' : startCap === 'dot' ? '●' : '◀',
                '시작점 표식',
                () => patchSelected({ arrowStart: startCap === 'none' ? 'arrow' : startCap === 'arrow' ? 'dot' : 'none' }),
                startCap !== 'none',
              )}
              {textBtn(
                endCap === 'none' ? '○' : endCap === 'dot' ? '●' : '▶',
                '끝점 표식',
                () => patchSelected({ arrowEnd: endCap === 'arrow' ? 'dot' : endCap === 'dot' ? 'none' : 'arrow' }),
                endCap !== 'none',
              )}
            </>
          )}
          {strokeWidthControls}
          {metaShape && (
            <>
              {linkControl}
              {tagsControl}
              {votesControl}
              {commentsControl}
            </>
          )}
          {onConvertInk && selection.length > 0 && selection.every(shape => shape.type === 'draw')
            && iconBtn(convertingInk ? '글자로 변환 중…' : '글자로 변환', onConvertInk, ScanText, { disabled: convertingInk })}
          {iconBtn(allLocked ? '잠금 해제' : '잠금', selectionActions.toggleLocked, allLocked ? LockOpen : Lock)}
          {iconBtn('복제', selectionActions.duplicateSelected, Copy)}
          {onSaveImage && iconBtn(savingImage ? '이미지 만드는 중…' : '이미지로 저장', onSaveImage, ImageDown, { disabled: savingImage })}
          {onCopyImage && iconBtn('이미지로 복사', onCopyImage, ClipboardCopy)}
          {iconBtn('앞으로', () => selectionActions.reorderSelected('forward'), ArrowUp)}
          {iconBtn('뒤로', () => selectionActions.reorderSelected('backward'), ArrowDown)}
          {multi && iconBtn('그룹', selectionActions.group, Group)}
          {/* Delete sits on the bar itself: a tablet has no Delete key, and
              hiding it behind the inspector took two extra taps. */}
          <button
            type="button"
            title="삭제"
            aria-label="삭제"
            data-canvas-floating-delete="true"
            onClick={selectionActions.deleteSelected}
            className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors text-rose-500 hover:bg-rose-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
          ><Trash2 className="w-4 h-4" /></button>
          {iconBtn('자세한 설정', onOpenInspector, MoreHorizontal)}
        </>
      )}
    </div>
  );
}
