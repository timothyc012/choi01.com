import type { CanvasShape } from './InfiniteCanvas';
import type { PointerLifecycleOptions } from './canvasPointerLifecycleTypes';
import { type RecognizedShapeKind } from './canvasShapeRecognition';
export interface CanvasDrawingHandlers {
    start: (shape: CanvasShape, event: {
        pointerId: number;
        clientX?: number;
        clientY?: number;
    }) => void;
    move: (event: PointerEvent) => void;
    finish: (event?: PointerEvent, immediate?: boolean) => void;
    cancel: () => void;
}
type DrawingOptions = Pick<PointerLifecycleOptions, 'containerRef' | 'pointers' | 'interactionRef' | 'cameraRef' | 'toPage' | 'applyInteraction' | 'liveStrokeCanvasRef' | 'activeDrawRef' | 'pendingDrawsRef' | 'queuedDrawIdsRef' | 'commitDrawBatch'> & {
    /** Redraw a stroke the pen pauses on as the shape it resembles. */
    holdToShape?: boolean;
    /** Told what a held stroke became, for screen-reader announcements. */
    onShapeRecognized?: (kind: RecognizedShapeKind) => void;
    /** Experimental: predicted-point tail + desynchronized live canvas. */
    fastPenInput?: boolean;
};
/** How long the pen must rest, and how still (screen px), before a stroke becomes a shape. */
export declare const HOLD_TO_SHAPE_MS = 550;
/** Owns the complete lifetime of an ink stroke, including interrupted contacts. */
export declare function useCanvasDrawing(options: DrawingOptions): CanvasDrawingHandlers;
export {};
//# sourceMappingURL=useCanvasDrawing.d.ts.map