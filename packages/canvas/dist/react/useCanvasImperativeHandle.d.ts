import type { Dispatch, ForwardedRef, RefObject, SetStateAction } from 'react';
import type { CanvasColorKey, CanvasStrokeWidth, CanvasTool } from '../core/index.js';
import type { CanvasShape, CanvasSnapshot, InfiniteCanvasHandle } from './InfiniteCanvas';
import type { CanvasSelectionActions } from './useCanvasSelectionActions';
import type { RemoteApplyResult } from './canvasRemoteChanges';
type Camera = CanvasSnapshot['camera'];
type ShapeUpdater = CanvasShape[] | ((prev: CanvasShape[]) => CanvasShape[]);
/** Additional export methods exposed once the host provides its selection ref. */
export interface CanvasSelectionExportHandle {
    exportSvgForSelection: () => string | null;
    exportPngForSelection: () => Promise<Blob | null>;
}
interface UseCanvasImperativeHandleOptions {
    ref: ForwardedRef<InfiniteCanvasHandle>;
    containerRef: RefObject<HTMLDivElement | null>;
    shapesRef: RefObject<CanvasShape[]>;
    /** Optional during the transition for hosts that have not wired selection export yet. */
    selectedRef?: RefObject<Set<string>>;
    cameraRef: RefObject<Camera>;
    toolRef: RefObject<CanvasTool | 'highlighter'>;
    activeColorRef: RefObject<CanvasColorKey>;
    drawColorRef: RefObject<CanvasColorKey>;
    setDrawColor: (color: CanvasColorKey) => void;
    setActiveColor: (color: CanvasColorKey) => void;
    past: RefObject<CanvasShape[][]>;
    future: RefObject<CanvasShape[][]>;
    controlled: boolean;
    isDarkMode: boolean;
    minZoom: number;
    maxZoom: number;
    onToolChange: (tool: CanvasTool) => void;
    setSelectedStrokeWidth: (strokeWidth: CanvasStrokeWidth) => void;
    onDirty: () => void;
    commit: (next: ShapeUpdater) => void;
    selectNow: (selection: Set<string>) => void;
    selectionActions: CanvasSelectionActions;
    viewportCentre: () => {
        x: number;
        y: number;
    };
    setShapes: (updater: SetStateAction<CanvasShape[]>) => void;
    setLocalShapes: Dispatch<SetStateAction<CanvasShape[]>>;
    setCamera: Dispatch<SetStateAction<Camera>>;
    setEditingId: Dispatch<SetStateAction<string | null>>;
    setAnnouncement: Dispatch<SetStateAction<string>>;
    /** Opens/closes the pen palette's 펜 도구 panel from the handle. */
    setPenPanel: Dispatch<SetStateAction<'wheel' | 'settings' | null>>;
    createId: (prefix?: string) => string;
    /** Mind-map branching, wired by the parent so the bar and keys share one path. */
    addMindMapChild: () => void;
    addMindMapSibling: () => void;
    /** Gesture state behind `isInteracting`; optional for older wiring. */
    interactionRef?: RefObject<{
        kind: string;
    }>;
    activeDrawRef?: RefObject<CanvasShape | null>;
    pendingDrawsRef?: RefObject<CanvasShape[]>;
    /** Frame presentation, wired by the parent component. */
    startPresentation: (frameId?: string) => void;
    stopPresentation: () => void;
    isPresenting: () => boolean;
    /** Remote edits, owned by the editor state that holds the history. */
    applyRemoteChanges: (changes: unknown) => RemoteApplyResult;
}
export declare function useCanvasImperativeHandle({ ref, containerRef, shapesRef, selectedRef, cameraRef, toolRef, activeColorRef, drawColorRef, setDrawColor, setActiveColor, past, future, controlled, isDarkMode, minZoom, maxZoom, onToolChange, setSelectedStrokeWidth, onDirty, commit, selectNow, selectionActions, viewportCentre, setShapes, setLocalShapes, setCamera, setEditingId, setAnnouncement, setPenPanel, createId, addMindMapChild, addMindMapSibling, interactionRef, activeDrawRef, pendingDrawsRef, startPresentation, stopPresentation, isPresenting, applyRemoteChanges, }: UseCanvasImperativeHandleOptions): void;
export {};
//# sourceMappingURL=useCanvasImperativeHandle.d.ts.map