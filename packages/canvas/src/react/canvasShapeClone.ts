import type { CanvasShape } from './InfiniteCanvas';
import type { BoundingBox } from './canvasGeometry';
import { shapesBounds } from './canvasView';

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
export function placedBounds(shapes: readonly CanvasShape[]): BoundingBox | null {
  const placed = shapes.filter(shape => !(shape.type === 'arrow' && (shape.fromId || shape.toId)));
  return shapesBounds(placed.length > 0 ? placed : shapes);
}

export function cloneShapesWithFreshIds(
  source: readonly CanvasShape[],
  createId: (prefix?: string) => string,
  { dx, dy, externalRefs }: CloneShapesOptions,
): CanvasShape[] {
  // Every copy gets its own id, even when two source shapes share one; a
  // reference to a repeated id follows its first holder.
  const freshIds = source.map(() => createId());
  const idRemap = new Map<string, string>();
  source.forEach((shape, index) => { if (!idRemap.has(shape.id)) idRemap.set(shape.id, freshIds[index]); });
  const groupRemap = new Map<string, string>();
  const ref = (id: string | undefined) => {
    if (!id) return undefined;
    return idRemap.get(id) ?? (externalRefs === 'keep' ? id : undefined);
  };
  return source.map((shape, index) => {
    let groupId = shape.groupId;
    if (groupId) {
      if (!groupRemap.has(groupId)) groupRemap.set(groupId, createId('g'));
      groupId = groupRemap.get(groupId);
    }
    return {
      ...shape,
      id: freshIds[index],
      parentId: ref(shape.parentId),
      fromId: ref(shape.fromId),
      toId: ref(shape.toId),
      x: shape.x + dx,
      y: shape.y + dy,
      groupId,
      locked: undefined,
      points: shape.points?.map(([x, y]) => [x + dx, y + dy] as [number, number]),
      orthogonalWaypoints: shape.type === 'arrow' && shape.orthogonalWaypoints
        ? shape.orthogonalWaypoints.map(point => ({ x: point.x + dx, y: point.y + dy }))
        : undefined,
    } as CanvasShape;
  });
}
