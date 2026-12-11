import React, { useState } from 'react';
import { Settings2 } from 'lucide-react';
import { CanvasColorWheel } from './CanvasColorWheel';
import { CANVAS_COLORS, CANVAS_COLOR_KEYS } from '../core/index.ts';
import type { CanvasColorKey, CanvasInkStyle, CanvasStrokeWidth } from '../core/index.ts';
import type { CanvasTool } from './InfiniteCanvas';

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
}

const STROKE_WIDTHS = [2, 4, 6, 8] as const satisfies readonly CanvasStrokeWidth[];
const SWATCH = 24;
const CONTROL = 28;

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
 * One slim strip: colours, custom colour, widths and a settings button.
 *
 * The earlier card stacked a "current colour" bar, the smoothing toggle and
 * object snap under the swatches and covered the host's top toolbar. The
 * ring on the chosen swatch already says which colour is current, and the
 * two rarely changed settings now open from the gear, so the strip keeps
 * every per-stroke choice one tap away while covering about a third of the
 * area. Hosts can move it below their own chrome with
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
}: CanvasPenPaletteProps) {
  const [openPanel, setOpenPanel] = useState<'wheel' | 'settings' | null>(null);
  const isDrawing = tool === 'draw' || tool === 'highlighter';
  if (!isDrawing) return null;
  const currentColor = customColor ?? CANVAS_COLORS[activeColor].border;
  const isHighlighter = tool === 'highlighter';
  const toggle = (panel: 'wheel' | 'settings') => setOpenPanel(open => (open === panel ? null : panel));

  const surface = isDarkMode
    ? 'bg-slate-900/90 border-slate-700 text-slate-200 shadow-slate-950/40'
    : 'bg-white/90 border-slate-200 text-slate-700 shadow-slate-300/40';
  const plainButton = isDarkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-700';
  const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500';
  const divider = (
    <span aria-hidden="true" style={{ width: 1, height: 20, flex: 'none', background: isDarkMode ? '#334155' : '#e2e8f0' }} />
  );
  const settingButton = (label: string, pressed: boolean, onClick: () => void, title: string) => (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      title={title}
      onClick={onClick}
      className={`rounded-lg px-2 py-1 text-xs font-semibold ${focusRing} ${plainButton}`}
      style={{ minHeight: CONTROL, whiteSpace: 'nowrap', ...(pressed ? { background: '#2563eb', color: '#ffffff' } : {}) }}
    >{label}</button>
  );

  return (
    <div
      data-canvas-pen-palette="true"
      data-canvas-pen-current-color={currentColor}
      className="absolute top-4 z-40 pointer-events-auto"
      style={{ left: '50%', transform: 'translateX(-50%)', maxWidth: 'calc(100% - 32px)' }}
      onPointerDown={e => e.stopPropagation()}
      onClick={e => e.stopPropagation()}
    >
      <div
        role="toolbar"
        aria-label={isHighlighter ? '형광펜 설정' : '펜 설정'}
        className={`border shadow-xl backdrop-blur-md ${surface}`}
        style={{
          display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', borderRadius: 999,
          overflowX: 'auto', scrollbarWidth: 'none', boxSizing: 'border-box', maxWidth: '100%',
        }}
      >
        <div role="radiogroup" aria-label="펜 색상 선택" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: 4, flex: 'none' }}>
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
              aria-expanded={openPanel === 'wheel'}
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
                <span className="absolute rounded-full border-2 border-white" style={{ inset: 4, background: customColor }} />
              )}
            </button>
          )}
        </div>

        {divider}

        <div role="group" aria-label="두께" style={{ display: 'flex', alignItems: 'center', gap: 2, flex: 'none' }}>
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
          aria-expanded={openPanel === 'settings'}
          title="보정 · 개체 정렬"
          data-canvas-pen-settings-toggle="true"
          onClick={() => toggle('settings')}
          className={`rounded-lg flex items-center justify-center ${focusRing} ${openPanel === 'settings' ? 'bg-blue-600 text-white' : plainButton}`}
          style={{ width: CONTROL, height: CONTROL, flex: 'none' }}
        ><Settings2 className="w-4 h-4" aria-hidden="true" /></button>
      </div>

      {openPanel && (
        <div
          data-canvas-pen-color-wheel={openPanel === 'wheel' ? 'true' : undefined}
          data-canvas-pen-settings={openPanel === 'settings' ? 'true' : undefined}
          className={`border shadow-xl backdrop-blur-md ${surface}`}
          style={{
            position: 'absolute', top: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)',
            padding: 10, borderRadius: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          }}
        >
          {openPanel === 'wheel' && onSelectCustomColor && (
            <CanvasColorWheel value={currentColor} onChange={onSelectCustomColor} />
          )}
          {openPanel === 'settings' && (
            <>
              <div role="group" aria-label="새 획 보정" style={{ display: 'flex', gap: 2 }}>
                {settingButton('보정 끔', drawInkStyle === 'raw', () => onSelectInkStyle('raw'), '새로 그리는 획에 적용')}
                {settingButton('보정 켬', drawInkStyle === 'smoothed', () => onSelectInkStyle('smoothed'), '새로 그리는 획에 적용')}
              </div>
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
