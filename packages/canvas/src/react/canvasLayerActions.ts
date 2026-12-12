import type { CanvasShape } from './InfiniteCanvas';

export type LayerDirection = 'forward' | 'backward' | 'front' | 'back';

export function withNoteChildren(shapes: readonly CanvasShape[], ids: ReadonlySet<string>): Set<string> {
  const result = new Set(ids);
  for (const shape of shapes) if (shape.parentId && ids.has(shape.parentId)) result.add(shape.id);
  return result;
}

type Point = { x: number; y: number };

// Kept local (same maths as canvasGeometry's centreOf/bounds) so this module
// stays importable on its own by Node tests and consumers without a bundler.
const centreOf = (s: CanvasShape): Point => ({ x: s.x + s.w / 2, y: s.y + s.h / 2 });

function bounds(s: CanvasShape) {
  const xs = [s.x, s.x + s.w];
  const ys = [s.y, s.y + s.h];
  const r = s.rotation ?? 0;
  if (!r) return { minX: Math.min(...xs), minY: Math.min(...ys), maxX: Math.max(...xs), maxY: Math.max(...ys) };
  const c = centreOf(s);
  const cos = Math.cos(r);
  const sin = Math.sin(r);
  const corners = [[xs[0], ys[0]], [xs[1], ys[0]], [xs[1], ys[1]], [xs[0], ys[1]]]
    .map(([x, y]) => turn({ x, y }, c, cos, sin));
  return {
    minX: Math.min(...corners.map(p => p.x)), minY: Math.min(...corners.map(p => p.y)),
    maxX: Math.max(...corners.map(p => p.x)), maxY: Math.max(...corners.map(p => p.y)),
  };
}

const turn = (point: Point, pivot: Point, cos: number, sin: number): Point => {
  const dx = point.x - pivot.x;
  const dy = point.y - pivot.y;
  return { x: pivot.x + dx * cos - dy * sin, y: pivot.y + dx * sin + dy * cos };
};

/** Shapes whose geometry is their points (or endpoints), so rotation is baked in. */
const isVector = (shape: CanvasShape) => shape.type === 'draw' || shape.type === 'arrow';

/**
 * Centre of the box around the given shapes. One DOM shape turns about its own
 * centre, exactly as a `rotation` value is rendered.
 */
export function rotationPivot(shapes: readonly CanvasShape[], ids: ReadonlySet<string>): Point | null {
  const picked = shapes.filter(shape => ids.has(shape.id));
  if (picked.length === 0) return null;
  if (picked.length === 1 && !isVector(picked[0])) return centreOf(picked[0]);
  const box = picked.map(bounds).reduce((acc, b) => ({
    minX: Math.min(acc.minX, b.minX), minY: Math.min(acc.minY, b.minY),
    maxX: Math.max(acc.maxX, b.maxX), maxY: Math.max(acc.maxY, b.maxY),
  }));
  return { x: (box.minX + box.maxX) / 2, y: (box.minY + box.maxY) / 2 };
}

/**
 * Turn the selection (and strokes written on its notes) by `deltaRadians`
 * about `pivot`. Ink points and free connector endpoints are rotated in place;
 * box shapes move their centre around the pivot and add to `rotation`.
 * Connectors bound to shapes follow their endpoints and are left alone.
 */
