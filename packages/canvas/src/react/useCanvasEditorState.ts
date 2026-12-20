import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Dispatch, RefObject, SetStateAction } from 'react';
import type { CanvasColorKey, CanvasStrokeWidth } from '../core/index.ts';
import type { CanvasShape, CanvasTool } from './InfiniteCanvas';
import { readPenMemory, savePenMemory } from './canvasPenMemory';
import { sanitizeShapeForCanvas } from './canvasShapeStyle';
import type { SnapResult } from './canvasGeometry';
import {
  CANVAS_FONT_FAMILY_CANDIDATES,
  collectInstalledFontFamilies,
} from './canvasText';
import { shapeHtml } from './canvasShapeStyle';
import type { Camera, Interaction, PointerPosition } from './canvasPointerTypes';
import {
  applyCanvasChanges,
  isEmptyCanvasChanges,
  rebaseHistory,
  withDependentRemoves,
  type CanvasShapeChanges,
  type RemoteApplyResult,
} from './canvasRemoteChanges';

/** Most upserts and most removes taken from one remote change set (the choi01.com relay drops larger frames). */
const MAX_REMOTE_CHANGES = 2000;

interface EditorStateOptions {
  boardIdentity: string;
  tool: CanvasTool;
  activeColor?: CanvasColorKey;
  defaultActiveColor?: CanvasColorKey;
  onActiveColorChange?: (color: CanvasColorKey) => void;
  controlledShapes?: CanvasShape[];
  onShapesChange?: (updater: (prev: CanvasShape[]) => CanvasShape[]) => void;
  onDirty: () => void;
  /** Width used when neither tool has a remembered width yet. */
  defaultDrawStrokeWidth?: CanvasStrokeWidth;
}

export interface CanvasEditorState {
  containerRef: RefObject<HTMLDivElement | null>;
  editorRef: RefObject<HTMLDivElement | null>;
  localShapes: CanvasShape[];
  setLocalShapes: Dispatch<SetStateAction<CanvasShape[]>>;
  controlled: boolean;
  shapes: CanvasShape[];
  setShapes: (updater: SetStateAction<CanvasShape[]>) => void;
  camera: Camera;
  setCamera: Dispatch<SetStateAction<Camera>>;
  cameraRef: RefObject<Camera>;
  selected: Set<string>;
  setSelected: Dispatch<SetStateAction<Set<string>>>;
  selectedRef: RefObject<Set<string>>;
  editingId: string | null;
  setEditingId: Dispatch<SetStateAction<string | null>>;
  editingIdRef: RefObject<string | null>;
  interaction: Interaction;
  interactionRef: RefObject<Interaction>;
  applyInteraction: (next: Interaction) => void;
  isSpaceDown: boolean;
  setIsSpaceDown: Dispatch<SetStateAction<boolean>>;
  guides: SnapResult['guides'];
  setGuides: Dispatch<SetStateAction<SnapResult['guides']>>;
  announcement: string;
  setAnnouncement: Dispatch<SetStateAction<string>>;
  showInspectorPalette: boolean;
  setShowInspectorPalette: Dispatch<SetStateAction<boolean>>;
  eraserPos: { x: number; y: number } | null;
  setEraserPos: Dispatch<SetStateAction<{ x: number; y: number } | null>>;
  isPenMode: boolean;
  setIsPenMode: (active: boolean) => void;
  penModeRef: RefObject<boolean>;
  activeColor: CanvasColorKey;
  setActiveColor: (updater: SetStateAction<CanvasColorKey>) => void;
  activeColorRef: RefObject<CanvasColorKey>;
  drawColor: CanvasColorKey;
  setDrawColor: (color: CanvasColorKey) => void;
  drawColorRef: RefObject<CanvasColorKey>;
  /** Colour-wheel colour of the active pen or highlighter; overrides `drawColor`. */
  drawCustomColor: string | undefined;
  setDrawCustomColor: (color: string | undefined) => void;
  drawCustomColorRef: RefObject<string | undefined>;
  /** Width of the active pen or highlighter; each tool remembers its own. */
  drawStrokeWidth: CanvasStrokeWidth;
  setDrawStrokeWidth: (width: CanvasStrokeWidth) => void;
  installedFontFamilies: readonly string[];
  pointers: RefObject<Map<number, PointerPosition>>;
  past: RefObject<CanvasShape[][]>;
  future: RefObject<CanvasShape[][]>;
  selectNow: (next: Set<string>) => void;
  commit: (next: CanvasShape[] | ((prev: CanvasShape[]) => CanvasShape[])) => void;
  deleteSelection: (selection: Set<string>) => boolean;
  beginHistory: () => void;
  endHistory: () => void;
  cancelHistory: () => void;
  /** Apply another device's edits without an undo step or `onDirty` (see `InfiniteCanvasHandle.applyRemoteChanges`). */
  applyRemoteChanges: (changes: unknown) => RemoteApplyResult;
  toPage: (clientX: number, clientY: number) => { x: number; y: number };
  viewportCentre: () => { x: number; y: number };
  expandToGroups: (ids: Set<string>) => Set<string>;
  toolRef: RefObject<CanvasTool>;
  shapesRef: RefObject<CanvasShape[]>;
  liveStrokeCanvasRef: RefObject<HTMLCanvasElement | null>;
  activeDrawRef: RefObject<CanvasShape | null>;
  pendingDrawsRef: RefObject<CanvasShape[]>;
  queuedDrawIdsRef: RefObject<Set<string>>;
  commitDrawBatch: (strokes: readonly CanvasShape[]) => void;
}

