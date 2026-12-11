/**
 * "Draw and hold" shape recognition, as in iPadOS Notes and GoodNotes: a
 * stroke the pen pauses on is redrawn as the shape it resembles. The result
 * stays ink (a draw stroke with tidy points), so colour, width, the eraser
 * and the lasso keep working on it exactly as on handwriting.
 *
 * Pure geometry, no DOM: everything is in page units.
 */
export type RecognizedShapeKind = 'line' | 'circle' | 'ellipse' | 'triangle' | 'rectangle' | 'polygon';

export interface RecognizedShape {
  readonly kind: RecognizedShapeKind;
  readonly points: [number, number][];
}

type Point = readonly [number, number];

const TAU = Math.PI * 2;

function distance(a: Point, b: Point): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

function pathLength(points: readonly Point[]): number {
  let total = 0;
  for (let index = 1; index < points.length; index++) total += distance(points[index - 1], points[index]);
  return total;
}

function distanceToSegment(point: Point, start: Point, end: Point): number {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) return distance(point, start);
  const t = Math.max(0, Math.min(1, ((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / lengthSquared));
  return Math.hypot(point[0] - (start[0] + t * dx), point[1] - (start[1] + t * dy));
}

/** Ramer–Douglas–Peucker on an open polyline. */
function simplify(points: readonly Point[], epsilon: number): Point[] {
  if (points.length < 3) return [...points];
  let worst = 0;
  let index = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const d = distanceToSegment(points[i], points[0], points[points.length - 1]);
    if (d > worst) { worst = d; index = i; }
  }
  if (worst <= epsilon) return [points[0], points[points.length - 1]];
  const left = simplify(points.slice(0, index + 1), epsilon);
  const right = simplify(points.slice(index), epsilon);
  return [...left.slice(0, -1), ...right];
}

/** Mean distance from each sample to the nearest edge of a closed polygon. */
function polygonError(points: readonly Point[], corners: readonly Point[]): number {
  let total = 0;
  for (const point of points) {
    let best = Infinity;
    for (let i = 0; i < corners.length; i++) {
      best = Math.min(best, distanceToSegment(point, corners[i], corners[(i + 1) % corners.length]));
    }
    total += best;
  }
  return total / points.length;
}

/** Points along each edge, so midpoint-curve rendering keeps the corners sharp. */
function densifyClosed(corners: readonly Point[], spacing: number): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i < corners.length; i++) {
    const start = corners[i];
    const end = corners[(i + 1) % corners.length];
    const steps = Math.max(1, Math.ceil(distance(start, end) / spacing));
    for (let step = 0; step < steps; step++) {
      const t = step / steps;
      out.push([start[0] + (end[0] - start[0]) * t, start[1] + (end[1] - start[1]) * t]);
    }
  }
  out.push([corners[0][0], corners[0][1]]);
  return out;
}

function ellipsePoints(cx: number, cy: number, rx: number, ry: number, count: number): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i <= count; i++) {
    const angle = (i / count) * TAU;
    out.push([cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)]);
  }
  return out;
}

/**
 * The shape a held stroke resembles, or null when it is not clearly one.
 * `minSize` is the smallest bounding-box diagonal worth recognising, so a
 * pause inside small handwriting does not turn letters into shapes.
 */
export function recognizeShape(input: readonly Point[], minSize = 24): RecognizedShape | null {
  // Drop exact repeats; a held pen piles up samples on one spot.
  const points: Point[] = [];
  for (const point of input) {
    const last = points[points.length - 1];
    if (!last || distance(last, point) > 0.01) points.push(point);
  }
  if (points.length < 2) return null;
  let minX = Infinity; let minY = Infinity; let maxX = -Infinity; let maxY = -Infinity;
  for (const [x, y] of points) {
    minX = Math.min(minX, x); minY = Math.min(minY, y);
    maxX = Math.max(maxX, x); maxY = Math.max(maxY, y);
  }
  const width = maxX - minX;
  const height = maxY - minY;
  const diagonal = Math.hypot(width, height);
  if (diagonal < minSize) return null;

  const first = points[0];
  const last = points[points.length - 1];
  const length = pathLength(points);

  // Line: the ends span almost the whole path and nothing strays far from the chord.
  const chord = distance(first, last);
  if (chord >= diagonal * 0.8) {
    const deviation = Math.max(...points.map(point => distanceToSegment(point, first, last)));
    if (deviation <= Math.max(3, chord * 0.07) && length <= chord * 1.15) {
      return { kind: 'line', points: [[first[0], first[1]], [last[0], last[1]]] };
    }
  }

  // Everything else must close on itself.
  if (chord > Math.max(diagonal * 0.25, 12) || points.length < 8) return null;

  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const rx = Math.max(width / 2, 1);
  const ry = Math.max(height / 2, 1);
  let ellipseError = 0;
  for (const [x, y] of points) {
    const radial = Math.hypot((x - cx) / rx, (y - cy) / ry);
    ellipseError += Math.abs(radial - 1) * Math.min(rx, ry);
  }
  ellipseError /= points.length;

  const closed = [...points.slice(0, -1), first];
  const corners = simplify(closed, diagonal * 0.09).slice(0, -1);
  const cornerCount = corners.length;
  const polyError = cornerCount >= 3 ? polygonError(points, corners) : Infinity;
  const spacing = Math.max(2, diagonal / 60);

  if (cornerCount >= 3 && cornerCount <= 6 && polyError < ellipseError * 0.8 && polyError <= diagonal * 0.05) {
    if (cornerCount === 4) {
      // A roughly axis-aligned quadrilateral becomes a true rectangle.
      const box: Point[] = [[minX, minY], [maxX, minY], [maxX, maxY], [minX, maxY]];
      if (polygonError(points, box) <= diagonal * 0.06) return { kind: 'rectangle', points: densifyClosed(box, spacing) };
      return { kind: 'rectangle', points: densifyClosed(corners, spacing) };
    }
    return { kind: cornerCount === 3 ? 'triangle' : 'polygon', points: densifyClosed(corners, spacing) };
  }

  if (ellipseError <= Math.min(rx, ry) * 0.18 + 2) {
    const round = Math.abs(rx - ry) <= Math.max(rx, ry) * 0.15;
    const radius = (rx + ry) / 2;
    return round
      ? { kind: 'circle', points: ellipsePoints(cx, cy, radius, radius, 72) }
      : { kind: 'ellipse', points: ellipsePoints(cx, cy, rx, ry, 72) };
  }
  return null;
}