export function rotateShapesAbout(
  shapes: CanvasShape[],
  ids: ReadonlySet<string>,
  deltaRadians: number,
  pivot: Point,
): CanvasShape[] {
  const selected = withNoteChildren(shapes, ids);
  const cos = Math.cos(deltaRadians);
  const sin = Math.sin(deltaRadians);
  return shapes.map(shape => {
    if (!selected.has(shape.id) || shape.locked || deltaRadians === 0) return shape;
    if (shape.type === 'draw' && shape.points) {
      const points = shape.points.map(([x, y]) => {
        const p = turn({ x, y }, pivot, cos, sin);
        return [p.x, p.y] as [number, number];
      });
      const xs = points.map(point => point[0]);
      const ys = points.map(point => point[1]);
      const minX = Math.min(...xs);
      const minY = Math.min(...ys);
      return { ...shape, points, x: minX, y: minY, w: Math.max(...xs) - minX, h: Math.max(...ys) - minY };
    }
    if (shape.type === 'arrow') {
      if (shape.fromId || shape.toId) return shape;
      const start = turn({ x: shape.x, y: shape.y }, pivot, cos, sin);
      const end = turn({ x: shape.x + shape.w, y: shape.y + shape.h }, pivot, cos, sin);
      return {
        ...shape,
        x: start.x, y: start.y, w: end.x - start.x, h: end.y - start.y,
        orthogonalWaypoints: shape.orthogonalWaypoints?.map(point => turn(point, pivot, cos, sin)),
      };
    }
    const centre = centreOf(shape);
    const moved = turn(centre, pivot, cos, sin);
    return {
      ...shape,
      x: shape.x + moved.x - centre.x,
      y: shape.y + moved.y - centre.y,
      rotation: (shape.rotation ?? 0) + deltaRadians,
    };
  });
}

export function rotateShapes(
  shapes: CanvasShape[],
  ids: ReadonlySet<string>,
  deltaRadians: number,
): CanvasShape[] {
  if (deltaRadians === 0) {
    // Reset turns each selected box back by its own angle about its centre,
    // taking the handwriting on a note with it. Loose ink has no stored angle.
    let next = shapes;
    for (const shape of shapes) {
      if (!ids.has(shape.id) || shape.locked || isVector(shape) || !shape.rotation) continue;
      next = rotateShapesAbout(next, new Set([shape.id]), -shape.rotation, centreOf(shape));
    }
    return next.map(shape => (ids.has(shape.id) && !isVector(shape) && shape.rotation !== undefined && Math.abs(shape.rotation) < 1e-9
      ? { ...shape, rotation: undefined }
      : shape));
  }
  const pivot = rotationPivot(shapes, ids);
  return pivot ? rotateShapesAbout(shapes, ids, deltaRadians, pivot) : shapes;
}

export function reorderShapes(shapes: CanvasShape[], ids: ReadonlySet<string>, direction: LayerDirection): CanvasShape[] {
  const selected = withNoteChildren(shapes, ids);
  switch (direction) {
    case 'front': return [...shapes.filter(s => !selected.has(s.id)), ...shapes.filter(s => selected.has(s.id))];
    case 'back': return [...shapes.filter(s => selected.has(s.id)), ...shapes.filter(s => !selected.has(s.id))];
    case 'forward':
    case 'backward': {
      // A box crosses a run of handwriting in one step. Keep the actual
      // stroke objects independent, including when reordering ink itself.
      const movingBox = shapes.some(s => selected.has(s.id) && s.type !== 'draw');
      const layers: CanvasShape[][] = [];
      for (const shape of shapes) {
        const previous = layers[layers.length - 1];
        const first = previous?.[0];
        if (movingBox && first && !selected.has(first.id) && !selected.has(shape.id)
          && shape.type === 'draw' && (shape.parentId === first.id ||
            (first.type === 'draw' && !first.parentId && !shape.parentId))) {
          previous.push(shape);
        } else {
          layers.push([shape]);
        }
      }
      const step = direction === 'forward' ? 1 : -1;
      for (let i = step === 1 ? layers.length - 2 : 1; i >= 0 && i < layers.length; i -= step) {
        const current = layers[i];
        const neighbor = layers[i + step];
        if (neighbor && selected.has(current[0].id) && !selected.has(neighbor[0].id)) {
          layers[i] = neighbor;
          layers[i + step] = current;
        }
      }
      return layers.flat();
    }
    default: { const unreachable: never = direction; throw new Error(String(unreachable)); }
  }
}
