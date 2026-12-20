import type {
  Dispatch,
  PointerEvent as ReactPointerEvent,
  RefObject,
  SetStateAction,
} from 'react';
import type { CanvasColorKey, CanvasInkStyle, CanvasShapeType, CanvasStrokeWidth } from '../core/index.ts';
import type { CanvasShape, CanvasTool } from './InfiniteCanvas';
import type { SnapResult } from './canvasGeometry';
import {
  useCanvasPointerDown,
  type PointerDownHandlers,
} from './useCanvasPointerDown';
import { useCanvasPointerLifecycle } from './useCanvasPointerLifecycle';
import { useCanvasDrawing } from './useCanvasDrawing';
import type { RecognizedShapeKind } from './canvasShapeRecognition';
import { useCanvasNativeInput } from './useCanvasNativeInput';
import type { Camera, CanvasEraserSettings, Interaction, PointerPosition } from './canvasPointerTypes';

export type { Interaction } from './canvasPointerTypes';

const SHAPE_NAMES: Record<RecognizedShapeKind, string> = {
  line: '직선', circle: '원', ellipse: '타원', triangle: '삼각형', rectangle: '사각형', polygon: '다각형',
};

interface PointerInteractionOptions {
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
  /** Draw and hold: a stroke the pen pauses on becomes the shape it resembles. */
  holdToShape?: boolean;
  /** Experimental predicted-point tail and desynchronized live canvas. */
  fastPenInput?: boolean;
  objectSnapEnabled: boolean;
  camera: Camera;
  shapes: CanvasShape[];
  selected: Set<string>;
  isSpaceDown: boolean;
  textualTypes: readonly CanvasShapeType[];
  setCamera: Dispatch<SetStateAction<Camera>>;
  setShapes: Dispatch<SetStateAction<CanvasShape[]>>;
  setEditingId: Dispatch<SetStateAction<string | null>>;
  setEraserPos: Dispatch<SetStateAction<{ x: number; y: number } | null>>;
  setGuides: Dispatch<SetStateAction<SnapResult['guides']>>;
  setAnnouncement: Dispatch<SetStateAction<string>>;
  applyInteraction: (next: Interaction) => void;
  selectNow: (next: Set<string>) => void;
  beginHistory: () => void;
  endHistory: () => void;
  cancelHistory: () => void;
  commit: (next: CanvasShape[] | ((prev: CanvasShape[]) => CanvasShape[])) => void;
  onToolChange: (tool: CanvasTool) => void;
  expandToGroups: (ids: Set<string>) => Set<string>;
  toPage: (clientX: number, clientY: number) => { x: number; y: number };
  createId: (prefix?: string) => string;
  liveStrokeCanvasRef: RefObject<HTMLCanvasElement | null>;
  activeDrawRef: RefObject<CanvasShape | null>;
  pendingDrawsRef: RefObject<CanvasShape[]>;
  queuedDrawIdsRef: RefObject<Set<string>>;
  commitDrawBatch: (strokes: readonly CanvasShape[]) => void;
  setIsPenMode: (active: boolean) => void;
}

export interface PointerInteractionHandlers extends PointerDownHandlers {
  onPointerDown: (event: ReactPointerEvent) => void;
}

/** Composes pointer-start and global drag lifecycle handlers. */
export function useCanvasPointerInteractions({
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
  holdToShape = false,
  fastPenInput = false,
  objectSnapEnabled,
  camera,
  shapes,
  selected,
  isSpaceDown,
  textualTypes,
  setCamera,
  setShapes,
  setEditingId,
  setEraserPos,
  setGuides,
  setAnnouncement,
  applyInteraction,
  selectNow,
  beginHistory,
  endHistory,
  cancelHistory,
  commit,
  onToolChange,
  expandToGroups,
  toPage,
  createId,
  liveStrokeCanvasRef,
  activeDrawRef,
  pendingDrawsRef,
  queuedDrawIdsRef,
  commitDrawBatch,
  setIsPenMode,
}: PointerInteractionOptions): PointerInteractionHandlers {
  useCanvasNativeInput({ containerRef, penModeRef, toolRef });
  const drawing = useCanvasDrawing({
    containerRef, pointers, interactionRef, cameraRef, toPage, applyInteraction,
    liveStrokeCanvasRef, activeDrawRef, pendingDrawsRef, queuedDrawIdsRef, commitDrawBatch,
    holdToShape, fastPenInput,
    onShapeRecognized: kind => setAnnouncement(`도형으로 바꿈: ${SHAPE_NAMES[kind]}`),
  });
  const down = useCanvasPointerDown({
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
  });

  useCanvasPointerLifecycle({
    objectSnapEnabled,
    drawing,
    containerRef,
    pointers,
    interactionRef,
    cameraRef,
    shapesRef,
    setCamera,
    setShapes,
    setEditingId,
    setEraserPos,
    setGuides,
    setAnnouncement,
    applyInteraction,
    selectNow,
    endHistory,
    commit,
    onToolChange,
    expandToGroups,
    toPage,
    createId,
    liveStrokeCanvasRef,
    activeDrawRef,
    pendingDrawsRef,
    queuedDrawIdsRef,
    commitDrawBatch,
  });

  return down;
}
