import type { CanvasShape } from './InfiniteCanvas';
export type LayerDirection = 'forward' | 'backward' | 'front' | 'back';
export declare function withNoteChildren(shapes: readonly CanvasShape[], ids: ReadonlySet<string>): Set<string>;
type Point = {
    x: number;
    y: number;
};
/**
 * Centre of the box around the given shapes. One DOM shape turns about its own
 * centre, exactly as a `rotation` value is rendered.
 */
export declare function rotationPivot(shapes: readonly CanvasShape[], ids: ReadonlySet<string>): Point | null;
/**
 * Turn the selection (and strokes written on its notes) by `deltaRadians`
 * about `pivot`. Ink points and free connector endpoints are rotated in place;
 * box shapes move their centre around the pivot and add to `rotation`.
 * Connectors bound to shapes follow their endpoints and are left alone.
 */
export declare function rotateShapesAbout(shapes: CanvasShape[], ids: ReadonlySet<string>, deltaRadians: number, pivot: Point): CanvasShape[];
export declare function rotateShapes(shapes: CanvasShape[], ids: ReadonlySet<string>, deltaRadians: number): CanvasShape[];
export declare function reorderShapes(shapes: CanvasShape[], ids: ReadonlySet<string>, direction: LayerDirection): CanvasShape[];
export {};
//# sourceMappingURL=canvasLayerActions.d.ts.map