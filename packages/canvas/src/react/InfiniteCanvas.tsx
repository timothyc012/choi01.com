import React, { forwardRef, useLayoutEffect } from 'react';
import './styles.css';
export { canvasKeyCode } from './keyboardShortcuts';
import canvasCssText from './styles.css?inline';

if (typeof document !== 'undefined' && !document.querySelector('style[data-invoicex-canvas]')) {
  const style = document.createElement('style');
  style.setAttribute('data-invoicex-canvas', '');
  style.textContent = canvasCssText;
  document.head.appendChild(style);
}
import {
  AlignCenter, AlignLeft, AlignRight, Bold, ChevronDown, ChevronLeft, ChevronRight,
  Italic, List, ListOrdered, Minus, Palette, Plus, Underline, X,
} from 'lucide-react';
import {
  CANVAS_COLORS,
  CANVAS_COLOR_KEYS,
  CANVAS_FONTS,
  SHAPE_TOOLS,
  parseCanvasShape,
  sanitizeCanvasFontFamily,
  validateCanvasAssetUrl,
  validateCanvasCssColor,
  smartZoomTarget,
} from '../core/index.ts';
import type {
  CanvasColorKey,
  CanvasComment,
  CanvasFontKey,
  CanvasShape as DocumentCanvasShape,
  CanvasShapeType,
  CanvasStrokeWidth,
  CanvasTextAlign,
  CanvasTool as CoreCanvasTool,
  OrthogonalVariant,
} from '../core/index.ts';
import {
  CANVAS_FONT_KEYS,
  canvasFontFromValue,
  fittedTextBoxSizeFromMeasurement,
  listKindForShape,
  TEXT_BOX_MAX_WIDTH,
} from './canvasText';
import { CANVAS_UI_COLORS } from './theme';
import { CanvasVectorLayer } from './CanvasVectorLayer';
import { CanvasObjectLayer } from './CanvasObjectLayer';
import { CanvasInspector } from './CanvasInspector';
import { CanvasFloatingBar } from './CanvasFloatingBar';
import { CanvasPenPalette } from './CanvasPenPalette';
import { CanvasPenModeExit } from './CanvasPenModeExit';
import { createCanvasShapeRenderer } from './CanvasShapeRenderer';
import { type Interaction } from './useCanvasPointerInteractions';
import { useCanvasViewport } from './useCanvasViewport';
import { useCanvasTextEditing } from './useCanvasTextEditing';
import { useCanvasPreferences, type CanvasPreferenceOptions } from './useCanvasPreferences';
import { useCanvasEditorState } from './useCanvasEditorState';
import { useCanvasViewInteractions } from './useCanvasViewInteractions';
import { useCanvasSelectionActions } from './useCanvasSelectionActions';
import { useCanvasRuntimeInteractions } from './useCanvasRuntimeInteractions';
import { getCanvasRenderConfig } from './canvasRenderConfig';
import { paintLiveStrokes, prepareLiveStrokeCanvas } from './liveStrokeCanvas';
import { CanvasMinimap } from './CanvasMinimap';
import { ERASER_RADII } from './canvasPointerTypes';
import {
  boundsVisible,
  cameraCentering,
  cameraFitting,
  cameraFittingWithPad,
  findShapeIds,
  listCanvasFrames,
  nextShapeId,
  shapesBounds,
} from './canvasView';
import type { CanvasPresentationActions, CanvasViewActions } from './useCanvasKeyboardInteractions';
import { bounds } from './canvasGeometry';
import { buildSelectionCanvasSvg, exportCanvasPng } from './canvasExport';
import { buildMindMapChild, buildMindMapSibling, isMindMapNode, type MindMapBuild } from './canvasMindMap';

/**
 * Self-contained infinite canvas engine.
 *
 * A self-contained React + DOM/SVG editor that behaves identically on local
 * and production hosts without a runtime license or service dependency.
 *
 * Dependency-free apart from React itself, and it deliberately avoids this
 * project's custom Tailwind tokens so the file can be lifted out on its own.
 */

export { CANVAS_COLORS, CANVAS_COLOR_KEYS, CANVAS_FONTS, SHAPE_TOOLS } from '../core/index.ts';
export type { CanvasColorKey, CanvasFontKey, CanvasShapeType, CanvasTextAlign, OrthogonalVariant } from '../core/index.ts';
export { diagramTemplate, getInspectorGroups, isDiagramShape } from './canvasDiagram';
export type { DiagramTemplateKind, InspectorGroup } from './canvasDiagram';
export { CANVAS_TEMPLATES, MAX_NOTES_FROM_LINES, TABLE_LIMITS, notesFromLines, tableShapes } from './canvasTemplates';
export { applyCanvasChanges, diffCanvasShapes, isEmptyCanvasChanges } from './canvasRemoteChanges';
export type { CanvasShapeChanges, RemoteApplyResult } from './canvasRemoteChanges';
import type { RemoteApplyResult } from './canvasRemoteChanges';
export type { CanvasTemplate } from './canvasTemplates';
export type CanvasTool = CoreCanvasTool | 'highlighter';

type EditableCanvasShape<Shape> = Shape extends DocumentCanvasShape
  ? Omit<Shape, 'id' | 'points' | 'pressures' | 'tags' | 'comments' | 'fromId' | 'toId' | 'bend' | 'routing' | 'orthogonalVariant' | 'orthogonalWaypoints' | 'arrowStart' | 'arrowEnd'> & {
      id: string;
      points?: [number, number][];
      pressures?: number[];
      tags?: string[];
      comments?: CanvasComment[];
      fromId?: string;
      toId?: string;
      bend?: number;
      routing?: 'straight' | 'curved' | 'orthogonal';
      orthogonalVariant?: OrthogonalVariant;
      orthogonalWaypoints?: { x: number; y: number }[];
      arrowStart?: 'none' | 'arrow' | 'dot';
      arrowEnd?: 'none' | 'arrow' | 'dot';
    }
  : never;

/** Mutable editor shape view derived from the validated core document union. */
export type CanvasShape = EditableCanvasShape<DocumentCanvasShape>;


interface Camera { x: number; y: number; z: number }

export interface CanvasSnapshot {
  version: 'canvas-v1';
  shapes: CanvasShape[];
  camera: Camera;
}

export interface CanvasSelectionInfo {
  count: number;
  canGroup: boolean;
  canUngroup: boolean;
  isTextual: boolean;
  selectedIds: readonly string[];
}

const MIN_ZOOM = 0.1;
const MAX_ZOOM = 4;
/** Screen-space distance at which a moving edge locks onto a neighbour. */
const SNAP_THRESHOLD = 6;
const TEXTUAL: CanvasShapeType[] = ['note', 'card', 'text', 'rect', 'ellipse', 'triangle', 'diamond', 'hexagon', 'star', 'frame', 'arrow'];

function assertNeverCanvasShape(shape: never): never {
  throw new Error(`Unhandled canvas shape: ${String(shape)}.`);
}

export function applySelectedStrokeWidth(
  shapes: CanvasShape[],
  targetIds: Set<string>,
  strokeWidth: CanvasStrokeWidth,
): CanvasShape[] {
  return shapes.map(shape => {
    if (!targetIds.has(shape.id) || shape.locked) return shape;
    switch (shape.type) {
      case 'arrow':
      case 'frame':
      case 'rect':
      case 'ellipse':
      case 'triangle':
      case 'diamond':
      case 'hexagon':
      case 'star':
      case 'draw':
        return { ...shape, strokeWidth };
      case 'note':
      case 'card':
      case 'text':
      case 'image':
        return shape;
      default:
        return assertNeverCanvasShape(shape);
    }
  });
}

