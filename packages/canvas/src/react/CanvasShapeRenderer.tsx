import { useEffect, useRef, useState } from 'react';
import type {
  CSSProperties,
  Dispatch,
  HTMLAttributes,
  KeyboardEvent,
  ReactElement,
  ReactNode,
  RefObject,
  SetStateAction,
} from 'react';
import { CANVAS_COLORS } from '../core/index.ts';
import type { CanvasShape } from './InfiniteCanvas';
import {
  effectiveBorder,
  effectiveFill,
  effectiveText,
  polygonPoints,
  safeAssetUrl,
  shapeHtml,
  shapePlainText,
} from './canvasGeometry';
import {
  fontSizeForShape,
  fontStackForShape,
  noteFontSizeForShape,
  textAlignForShape,
} from './canvasText';
import { CANVAS_UI_COLORS } from './theme';
import { isDiagramShape } from './canvasDiagram';

interface CanvasShapeRendererOptions {
  camera: { readonly z: number };
  editingId: string | null;
  isDarkMode: boolean;
  editorRef: RefObject<HTMLDivElement | null>;
  commitEditorHtml: () => void;
  onEditorKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
  setShapes: Dispatch<SetStateAction<CanvasShape[]>>;
  onDirty: () => void;
  renderDiagram?: (shape: CanvasShape) => ReactNode;
}

interface CanvasShapeRenderer {
  renderEditor: (extra: string, style?: CSSProperties) => ReactElement;
  renderShapeBody: (shape: CanvasShape) => ReactNode;
}

interface CardTypeLabelProps {
  category: string | undefined;
  onCommit: (category: string) => void;
}

/** Ink gestures belong to the canvas, including those that start on labels. */
function canvasOwnsInk(element: Element): boolean {
  const canvas = element.closest('[data-canvas-board-id]');
  return canvas?.getAttribute('data-canvas-pen-mode') === 'true'
    || ['draw', 'highlighter', 'eraser'].includes(canvas?.getAttribute('data-canvas-active-tool') ?? '');
}

/**
 * The [ TYPE ] bracket of a card. A single tap opens it for editing; blur or
 * Enter commits, normalised to uppercase like the inspector field.
 *
 * Keep the label non-editable until intentionally activated, so idle cards
 * do not expose text-input targets to native handwriting recognition.
 */
function CardTypeLabel({ category, onCommit }: CardTypeLabelProps) {
  const [editing, setEditing] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (editing) ref.current?.focus();
  }, [editing]);
  return (
    <div
      // Remount on each transition so React's text replaces whatever was
      // typed, even when the normalised category did not change.
      key={editing ? 'edit' : 'view'}
      ref={ref}
      data-canvas-card-type
      role={editing ? 'textbox' : 'button'}
      aria-label="카드 유형 편집"
      tabIndex={0}
      className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2 outline-none"
      contentEditable={editing}
      suppressContentEditableWarning
      onPointerDown={e => {
        // The very first Pencil press must reach the canvas to enable pen mode.
        if (e.pointerType === 'pen' || canvasOwnsInk(e.currentTarget)) return;
        e.stopPropagation();
      }}
      onDoubleClick={e => e.stopPropagation()}
      onClick={e => {
        if (editing || canvasOwnsInk(e.currentTarget)) return;
        setEditing(true);
      }}
      onBlur={e => {
        if (!editing) return;
        const raw = (e.currentTarget.textContent || '').replace(/^\[\s*|\s*\]$/g, '').trim();
        onCommit(raw.toUpperCase() || 'ENTITY');
        setEditing(false);
      }}
      onKeyDown={e => {
        if (!editing && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          e.stopPropagation();
          if (!canvasOwnsInk(e.currentTarget)) setEditing(true);
        } else if (editing && e.key === 'Enter') {
          e.preventDefault();
          e.stopPropagation();
          e.currentTarget.blur();
        }
      }}
    >
      [ {category || 'ENTITY'} ]
    </div>
  );
}

