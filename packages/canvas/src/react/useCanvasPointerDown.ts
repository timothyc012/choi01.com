import { DEFAULT_TEXT_BOX } from './canvasText';
import { useEffect, useRef } from 'react';
import type {
  Dispatch,
  PointerEvent as ReactPointerEvent,
  RefObject,
  SetStateAction,
} from 'react';
import { SHAPE_TOOLS } from '../core/index.ts';
import type { CanvasColorKey, CanvasInkStyle, CanvasShapeType, CanvasStrokeWidth } from '../core/index.ts';
import type { CanvasShape, CanvasTool } from './InfiniteCanvas';
import {
  hasDirectTouchInput,
  isPenPointer,
  pointerAllowedInPenMode,
  shouldEnterPenMode,
} from './canvasPenMode';
import { paintLiveStrokes } from './liveStrokeCanvas';
import { shapesBounds } from './canvasView';
import { rotationPivot } from './canvasLayerActions';
import type { CanvasDrawingHandlers } from './useCanvasDrawing';
import {
  arrowGeometry,
  bounds,
  centreOf,
  eraseAt,
  hitTest,
} from './canvasGeometry';
import {
  type Camera,
  type CanvasEraserSettings,
  DEFAULT_ERASER_SETTINGS,
  ERASER_RADII,
  ERASER_RADIUS,
  type Interaction,
  type PointerPosition,
} from './canvasPointerTypes';

/**
 * Window for the app-level double-click fallback below — deliberately wider
 * than a native browser dblclick, which also demands near-pixel-perfect
 * repeat position and silently drops the gesture on real mice/trackpads.
 */
const REPEAT_CLICK_WINDOW_MS = 400;

interface PointerDownOptions {
  drawing: CanvasDrawingHandlers;
  containerRef: RefObject<HTMLDivElement | null>;
  editorRef: RefObject<HTMLDivElement | null>;
  pointers: RefObject<Map<number, PointerPosition>>;
  interactionRef: RefObject<Interaction>;
  editingIdRef: RefObject<string | null>;
  cameraRef: RefObject<Camera>;
  shapesRef: RefObject<CanvasShape[]>;
  selectedRef: RefObject<Set<string>>;
  toolRef: RefObject<CanvasTool>;
  keyboardSelectRef: RefObject<boolean>;
  penModeRef: RefObject<boolean>;
  activeColorRef: RefObject<CanvasColorKey>;
  drawColorRef: RefObject<CanvasColorKey>;
  drawCustomColorRef: RefObject<string | undefined>;
  drawStrokeWidth: CanvasStrokeWidth;
  drawInkStyle: CanvasInkStyle;
  eraserSettings?: CanvasEraserSettings;
  /** Experimental predicted-point tail and desynchronized live canvas. */
  fastPenInput?: boolean;
  camera: Camera;
  shapes: CanvasShape[];
  selected: Set<string>;
  isSpaceDown: boolean;
  textualTypes: readonly CanvasShapeType[];
  setShapes: Dispatch<SetStateAction<CanvasShape[]>>;
  setEditingId: Dispatch<SetStateAction<string | null>>;
  applyInteraction: (next: Interaction) => void;
  selectNow: (next: Set<string>) => void;
  beginHistory: () => void;
  cancelHistory: () => void;
  commit: (next: CanvasShape[] | ((prev: CanvasShape[]) => CanvasShape[])) => void;
  onToolChange: (tool: CanvasTool) => void;
  expandToGroups: (ids: Set<string>) => Set<string>;
  toPage: (clientX: number, clientY: number) => { x: number; y: number };
  createId: (prefix?: string) => string;
  liveStrokeCanvasRef: RefObject<HTMLCanvasElement | null>;
  activeDrawRef: RefObject<CanvasShape | null>;
  pendingDrawsRef: RefObject<CanvasShape[]>;
  setIsPenMode: (active: boolean) => void;
}