interface SelectedDrawStyle {
  readonly color?: CanvasColorKey;
  readonly strokeWidth?: CanvasStrokeWidth;
  readonly strokeColor?: string;
}

export function applySelectedDrawStyle(
  shapes: CanvasShape[],
  targetIds: Set<string>,
  style: SelectedDrawStyle,
): CanvasShape[] {
  return shapes.map(shape => (
    targetIds.has(shape.id) && shape.type === 'draw' && !shape.locked
      ? { ...shape, ...style }
      : shape
  ));
}

export interface InfiniteCanvasHandle {
  addNote: (color: CanvasColorKey) => void;
  addCard: (label: string, category: string, cardStyle: 'solid' | 'glass', color: CanvasColorKey) => void;
  addText: () => void;
  addShape: (type: 'rect' | 'ellipse', color: CanvasColorKey, text?: string) => void;
  addArrow: () => void;
  addImages: (images: readonly { readonly src: string; readonly fileName: string; readonly w: number; readonly h: number }[]) => void;
  addImage: (src: string, fileName: string, w: number, h: number) => void;
  addFileCard: (fileName: string, src: string, label: string) => void;
  /** Add a mind-map child to the selected node and open its text editor. */
  addMindMapChild: () => void;
  /** Add a mind-map sibling to the selected node and open its text editor. */
  addMindMapSibling: () => void;
  /**
   * Insert a prepared set of shapes (a template from `CANVAS_TEMPLATES`,
   * `notesFromLines`, `tableShapes`, or the host's own) centred in the view.
   * Every shape gets a fresh id; `fromId`/`toId`/`parentId`/`groupId` are
   * remapped inside the set, and references outside it are dropped. Invalid
   * shapes are skipped. One undo step; the new shapes are selected, and the
   * camera zooms out only if the set does not fit. Returns the new ids.
   */
  insertShapes: (shapes: readonly unknown[], options?: { announcement?: string }) => readonly string[];
  /**
   * Apply edits relayed from another device (`{ upserts, removes }`, as made
   * by `diffCanvasShapes`). Upserts are validated; the camera, tool and
   * selection stay, minus removed shapes. No undo step and no `onDirty`, so the
   * host neither echoes nor re-saves them, and undo/redo history is rebased so
   * local undo never reverts them (history entries that become identical are
   * dropped). Removing a shape also removes its bound connectors and children.
   * The shape whose text is being edited keeps the local editor: its change is
   * reported in `skipped`; invalid upserts are reported in `rejected`. In
   * controlled mode the change reaches the parent through `onShapesChange`.
   *
   * Limits: concurrent edits of one shape are last-writer-wins per device and
   * can differ between devices until the next load; paint-order changes are
   * not part of a change set; a drag in progress may overwrite a remote edit
   * of the shape being dragged.
   */
  applyRemoteChanges: (changes: unknown) => RemoteApplyResult;
  updateShapeText: (id: string, text: string) => void;
  setSelectedStrokeWidth: (strokeWidth: CanvasStrokeWidth) => void;
  setActiveColor: (color: CanvasColorKey) => void;
  getActiveColor: () => CanvasColorKey;
  setTool: (tool: CoreCanvasTool) => void;
  /**
   * Pen settings toggle: switch a non-ink tool to `draw`, then open (or close)
   * the pen's 펜 도구 panel. Mirrors Noteful's pen button — first tap picks
   * the pen, second opens its settings.
   */
  togglePenSettings: () => void;
  undo: () => void;
  redo: () => void;
  copySelected: () => void;
  pasteClipboard: () => Promise<void>;
  deleteSelected: () => void;
  duplicateSelected: () => void;
  rotateSelected: (deltaRadians: number) => void;
  group: () => void;
  ungroup: () => void;
  reorderSelected: (direction: 'forward' | 'backward' | 'front' | 'back') => void;
  zoomBy: (factor: number) => void;
  zoomTo: (zoom: number) => void;
  resetZoom: () => void;
  zoomToFit: () => void;
  /** Frames in document order: `{ id, name }` for a host frame list. */
  listFrames: () => readonly { id: string; name: string }[];
  /** Fit the camera to a shape (frames included), zoom capped at 100%. */
  focusShape: (id: string) => void;
  /** Start Miro-style frame presentation at a frame (or the first frame). */
  startPresentation: (frameId?: string) => void;
  /** End frame presentation and restore the pre-presentation camera. */
  stopPresentation: () => void;
  /** True while frame presentation is active. */
  isPresenting: () => boolean;
  autoLayout: () => void;
  exportSvg: () => string | null;
  exportPng: () => Promise<Blob | null>;
  exportSvgForSelection: () => string | null;
  exportPngForSelection: () => Promise<Blob | null>;
  getSnapshot: () => CanvasSnapshot;
  loadSnapshot: (snapshot: unknown) => void;
  /**
   * True while a gesture is in flight (a stroke under the pen, an erase, a
   * drag) or finished ink has not reached the document yet. Hosts can defer
   * autosave until it is false, so saving never competes with writing.
   */
  isInteracting: () => boolean;
}

interface InfiniteCanvasProps extends CanvasPreferenceOptions {
  /** Stable identity used to reset local interaction state on board changes. */
  boardIdentity?: string;
  isDarkMode: boolean;
  tool: CanvasTool;
  activeColor?: CanvasColorKey;
  defaultActiveColor?: CanvasColorKey;
  onActiveColorChange?: (color: CanvasColorKey) => void;
  /** Seeds a tool that has no remembered width; later changes apply to the active tool. */
  drawStrokeWidth?: CanvasStrokeWidth;
  /** Reports the active pen/highlighter width whenever it changes (palette, tool switch). */
  onDrawStrokeWidthChange?: (width: CanvasStrokeWidth) => void;
  onToolChange: (tool: CanvasTool) => void;
  onDirty: () => void;
  onZoomChange?: (zoom: number) => void;
  onSelectionChange?: (info: CanvasSelectionInfo) => void;
  /**
   * Controlled mode: when both are provided the shapes array lives outside the
   * component (usually inside a Yjs-backed collab hook) and every mutation
   * routes through `onShapesChange`. Leave both undefined for the standalone
   * mode used by the benchmark and smoke harnesses.
   */
  shapes?: CanvasShape[];
  onShapesChange?: (updater: (prev: CanvasShape[]) => CanvasShape[]) => void;
  /** Cursors from other peers, if any. Rendered as coloured pointers. */
  peerCursors?: Array<{ id: number; name: string; color: string; x: number; y: number }>;
  /** Called on every pointer move in page space so the outer layer can broadcast. */
  onLocalCursor?: (page: { x: number; y: number } | null) => void;
  renderDiagram?: (shape: CanvasShape) => React.ReactNode;
  /**
   * Handwriting recognizer supplied by the host (for example an OCR service).
   * Receives a PNG of the selected ink and resolves to the recognized text.
   * When set, the floating bar offers "글자로 변환" for ink-only selections.
   */
  onRecognizeHandwriting?: (image: Blob) => Promise<string>;
  /**
   * When set, the floating bar offers "이미지로 저장": the selection is
   * rendered to a PNG and handed over, for the host to share (e.g. to the
   * iPad Photos app) or download.
   */
  onSaveSelectionImage?: (image: Blob) => void | Promise<void>;
  /**
   * Fires when frame presentation starts (true) or ends (false), so the host
   * can hide its own chrome and enter fullscreen around the slideshow.
   */
  onPresentationChange?: (active: boolean) => void;
  /**
   * Name recorded as the author of new shape comments (link/tag/vote/comment
   * metadata). Empty when the host has no signed-in identity.
   */
  currentUserName?: string;
}