/** Owns the mutable editor model, refs, history, and coordinate actions. */
export function useCanvasEditorState({
  boardIdentity,
  tool,
  activeColor: controlledActiveColor,
  defaultActiveColor,
  onActiveColorChange,
  controlledShapes,
  onShapesChange,
  onDirty,
  defaultDrawStrokeWidth,
}: EditorStateOptions): CanvasEditorState {
  const containerRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLDivElement | null>(null);
  const [localShapes, setLocalShapes] = useState<CanvasShape[]>([]);
  const controlled = controlledShapes !== undefined && onShapesChange !== undefined;
  // Sanitizing every shape on each render makes long gestures (drawing,
  // dragging) stall on dense boards: the full parse/HTML boundary only needs
  // to run for shape objects that actually changed. Cache the result per
  // shape reference — immutable updates mint new objects, so a cache miss is
  // exactly the new/untrusted data that must pass through the boundary.
  const sanitizeCache = useRef(new WeakMap<CanvasShape, CanvasShape | null>());
  const shapes = useMemo(() => {
    const cache = sanitizeCache.current;
    return (controlled ? controlledShapes ?? [] : localShapes)
      .map(shape => {
        let sanitized = cache.get(shape);
        if (sanitized === undefined) {
          sanitized = sanitizeShapeForCanvas(shape);
          cache.set(shape, sanitized);
        }
        return sanitized;
      })
      .filter((shape): shape is CanvasShape => shape !== null);
  }, [controlled, controlledShapes, localShapes]);
  const onShapesChangeRef = useRef(onShapesChange);
  onShapesChangeRef.current = onShapesChange;
  const setShapes = useCallback((updater: SetStateAction<CanvasShape[]>) => {
    const change = onShapesChangeRef.current;
    if (!change) { setLocalShapes(updater); return; }
    change(typeof updater === 'function'
      ? (updater as (prev: CanvasShape[]) => CanvasShape[])
      : () => updater);
  }, []);

  const [camera, setCamera] = useState<Camera>({ x: -400, y: -300, z: 1 });
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [interaction, setInteraction] = useState<Interaction>({ kind: 'none' });
  const [isSpaceDown, setIsSpaceDown] = useState(false);
  const [guides, setGuides] = useState<SnapResult['guides']>([]);
  const [announcement, setAnnouncement] = useState('');
  const [showInspectorPalette, setShowInspectorPalette] = useState(false);
  const [eraserPos, setEraserPos] = useState<{ x: number; y: number } | null>(null);
  const [isPenMode, setPenModeState] = useState(false);
  const [uncontrolledActiveColor, setUncontrolledActiveColor] = useState<CanvasColorKey>(controlledActiveColor ?? defaultActiveColor ?? 'blue');
  const activeColor = controlledActiveColor ?? uncontrolledActiveColor;
  const onActiveColorChangeRef = useRef(onActiveColorChange);
  onActiveColorChangeRef.current = onActiveColorChange;
  const setActiveColor = useCallback((updater: SetStateAction<CanvasColorKey>) => {
    setUncontrolledActiveColor(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      onActiveColorChangeRef.current?.(next);
      return next;
    });
  }, []);
  const [installedFontFamilies, setInstalledFontFamilies] = useState<readonly string[]>(CANVAS_FONT_FAMILY_CANDIDATES);
  const activeColorRef = useRef(activeColor);
  activeColorRef.current = activeColor;

  const past = useRef<CanvasShape[][]>([]);
  const future = useRef<CanvasShape[][]>([]);
  const historyBase = useRef<CanvasShape[] | null>(null);
  const pointers = useRef<Map<number, PointerPosition>>(new Map());
  const liveStrokeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeDrawRef = useRef<CanvasShape | null>(null);
  const pendingDrawsRef = useRef<CanvasShape[]>([]);
  const queuedDrawIdsRef = useRef<Set<string>>(new Set());
  const shapesRef = useRef(shapes);
  const cameraRef = useRef(camera);
  const toolRef = useRef(tool);
  const selectedRef = useRef(selected);
  const editingIdRef = useRef(editingId);
  const penModeRef = useRef(false);
  shapesRef.current = shapes;
  cameraRef.current = camera;
  toolRef.current = tool;
  selectedRef.current = selected;
  editingIdRef.current = editingId;
  const setIsPenMode = useCallback((active: boolean) => {
    penModeRef.current = active;
    if (active && typeof window !== 'undefined') window.getSelection()?.removeAllRanges();
    setPenModeState(active);
  }, []);
  // An explicit switch to text permits placement by finger after handwriting.
  useLayoutEffect(() => {
    if (tool === 'text' && penModeRef.current) setIsPenMode(false);
  }, [tool, setIsPenMode]);
  // Pen and highlighter keep their own colours and widths, separate from the
  // note/shape colour: a black pen and a yellow highlighter are the expected
  // defaults, while notes still default to the sky-blue sticky. Each tool's
  // choice is remembered across reloads (see canvasPenMemory).
  const [penMemory] = useState(() => readPenMemory(defaultDrawStrokeWidth));
  const [penColor, setPenColor] = useState<CanvasColorKey>(penMemory.pen.color);
  const [highlighterColor, setHighlighterColor] = useState<CanvasColorKey>(penMemory.highlighter.color);
  const drawColor = tool === 'highlighter' ? highlighterColor : penColor;
  const drawColorRef = useRef(drawColor);
  drawColorRef.current = drawColor;
  const [penCustomColor, setPenCustomColor] = useState<string | undefined>(penMemory.pen.customColor);
  const [highlighterCustomColor, setHighlighterCustomColor] = useState<string | undefined>(penMemory.highlighter.customColor);
  const [penStrokeWidth, setPenStrokeWidth] = useState<CanvasStrokeWidth>(penMemory.pen.strokeWidth);
  const [highlighterStrokeWidth, setHighlighterStrokeWidth] = useState<CanvasStrokeWidth>(penMemory.highlighter.strokeWidth);
  const drawStrokeWidth = tool === 'highlighter' ? highlighterStrokeWidth : penStrokeWidth;
  const setDrawStrokeWidth = useCallback((width: CanvasStrokeWidth) => {
    if (toolRef.current === 'highlighter') setHighlighterStrokeWidth(width);
    else setPenStrokeWidth(width);
  }, []);
  useEffect(() => {
    savePenMemory({
      pen: { color: penColor, ...(penCustomColor ? { customColor: penCustomColor } : {}), strokeWidth: penStrokeWidth },
      highlighter: {
        color: highlighterColor,
        ...(highlighterCustomColor ? { customColor: highlighterCustomColor } : {}),
        strokeWidth: highlighterStrokeWidth,
      },
    });
  }, [penColor, penCustomColor, penStrokeWidth, highlighterColor, highlighterCustomColor, highlighterStrokeWidth]);
  const drawCustomColor = tool === 'highlighter' ? highlighterCustomColor : penCustomColor;
  const drawCustomColorRef = useRef(drawCustomColor);
  drawCustomColorRef.current = drawCustomColor;
  // A palette colour replaces a wheel colour, and the other way round.
  const setDrawColor = useCallback((color: CanvasColorKey) => {
    if (toolRef.current === 'highlighter') { setHighlighterColor(color); setHighlighterCustomColor(undefined); }
    else { setPenColor(color); setPenCustomColor(undefined); }
  }, []);
  const setDrawCustomColor = useCallback((color: string | undefined) => {
    if (toolRef.current === 'highlighter') setHighlighterCustomColor(color);
    else setPenCustomColor(color);
  }, []);

  const interactionRef = useRef<Interaction>({ kind: 'none' });
  const applyInteraction = useCallback((next: Interaction) => {
    interactionRef.current = next;
    setInteraction(next);
  }, []);

  const selectNow = useCallback((next: Set<string>) => {
    selectedRef.current = next;
    setSelected(next);
  }, []);

  useLayoutEffect(() => {
    const emptySelection = new Set<string>();
    selectedRef.current = emptySelection;
    editingIdRef.current = null;
    pointers.current.clear();
    past.current = [];
    future.current = [];
    historyBase.current = null;
    activeDrawRef.current = null;
    pendingDrawsRef.current = [];
    queuedDrawIdsRef.current.clear();
    penModeRef.current = false;
    applyInteraction({ kind: 'none' });
    setSelected(emptySelection);
    setEditingId(null);
    setIsSpaceDown(false);
    setGuides([]);
    setEraserPos(null);
    setPenModeState(false);
    setAnnouncement('');
    containerRef.current?.focus();
  }, [applyInteraction, boardIdentity]);

  useEffect(() => {
    let canceled = false;
    const refresh = () => {
      const detected = collectInstalledFontFamilies();
      if (!canceled) setInstalledFontFamilies(detected);
    };
    refresh();
    if (typeof document === 'undefined' || !('fonts' in document)) return;
    const handleLoadingDone = () => refresh();
    document.fonts.addEventListener('loadingdone', handleLoadingDone);
    return () => {
      canceled = true;
      document.fonts.removeEventListener('loadingdone', handleLoadingDone);
    };
  }, [boardIdentity]);

  const editingShape = editingId ? shapes.find(s => s.id === editingId) : undefined;
  const hasRenderableEditingShape = editingShape !== undefined;
  useLayoutEffect(() => {
    if (!editingId || !hasRenderableEditingShape) return;
    const focusEditor = () => {
      const el = editorRef.current;
      const shape = shapesRef.current.find(candidate => candidate.id === editingId);
      if (!el || !shape) return;
      if (el.dataset.seeded !== editingId) {
        el.innerHTML = shapeHtml(shape);
        el.dataset.seeded = editingId;
      }
      if (document.activeElement === el) return;
      el.focus();
      const range = document.createRange();
      range.selectNodeContents(el);
      range.collapse(false);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
    };
    focusEditor();
    const raf = requestAnimationFrame(focusEditor);
    return () => cancelAnimationFrame(raf);
  }, [editingId, hasRenderableEditingShape]);

  const commit = useCallback((next: CanvasShape[] | ((prev: CanvasShape[]) => CanvasShape[])) => {
    setShapes(prev => {
      const resolved = typeof next === 'function' ? next(prev) : next;
      past.current.push(prev);
      if (past.current.length > 100) past.current.shift();
      future.current = [];
      return resolved;
    });
    onDirty();
  }, [onDirty]);

  /**
   * Append finished strokes in one state update. Fast handwriting finishes
   * several strokes inside a single frame; committing them one at a time
   * would queue one render per stroke and re-run the whole board's diff each
   * time. History still records one undo step per stroke, so undo removes
   * strokes individually the way a person expects.
   */
  const commitDrawBatch = useCallback((strokes: readonly CanvasShape[]) => {
    if (strokes.length === 0) return;
    let historyCursor = shapesRef.current;
    for (const stroke of strokes) {
      past.current.push(historyCursor);
      historyCursor = [...historyCursor, stroke];
    }
    if (past.current.length > 100) past.current.splice(0, past.current.length - 100);
    future.current = [];
    setShapes(prev => [...prev, ...strokes]);
    onDirty();
  }, [onDirty, setShapes]);

  const deleteSelection = useCallback((sel: Set<string>) => {
    // Locked shapes opt out of Delete; children and connectors pointing at a
    // surviving locked shape stay too, mirroring the core command.
    const ids = new Set(shapesRef.current
      .filter(shape => !shape.locked && sel.has(shape.id))
      .map(shape => shape.id));
    if (ids.size === 0) return false;
    // A connector is a relationship between its endpoints. Removing one
    // endpoint must remove the connector too; clearing only fromId/toId
    // leaves a visually orphaned line that falls back to its stale 0,0
    // geometry on the next render.
    commit(prev => prev.filter(s => {
      if (ids.has(s.id) || (s.parentId && ids.has(s.parentId))) return false;
      if (s.type !== 'arrow') return true;
      return !(s.fromId && ids.has(s.fromId)) && !(s.toId && ids.has(s.toId));
    }));
    selectNow(new Set());
    setAnnouncement(`${ids.size}개 삭제됨`);
    return true;
  }, [commit, selectNow]);
  const beginHistory = useCallback(() => {
    historyBase.current = shapesRef.current;
  }, []);
  const endHistory = useCallback(() => {
    const base = historyBase.current;
    historyBase.current = null;
    if (!base || base === shapesRef.current) return;
    past.current.push(base);
    if (past.current.length > 100) past.current.shift();
    future.current = [];
    onDirty();
  }, [onDirty]);
  const cancelHistory = useCallback(() => {
    const base = historyBase.current;
    historyBase.current = null;
    if (!base || base === shapesRef.current) return;
    shapesRef.current = base;
    setShapes(base);
  }, [setShapes]);

  /**
   * Apply another device's edits. They are not this user's actions, so they
   * make no undo step and do not call `onDirty` (the host must not echo or
   * re-save them). Instead the same changes are applied to every undo/redo
   * entry and to an in-progress gesture's base, so undoing a local edit never
   * brings back a remote deletion or removes a remote addition.
   *
   * The shape whose text is being edited keeps the local editor: its upsert or
   * removal is skipped and reported. A stroke in flight is unaffected, since
   * live ink is not in `shapes` until it lands.
   */
  const applyRemoteChanges = useCallback((input: unknown): RemoteApplyResult => {
    const skipped: string[] = [];
    const rejected: string[] = [];
    const result = (applied: number) => ({ applied, skipped, rejected });
    if (!input || typeof input !== 'object') return result(0);
    const raw = input as { upserts?: unknown; removes?: unknown };
    const rawUpserts = Array.isArray(raw.upserts) ? raw.upserts.slice(0, MAX_REMOTE_CHANGES) : [];
    const rawRemoves = Array.isArray(raw.removes) ? raw.removes.slice(0, MAX_REMOTE_CHANGES) : [];
    const editing = editingIdRef.current;
    const current = shapesRef.current;
    const byId = new Map(current.map(shape => [shape.id, shape] as const));
    const upserts = new Map<string, CanvasShape>();
    for (const candidate of rawUpserts) {
      const shape = sanitizeShapeForCanvas(candidate as CanvasShape);
      if (!shape) {
        const id = candidate && typeof candidate === 'object' ? (candidate as { id?: unknown }).id : undefined;
        if (typeof id === 'string') rejected.push(id);
        continue;
      }
      if (shape.id === editing) { skipped.push(shape.id); continue; }
      // An upsert equal to what is already here (an echo) changes nothing and
      // must not cost a render plus a history rebase.
      const existing = byId.get(shape.id);
      if (existing && JSON.stringify(existing) === JSON.stringify(shape)) continue;
      upserts.set(shape.id, shape);
    }
    const requested = new Set<string>();
    for (const id of rawRemoves) {
      if (typeof id !== 'string') continue;
      if (id === editing) { skipped.push(id); continue; }
      requested.add(id);
    }
    const removes = withDependentRemoves(current, [...requested]).filter(id => id !== editing);
    const removing = new Set(removes);
    for (const id of removing) upserts.delete(id);
    const changes: CanvasShapeChanges = { upserts: [...upserts.values()], removes };
    if (isEmptyCanvasChanges(changes)) return result(0);
    const applied = upserts.size + removes.filter(id => byId.has(id)).length;
    if (applied === 0) return result(0);

    // Readers before the next render see the change at once; the functional
    // update then lands on top of any local update still queued, so a stroke
    // committed in the same frame is never overwritten. History is rebased in
    // the same update, after any queued commit has pushed its entry.
    shapesRef.current = applyCanvasChanges(current, changes);
    setShapes(prev => {
      const next = applyCanvasChanges(prev, changes);
      past.current = rebaseHistory(past.current, changes, next, 'undo');
      future.current = rebaseHistory(future.current, changes, next, 'redo');
      if (historyBase.current) historyBase.current = applyCanvasChanges(historyBase.current, changes);
      return next;
    });

    if (removing.size > 0) {
      const selection = selectedRef.current;
      const kept = new Set([...selection].filter(id => !removing.has(id)));
      if (kept.size !== selection.size) selectNow(kept);
    }
    return result(applied);
  }, [selectNow, setShapes]);

  const toPage = useCallback((clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    const cam = cameraRef.current;
    if (!rect) return { x: 0, y: 0 };
    return { x: (clientX - rect.left) / cam.z + cam.x, y: (clientY - rect.top) / cam.z + cam.y };
  }, []);
  const viewportCentre = useCallback(() => {
    const rect = containerRef.current?.getBoundingClientRect();
    const cam = cameraRef.current;
    if (!rect) return { x: 0, y: 0 };
    return { x: cam.x + rect.width / 2 / cam.z, y: cam.y + rect.height / 2 / cam.z };
  }, []);
  const expandToGroups = useCallback((ids: Set<string>): Set<string> => {
    const groupIds = new Set(shapesRef.current.filter(s => ids.has(s.id) && s.groupId).map(s => s.groupId));
    if (groupIds.size === 0) return ids;
    const out = new Set(ids);
    for (const s of shapesRef.current) if (s.groupId && groupIds.has(s.groupId)) out.add(s.id);
    return out;
  }, []);

  return {
    containerRef, editorRef, localShapes, setLocalShapes, controlled, shapes, setShapes,
    camera, setCamera, cameraRef, selected, setSelected, selectedRef, editingId, setEditingId,
    editingIdRef, interaction, interactionRef, applyInteraction, isSpaceDown, setIsSpaceDown,
    guides, setGuides, announcement, setAnnouncement, showInspectorPalette, setShowInspectorPalette,
    eraserPos, setEraserPos, isPenMode, setIsPenMode, penModeRef,
    activeColor, setActiveColor, activeColorRef, drawColor, setDrawColor, drawColorRef, drawCustomColor, setDrawCustomColor, drawCustomColorRef,
    drawStrokeWidth, setDrawStrokeWidth, installedFontFamilies,
    pointers, past, future, selectNow, commit, deleteSelection, beginHistory, endHistory, cancelHistory, applyRemoteChanges,
    toPage, viewportCentre, expandToGroups, toolRef, shapesRef,
    liveStrokeCanvasRef, activeDrawRef, pendingDrawsRef, queuedDrawIdsRef, commitDrawBatch,
  };
}