export interface PointerDownHandlers {
  onPointerDown: (event: ReactPointerEvent) => void;
  onResizeHandleDown: (event: ReactPointerEvent, shape: CanvasShape, handle: string) => void;
  onRotateHandleDown: (event: ReactPointerEvent, shape: CanvasShape) => void;
  /** Turn every selected shape, ink included, about the selection's centre. */
  onSelectionRotateHandleDown: (event: ReactPointerEvent) => void;
  onConnectHandleDown: (event: ReactPointerEvent, shape: CanvasShape) => void;
  onBendHandleDown: (event: ReactPointerEvent, shape: CanvasShape) => void;
  onOrthogonalSegmentHandleDown: (event: ReactPointerEvent, shape: CanvasShape, segmentIndex: number) => void;
  onArrowEndpointDown: (event: ReactPointerEvent, shape: CanvasShape, endpoint: 'start' | 'end') => void;
}

export function useCanvasPointerDown({
  drawing,
  containerRef,
  editorRef,
  pointers,
  interactionRef,
  editingIdRef,
  cameraRef,
  shapesRef,
  selectedRef,
  toolRef,
  keyboardSelectRef,
  penModeRef,
  activeColorRef,
  drawColorRef,
  drawCustomColorRef,
  drawStrokeWidth,
  drawInkStyle,
  eraserSettings,
  fastPenInput,
  camera,
  shapes,
  selected,
  isSpaceDown,
  textualTypes,
  setShapes,
  setEditingId,
  applyInteraction,
  selectNow,
  beginHistory,
  cancelHistory,
  commit,
  onToolChange,
  expandToGroups,
  toPage,
  createId,
  liveStrokeCanvasRef,
  activeDrawRef,
  pendingDrawsRef,
  setIsPenMode,
}: PointerDownOptions): PointerDownHandlers {
  const uid = createId;
  const lastClickRef = useRef<{ id: string; time: number } | null>(null);
  const placeTextualShape = (clientX: number, clientY: number) => {
    const activeTool = containerRef.current?.dataset.canvasActiveTool === 'text'
      ? 'text'
      : toolRef.current;
    if (activeTool !== 'note' && activeTool !== 'text') return;
    const p = toPage(clientX, clientY);
    if (activeTool === 'text') {
      const byId = new Map(shapesRef.current.map(shape => [shape.id, shape]));
      const existing = [...shapesRef.current].reverse().find(shape =>
        textualTypes.includes(shape.type) && hitTest(shape, p.x, p.y, cameraRef.current.z, byId, shapesRef.current));
      if (existing) {
        selectNow(new Set([existing.id]));
        setEditingId(existing.id);
        toolRef.current = 'select';
        onToolChange('select');
        return;
      }
    }
    const created: CanvasShape = activeTool === 'note'
      ? { id: uid(), type: 'note', x: p.x - 90, y: p.y - 90, w: 180, h: 180, color: 'yellow', text: '' }
      : { id: uid(), type: 'text', x: p.x, y: p.y - DEFAULT_TEXT_BOX.h / 2, ...DEFAULT_TEXT_BOX, text: '' };
    commit(prev => [...prev, created]);
    selectNow(new Set([created.id]));
    setEditingId(created.id);
    toolRef.current = 'select';
    onToolChange('select');
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (penModeRef.current) return;
      if (e.target instanceof Element && e.target.closest('[role="textbox"], [data-canvas-inspector], [data-canvas-find], [data-canvas-minimap], [data-canvas-floating-bar]')) return;
      if (!containerRef.current?.contains(e.target as Node)) return;
      placeTextualShape(e.clientX, e.clientY);
    };
    const preventNativeSelection = (event: Event) => {
      if (!penModeRef.current) return;
      if (event.target instanceof Element && event.target.closest('[data-canvas-editor]')) return;
      event.preventDefault();
      window.getSelection()?.removeAllRanges();
    };
    window.addEventListener('click', onClick, true);
    document.addEventListener('selectstart', preventNativeSelection, true);
    return () => {
      window.removeEventListener('click', onClick, true);
      document.removeEventListener('selectstart', preventNativeSelection, true);
    };
  }, [containerRef, penModeRef]);

  const startPinch = () => {
    const [a, b] = [...pointers.current.values()];
    const cam = cameraRef.current;
    applyInteraction({
      kind: 'pinch',
      startDist: Math.hypot(b.x - a.x, b.y - a.y) || 1,
      startZoom: cam.z,
      startMidX: (a.x + b.x) / 2,
      startMidY: (a.y + b.y) / 2,
      camX: cam.x,
      camY: cam.y,
    });
  };

  const onPointerDown = (e: ReactPointerEvent) => {
    let activeTool = toolRef.current;
    const target = e.target instanceof Element ? e.target : e.currentTarget;
    // An Apple Pencil inside an open text editor belongs to the browser: it
    // places the caret or writes through Scribble. Treating it as a canvas
    // gesture dragged the box being edited, so writing was impossible (for
    // example in a mind-map node, which opens straight into its editor). A
    // mouse or finger may still drag the box from inside the editor.
    if (isPenPointer(e) && editingIdRef.current !== null && target.closest('[data-canvas-editor]')) return;
    const p = toPage(e.clientX, e.clientY);
    const currentSelected = selectedRef.current;
    // The blue ink selection is a drag target even in the spaces between
    // letters. Shift still starts an additive selection.
    let inkGrab: CanvasShape | undefined;
    if ((activeTool === 'select' || activeTool === 'lasso') && currentSelected.size && !e.shiftKey) {
      const picked = shapes.filter(shape => currentSelected.has(shape.id));
      const ink = picked.find(shape => shape.type === 'draw' && !shape.locked);
      const box = ink && shapesBounds(picked);
      const pad = 8 / camera.z;
      if (box && p.x >= box.minX - pad && p.x <= box.maxX + pad
          && p.y >= box.minY - pad && p.y <= box.maxY + pad) inkGrab = ink;
    }
    const hadImplicitCaptureBeforeExplicitCapture = e.currentTarget.hasPointerCapture(e.pointerId)
      || target.hasPointerCapture(e.pointerId);
    if (activeTool !== 'text' && !penModeRef.current && shouldEnterPenMode(e, hadImplicitCaptureBeforeExplicitCapture || hasDirectTouchInput())) {
      cancelHistory();
      pointers.current.clear();
      activeDrawRef.current = null;
      paintLiveStrokes(
        liveStrokeCanvasRef.current,
        pendingDrawsRef.current,
        null,
        cameraRef.current,
        window.devicePixelRatio || 1,
        null,
        fastPenInput,
      );
      applyInteraction({ kind: 'none' });
      if (!keyboardSelectRef.current && !inkGrab && activeTool !== 'lasso' && activeTool !== 'draw' && activeTool !== 'highlighter' && activeTool !== 'eraser'
          && activeTool !== 'rect' && activeTool !== 'frame' && activeTool !== 'hand') {
        activeTool = 'draw';
        toolRef.current = 'draw';
        onToolChange('draw');
      }
      setIsPenMode(true);
    }
    if (penModeRef.current && e.pointerType === 'touch') {
      if (e.cancelable) e.preventDefault();
      // One finger never edits or draws in pen mode. Two fingers may navigate
      // while the pen is lifted, but palms arriving during a pen gesture must
      // not replace it. An established pinch keeps its original two pointers.
      if (interactionRef.current.kind !== 'none') return;
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* capture is optional */ }
      if (pointers.current.size === 2) startPinch();
      return;
    }
    if (!pointerAllowedInPenMode(penModeRef.current, e)) {
      if (e.cancelable) e.preventDefault();
      return;
    }
    // Excalidraw also finalizes a previous interaction at a fresh press when
    // its pointerup was missed. A second pen contact is a new stroke, not a palm.
    if (isPenPointer(e) && interactionRef.current.kind === 'drawing') drawing.finish();
    if (penModeRef.current && isPenPointer(e)
      && (interactionRef.current.kind === 'none' || interactionRef.current.kind === 'pinch')) {
      // A fresh Pencil contact takes over from navigation. Finger releases
      // that arrive later must not end this new pen gesture.
      pointers.current.clear();
      applyInteraction({ kind: 'none' });
    }
    // A press that lands inside an open text editor belongs to that editor.
    // The editor no longer stops propagation (the canvas needs the event to
    // start a drag), so the gesture is identified here instead and the
    // editor-clearing side effects below are skipped.
    const targetElement = e.target instanceof Element ? e.target : null;
    const isEditorPointer = Boolean(targetElement?.closest('[data-canvas-editor]')) && editingIdRef.current !== null;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // Palm rejection: while a stroke is being drawn, ignore every other
    // pointer. A resting hand must not promote the gesture to a pinch and
    // interrupt the character being written.
    const current = interactionRef.current;
    if (current.kind === 'drawing' && current.pointerId !== e.pointerId) {
      pointers.current.delete(e.pointerId);
      return;
    }

    // Prevent the browser from starting a native drag of toolbar buttons,
    // text selections, or images when the pointer leaves the canvas mid-stroke.
    if (!isEditorPointer && e.cancelable) e.preventDefault();
    // Capture the pointer so pointermove/pointerup keep firing on this element
    // even if the cursor leaves the canvas bounds during a fast stroke.
    const captureTarget = e.currentTarget as HTMLElement;
    try { captureTarget.setPointerCapture(e.pointerId); } catch { /* not all elements support it */ }

    // Second finger down promotes the gesture to a pinch, so touch devices get
    // zoom without a keyboard modifier.
    if (pointers.current.size === 2) {
      startPinch();
      return;
    }
    if (pointers.current.size > 2) return;

    if (e.button === 1 || isSpaceDown || activeTool === 'hand' || (e.button === 0 && activeTool === 'select' && e.altKey)) {
      applyInteraction({ kind: 'pan', startX: e.clientX, startY: e.clientY, camX: camera.x, camY: camera.y });
      return;
    }
    if (e.button !== 0) return;

    if (!isEditorPointer) {
      setEditingId(null);
      editorRef.current?.blur();
      containerRef.current?.focus();
    }

    if (activeTool === 'draw' || activeTool === 'highlighter') {
      const byId = new Map(shapes.map(shape => [shape.id, shape]));
      const parentNote = [...shapes].reverse().find(shape =>
        shape.type === 'note' && hitTest(shape, p.x, p.y, camera.z, byId, shapes));
      const created: CanvasShape = {
        id: uid(),
        type: 'draw',
        x: p.x,
        y: p.y,
        w: 0,
        h: 0,
        points: [[p.x, p.y]],
        color: drawColorRef.current,
        ...(drawCustomColorRef.current ? { strokeColor: drawCustomColorRef.current } : {}),
        strokeWidth: drawStrokeWidth,
        inkStyle: drawInkStyle,
        drawMode: activeTool === 'highlighter' ? 'highlighter' : 'pen',
        ...(parentNote ? { parentId: parentNote.id } : {}),
        // Real stylus pressure shapes raw pen ink. Mouse, touch and the
        // highlighter keep an even width, as does smoothed ink.
        ...(e.pointerType === 'pen' && e.pressure > 0 && drawInkStyle === 'raw' && activeTool === 'draw'
          ? { pressures: [Math.min(1, e.pressure)], inkScale: Math.min(100, Math.max(0.01, camera.z)) }
          : {}),
      };
      // The stroke stays out of React state until the pen lifts: every
      // sample would otherwise cost a full board re-render, which is what
      // made fast handwriting fall behind the pen. It is painted onto the
      // live overlay instead, and finalized by `useCanvasDrawing`.
      drawing.start(created, e);
      return;
    }

    if (activeTool === 'arrow' || activeTool === 'frame' || SHAPE_TOOLS.includes(activeTool)) {
      // The `tool` narrowing is opaque to TS inside SHAPE_TOOLS.includes(), so
      // cast to the concrete shape-type union for the polygon path.
      const shapeType = activeTool as Exclude<typeof activeTool, 'select' | 'lasso' | 'draw' | 'highlighter' | 'eraser' | 'note' | 'card' | 'text' | 'image'>;
      const created: CanvasShape = activeTool === 'arrow'
        ? { id: uid(), type: 'arrow', x: p.x, y: p.y, w: 0, h: 0, color: activeColorRef.current }
        : activeTool === 'frame'
          ? { id: uid(), type: 'frame', x: p.x, y: p.y, w: 0, h: 0, text: '프레임' }
          : { id: uid(), type: shapeType, x: p.x, y: p.y, w: 0, h: 0, color: activeColorRef.current, text: '' };
      beginHistory();
      setShapes(prev => [...prev, created]);
      applyInteraction({ kind: 'creating', id: created.id, startX: p.x, startY: p.y });
      return;
    }

    if (activeTool === 'note' || activeTool === 'text') {
      placeTextualShape(e.clientX, e.clientY);
      return;
    }

    if (activeTool === 'eraser') {
      // Held down and dragged, so a stroke can be rubbed out progressively.
      beginHistory();
      const settings = eraserSettings ?? DEFAULT_ERASER_SETTINGS;
      const radius = ERASER_RADII[settings.size] ?? ERASER_RADIUS;
      const options = { inkOnly: settings.inkOnly, wholeStroke: settings.wholeStroke };
      setShapes(prev => eraseAt(prev, p.x, p.y, radius, camera.z, options));
      applyInteraction({ kind: 'erasing', lastX: p.x, lastY: p.y, radius, ...options });
      return;
    }

    if (activeTool === 'lasso' && !inkGrab) {
      lastClickRef.current = null;
      applyInteraction({
        kind: 'lasso',
        points: [{ x: p.x, y: p.y }],
        baseSelection: [...currentSelected],
        additive: e.shiftKey,
      });
      return;
    }

    // Topmost shape wins, matching paint order.
    const byId = new Map(shapes.map(s => [s.id, s]));
    // Dragging from inside an editor moves the shape being edited, even where
    // the press lands over another shape's bounds.
    const editingShape = editingIdRef.current ? shapes.find(s => s.id === editingIdRef.current) : undefined;
    const hit = isEditorPointer && editingShape
      ? editingShape
      : inkGrab ?? [...shapes].reverse().find(s => hitTest(s, p.x, p.y, camera.z, byId, shapes));

    if (!hit) {
      lastClickRef.current = null;
    } else {
      const now = Date.now();
      const isRepeatClick = !e.shiftKey
        && textualTypes.includes(hit.type)
        && lastClickRef.current?.id === hit.id
        && now - lastClickRef.current.time < REPEAT_CLICK_WINDOW_MS;
      // A quick second press on the same shape *might* be a double-click —
      // "open the editor", handled here instead of leaning on the browser's
      // native dblclick, which requires the two clicks to land at nearly the
      // same pixel and silently does nothing when a real mouse/trackpad
      // drifts a few pixels between clicks. At pointer-down we cannot tell a
      // double-click apart from a grab-and-drag, so always start the move
      // gesture and tag it with the shape; the pointer-up handler opens the
      const editOnReleaseId = isRepeatClick && !hit.locked ? hit.id : undefined;
      lastClickRef.current = isRepeatClick ? null : { id: hit.id, time: now };

      const base = e.shiftKey ? new Set(currentSelected).add(hit.id) : (currentSelected.has(hit.id) ? currentSelected : new Set([hit.id]));
      const nextSelected = expandToGroups(base);
      selectNow(nextSelected);

      // Locked shapes stay selectable but never join a drag; a stroke whose
      // parent note is locked sits still too.
      const origin = new Map<string, CanvasShape>();
      const movable = new Set(shapes.filter(s => !s.locked).map(s => s.id));
      for (const s of shapes) {
        if (s.locked) continue;
        const parentDrags = s.parentId !== undefined && nextSelected.has(s.parentId) && movable.has(s.parentId);
        if (nextSelected.has(s.id) || parentDrags) origin.set(s.id, s);
      }

      // Dragging a frame carries whatever sits inside it, decided once at
      // gesture start so shapes don't join or leave mid-drag.
      for (const s of shapes) {
        if (s.type !== 'frame' || s.locked || !nextSelected.has(s.id)) continue;
        const fb = bounds(s);
        for (const inner of shapes) {
          if (inner.id === s.id || inner.locked || origin.has(inner.id)) continue;
          const c = centreOf(inner);
          if (c.x >= fb.minX && c.x <= fb.maxX && c.y >= fb.minY && c.y <= fb.maxY) origin.set(inner.id, inner);
        }
      }

      // A click on a locked shape (or a locked-only selection) selects and
      // stops; no move gesture begins.
      if (origin.size === 0) return;

      beginHistory();
      applyInteraction({ kind: 'move', startX: p.x, startY: p.y, origin, editOnReleaseId });
      return;
    }

    if (!e.shiftKey) selectNow(new Set());
    applyInteraction({
      kind: 'marquee',
      startX: p.x,
      startY: p.y,
      curX: p.x,
      curY: p.y,
      screenStartX: e.clientX,
      screenStartY: e.clientY,
    });
  };

  const onResizeHandleDown = (e: ReactPointerEvent, shape: CanvasShape, handle: string) => {
    if (shape.locked) return;
    e.stopPropagation();
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    beginHistory();
    applyInteraction({ kind: 'resize', id: shape.id, handle, start: shape });
  };

  const onRotateHandleDown = (e: ReactPointerEvent, shape: CanvasShape) => {
    e.stopPropagation();
    if (shape.locked) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const p = toPage(e.clientX, e.clientY);
    const c = centreOf(shape);
    beginHistory();
    applyInteraction({
      kind: 'rotate',
      id: shape.id,
      startAngle: Math.atan2(p.y - c.y, p.x - c.x),
      startRotation: shape.rotation ?? 0,
    });
  };

  const onSelectionRotateHandleDown = (e: ReactPointerEvent) => {
    e.stopPropagation();
    if (e.cancelable) e.preventDefault();
    const shapes = shapesRef.current;
    const ids = [...selectedRef.current].filter(id => shapes.some(shape => shape.id === id && !shape.locked));
    const pivot = rotationPivot(shapes, new Set(ids));
    if (!pivot) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { (e.currentTarget as Element).setPointerCapture(e.pointerId); } catch { /* capture is optional */ }
    const p = toPage(e.clientX, e.clientY);
    beginHistory();
    applyInteraction({ kind: 'rotate-selection', ids, pivot, startAngle: Math.atan2(p.y - pivot.y, p.x - pivot.x), start: shapes });
  };

  /** Drag out of a `+` handle to connect to, or create, another node. */
  const onConnectHandleDown = (e: ReactPointerEvent, shape: CanvasShape) => {
    e.stopPropagation();
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const p = toPage(e.clientX, e.clientY);
    applyInteraction({ kind: 'connect', fromId: shape.id, toX: p.x, toY: p.y, hoverId: null });
  };

  const onBendHandleDown = (e: ReactPointerEvent, shape: CanvasShape) => {
    e.stopPropagation();
    if (shape.locked) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    beginHistory();
    applyInteraction({ kind: 'bend', id: shape.id });
  };

  const onOrthogonalSegmentHandleDown = (e: ReactPointerEvent, shape: CanvasShape, segmentIndex: number) => {
    e.stopPropagation();
    if (shape.locked) return;
    const all = shapesRef.current;
    const path = arrowGeometry(shape, new Map(all.map(s => [s.id, s])), all).pathPoints;
    if (!path || !path[segmentIndex] || !path[segmentIndex + 1]) return;
    // Moving an outer leg inserts a new bend. Keep the original route and
    // grab offset for the whole drag, even if a segment collapses mid-way.
    const a = path[segmentIndex], b = path[segmentIndex + 1];
    const p = toPage(e.clientX, e.clientY);
    const offset = a.x === b.x ? a.x - p.x : a.y - p.y;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    beginHistory();
    applyInteraction({ kind: 'orthogonal-segment', id: shape.id, segmentIndex, path, offset });
  };

  /** Drag an arrow endpoint to move it, or drop it on a node to (re)attach. */
  const onArrowEndpointDown = (e: ReactPointerEvent, shape: CanvasShape, endpoint: 'start' | 'end') => {
    e.stopPropagation();
    if (shape.locked) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    beginHistory();
    applyInteraction({ kind: 'arrow-endpoint', id: shape.id, endpoint, hoverId: null });
  };

  return { onPointerDown, onResizeHandleDown, onRotateHandleDown, onSelectionRotateHandleDown, onConnectHandleDown, onBendHandleDown, onOrthogonalSegmentHandleDown, onArrowEndpointDown };
}
