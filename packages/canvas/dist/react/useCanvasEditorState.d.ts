import type { Dispatch, RefObject, SetStateAction } from 'react';
import type { CanvasColorKey, CanvasStrokeWidth } from '../core/index.js';
import type { CanvasShape, CanvasTool } from './InfiniteCanvas';
import type { SnapResult } from './canvasGeometry';
import type { Camera, Interaction, PointerPosition } from './canvasPointerTypes';
import { type RemoteApplyResult } from './canvasRemoteChanges';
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
    eraserPos: {
        x: number;
        y: number;
    } | null;
    setEraserPos: Dispatch<SetStateAction<{
        x: number;
        y: number;
    } | null>>;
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
    toPage: (clientX: number, clientY: number) => {
        x: number;
        y: number;
    };
    viewportCentre: () => {
        x: number;
        y: number;
    };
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
export declare function useCanvasEditorState({ boardIdentity, tool, activeColor: controlledActiveColor, defaultActiveColor, onActiveColorChange, controlledShapes, onShapesChange, onDirty, defaultDrawStrokeWidth, }: EditorStateOptions): CanvasEditorState;
export {};
//# sourceMappingURL=useCanvasEditorState.d.ts.map