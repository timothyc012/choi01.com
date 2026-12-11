import React, { useLayoutEffect, useRef, useState } from 'react';
import { Eraser, GripVertical, Highlighter, Lasso, PenTool, RotateCw, Settings2 } from 'lucide-react';
import { CanvasColorWheel } from './CanvasColorWheel';
import { CANVAS_COLORS, CANVAS_COLOR_KEYS } from '../core/index.ts';
import type { CanvasColorKey, CanvasInkStyle, CanvasStrokeWidth } from '../core/index.ts';
import type { CanvasTool } from './InfiniteCanvas';
import { type CanvasEraserSettings, type CanvasEraserSize, ERASER_RADII } from './canvasPointerTypes';

interface CanvasPenPaletteProps {
  tool: CanvasTool;
  activeColor: CanvasColorKey;
  /** Colour-wheel colour in use; when set it, not `activeColor`, is the pen colour. */
  customColor?: string;
  onSelectCustomColor?: (color: string) => void;
  drawStrokeWidth: CanvasStrokeWidth;
  drawInkStyle: CanvasInkStyle;
  objectSnapEnabled: boolean;
  onSelectInkStyle: (style: CanvasInkStyle) => void;
  onSelectObjectSnap: (enabled: boolean) => void;
  isDarkMode: boolean;
  onSelectColor: (color: CanvasColorKey) => void;
  onSelectStrokeWidth: (width: CanvasStrokeWidth) => void;
  /** Switch between pen, highlighter, eraser and lasso without leaving the strip. */
  onSelectTool?: (tool: CanvasTool) => void;
  eraserSettings?: CanvasEraserSettings;
  onSelectEraserSettings?: (patch: Partial<CanvasEraserSettings>) => void;
  /** Draw and hold to turn a stroke into a line, circle, rectangle… */
  holdToShape?: boolean;
  onSelectHoldToShape?: (enabled: boolean) => void;
}

const STROKE_WIDTHS = [2, 4, 6, 8] as const satisfies readonly CanvasStrokeWidth[];
const ERASER_SIZES = ['small', 'medium', 'large'] as const satisfies readonly CanvasEraserSize[];
const ERASER_SIZE_LABEL: Record<CanvasEraserSize, string> = { small: '작게', medium: '보통', large: '크게' };
/** Tablet-sized targets: a swatch is 28px, every other control 36px. */
const SWATCH = 28;
const CONTROL = 36;

const INK_TOOLS = [
  { tool: 'draw', label: '펜', Icon: PenTool },
  { tool: 'highlighter', label: '형광펜', Icon: Highlighter },
  { tool: 'eraser', label: '지우개', Icon: Eraser },
  { tool: 'lasso', label: '올가미 선택', Icon: Lasso },
] as const satisfies readonly { tool: CanvasTool; label: string; Icon: typeof PenTool }[];

export type StripOrientation = 'horizontal' | 'vertical';
interface StripLayout {
  readonly orientation: StripOrientation;
  /** Top-left inside the canvas, in screen pixels; null keeps the default top-centre spot. */
  readonly position: { readonly x: number; readonly y: number } | null;
}
const STRIP_LAYOUT_KEY = 'chois_canvas_strip_layout';
const DEFAULT_STRIP_LAYOUT: StripLayout = { orientation: 'horizontal', position: null };

function readStripLayout(): StripLayout {
  try {
    const raw = typeof window === 'undefined' ? null : window.localStorage.getItem(STRIP_LAYOUT_KEY);
    if (!raw) return DEFAULT_STRIP_LAYOUT;
    const value = JSON.parse(raw) as Partial<StripLayout>;
    const orientation = value.orientation === 'vertical' ? 'vertical' : 'horizontal';
    const position = value.position && Number.isFinite(value.position.x) && Number.isFinite(value.position.y)
      ? { x: value.position.x, y: value.position.y }
      : null;
    return { orientation, position };
  } catch {
    return DEFAULT_STRIP_LAYOUT;
  }
}

function saveStripLayout(layout: StripLayout): void {
  try {
    if (typeof window !== 'undefined') window.localStorage.setItem(STRIP_LAYOUT_KEY, JSON.stringify(layout));
  } catch { /* Placement is a convenience; storage may be unavailable. */ }
}

/** Keep the strip fully inside the canvas, with a small margin. */
function clampToContainer(
  position: { x: number; y: number },
  strip: { width: number; height: number },
  container: { width: number; height: number },
): { x: number; y: number } {
  const margin = 8;
  return {
    x: Math.round(Math.min(Math.max(margin, position.x), Math.max(margin, container.width - strip.width - margin))),
    y: Math.round(Math.min(Math.max(margin, position.y), Math.max(margin, container.height - strip.height - margin))),
  };
}

