import { type LayerDirection } from './canvasLayerActions';
import type { Dispatch, RefObject, SetStateAction } from 'react';
import type { CanvasShape } from './InfiniteCanvas';
import { type SystemClipboardContent } from './canvasClipboardMedia';
import type { AlignMode, DistributeMode } from './canvasAlign';
type ShapeUpdater = CanvasShape[] | ((prev: CanvasShape[]) => CanvasShape[]);
interface SelectionActionOptions {
    containerRef: RefObject<HTMLDivElement | null>;
    shapesRef: RefObject<CanvasShape[]>;
    clipboardRef: RefObject<CanvasShape[] | null>;
    selectedRef: RefObject<Set<string>>;
    commit: (next: ShapeUpdater) => void;
    deleteSelection: (selection: Set<string>) => boolean;
    selectNow: (selection: Set<string>) => void;
    setAnnouncement: Dispatch<SetStateAction<string>>;
    createId: (prefix?: string) => string;
    /** Page point at the centre of the visible board; pasted media lands there. */
    viewportCentre?: () => {
        x: number;
        y: number;
    };
}
/** Selection-wide commands shared by the imperative handle and the inspector. */
export interface CanvasSelectionActions {
    copySelected: () => void;
    pasteClipboard: () => Promise<void>;
    /** Paste already-read clipboard content (a native `paste` event). Returns false when there was nothing to use. */
    pasteContent: (content: SystemClipboardContent) => Promise<boolean>;
    deleteSelected: () => void;
    duplicateSelected: () => void;
    /** Insert a prepared set centred in the view (see `InfiniteCanvasHandle.insertShapes`). Returns the inserted shapes. */
    insertShapesAtCentre: (shapes: readonly unknown[], message?: string) => CanvasShape[];
    rotateSelected: (deltaRadians: number) => void;
    alignSelected: (mode: AlignMode) => void;
    distributeSelected: (mode: DistributeMode) => void;
    group: () => void;
    ungroup: () => void;
    reorderSelected: (direction: LayerDirection) => void;
    toggleLocked: () => void;
}
/**
 * Owns delete/duplicate/group/ungroup for the current selection. The toolbar
 * (imperative handle) and the floating inspector both drive the same code so
 * the two surfaces can never disagree about what a command does.
 */
export declare function useCanvasSelectionActions({ containerRef, shapesRef, clipboardRef, selectedRef, commit, deleteSelection, selectNow, setAnnouncement, createId, viewportCentre, }: SelectionActionOptions): CanvasSelectionActions;
export {};
//# sourceMappingURL=useCanvasSelectionActions.d.ts.map