import type { CanvasShape } from './InfiniteCanvas';
export type AlignMode = 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom';
export type DistributeMode = 'horizontal' | 'vertical';
/**
 * Align every selected unit to the bounding box of the whole selection, the
 * same reference Miro uses. Returns the input array unchanged when nothing
 * moved so callers can skip a no-op commit.
 */
export declare function alignShapes(shapes: CanvasShape[], ids: ReadonlySet<string>, mode: AlignMode): CanvasShape[];
/**
 * Space the middle units so the gaps between bounding boxes are equal, keeping
 * the two outermost units fixed. The gaps are measured edge-to-edge, not
 * centre-to-centre. Returns the input array unchanged when nothing moved.
 */
export declare function distributeShapes(shapes: CanvasShape[], ids: ReadonlySet<string>, mode: DistributeMode): CanvasShape[];
//# sourceMappingURL=canvasAlign.d.ts.map