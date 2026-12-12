import type { CanvasShape } from './InfiniteCanvas';
import type { BoundingBox } from './canvasGeometry';
/**
 * The single definition of "copy these shapes as new ones": paste, duplicate
 * and `insertShapes` all use it.
 *
 * Every shape gets a fresh id, and every reference inside the set (`fromId`,
 * `toId`, `parentId`) follows its target to the new id. Each source group
 * becomes a *new* group, so a copy never fuses into its original. Copies are
 * never locked, and the whole set moves by `dx`/`dy`, ink points and arrow
 * waypoints included.
 */
export interface CloneShapesOptions {
    dx: number;
    dy: number;
    /**
     * A reference to a shape outside the set: `keep` points it at the original
     * (a pasted arrow stays attached to a shape that was not copied); `drop`
     * clears it (a template's ids mean nothing on this board).
     */
    externalRefs: 'keep' | 'drop';
}
/**
 * Where a set visibly sits. An arrow bound at an end is drawn from the shapes
 * it joins, so its stored box (often 0×0 at the origin) is left out.
 */
export declare function placedBounds(shapes: readonly CanvasShape[]): BoundingBox | null;
export declare function cloneShapesWithFreshIds(source: readonly CanvasShape[], createId: (prefix?: string) => string, { dx, dy, externalRefs }: CloneShapesOptions): CanvasShape[];
//# sourceMappingURL=canvasShapeClone.d.ts.map