export function createCanvasShapeRenderer({
  camera,
  editingId,
  isDarkMode,
  editorRef,
  commitEditorHtml,
  onEditorKeyDown,
  setShapes,
  onDirty,
  renderDiagram,
}: CanvasShapeRendererOptions): CanvasShapeRenderer {
  const editorClasses = 'canvas-rich-text w-full h-full outline-none whitespace-pre-wrap break-words overflow-hidden';
  const renderEditor = (extra: string, style?: CSSProperties) => (
    <div
      // Distinct from the read-only view's key on purpose. Both are plain divs
      // in the same slot, so without it React reuses the DOM node when editing
      // ends — and the contenteditable's children, written imperatively and
      // therefore invisible to React, survive alongside the new content.
      key="canvas-editor"
      ref={editorRef}
      role="textbox"
      aria-multiline="true"
      aria-label="텍스트 편집"
      data-canvas-editor
      contentEditable
      suppressContentEditableWarning
      onInput={commitEditorHtml}
      onBlur={commitEditorHtml}
      onDoubleClick={e => e.stopPropagation()}
      onKeyDown={onEditorKeyDown}
      className={`${editorClasses} ${extra}`}
      style={style}
    />
  );

  const renderShapeBody = (s: CanvasShape) => {
    const palette = CANVAS_COLORS[s.color ?? 'blue'];
    const isEditing = editingId === s.id;
    const html = shapeHtml(s);

    if (s.type === 'frame') {
      const strokeWidth = s.strokeWidth ?? 2;
      return (
        <div
          data-canvas-stroke-width={strokeWidth}
          className="w-full h-full rounded"
          style={{ border: `${strokeWidth / camera.z}px solid ${isDarkMode ? CANVAS_UI_COLORS.slate600 : CANVAS_UI_COLORS.slate400}` }}
        >
          <div
            data-canvas-frame-label={s.id}
            className="absolute font-semibold"
            style={{
              top: -22 / camera.z,
              left: 0,
              fontSize: 13 / camera.z,
              color: isDarkMode ? CANVAS_UI_COLORS.slate400 : CANVAS_UI_COLORS.muted,
            }}
          >
            {isEditing
              ? renderEditor('', { fontSize: 13 / camera.z })
              : (shapePlainText(s) || '프레임')}
          </div>
        </div>
      );
    }

    if (s.type === 'note') {
      // Paper card: flat fill, soft drop shadow toward the desk, 2px corners,
      // text centred and shrunk to fit the box.
      const noteFontSize = noteFontSizeForShape(s);
      return (
        <div
          className="w-full h-full flex items-center p-3"
          style={{
            background: effectiveFill(s),
            color: palette.text,
            borderRadius: 2,
            boxShadow: `0 ${3 / camera.z}px ${10 / camera.z}px rgba(15,23,42,0.18)`,
          }}
        >
          {isEditing
            ? renderEditor('font-medium', { color: effectiveText(s), fontSize: noteFontSize, fontFamily: fontStackForShape(s), textAlign: textAlignForShape(s) })
            : html
              ? <div data-canvas-text-view key="canvas-view" className="canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden" style={{ maxHeight: '100%', color: effectiveText(s), fontSize: noteFontSize, fontFamily: fontStackForShape(s), textAlign: textAlignForShape(s) }} dangerouslySetInnerHTML={{ __html: html }} />
              : <div data-canvas-text-view key="canvas-view" className="canvas-rich-text w-full font-medium whitespace-pre-wrap break-words overflow-hidden" style={{ color: effectiveText(s), fontSize: noteFontSize, fontFamily: fontStackForShape(s), textAlign: textAlignForShape(s) }}><span className="opacity-40">메모 입력...</span></div>}
        </div>
      );
    }

    if (s.type === 'card') {
      const isGlass = s.cardStyle === 'glass';
      if (isDiagramShape(s) && renderDiagram && !isEditing) {
        return (
          <div className="w-full h-full overflow-hidden rounded-2xl" data-canvas-diagram>
            {renderDiagram(s)}
          </div>
        );
      }
      return (
        <div
          className="w-full h-full flex flex-col p-4 rounded-2xl text-white overflow-hidden"
          style={{
            background: isGlass ? CANVAS_UI_COLORS.glassFill : (s.fillColor ?? CANVAS_UI_COLORS.slateCard),
            backdropFilter: isGlass ? 'blur(12px)' : undefined,
            WebkitBackdropFilter: isGlass ? 'blur(12px)' : undefined,
            border: `1px solid ${isGlass ? CANVAS_UI_COLORS.glassBorder : CANVAS_UI_COLORS.darkBorder}`,
            boxShadow: isGlass ? CANVAS_UI_COLORS.glassShadow : CANVAS_UI_COLORS.cardShadow,
          }}
        >
          {/* Tap the [ ENTITY ] bracket to rename the type in place. */}
          <CardTypeLabel
            category={s.category}
            onCommit={next => {
              setShapes(prev => prev.map(x => (x.id === s.id ? { ...x, category: next } : x)));
              onDirty();
            }}
          />
          {isEditing
            ? renderEditor('flex-1 font-medium', { color: s.textColor ?? CANVAS_UI_COLORS.white, fontSize: fontSizeForShape(s), fontFamily: fontStackForShape(s), textAlign: textAlignForShape(s) })
            : <div data-canvas-text-view key="canvas-view" className="canvas-rich-text flex-1 font-medium break-words overflow-hidden" style={{ color: s.textColor ?? CANVAS_UI_COLORS.white, fontSize: fontSizeForShape(s), fontFamily: fontStackForShape(s), textAlign: textAlignForShape(s) }} dangerouslySetInnerHTML={{ __html: html }} />}
          <div className="text-[11px] text-slate-300 border-t border-white/10 pt-2 mt-1">
            • Type: {s.category || 'Entity'}
          </div>
        </div>
      );
    }

    if (s.type === 'text') {
      const tone = isDarkMode ? 'text-slate-100' : 'text-slate-900';
      const textViewProps = {
        className: `canvas-rich-text w-full h-full font-medium whitespace-pre-wrap break-words ${tone}`,
        style: {
          color: s.textColor, fontSize: fontSizeForShape(s), fontFamily: fontStackForShape(s),
          textAlign: textAlignForShape(s),
          alignContent: s.verticalAlign === 'bottom' ? 'safe end' : s.verticalAlign === 'middle' ? 'safe center' : 'start',
        },
      } satisfies Pick<HTMLAttributes<HTMLDivElement>, 'className' | 'style'>;
      if (isEditing) return renderEditor(`font-medium ${tone}`, textViewProps.style);
      if (html) return (
        <div
          data-canvas-text-view
          key="canvas-view"
          {...textViewProps}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
      return (
        <div data-canvas-text-view key="canvas-view" {...textViewProps}>
          <span className="opacity-40">텍스트 입력...</span>
        </div>
      );
    }

    if (s.type === 'image') {
      const assetUrl = safeAssetUrl(s.src);
      if (!assetUrl) return null;
      return (
        <img
          src={assetUrl}
          alt={s.fileName || '캔버스 이미지'}
          className="w-full h-full object-contain pointer-events-none rounded-lg"
          draggable={false}
        />
      );
    }

    // Shape family — rect / ellipse and the polygon variants (triangle, diamond,
    // hexagon, star). Polygons draw as an SVG under the text overlay so the
    // fill/border follow the same palette + override semantics as rect/ellipse.
    const fill = effectiveFill(s);
    const border = effectiveBorder(s);
    const textCol = effectiveText(s);
    const isPolygon = s.type === 'triangle' || s.type === 'diamond' || s.type === 'hexagon' || s.type === 'star';

    if (isPolygon) {
      const strokeWidth = s.strokeWidth ?? 2;
      return (
        <div className="relative w-full h-full">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox={`0 0 ${s.w} ${s.h}`} preserveAspectRatio="none">
            <polygon data-canvas-stroke-width={strokeWidth} points={polygonPoints(s.type, s.w, s.h)} fill={fill} stroke={border} strokeWidth={strokeWidth / camera.z} strokeLinejoin="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center p-3" style={{ color: textCol }}>
            {isEditing
              ? renderEditor('font-medium', { color: textCol, fontSize: fontSizeForShape(s), fontFamily: fontStackForShape(s), textAlign: textAlignForShape(s) })
              : <div data-canvas-text-view key="canvas-view" className="canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden" style={{ fontSize: fontSizeForShape(s), fontFamily: fontStackForShape(s), textAlign: textAlignForShape(s) }} dangerouslySetInnerHTML={{ __html: html }} />}
          </div>
        </div>
      );
    }

    // rect / ellipse — also used for the file-attachment card.
    const assetUrl = safeAssetUrl(s.src);
    const strokeWidth = s.type === 'rect' || s.type === 'ellipse' ? s.strokeWidth ?? 2 : 2;
    return (
      <div
        data-canvas-stroke-width={strokeWidth}
        className={`w-full h-full flex items-center justify-center p-3 ${s.type === 'ellipse' ? 'rounded-full' : 'rounded-xl'}`}
        style={{ background: fill, border: `${strokeWidth / camera.z}px solid ${border}`, color: textCol }}
      >
        {isEditing ? renderEditor('font-medium', { color: textCol, fontSize: fontSizeForShape(s), fontFamily: fontStackForShape(s), textAlign: textAlignForShape(s) }) : (
          <div data-canvas-text-view key="canvas-view" className="canvas-rich-text font-medium whitespace-pre-wrap break-words overflow-hidden" style={{ fontSize: fontSizeForShape(s), fontFamily: fontStackForShape(s), textAlign: textAlignForShape(s) }}>
            <div dangerouslySetInnerHTML={{ __html: html }} />
            {assetUrl && (
              <a
                href={assetUrl}
                target="_blank"
                rel="noreferrer"
                onPointerDown={e => e.stopPropagation()}
                className="block mt-1 text-[11px] underline opacity-70"
              >
                파일 열기
              </a>
            )}
          </div>
        )}
      </div>
    );
  };
  return { renderEditor, renderShapeBody };
}