/** Where recognized text replaces ink: the ink's box, at least one text line tall. */
export function inkTextBox(ink: readonly CanvasShape[], text: string): { x: number; y: number; w: number; h: number } {
  const minX = Math.min(...ink.map(shape => shape.x));
  const minY = Math.min(...ink.map(shape => shape.y));
  const maxX = Math.max(...ink.map(shape => shape.x + shape.w));
  const maxY = Math.max(...ink.map(shape => shape.y + shape.h));
  const lines = Math.max(1, text.split('\n').length);
  return { x: minX, y: minY, w: Math.max(120, maxX - minX), h: Math.max(44, Math.min(maxY - minY, lines * 40)) };
}

function uid(prefix = 's'): string {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

export const InfiniteCanvas = forwardRef<InfiniteCanvasHandle, InfiniteCanvasProps>(function InfiniteCanvas(
  { boardIdentity = 'standalone', isDarkMode, tool, activeColor: propActiveColor, defaultActiveColor, onActiveColorChange, drawStrokeWidth: propDrawStrokeWidth, onDrawStrokeWidthChange, onToolChange, onDirty, onZoomChange, onSelectionChange,
    shapes: controlledShapes, onShapesChange, peerCursors, onLocalCursor, renderDiagram, onRecognizeHandwriting, onSaveSelectionImage, onPresentationChange,
    drawInkStyle: propDrawInkStyle, onDrawInkStyleChange, objectSnapEnabled: propObjectSnapEnabled, onObjectSnapEnabledChange,
    showGrid: propShowGrid, onShowGridChange, showMinimap: propShowMinimap, onShowMinimapChange,
    fastPenInput: propFastPenInput, onFastPenInputChange, currentUserName }, ref
) {
  const {
    drawInkStyle, objectSnapEnabled, showGrid, minimapEnabled, eraserSettings, holdToShape, fastPenInput,
    selectInkStyle, selectObjectSnap, selectMinimap, selectEraserSettings, selectHoldToShape, selectFastPenInput,
  } = useCanvasPreferences({
    drawInkStyle: propDrawInkStyle, onDrawInkStyleChange,
    objectSnapEnabled: propObjectSnapEnabled, onObjectSnapEnabledChange,
    showGrid: propShowGrid, onShowGridChange,
    showMinimap: propShowMinimap, onShowMinimapChange,
    fastPenInput: propFastPenInput, onFastPenInputChange,
  });
  const {
    containerRef,
    editorRef,
    localShapes,
    setLocalShapes,
    controlled,
    shapes,
    setShapes,
    camera,
    setCamera,
    cameraRef,
    selected,
    setSelected,
    selectedRef,
    editingId,
    setEditingId,
    editingIdRef,
    interaction,
    interactionRef,
    applyInteraction,
    isSpaceDown,
    setIsSpaceDown,
    guides,
    setGuides,
    announcement,
    setAnnouncement,
    showInspectorPalette,
    setShowInspectorPalette,
    eraserPos,
    setEraserPos,
    isPenMode,
    setIsPenMode,
    penModeRef,
    activeColor,
    setActiveColor,
    activeColorRef,
    drawColor,
    setDrawColor,
    drawColorRef,
    drawCustomColorRef,
    drawCustomColor,
    setDrawCustomColor,
    drawStrokeWidth,
    setDrawStrokeWidth,
    installedFontFamilies,
    pointers,
    past,
    future,
    selectNow,
    commit,
    deleteSelection,
    beginHistory,
    endHistory,
    cancelHistory,
    toPage,
    viewportCentre,
    expandToGroups,
    toolRef,
    shapesRef,
    liveStrokeCanvasRef,
    activeDrawRef,
    pendingDrawsRef,
    queuedDrawIdsRef,
    commitDrawBatch,
    applyRemoteChanges,
  } = useCanvasEditorState({
    boardIdentity, tool, activeColor: propActiveColor, defaultActiveColor, onActiveColorChange, controlledShapes, onShapesChange, onDirty,
    defaultDrawStrokeWidth: propDrawStrokeWidth,
  });
  // The prop seeds a tool with no remembered width; a later change from the
  // host applies to the active tool. The first render must not overwrite the
  // remembered width with the prop's default.
  const lastPropWidth = React.useRef(propDrawStrokeWidth);
  React.useEffect(() => {
    if (propDrawStrokeWidth === undefined || lastPropWidth.current === propDrawStrokeWidth) return;
    lastPropWidth.current = propDrawStrokeWidth;
    setDrawStrokeWidth(propDrawStrokeWidth);
  }, [propDrawStrokeWidth, setDrawStrokeWidth]);
  const onDrawStrokeWidthChangeRef = React.useRef(onDrawStrokeWidthChange);
  onDrawStrokeWidthChangeRef.current = onDrawStrokeWidthChange;
  React.useEffect(() => { onDrawStrokeWidthChangeRef.current?.(drawStrokeWidth); }, [drawStrokeWidth]);
  const clipboardRef = React.useRef<CanvasShape[] | null>(null);

  /** Pen palette panel: `wheel` is the colour wheel, `settings` the 펜 도구 dialog. */
  const [penPanel, setPenPanel] = React.useState<'wheel' | 'settings' | null>(null);
  // Leaving the ink tools closes it, so it never reopens by itself on return.
  React.useEffect(() => {
    if (tool !== 'draw' && tool !== 'highlighter' && tool !== 'eraser' && tool !== 'lasso') setPenPanel(null);
  }, [tool]);

  // --- Find bar, tab navigation, view keys, minimap ------------------------
  const [findOpen, setFindOpen] = React.useState(false);
  const [findQuery, setFindQuery] = React.useState('');
  /** No match highlighted yet: the first Enter lands on result 0 (Zero1 step). */
  const [findIndex, setFindIndex] = React.useState(-1);
  const findInputRef = React.useRef<HTMLInputElement | null>(null);
  const findResults = React.useMemo(() => findShapeIds(shapes, findQuery), [shapes, findQuery]);

  React.useEffect(() => {
    if (findOpen) findInputRef.current?.focus();
  }, [findOpen]);

  const viewSize = () => {
    const rect = containerRef.current?.getBoundingClientRect();
    return { width: rect?.width ?? 0, height: rect?.height ?? 0 };
  };

  const focusFindResult = React.useCallback((index: number, results: readonly string[]) => {
    if (results.length === 0) return;
    const wrapped = ((index % results.length) + results.length) % results.length;
    setFindIndex(wrapped);
    const id = results[wrapped];
    selectNow(new Set([id]));
    const shape = shapesRef.current.find(s => s.id === id);
    if (!shape) return;
    const { width, height } = viewSize();
    if (width <= 0 || height <= 0) return;
    const b = bounds(shape);
    // Zero1 find focus: keep zoom at ≤100%, but fit when the shape is larger
    // than the viewport, and always centre on the hit.
    const z = Math.min(1, cameraRef.current.z,
      Math.max(MIN_ZOOM, Math.min(width / (b.maxX - b.minX + 160), height / (b.maxY - b.minY + 160))));
    setCamera(cameraCentering(
      { x: (b.minX + b.maxX) / 2, y: (b.minY + b.maxY) / 2 },
      width, height, z,
    ));
    setAnnouncement(`${id}로 이동`);
  }, [cameraRef, selectNow, setAnnouncement, setCamera, shapesRef]);

  const stepFind = React.useCallback((direction: number) => {
    focusFindResult(findIndex + direction, findResults);
  }, [findIndex, findResults, focusFindResult]);

  const closeFind = React.useCallback(() => {
    setFindOpen(false);
    containerRef.current?.focus();
  }, [containerRef]);

  const fitAllShapes = React.useCallback(() => {
    const b = shapesBounds(shapesRef.current);
    const { width, height } = viewSize();
    if (!b || width <= 0 || height <= 0) return;
    setCamera(cameraFitting(b, width, height, MIN_ZOOM, MAX_ZOOM));
  }, [setCamera, shapesRef]);

  const fitSelection = React.useCallback(() => {
    const sel = selectedRef.current;
    const b = shapesBounds(shapesRef.current.filter(s => sel.has(s.id)));
    const { width, height } = viewSize();
    if (!b || width <= 0 || height <= 0) return;
    setCamera(cameraFitting(b, width, height, MIN_ZOOM, MAX_ZOOM));
  }, [selectedRef, setCamera, shapesRef]);

  const zoomToMax = React.useCallback(() => {
    const { width, height } = viewSize();
    const cam = cameraRef.current;
    const cx = cam.x + width / 2 / cam.z;
    const cy = cam.y + height / 2 / cam.z;
    setCamera({ x: cx - width / 2 / MAX_ZOOM, y: cy - height / 2 / MAX_ZOOM, z: MAX_ZOOM });
  }, [cameraRef, setCamera]);

  const smartZoom = React.useCallback((direction: number) => {
    const sel = selectedRef.current;
    const all = shapesRef.current;
    const { width, height } = viewSize();
    if (all.length === 0 || width <= 0 || height <= 0) return;
    const allFit = cameraFitting(shapesBounds(all)!, width, height, MIN_ZOOM, MAX_ZOOM).z;
    const selectionBounds = shapesBounds(all.filter(s => sel.has(s.id)));
    const selectionFit = selectionBounds ? cameraFitting(selectionBounds, width, height, MIN_ZOOM, MAX_ZOOM).z : null;
    const target = smartZoomTarget(cameraRef.current.z, allFit, selectionFit, direction);
    if (!target) return;
    if (target === 'all') fitAllShapes();
    else if (target === 'selection') fitSelection();
    else zoomToMax();
  }, [cameraRef, fitAllShapes, fitSelection, selectedRef, shapesRef, zoomToMax]);

  const revealShape = React.useCallback((id: string) => {
    const shape = shapesRef.current.find(s => s.id === id);
    const { width, height } = viewSize();
    if (!shape || width <= 0 || height <= 0) return;
    const b = bounds(shape);
    if (boundsVisible(b, cameraRef.current, width, height)) return;
    setCamera(cameraCentering(
      { x: (b.minX + b.maxX) / 2, y: (b.minY + b.maxY) / 2 },
      width, height, cameraRef.current.z,
    ));
  }, [cameraRef, setCamera, shapesRef]);

  const centerOnPoint = React.useCallback((point: { x: number; y: number }) => {
    const { width, height } = viewSize();
    if (width <= 0 || height <= 0) return;
    setCamera(cameraCentering(point, width, height, cameraRef.current.z));
  }, [cameraRef, setCamera]);

  const viewActionsRef = React.useRef<CanvasViewActions | undefined>(undefined);
  viewActionsRef.current = {
    openFind: () => { setFindIndex(-1); setFindOpen(true); },
    fitAll: fitAllShapes,
    fitSelection,
    zoomMax: zoomToMax,
    smartZoom,
    revealShape,
  };

  // --- Frame presentation (Miro-style slide stepping) ----------------------
  const [presenting, setPresenting] = React.useState(false);
  const [presentIndex, setPresentIndex] = React.useState(0);
  const presentingRef = React.useRef(false);
  const presentIndexRef = React.useRef(0);
  const presentSwipeRef = React.useRef<{ pointerId: number; startX: number; startY: number } | null>(null);
  const presentRef = React.useRef<{ frames: { id: string; name: string }[]; restoreCamera: Camera }>({
    frames: [],
    restoreCamera: { x: -400, y: -300, z: 1 },
  });
  const onPresentationChangeRef = React.useRef(onPresentationChange);
  onPresentationChangeRef.current = onPresentationChange;

  /** Room kept free at the bottom for the control bar, so it never covers the slide. */
  const PRESENTATION_BAR_SPACE = 72;
  /** Fit one frame into the area above the control bar with ~24px padding; zoom is not capped at 100%. */
  const fitFrame = React.useCallback((frameId: string) => {
    const shape = shapesRef.current.find(s => s.id === frameId);
    const rect = containerRef.current?.getBoundingClientRect();
    if (!shape || !rect || rect.width <= 0 || rect.height <= PRESENTATION_BAR_SPACE) return;
    setCamera(cameraFittingWithPad(bounds(shape), rect.width, rect.height - PRESENTATION_BAR_SPACE, MIN_ZOOM, MAX_ZOOM, 24));
  }, [containerRef, setCamera, shapesRef]);

  const presentJump = React.useCallback((index: number) => {
    const frames = presentRef.current.frames;
    if (frames.length === 0) return;
    const clamped = Math.max(0, Math.min(frames.length - 1, index));
    presentIndexRef.current = clamped;
    setPresentIndex(clamped);
    fitFrame(frames[clamped].id);
    setAnnouncement(`${clamped + 1} / ${frames.length} ${frames[clamped].name}`.trim());
  }, [fitFrame, setAnnouncement]);

  const presentStep = React.useCallback((direction: number) => {
    presentJump(presentIndexRef.current + direction);
  }, [presentJump]);

  const startPresentation = React.useCallback((frameId?: string) => {
    const frames = listCanvasFrames(shapesRef.current);
    if (frames.length === 0) {
      setAnnouncement('발표할 프레임이 없습니다');
      return;
    }
    let index = 0;
    if (frameId) {
      const found = frames.findIndex(frame => frame.id === frameId);
      if (found >= 0) index = found;
    }
    // Already presenting: just jump; keep the camera to restore and do not re-notify the host.
    if (presentingRef.current) {
      presentRef.current.frames = frames;
      presentJump(index);
      return;
    }
    presentRef.current.frames = frames;
    presentRef.current.restoreCamera = { ...cameraRef.current };
    // Read-only: drop selection, the editor and the find bar so nothing lingers on stage.
    selectNow(new Set());
    setEditingId(null);
    setFindOpen(false);
    presentingRef.current = true;
    setPresenting(true);
    onPresentationChangeRef.current?.(true);
    presentJump(index);
    // Keys must work at once, even when a host button that started the show disappears.
    containerRef.current?.focus();
  }, [cameraRef, containerRef, presentJump, selectNow, setAnnouncement, setEditingId, shapesRef]);

  const stopPresentation = React.useCallback(() => {
    if (!presentingRef.current) return;
    presentSwipeRef.current = null;
    presentingRef.current = false;
    setPresenting(false);
    setCamera(presentRef.current.restoreCamera);
    onPresentationChangeRef.current?.(false);
    setAnnouncement('발표를 끝냈습니다');
    containerRef.current?.focus();
  }, [containerRef, setAnnouncement, setCamera]);

  // Frames edited during the show (deleted, moved, added, or a whole new
  // board loaded): follow the live document instead of a stale snapshot.
  React.useEffect(() => {
    if (!presentingRef.current) return;
    const frames = listCanvasFrames(shapes);
    if (frames.length === 0) { stopPresentation(); return; }
    const currentId = presentRef.current.frames[presentIndexRef.current]?.id;
    presentRef.current.frames = frames;
    const kept = frames.findIndex(frame => frame.id === currentId);
    const index = kept >= 0 ? kept : Math.min(presentIndexRef.current, frames.length - 1);
    presentIndexRef.current = index;
    setPresentIndex(index);
    fitFrame(frames[index].id);
  }, [fitFrame, shapes, stopPresentation]);

  // Unmounting mid-show must still release the host (its hidden chrome, fullscreen).
  React.useEffect(() => () => {
    if (presentingRef.current) {
      presentingRef.current = false;
      onPresentationChangeRef.current?.(false);
    }
  }, []);

  const isPresenting = React.useCallback(() => presentingRef.current, []);

  const presentationActionsRef = React.useRef<CanvasPresentationActions | undefined>(undefined);
  presentationActionsRef.current = {
    next: () => presentStep(1),
    previous: () => presentStep(-1),
    first: () => presentJump(0),
    last: () => presentJump(presentRef.current.frames.length - 1),
    end: stopPresentation,
  };

  // The viewport changes size during a presentation (a host entering
  // fullscreen right after it starts, a rotated iPad): refit the slide.
  React.useEffect(() => {
    if (!presenting) return;
    const refit = () => {
      const frame = presentRef.current.frames[presentIndexRef.current];
      if (frame) fitFrame(frame.id);
    };
    const container = containerRef.current;
    const observer = typeof ResizeObserver !== 'undefined' && container ? new ResizeObserver(refit) : null;
    if (observer && container) observer.observe(container);
    window.addEventListener('resize', refit);
    document.addEventListener('fullscreenchange', refit);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', refit);
      document.removeEventListener('fullscreenchange', refit);
    };
  }, [containerRef, fitFrame, presenting]);

  // One-finger horizontal swipe over 60px steps the slides; mouse drags are
  // ignored. A second finger (a pinch) cancels the swipe.
  const presentTouchesRef = React.useRef(new Set<number>());
  const onPresentationPointerDown = React.useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'touch') return;
    presentTouchesRef.current.add(event.pointerId);
    if (presentTouchesRef.current.size > 1) { presentSwipeRef.current = null; return; }
    presentSwipeRef.current = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY };
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* capture is optional */ }
  }, []);
  const onPresentationPointerUp = React.useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    presentTouchesRef.current.delete(event.pointerId);
    const swipe = presentSwipeRef.current;
    if (!swipe || swipe.pointerId !== event.pointerId) return;
    presentSwipeRef.current = null;
    const dx = event.clientX - swipe.startX;
    const dy = event.clientY - swipe.startY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) presentStep(dx < 0 ? 1 : -1);
  }, [presentStep]);
  const onPresentationPointerCancel = React.useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    presentTouchesRef.current.delete(event.pointerId);
    if (presentSwipeRef.current?.pointerId === event.pointerId) presentSwipeRef.current = null;
  }, []);

  useLayoutEffect(() => {
    const canvas = liveStrokeCanvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const repaint = () => {
      // prepareLiveStrokeCanvas caps the ratio; paint with the value it used
      // so the transform matches the backing store it actually allocated.
      const dpr = prepareLiveStrokeCanvas(canvas, container.clientWidth, container.clientHeight, window.devicePixelRatio || 1);
      const committedIds = new Set(shapes.map(shape => shape.id));
      pendingDrawsRef.current = pendingDrawsRef.current.filter(stroke => !committedIds.has(stroke.id));
      for (const id of committedIds) queuedDrawIdsRef.current.delete(id);
      paintLiveStrokes(canvas, pendingDrawsRef.current, activeDrawRef.current, cameraRef.current, dpr, null, fastPenInput);
    };
    repaint();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', repaint);
      return () => window.removeEventListener('resize', repaint);
    }
    const observer = new ResizeObserver(repaint);
    observer.observe(container);
    window.addEventListener('resize', repaint);
    return () => { observer.disconnect(); window.removeEventListener('resize', repaint); };
  }, [activeDrawRef, camera, cameraRef, containerRef, liveStrokeCanvasRef, pendingDrawsRef, queuedDrawIdsRef, shapes, fastPenInput]);

  const selectionActions = useCanvasSelectionActions({
    containerRef,
    shapesRef,
    clipboardRef,
    selectedRef,
    commit,
    deleteSelection,
    selectNow,
    setAnnouncement,
    createId: uid,
    viewportCentre,
  });
  const {
    selectionInfo,
    inspectorSelection,
    inspectorShape,
    hoveredShapeId,
    onContainerPointerMove,
    onContainerPointerLeave,
  } = useCanvasViewInteractions({
    containerRef,
    camera,
    interactionRef,
    toolRef,
    pointers,
    shapesRef,
    setCamera,
    minZoom: MIN_ZOOM,
    maxZoom: MAX_ZOOM,
    shapes,
    selected,
    editingId,
    textualTypes: TEXTUAL,
    onZoomChange,
    onSelectionChange,
    onLocalCursor,
    toPage,
  });

  // The compact selection bar is the primary surface; the detailed inspector
  // opens on demand (⋯) and always during text editing, where it carries the
  // formatting controls. It closes itself when the selection empties.
  const [inspectorOpen, setInspectorOpen] = React.useState(false);
  React.useEffect(() => {
    if (!inspectorShape) setInspectorOpen(false);
  }, [inspectorShape]);
  const setSelectedStrokeWidth = React.useCallback((strokeWidth: CanvasStrokeWidth) => {
    const targetIds = new Set(selectedRef.current);
    if (targetIds.size === 0) return;
    commit(prev => applySelectedStrokeWidth(prev, targetIds, strokeWidth));
  }, [commit, selectedRef]);
  const selectPenStrokeWidth = React.useCallback((strokeWidth: CanvasStrokeWidth) => {
    setDrawStrokeWidth(strokeWidth);
    setSelectedStrokeWidth(strokeWidth);
  }, [setSelectedStrokeWidth]);
  const selectPenColor = React.useCallback((color: CanvasColorKey) => {
    setDrawColor(color);
    const targetIds = new Set(
      shapesRef.current
        .filter(shape => shape.type === 'draw' && selectedRef.current.has(shape.id))
        .map(shape => shape.id),
    );
    if (targetIds.size > 0) {
      // Clearing `strokeColor` lets the palette colour show again.
      commit(prev => applySelectedDrawStyle(prev, targetIds, { color, strokeColor: undefined }));
    }
  }, [commit, selectedRef, setDrawColor, shapesRef]);
  const selectPenCustomColor = React.useCallback((strokeColor: string) => {
    setDrawCustomColor(strokeColor);
    const targetIds = new Set(
      shapesRef.current
        .filter(shape => shape.type === 'draw' && selectedRef.current.has(shape.id))
        .map(shape => shape.id),
    );
    if (targetIds.size > 0) commit(prev => applySelectedDrawStyle(prev, targetIds, { strokeColor }));
  }, [commit, selectedRef, setDrawCustomColor, shapesRef]);
  const [recognizingInk, setRecognizingInk] = React.useState(false);
  /** Selected ink → host recognizer → one text shape in the ink's place. */
  const convertSelectedInk = React.useCallback(async () => {
    if (!onRecognizeHandwriting || recognizingInk) return;
    const ids = new Set(shapesRef.current
      .filter(shape => shape.type === 'draw' && !shape.locked && selectedRef.current.has(shape.id))
      .map(shape => shape.id));
    if (ids.size === 0) return;
    const ink = shapesRef.current.filter(shape => ids.has(shape.id));
    setRecognizingInk(true);
    setAnnouncement('손글씨 인식 중…');
    try {
      const png = await exportCanvasPng(() => buildSelectionCanvasSvg(shapesRef.current, ids, false));
      if (!png) { setAnnouncement('손글씨 이미지를 만들지 못했습니다'); return; }
      const text = (await onRecognizeHandwriting(png)).trim();
      if (!text) { setAnnouncement('인식된 글자가 없습니다'); return; }
      const created: CanvasShape = { id: uid(), type: 'text', ...inkTextBox(ink, text), text };
      commit(prev => [...prev.filter(shape => !ids.has(shape.id)), created]);
      selectNow(new Set([created.id]));
      setAnnouncement('글자로 변환됨');
    } catch {
      setAnnouncement('손글씨를 인식하지 못했습니다');
    } finally {
      setRecognizingInk(false);
    }
  }, [commit, onRecognizeHandwriting, recognizingInk, selectNow, selectedRef, setAnnouncement, shapesRef]);

  const [savingImage, setSavingImage] = React.useState(false);
  /** Selection → PNG → host (which shares it to Photos or downloads it). */
  const saveSelectionImage = React.useCallback(async () => {
    if (!onSaveSelectionImage || savingImage) return;
    const ids = new Set(selectedRef.current);
    if (ids.size === 0) return;
    setSavingImage(true);
    setAnnouncement('이미지 만드는 중…');
    try {
      const png = await exportCanvasPng(() => buildSelectionCanvasSvg(shapesRef.current, ids, false));
      if (!png) { setAnnouncement('이미지를 만들지 못했습니다'); return; }
      await onSaveSelectionImage(png);
      setAnnouncement('이미지로 저장했습니다');
    } catch {
      setAnnouncement('이미지를 저장하지 못했습니다');
    } finally {
      setSavingImage(false);
    }
  }, [onSaveSelectionImage, savingImage, selectedRef, setAnnouncement, shapesRef]);

  /**
   * Selection → PNG on the clipboard. Safari only allows a clipboard write
   * inside the tap itself, so the item is created synchronously with a
   * promise for the PNG that is still being rendered.
   */
  const canCopyImage = typeof navigator !== 'undefined'
    && typeof navigator.clipboard?.write === 'function'
    && typeof ClipboardItem !== 'undefined';
  const copySelectionImage = React.useCallback(() => {
    const ids = new Set(selectedRef.current);
    if (ids.size === 0) return;
    const png = exportCanvasPng(() => buildSelectionCanvasSvg(shapesRef.current, ids, false))
      .then(blob => {
        if (!blob) throw new Error('No image');
        return blob;
      });
    setAnnouncement('이미지 복사 중…');
    navigator.clipboard.write([new ClipboardItem({ 'image/png': png })])
      .then(() => setAnnouncement('이미지를 클립보드에 복사했습니다'))
      .catch(() => setAnnouncement('이미지를 복사하지 못했습니다'));
  }, [selectedRef, setAnnouncement, shapesRef]);

  /**
   * Mind-map branching: add a child or sibling to the single selected node,
   * then select the new node and open its editor. One `commit` covers the node
   * and its arrow, so the whole action is a single undo step.
   */
  const addMindMapNode = React.useCallback((
    build: (shapes: readonly CanvasShape[], node: CanvasShape, createId: (prefix?: string) => string) => MindMapBuild,
    announcement: string,
  ): boolean => {
    const sel = selectedRef.current;
    if (sel.size !== 1) return false;
    const selectedId = [...sel][0];
    const node = shapesRef.current.find(s => s.id === selectedId);
    if (!node || node.locked || !isMindMapNode(node.type)) return false;
    const built = build(shapesRef.current, node, uid);
    commit(prev => [...prev, ...built.additions]);
    selectNow(new Set([built.nodeId]));
    const raf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (fn: () => void) => { fn(); };
    raf(() => setEditingId(built.nodeId));
    setAnnouncement(announcement);
    return true;
  }, [commit, selectNow, selectedRef, setAnnouncement, setEditingId, shapesRef]);
  const addMindMapChild = React.useCallback(() => addMindMapNode(buildMindMapChild, '하위 가지 추가됨'), [addMindMapNode]);
  const addMindMapSibling = React.useCallback(() => addMindMapNode(buildMindMapSibling, '같은 단계 추가됨'), [addMindMapNode]);

  const {
    onPointerDown,
    onResizeHandleDown,
    onRotateHandleDown,
    onSelectionRotateHandleDown,
    onConnectHandleDown,
    onBendHandleDown,
    onOrthogonalSegmentHandleDown,
    onArrowEndpointDown,
  } = useCanvasRuntimeInteractions({
    ref,
    containerRef,
    viewActionsRef,
    editorRef,
    pointers,
    interactionRef,
    cameraRef,
    shapesRef,
    toolRef,
    penModeRef,
    activeColorRef,
    drawColorRef,
    drawCustomColorRef,
    setDrawColor,
    setActiveColor,
    drawStrokeWidth,
    drawInkStyle,
    eraserSettings,
    holdToShape,
    fastPenInput,
    objectSnapEnabled,
    setSelectedStrokeWidth,
    camera,
    shapes,
    selected,
    isSpaceDown,
    setCamera,
    setShapes,
    setEditingId,
    setEraserPos,
    setGuides,
    setAnnouncement,
    applyInteraction,
    selectNow,
    selectionActions,
    past,
    future,
    beginHistory,
    endHistory,
    cancelHistory,
    commit,
    deleteSelection,
    onDirty,
    onToolChange,
    controlled,
    isDarkMode,
    minZoom: MIN_ZOOM,
    maxZoom: MAX_ZOOM,
    textualTypes: TEXTUAL,
    selectedRef,
    editingIdRef,
    setIsSpaceDown,
    viewportCentre,
    setLocalShapes,
    expandToGroups,
    toPage,
    createId: uid,
    addMindMapChild,
    addMindMapSibling,
    setPenPanel,
    liveStrokeCanvasRef,
    activeDrawRef,
    pendingDrawsRef,
    queuedDrawIdsRef,
    commitDrawBatch,
    setIsPenMode,
    presentingRef,
    presentationActionsRef,
    startPresentation,
    stopPresentation,
    isPresenting,
    applyRemoteChanges,
  });

  // --- Rendering -----------------------------------------------------------
  const { cursor, gridColor, gridSize, strokeColorOf } = getCanvasRenderConfig({
    isDarkMode, tool: tool === 'highlighter' ? 'draw' : tool, isSpaceDown, interaction, zoom: camera.z,
  });

  /** Apply a property to every selected shape (including the one currently being edited). */
  const patchSelected = (patch: Partial<CanvasShape>) => {
    const sel = selectedRef.current;
    const eid = editingIdRef.current;
    const targetIds = new Set(sel);
    if (eid) targetIds.add(eid);
    if (targetIds.size === 0) return;
    const includesStrokeWidth = 'strokeWidth' in patch;
    const drawStyleKeys = Object.keys(patch).every(key => key === 'color' || key === 'fillColor' || key === 'strokeColor' || key === 'strokeWidth');
    // Freehand strokes carry colour on the stroke itself; only take that path
    // when the whole selection is freehand, so a mixed selection still routes
    // through the generic patch below and every shape gets recoloured.
    const allDraw = inspectorSelection.length > 0 && inspectorSelection.every(shape => shape.type === 'draw');
    if (allDraw && drawStyleKeys) {
      const color = 'color' in patch ? patch.color : undefined;
      const strokeWidth = 'strokeWidth' in patch ? patch.strokeWidth : undefined;
      commit(prev => applySelectedDrawStyle(prev, targetIds, {
        ...(color !== undefined ? { color } : {}),
        ...(strokeWidth !== undefined ? { strokeWidth } : {}),
        // An explicit `strokeColor: undefined` clears the wheel colour.
        ...('strokeColor' in patch ? { strokeColor: patch.strokeColor } : {}),
      }));
      return;
    }
    if (includesStrokeWidth) {
      const strokeWidth = patch.strokeWidth;
      if (strokeWidth !== undefined && Object.keys(patch).length === 1) {
        commit(prev => applySelectedStrokeWidth(prev, targetIds, strokeWidth));
        return;
      }
    }
    // Locked shapes keep their style and text; only their lock flag itself moves.
    commit(prev => prev.map(s => {
      if (!targetIds.has(s.id) || s.locked) return s;
      if (!includesStrokeWidth) return { ...s, ...patch };
      switch (s.type) {
        case 'arrow':
        case 'frame':
        case 'rect':
        case 'ellipse':
        case 'triangle':
        case 'diamond':
        case 'hexagon':
        case 'star':
          return { ...s, ...patch };
        case 'note':
        case 'card':
        case 'text':
        case 'image':
          return s;
        case 'draw':
          return { ...s, ...patch };
        default:
          return assertNeverCanvasShape(s);
      }
    }));
  };

  const {
    commitEditorHtml,
    applyFormat,
    applyList,
    onEditorKeyDown,
    applyCustomFontFamily,
  } = useCanvasTextEditing({
    editorRef,
    editingId,
    setShapes,
    setAnnouncement,
    onDirty,
    patchSelected,
  });

  const { renderEditor, renderShapeBody } = createCanvasShapeRenderer({
    camera,
    editingId,
    isDarkMode,
    editorRef,
    commitEditorHtml,
    onEditorKeyDown,
    setShapes,
    onDirty,
    renderDiagram,
  });

  const marquee = interaction.kind === 'marquee' ? interaction : null;
  const lasso = interaction.kind === 'lasso' ? interaction : null;

  const exitPenMode = React.useCallback(() => {
    pointers.current.clear();
    activeDrawRef.current = null;
    applyInteraction({ kind: 'none' });
    paintLiveStrokes(
      liveStrokeCanvasRef.current,
      pendingDrawsRef.current,
      null,
      cameraRef.current,
      window.devicePixelRatio || 1,
      null,
      fastPenInput,
    );
    setIsPenMode(false);
    onToolChange('select');
    containerRef.current?.focus();
  }, [
    activeDrawRef,
    applyInteraction,
    cameraRef,
    containerRef,
    fastPenInput,
    liveStrokeCanvasRef,
    onToolChange,
    pendingDrawsRef,
    pointers,
    setIsPenMode,
  ]);

  const { shapeById, visiblePaintOrder } = useCanvasViewport({
    containerRef,
    shapesRef,
    shapes,
    camera,
    selected,
    editingId,
    boardIdentity,
  });

  return (
    <div
      ref={containerRef}
      onPointerDown={presenting ? onPresentationPointerDown : onPointerDown}
      onPointerUp={presenting ? onPresentationPointerUp : undefined}
      onPointerCancel={presenting ? onPresentationPointerCancel : undefined}
      data-canvas-presenting={presenting ? 'true' : undefined}
      onPointerMove={presenting ? undefined : onContainerPointerMove}
      onPointerLeave={presenting ? undefined : onContainerPointerLeave}
      role="application"
      data-canvas-board-id={boardIdentity}
      data-canvas-active-tool={tool}
      data-canvas-pen-mode={isPenMode ? 'true' : 'false'}
      data-canvas-camera-x={camera.x}
      data-canvas-camera-y={camera.y}
      data-canvas-camera-z={camera.z}
      aria-label="무한 캔버스. Tab으로 개체 이동, Enter로 편집, 방향키로 위치 조정."
      tabIndex={0}
      className="invoicex-canvas absolute inset-0 overflow-hidden touch-none select-none focus:outline-none"
      style={{
        userSelect: 'none',
        WebkitUserSelect: 'none',
        WebkitTouchCallout: 'none',
        cursor,
        background: isDarkMode ? CANVAS_UI_COLORS.canvasDark : CANVAS_UI_COLORS.canvasLight,
        backgroundImage: showGrid ? `radial-gradient(${gridColor} 1px, transparent 1px)` : 'none',
        backgroundSize: `${gridSize}px ${gridSize}px`,
        backgroundPosition: `${-camera.x * camera.z}px ${-camera.y * camera.z}px`,
      }}
    >
      <style>{`.invoicex-canvas .canvas-rich-text ul,.invoicex-canvas .canvas-rich-text ol{margin:0;padding-left:0;list-style:none}.invoicex-canvas .canvas-rich-text ul>li::before{content:"• "}.invoicex-canvas .canvas-rich-text ul[data-list-style="dash"]>li::before{content:"– "}.invoicex-canvas .canvas-rich-text ol{counter-reset:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li{counter-increment:canvas-list-item}.invoicex-canvas .canvas-rich-text ol>li::before{content:counter(canvas-list-item) ". "}`}</style>
      {/* Screen-reader channel for actions that are otherwise purely visual. */}
      <div
        aria-live="polite"
        role="status"
        className="absolute w-px h-px overflow-hidden whitespace-nowrap"
        style={{ clip: 'rect(0 0 0 0)', clipPath: 'inset(50%)' }}
      >
        {announcement}
      </div>

      <div className="absolute inset-0" style={{ isolation: 'isolate', zIndex: 0 }}>
      <CanvasVectorLayer
        visiblePaintOrder={visiblePaintOrder}
        selected={selected}
        shapeById={shapeById}
        allShapes={shapesRef.current}
        camera={camera}
        interaction={interaction}
        eraserPos={eraserPos}
        eraserRadius={ERASER_RADII[eraserSettings.size]}
        guides={objectSnapEnabled ? guides : []}
        marquee={marquee}
        lasso={lasso}
        strokeColorOf={strokeColorOf}
      />

      {/*
        The 2D context options are fixed by the first getContext call on an
        element, so the live canvas is keyed by the preference: toggling fast
        pen input mounts a fresh element whose desynchronized hint can stick.
      */}
      <canvas key={fastPenInput ? 'desync' : 'sync'} style={{ zIndex: visiblePaintOrder.length + 1 }} ref={liveStrokeCanvasRef} aria-hidden="true" data-canvas-live-strokes="true" className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* DOM layer: everything with text, so it stays selectable and editable. */}
      <CanvasObjectLayer
        visiblePaintOrder={visiblePaintOrder}
        selected={selected}
        editingId={editingId}
        camera={camera}
        shapeById={shapeById}
        allShapes={shapesRef.current}
        peerCursors={peerCursors}
        hoveredShapeId={hoveredShapeId}
        selectingArea={Boolean(marquee || lasso)}
        dotsEnabled={tool === 'select' && interaction.kind === 'none'}
        isDarkMode={isDarkMode}
        renderEditor={renderEditor}
        renderShapeBody={renderShapeBody}
        setEditingId={setEditingId}
        onBendHandleDown={onBendHandleDown}
        onOrthogonalSegmentHandleDown={onOrthogonalSegmentHandleDown}
        onResizeHandleDown={onResizeHandleDown}
        onRotateHandleDown={onRotateHandleDown}
        onSelectionRotateHandleDown={onSelectionRotateHandleDown}
        onConnectHandleDown={onConnectHandleDown}
        onArrowEndpointDown={onArrowEndpointDown}
      />

      </div>
      {/*
        Pen mode shows the pen palette instead. The inspector's popovers hold
        text inputs (HEX colour, card TYPE, custom font). Keep these inactive
        while drawing instead of exposing nearby native handwriting targets.
      */}
      {!presenting && inspectorShape && (inspectorOpen || Boolean(editingId)) && (tool === 'select' || tool === 'lasso') && (
        <CanvasInspector
          shape={inspectorShape}
          selection={inspectorSelection}
          selectionActions={selectionActions}
          shapes={shapes}
          camera={camera}
          canvasSize={{ width: containerRef.current?.clientWidth ?? 380, height: containerRef.current?.clientHeight ?? 190 }}
          isDarkMode={isDarkMode}
          editing={Boolean(editingId)}
          showPalette={showInspectorPalette}
          installedFontFamilies={installedFontFamilies}
          setShowPalette={setShowInspectorPalette}
          setActiveColor={setActiveColor}
          patchSelected={patchSelected}
          applyFormat={applyFormat}
          applyList={applyList}
          applyCustomFontFamily={applyCustomFontFamily}
          onClose={() => setInspectorOpen(false)}
        />
      )}

      {!presenting && inspectorShape && !inspectorOpen && !editingId && interaction.kind === 'none'
        && (tool === 'select' || tool === 'lasso') && (
        <CanvasFloatingBar
          selection={inspectorSelection}
          selectionActions={selectionActions}
          onConvertInk={onRecognizeHandwriting ? convertSelectedInk : undefined}
          convertingInk={recognizingInk}
          onSaveImage={onSaveSelectionImage ? saveSelectionImage : undefined}
          savingImage={savingImage}
          onCopyImage={canCopyImage ? copySelectionImage : undefined}
          addMindMapChild={addMindMapChild}
          addMindMapSibling={addMindMapSibling}
          currentUserName={currentUserName}
          camera={camera}
          canvasSize={{ width: containerRef.current?.clientWidth ?? 380, height: containerRef.current?.clientHeight ?? 190 }}
          isDarkMode={isDarkMode}
          setActiveColor={setActiveColor}
          patchSelected={patchSelected}
          onOpenInspector={() => setInspectorOpen(true)}
        />
      )}

      {!presenting && isPenMode && (
        <CanvasPenModeExit isDarkMode={isDarkMode} onExit={exitPenMode} />
      )}

      {!presenting && (
      <CanvasPenPalette
        tool={tool}
        activeColor={drawColor}
        customColor={drawCustomColor}
        onSelectCustomColor={selectPenCustomColor}
        drawStrokeWidth={drawStrokeWidth}
        drawInkStyle={drawInkStyle}
        objectSnapEnabled={objectSnapEnabled}
        onSelectInkStyle={selectInkStyle}
        onSelectObjectSnap={selectObjectSnap}
        openPanel={penPanel}
        onOpenPanelChange={setPenPanel}
        isDarkMode={isDarkMode}
        onSelectColor={selectPenColor}
        onSelectStrokeWidth={selectPenStrokeWidth}
        onSelectTool={onToolChange}
        eraserSettings={eraserSettings}
        onSelectEraserSettings={selectEraserSettings}
        holdToShape={holdToShape}
        onSelectHoldToShape={selectHoldToShape}
        fastPenInput={fastPenInput}
        onSelectFastPenInput={selectFastPenInput}
      />
      )}

      {findOpen && !presenting && (
        <div
          data-canvas-find="true"
          className={`absolute z-40 top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl border shadow-lg backdrop-blur-sm ${isDarkMode ? 'bg-slate-900/95 border-slate-700 text-slate-200' : 'bg-white/95 border-slate-300 text-slate-800'}`}
          onPointerDown={event => event.stopPropagation()}
          onClick={event => event.stopPropagation()}
        >
          <input
            ref={findInputRef}
            data-canvas-find-input="true"
            type="text"
            value={findQuery}
            onChange={event => { setFindQuery(event.target.value); setFindIndex(-1); }}
            onKeyDown={event => {
              if (event.key === 'Enter') {
                event.preventDefault();
                stepFind(event.shiftKey ? -1 : 1);
              } else if (event.key === 'Escape') {
                event.preventDefault();
                closeFind();
              }
            }}
            placeholder="찾기"
            aria-label="캔버스에서 찾기"
            className={`w-56 bg-transparent outline-none text-sm ${isDarkMode ? 'placeholder-slate-500' : 'placeholder-slate-400'}`}
          />
          <span data-canvas-find-count="true" className="text-xs opacity-60 tabular-nums min-w-8 text-center">
            {findResults.length === 0 ? '0/0' : `${Math.min(findIndex + 1, findResults.length)}/${findResults.length}`}
          </span>
          <button
            type="button"
            onClick={closeFind}
            aria-label="찾기 닫기"
            className="w-6 h-6 rounded text-sm opacity-60 hover:opacity-100"
          >×</button>
        </div>
      )}

      {!presenting && (
      <div className="absolute z-30 right-3 bottom-3 flex flex-col items-end gap-1.5">
        {minimapEnabled && shapes.length > 0 && (
          <CanvasMinimap
            shapes={shapes}
            camera={camera}
            isDarkMode={isDarkMode}
            onCenter={centerOnPoint}
            viewSize={viewSize()}
          />
        )}
        <button
          type="button"
          data-canvas-minimap-toggle="true"
          onClick={() => selectMinimap(!minimapEnabled)}
          aria-pressed={minimapEnabled}
          title="미니맵 켜기/끄기"
          className={`h-6 px-2 rounded-md text-[10px] font-semibold border shadow-sm ${isDarkMode ? 'bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800' : 'bg-white/90 border-slate-300 text-slate-600 hover:bg-slate-50'} ${minimapEnabled ? '' : 'opacity-60'}`}
        >미니맵</button>
      </div>
      )}

      {presenting && presentRef.current.frames.length > 0 && (
        <div
          role="toolbar"
          aria-label="발표 조작"
          data-canvas-presentation-controls="true"
          className={`absolute z-50 bottom-4 flex items-center gap-1 px-2 py-1.5 rounded-xl border shadow-xl backdrop-blur-md ${isDarkMode ? 'bg-slate-900/95 border-slate-700 text-slate-200' : 'bg-white/95 border-slate-300 text-slate-800'}`}
          style={{ left: '50%', transform: 'translateX(-50%)', maxWidth: 'calc(100% - 24px)' }}
          onPointerDown={event => event.stopPropagation()}
          onClick={event => event.stopPropagation()}
        >
          {/* aria-disabled, not disabled: a disabled button drops keyboard focus to <body>. */}
          {([
            { label: '이전 프레임', title: '이전 (← · PageUp · Shift+Space)', Icon: ChevronLeft, off: presentIndex === 0, run: () => presentStep(-1) },
            { label: '다음 프레임', title: '다음 (→ · Space · PageDown)', Icon: ChevronRight, off: presentIndex === presentRef.current.frames.length - 1, run: () => presentStep(1) },
          ] as const).map(({ label, title, Icon, off, run }, index) => (
            <React.Fragment key={label}>
              {index === 1 && (
                <span className="px-1 text-sm font-semibold tabular-nums whitespace-nowrap" style={{ overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '40vw' }}>
                  {presentIndex + 1} / {presentRef.current.frames.length}
                  <span className="opacity-70"> {presentRef.current.frames[presentIndex]?.name ?? ''}</span>
                </span>
              )}
              <button
                type="button"
                aria-label={label}
                title={title}
                aria-disabled={off}
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'}`}
                style={off ? { opacity: 0.35 } : undefined}
                onClick={() => { if (!off) run(); }}
              ><Icon className="w-4 h-4" /></button>
            </React.Fragment>
          ))}
          <button
            type="button"
            aria-label="발표 끝내기"
            title="끝내기 (Esc)"
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'}`}
            onClick={stopPresentation}
          ><X className="w-4 h-4" /></button>
        </div>
      )}
    </div>
  );
});