/** Tools that show the strip: everything needed while writing by hand. */
export function isInkStripTool(tool: CanvasTool): boolean {
  return tool === 'draw' || tool === 'highlighter' || tool === 'eraser' || tool === 'lasso';
}

/**
 * Circle drawn around the chosen swatch. Inline box-shadow rather than
 * Tailwind ring utilities: the package stylesheet ships only the utilities it
 * defines, and `ring-*` is not among them, so a class-based ring never showed.
 */
export function selectedSwatchRing(color: string, isDarkMode: boolean): React.CSSProperties {
  const gap = isDarkMode ? '#0f172a' : '#ffffff';
  return { boxShadow: `0 0 0 2px ${gap}, 0 0 0 4px ${color}` };
}

/**
 * One slim strip for handwriting: pen · highlighter · eraser · lasso on the
 * left, then whatever the active tool needs — colours and widths for ink,
 * size and scope for the eraser. Switching pen ↔ eraser ↔ lasso therefore
 * never leaves the strip. Smoothing and object snap, which rarely change,
 * open from the gear. Hosts can move the strip below their own chrome with
 * `[data-canvas-pen-palette] { top: … }`.
 */
export function CanvasPenPalette({
  tool,
  activeColor,
  customColor,
  onSelectCustomColor,
  drawStrokeWidth,
  drawInkStyle,
  objectSnapEnabled,
  onSelectInkStyle,
  onSelectObjectSnap,
  isDarkMode,
  onSelectColor,
  onSelectStrokeWidth,
  onSelectTool,
  eraserSettings,
  onSelectEraserSettings,
  holdToShape,
  onSelectHoldToShape,
}: CanvasPenPaletteProps) {
  const [openPanel, setOpenPanel] = useState<'wheel' | 'settings' | null>(null);
  const [layout, setLayout] = useState<StripLayout>(readStripLayout);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startY: number; originX: number; originY: number } | null>(null);
  const visible = isInkStripTool(tool);
  const vertical = layout.orientation === 'vertical';

  const updateLayout = (next: StripLayout) => {
    setLayout(next);
    saveStripLayout(next);
  };
  const measure = () => {
    const wrapper = wrapperRef.current;
    const container = (wrapper?.offsetParent ?? wrapper?.parentElement) as HTMLElement | null | undefined;
    if (!wrapper || !container) return null;
    return { wrapper: wrapper.getBoundingClientRect(), container: container.getBoundingClientRect() };
  };
  // A remembered spot can fall outside a smaller screen, or the strip can grow
  // when the tool or orientation changes: pull it back inside the canvas.
  useLayoutEffect(() => {
    if (!visible || !layout.position) return;
    const rects = measure();
    if (!rects || rects.container.width === 0) return;
    const clamped = clampToContainer(layout.position, rects.wrapper, rects.container);
    if (clamped.x !== layout.position.x || clamped.y !== layout.position.y) updateLayout({ ...layout, position: clamped });
  });

  const startDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    const rects = measure();
    if (!rects) return;
    event.preventDefault();
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: rects.wrapper.left - rects.container.left,
      originY: rects.wrapper.top - rects.container.top,
    };
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* capture is optional */ }
  };
  const moveDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const rects = measure();
    if (!rects) return;
    const position = clampToContainer(
      { x: drag.originX + event.clientX - drag.startX, y: drag.originY + event.clientY - drag.startY },
      rects.wrapper,
      rects.container,
    );
    setLayout(prev => ({ ...prev, position }));
  };
  const endDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setLayout(prev => { saveStripLayout(prev); return prev; });
  };
  const nudge = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const step = event.shiftKey ? 64 : 16;
    const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
    if (event.key === 'Home') { event.preventDefault(); updateLayout({ ...layout, position: null }); return; }
    if (!delta) return;
    const rects = measure();
    if (!rects) return;
    event.preventDefault();
    const from = layout.position ?? { x: rects.wrapper.left - rects.container.left, y: rects.wrapper.top - rects.container.top };
    updateLayout({ ...layout, position: clampToContainer({ x: from.x + delta[0], y: from.y + delta[1] }, rects.wrapper, rects.container) });
  };

  if (!visible) return null;
  // The default vertical spot is the right edge; a dragged strip opens toward the wider side.
  const opensLeft = layout.position
    ? layout.position.x > (typeof window === 'undefined' ? 0 : window.innerWidth / 2)
    : true;
  const isInk = tool === 'draw' || tool === 'highlighter';
  const isEraser = tool === 'eraser';
  const currentColor = customColor ?? CANVAS_COLORS[activeColor].border;
  const isHighlighter = tool === 'highlighter';
  const panel = isInk ? openPanel : null;
  const toggle = (next: 'wheel' | 'settings') => setOpenPanel(open => (open === next ? null : next));

  const surface = isDarkMode
    ? 'bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40'
    : 'bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40';
  const plainButton = isDarkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-700';
  const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500';
  const divider = (
    <span
      aria-hidden="true"
      style={{ width: vertical ? 24 : 1, height: vertical ? 1 : 24, flex: 'none', alignSelf: 'center', background: isDarkMode ? '#334155' : '#e2e8f0' }}
    />
  );
  /** A row of controls when horizontal; a compact grid of `columns` when vertical. */
  const group = (gap: number, columns: number, padding = 0): React.CSSProperties => (vertical
    ? { display: 'grid', gridTemplateColumns: `repeat(${columns}, auto)`, gap, padding, justifyContent: 'center', flex: 'none' }
    : { display: 'flex', alignItems: 'center', gap, padding, flex: 'none' });
  const pressedStyle = { background: '#2563eb', color: '#ffffff' } as const;
  const textToggle = (label: string, pressed: boolean, onClick: () => void, title: string) => (
    <button
      key={label}
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      title={title}
      onClick={onClick}
      className={`rounded-lg px-2 py-1 text-xs font-semibold ${focusRing} ${plainButton}`}
      style={{ minHeight: CONTROL, whiteSpace: 'nowrap', flex: 'none', ...(pressed ? pressedStyle : {}) }}
    >{label}</button>
  );
  const ariaLabel = isHighlighter ? '형광펜 설정' : isEraser ? '지우개 설정' : tool === 'lasso' ? '올가미 선택' : '펜 설정';

  return (
    <div
      ref={wrapperRef}
      data-canvas-pen-palette="true"
      data-canvas-pen-current-color={currentColor}
      data-canvas-strip-orientation={layout.orientation}
      data-canvas-strip-moved={layout.position ? 'true' : undefined}
      // Without a remembered spot the strip sits top-centre (hosts may move
      // that default with `[data-canvas-pen-palette] { top: … }`); once
      // dragged, inline left/top win over any stylesheet.
      className={`absolute z-40 pointer-events-auto${layout.position ? '' : ' top-4'}`}
      style={layout.position
        ? { left: layout.position.x, top: layout.position.y, maxWidth: 'calc(100% - 16px)', maxHeight: 'calc(100% - 16px)', display: 'flex', flexDirection: 'column' }
        : vertical
          // Default vertical spot: the right edge, clear of a host's left rail.
          ? { right: 16, maxHeight: 'calc(100% - 96px)', display: 'flex', flexDirection: 'column' }
          : { left: '50%', transform: 'translateX(-50%)', maxWidth: 'calc(100% - 32px)', maxHeight: 'calc(100% - 96px)', display: 'flex', flexDirection: 'column' }}
      onPointerDown={e => e.stopPropagation()}
      onClick={e => e.stopPropagation()}
    >
      <div
        role="toolbar"
        aria-label={ariaLabel}
        aria-orientation={layout.orientation}
        className={`border shadow-xl backdrop-blur-md ${surface}`}
        style={{
          display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center', gap: 8,
          padding: vertical ? '10px 6px' : '6px 10px', borderRadius: vertical ? 24 : 999,
          overflowX: vertical ? 'hidden' : 'auto', overflowY: vertical ? 'auto' : 'hidden',
          // Shrinkable inside the flex-column wrapper, so a strip longer than
          // the screen scrolls instead of running off it.
          scrollbarWidth: 'none', boxSizing: 'border-box', maxWidth: '100%', minHeight: 0, minWidth: 0,
        }}
      >
        <div style={group(0, 2)}>
          <button
            type="button"
            aria-label="필기 막대 이동"
            title="끌어서 옮기기 · 두 번 누르면 원래 자리 · 방향키로도 이동"
            data-canvas-strip-grip="true"
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onDoubleClick={() => updateLayout({ ...layout, position: null })}
            onKeyDown={nudge}
            className={`rounded-lg flex items-center justify-center ${focusRing} ${plainButton}`}
            style={{ width: vertical ? CONTROL : 22, height: vertical ? 22 : CONTROL, flex: 'none', cursor: 'grab', touchAction: 'none' }}
          ><GripVertical className="w-4 h-4" aria-hidden="true" style={vertical ? { transform: 'rotate(90deg)' } : undefined} /></button>
        </div>
        {onSelectTool && (
          <>
            <div role="radiogroup" aria-label="필기 도구" style={group(2, 2)}>
              {INK_TOOLS.map(({ tool: option, label, Icon }) => {
                const active = tool === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    aria-label={label}
                    title={label}
                    data-canvas-strip-tool={option}
                    onClick={() => onSelectTool(option)}
                    className={`rounded-lg flex items-center justify-center ${focusRing} ${plainButton}`}
                    style={{ width: CONTROL, height: CONTROL, flex: 'none', ...(active ? pressedStyle : {}) }}
                  ><Icon className="w-4 h-4" aria-hidden="true" /></button>
                );
              })}
            </div>
            {divider}
          </>
        )}

        {isInk && (
          <>
            <div role="radiogroup" aria-label="펜 색상 선택" style={group(6, 3, 4)}>
              {CANVAS_COLOR_KEYS.map(key => {
                const colorDef = CANVAS_COLORS[key];
                const isSelected = !customColor && activeColor === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    title={`${colorDef.label} 선택`}
                    aria-label={colorDef.label}
                    onClick={() => onSelectColor(key)}
                    data-canvas-pen-color={key}
                    data-selected={isSelected ? 'true' : undefined}
                    className={`rounded-full ${focusRing}`}
                    style={{
                      width: SWATCH, height: SWATCH, flex: 'none',
                      backgroundColor: colorDef.border,
                      border: `1px solid ${colorDef.border}`,
                      ...(isSelected ? selectedSwatchRing(colorDef.border, isDarkMode) : {}),
                    }}
                  />
                );
              })}
              {onSelectCustomColor && (
                <button
                  type="button"
                  role="radio"
                  aria-checked={Boolean(customColor)}
                  aria-expanded={panel === 'wheel'}
                  title="직접 색상 고르기"
                  aria-label="직접 색상"
                  data-canvas-pen-custom-color="true"
                  data-selected={customColor ? 'true' : undefined}
                  onClick={() => toggle('wheel')}
                  className={`relative rounded-full ${focusRing}`}
                  style={{
                    width: SWATCH, height: SWATCH, flex: 'none',
                    background: 'conic-gradient(#ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)',
                    ...(customColor ? selectedSwatchRing(customColor, isDarkMode) : {}),
                  }}
                >
                  {customColor && (
                    <span className="absolute rounded-full border-2 border-white" style={{ inset: 5, background: customColor }} />
                  )}
                </button>
              )}
            </div>

            {divider}

            <div role="group" aria-label="두께" style={group(2, 2)}>
              {STROKE_WIDTHS.map(w => {
                const isSelected = drawStrokeWidth === w;
                return (
                  <button
                    key={w}
                    type="button"
                    title={`두께 ${w}px`}
                    aria-label={`두께 ${w}px`}
                    aria-pressed={isSelected}
                    onClick={() => onSelectStrokeWidth(w)}
                    className={`rounded-lg flex items-center justify-center transition-colors ${focusRing} ${isSelected ? 'bg-blue-600 text-white' : plainButton}`}
                    style={{ width: CONTROL, height: CONTROL }}
                  >
                    <span
                      className="rounded-full bg-current"
                      style={{ width: `${Math.max(3, w + 1)}px`, height: `${Math.max(3, w + 1)}px` }}
                    />
                  </button>
                );
              })}
            </div>

            {divider}

            <button
              type="button"
              aria-label="펜 설정 더 보기"
              aria-expanded={panel === 'settings'}
              title="보정 · 개체 정렬"
              data-canvas-pen-settings-toggle="true"
              onClick={() => toggle('settings')}
              className={`rounded-lg flex items-center justify-center ${focusRing} ${plainButton}`}
              style={{ width: CONTROL, height: CONTROL, flex: 'none', ...(panel === 'settings' ? pressedStyle : {}) }}
            ><Settings2 className="w-4 h-4" aria-hidden="true" /></button>
          </>
        )}

        {isEraser && eraserSettings && onSelectEraserSettings && (
          <>
            <div role="radiogroup" aria-label="지우개 크기" style={group(2, 1)}>
              {ERASER_SIZES.map(size => {
                const active = eraserSettings.size === size;
                const diameter = Math.round(ERASER_RADII[size] * 0.8);
                return (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    aria-label={`지우개 ${ERASER_SIZE_LABEL[size]}`}
                    title={`지우개 ${ERASER_SIZE_LABEL[size]}`}
                    onClick={() => onSelectEraserSettings({ size })}
                    className={`rounded-lg flex items-center justify-center ${focusRing} ${plainButton}`}
                    style={{ width: CONTROL, height: CONTROL, flex: 'none', ...(active ? pressedStyle : {}) }}
                  >
                    <span aria-hidden="true" style={{ width: diameter, height: diameter, borderRadius: 999, border: '1.5px solid currentColor' }} />
                  </button>
                );
              })}
            </div>
            {divider}
            {textToggle('손글씨만', eraserSettings.inkOnly, () => onSelectEraserSettings({ inkOnly: !eraserSettings.inkOnly }),
              '켜면 메모지·도형·이미지는 지우지 않고 손글씨만 지웁니다')}
            {textToggle('획 전체', eraserSettings.wholeStroke, () => onSelectEraserSettings({ wholeStroke: !eraserSettings.wholeStroke }),
              '켜면 닿은 획을 통째로 지웁니다. 끄면 닿은 부분만 지웁니다')}
          </>
        )}

        {tool === 'lasso' && (
          <span className="text-xs font-semibold" style={{ whiteSpace: 'nowrap', padding: vertical ? '2px 0' : '0 6px', flex: 'none' }}>감싸서 선택</span>
        )}

        {divider}
        <button
          type="button"
          aria-label={vertical ? '가로로 놓기' : '세로로 놓기'}
          title={vertical ? '필기 막대를 가로로' : '필기 막대를 세로로'}
          data-canvas-strip-orientation-toggle="true"
          onClick={() => { setOpenPanel(null); updateLayout({ ...layout, orientation: vertical ? 'horizontal' : 'vertical' }); }}
          className={`rounded-lg flex items-center justify-center ${focusRing} ${plainButton}`}
          style={{ width: CONTROL, height: CONTROL, flex: 'none' }}
        ><RotateCw className="w-4 h-4" aria-hidden="true" /></button>
      </div>

      {panel && (
        <div
          data-canvas-pen-color-wheel={panel === 'wheel' ? 'true' : undefined}
          data-canvas-pen-settings={panel === 'settings' ? 'true' : undefined}
          className={`border shadow-xl backdrop-blur-md ${surface}`}
          style={{
            position: 'absolute',
            // Below a horizontal strip; beside a vertical one, on the side with room.
            ...(vertical
              ? (opensLeft ? { top: 0, right: 'calc(100% + 8px)' } : { top: 0, left: 'calc(100% + 8px)' })
              : { top: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)' }),
            padding: 10, borderRadius: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          }}
        >
          {panel === 'wheel' && onSelectCustomColor && (
            <CanvasColorWheel value={currentColor} onChange={onSelectCustomColor} />
          )}
          {panel === 'settings' && (
            <>
              <div role="group" aria-label="새 획 보정" style={{ display: 'flex', gap: 2 }}>
                {textToggle('보정 끔', drawInkStyle === 'raw', () => onSelectInkStyle('raw'), '새로 그리는 획에 적용 · Apple Pencil 필압 반영')}
                {textToggle('보정 켬', drawInkStyle === 'smoothed', () => onSelectInkStyle('smoothed'), '새로 그리는 획에 적용')}
              </div>
              {onSelectHoldToShape && (
                <button
                  type="button"
                  aria-label="멈추면 도형"
                  aria-pressed={Boolean(holdToShape)}
                  title="그리고 펜을 잠깐 멈추면 직선·원·사각형·삼각형으로 바꿉니다"
                  className={`rounded-lg px-2 py-1 text-xs font-semibold ${focusRing} ${plainButton}`}
                  style={{ minHeight: CONTROL, whiteSpace: 'nowrap' }}
                  onClick={() => onSelectHoldToShape(!holdToShape)}
                >멈추면 도형 {holdToShape ? '켬' : '끔'}</button>
              )}
              <button
                type="button"
                aria-label="개체 정렬"
                aria-pressed={objectSnapEnabled}
                title="개체 이동 시 주변 개체에 자동 정렬"
                className={`rounded-lg px-2 py-1 text-xs font-semibold ${focusRing} ${plainButton}`}
                style={{ minHeight: CONTROL, whiteSpace: 'nowrap' }}
                onClick={() => onSelectObjectSnap(!objectSnapEnabled)}
              >개체 정렬 {objectSnapEnabled ? '켬' : '끔'}</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
