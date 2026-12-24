import {
  CANVAS_COLORS,
  parseCanvasShape,
  sanitizeCanvasHtml,
  validateCanvasAssetUrl,
  validateCanvasCssColor,
} from '../core/index.ts';
import type { CanvasShapeType } from '../core/index.ts';
import type { CanvasShape } from './InfiniteCanvas';

export function effectiveFill(s: CanvasShape): string {
  if (s.fillColor) {
    try { return validateCanvasCssColor(s.fillColor); } catch { return s.color ? CANVAS_COLORS[s.color].bg : CANVAS_COLORS.blue.bg; }
  }
  return s.color ? CANVAS_COLORS[s.color].bg : CANVAS_COLORS.blue.bg;
}

/** A custom stroke colour set through the colour wheel wins over the palette. */
export function effectiveStroke(s: CanvasShape): string {
  if (s.strokeColor) {
    try { return validateCanvasCssColor(s.strokeColor); } catch { return s.color ? CANVAS_COLORS[s.color].border : '#2563eb'; }
  }
  return s.color ? CANVAS_COLORS[s.color].border : '#2563eb';
}

export function effectiveBorder(s: CanvasShape): string {
  return effectiveStroke(s);
}

export function effectiveText(s: CanvasShape): string {
  if (s.textColor) {
    try { return validateCanvasCssColor(s.textColor); } catch { return s.color ? CANVAS_COLORS[s.color].text : '#0f172a'; }
  }
  return s.color ? CANVAS_COLORS[s.color].text : '#0f172a';
}

export function polygonPoints(type: CanvasShapeType, w: number, h: number): string {
  switch (type) {
    case 'triangle': return `${w / 2},0 ${w},${h} 0,${h}`;
    case 'diamond': return `${w / 2},0 ${w},${h / 2} ${w / 2},${h} 0,${h / 2}`;
    case 'hexagon': {
      const inset = w * 0.25;
      return `${inset},0 ${w - inset},0 ${w},${h / 2} ${w - inset},${h} ${inset},${h} 0,${h / 2}`;
    }
    case 'star': {
      const cx = w / 2, cy = h / 2, rOuter = Math.min(w, h) / 2, rInner = rOuter * 0.4;
      const pts: string[] = [];
      for (let i = 0; i < 10; i++) {
        const angle = (Math.PI / 5) * i - Math.PI / 2;
        const r = i % 2 === 0 ? rOuter : rInner;
        pts.push(`${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`);
      }
      return pts.join(' ');
    }
    default: return '';
  }
}

/**
 * Build a smooth SVG path from raw freehand points using quadratic Bézier
 * through midpoints. Used for export and as a fallback.
 */
export function strokePath(points: [number, number][]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0][0]} ${points[0][1]} L ${points[0][0] + 0.1} ${points[0][1]}`;
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [cx, cy] = points[i], [nx, ny] = points[i + 1];
    d += ` Q ${cx} ${cy} ${(cx + nx) / 2} ${(cy + ny) / 2}`;
  }
  const last = points[points.length - 1];
  return `${d} L ${last[0]} ${last[1]}`;
}

import getStroke from 'perfect-freehand';

/**
 * The single definition of a stroke's shape. The live overlay (canvas), the
 * committed shape (SVG), and the export path all resolve through here, so a
 * stroke keeps its exact appearance when the pen lifts and the in-progress
 * stroke is replaced by the committed one.
 */
export function freehandStrokeOptions(strokeWidth: number, mode: 'pen' | 'highlighter') {
  return mode === 'highlighter'
    ? { size: strokeWidth * 2.5, thinning: 0, smoothing: 0.5, streamline: 0.5, last: true }
    : { size: strokeWidth, thinning: 0.5, smoothing: 0.62, streamline: 0.62, last: true };
}

/** Radius of the dot a single-point tap leaves behind. */
export function freehandDotRadius(strokeWidth: number, mode: 'pen' | 'highlighter'): number {
  return mode === 'highlighter' ? strokeWidth * 1.25 : strokeWidth / 2;
}

/**
 * The raw perfect-freehand outline polygon. Callers that rasterise directly
 * (the live-stroke canvas) want these points; callers that emit SVG want
 * `freehandOutlinePath`.
 */
export function freehandOutlinePoints(
  points: [number, number][],
  strokeWidth: number,
  mode: 'pen' | 'highlighter',
): number[][] {
  if (points.length < 2) return [];
  return getStroke(points, freehandStrokeOptions(strokeWidth, mode));
}

export function freehandOutlinePath(
  points: [number, number][],
  strokeWidth: number,
  mode: 'pen' | 'highlighter',
): string {
  if (points.length === 0) return '';
  // Single-point "dot": draw a small filled circle so a tap leaves a visible mark.
  // perfect-freehand returns an empty outline for a single point.
  if (points.length === 1) {
    const [x, y] = points[0];
    const r = freehandDotRadius(strokeWidth, mode);
    return `M ${x - r} ${y} A ${r} ${r} 0 1 0 ${x + r} ${y} A ${r} ${r} 0 1 0 ${x - r} ${y} Z`;
  }
  const outline = freehandOutlinePoints(points, strokeWidth, mode);
  if (outline.length === 0) return '';
  if (outline.length < 4) {
    return outline.reduce(
      (path, [x, y], index) => path + (index === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`),
      '',
    ) + ' Z';
  }
  const first = outline[0];
  const control = outline[1];
  const next = outline[2];
  let path = `M ${first[0]} ${first[1]} Q ${control[0]} ${control[1]} ${(control[0] + next[0]) / 2} ${(control[1] + next[1]) / 2} T `;
  for (let index = 2; index < outline.length - 1; index += 1) {
    const point = outline[index];
    const following = outline[index + 1];
    path += `${(point[0] + following[0]) / 2} ${(point[1] + following[1]) / 2} `;
  }
  return `${path}Z`;
}

const outlinePathCache = new WeakMap<CanvasShape, string>();

/**
 * The outline path for a committed stroke, cached against the shape object.
 *
 * Rebuilding a perfect-freehand outline is O(points), and a board re-renders
 * for reasons that have nothing to do with its strokes — panning, selecting,
 * editing a note. Shapes are immutable, so a shape that has not changed keeps
 * its path. The stroke under the pen does not come through here at all; it is
 * rasterised on the live overlay and only reaches this cache once, when it is
 * committed.
 */
export function shapeOutlinePath(s: CanvasShape): string {
  const cached = outlinePathCache.get(s);
  if (cached !== undefined) return cached;
  const points = s.points as [number, number][] | undefined;
  const d = s.type === 'draw' && points && points.length >= 2
    ? freehandOutlinePath(points, s.strokeWidth ?? 3, s.drawMode ?? 'pen')
    : '';
  outlinePathCache.set(s, d);
  return d;
}

/**
 * Raw ink keeps every sample but draws through them with midpoint quadratics:
 * each sample is the control point of a curve that runs between the midpoints
 * on either side of it. Straight `L` joins showed sparse tablet samples as a
 * visible polygon on every curve; this changes only the drawing, never the
 * stored points, and adds no lag because no sample is moved or delayed.
 */
export function rawStrokePath(points: readonly (readonly [number, number])[]): string {
  if (points.length === 0) return '';
  const [first] = points;
  if (points.length <= 2) {
    return points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');
  }
  let d = `M ${first[0]} ${first[1]}`;
  for (let index = 1; index < points.length - 1; index += 1) {
    const [cx, cy] = points[index];
    const [nx, ny] = points[index + 1];
    d += ` Q ${cx} ${cy} ${roundMid(cx, nx)} ${roundMid(cy, ny)}`;
  }
  const last = points[points.length - 1];
  return `${d} L ${last[0]} ${last[1]}`;
}

/**
 * Raw pen ink that carries real stylus pressure. Width follows the pen, not
 * the speed: `simulatePressure` is off, and `streamline` is 0 because
 * `steadySamples` already removed the tremor without trailing behind the pen.
 * `smoothing` thins out outline vertices, which keeps the path about as
 * small as it was before the gaps between samples were filled.
 * Like a ballpoint, pressure changes the width only a little: pressure 0.5
 * keeps the nominal width, 0.1 draws 0.84× and 0.9 draws 1.16×.
 */
export function pressureStrokeOptions(strokeWidth: number) {
  return { size: strokeWidth, thinning: 0.2, smoothing: 0.3, streamline: 0, simulatePressure: false, last: true };
}

export function hasUsablePressures(shape: CanvasShape): boolean {
  return shape.type === 'draw'
    && shape.inkStyle === 'raw'
    && (shape.drawMode ?? 'pen') === 'pen'
    && Array.isArray(shape.pressures)
    && Array.isArray(shape.points)
    && shape.pressures.length === shape.points.length
    && shape.points.length >= 2;
}

/** Farthest (screen pixels at the zoom the stroke was drawn at) that `steadySamples` may move a pen sample. */
const STEADY_LIMIT = 0.5;

/**
 * Take hand tremor and pixel rounding out of pen samples. Each sample moves to
 * a 5-point quadratic fit (Savitzky-Golay), which keeps curves their size; the
 * limit keeps corners sharp. The end points stay where the pen was.
 */
function steadySamples(points: readonly (readonly [number, number])[], inkScale: number): (readonly [number, number])[] {
  const limit = STEADY_LIMIT / inkScale;
  const last = points.length - 1;
  return points.map((point, index) => {
    if (index === 0 || index === last) return point;
    const wide = index > 1 && index < last - 1;
    const fit = (axis: 0 | 1) => {
      const near = points[index - 1][axis] + points[index + 1][axis];
      return wide
        ? (17 * point[axis] + 12 * near - 3 * (points[index - 2][axis] + points[index + 2][axis])) / 35
        : (2 * point[axis] + near) / 4;
    };
    const dx = fit(0) - point[0];
    const dy = fit(1) - point[1];
    const scale = Math.min(1, limit / (Math.hypot(dx, dy) || 1));
    return [point[0] + dx * scale, point[1] + dy * scale] as const;
  });
}

/** Average each pressure with up to three neighbours on either side. */
function steadyPressures(pressures: readonly number[]): number[] {
  return pressures.map((_, index) => {
    const near = pressures.slice(Math.max(0, index - 3), index + 4);
    return near.reduce((sum, value) => sum + value, 0) / near.length;
  });
}

/**
 * Fill the gaps between samples with a centripetal Catmull-Rom curve. It passes
 * through every sample, so the midpoint curves of `outlineToPath` no longer cut
 * the corners between sparse tablet samples. Drawing only; never stored.
 * Callers pass at least one point and one pressure per point.
 */
function fillBetweenSamples(
  points: readonly (readonly [number, number])[],
  pressures: readonly number[],
  strokeWidth: number,
): number[][] {
  const spacing = Math.min(1.5, strokeWidth / 3);
  const out: number[][] = [[points[0][0], points[0][1], pressures[0]]];
  // Square-root spacing is what keeps the curve from looping at sharp corners.
  const gap = (a: readonly [number, number], b: readonly [number, number]) =>
    Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1])) || 1e-6;
  for (let index = 0; index < points.length - 1; index += 1) {
    const from = points[index];
    const to = points[index + 1];
    const before = points[index - 1];
    const after = points[index + 2];
    // At most 6 steps per gap, so fast strokes on a zoomed-out board stay small.
    const steps = Math.min(6, Math.max(1, Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / spacing)));
    const span = gap(from, to);
    const tangent = (axis: 0 | 1, a: readonly [number, number], b: readonly [number, number], c: readonly [number, number]) => {
      const ab = gap(a, b);
      const bc = gap(b, c);
      return ((b[axis] - a[axis]) / ab - (c[axis] - a[axis]) / (ab + bc) + (c[axis] - b[axis]) / bc) * span;
    };
    const at = (axis: 0 | 1, t: number) => {
      const chord = to[axis] - from[axis];
      const start = before ? tangent(axis, before, from, to) : chord;
      const end = after ? tangent(axis, from, to, after) : chord;
      return from[axis] + t * (start + t * (3 * chord - 2 * start - end + t * (start + end - 2 * chord)));
    };
    for (let step = 1; step < steps; step += 1) {
      const t = step / steps;
      out.push([at(0, t), at(1, t), pressures[index] + (pressures[index + 1] - pressures[index]) * t]);
    }
    out.push([to[0], to[1], pressures[index + 1]]);
  }
  return out;
}

export function pressureOutlinePoints(
  points: readonly (readonly [number, number])[],
  pressures: readonly number[],
  strokeWidth: number,
  /** Board zoom while drawing; strokes saved without one count as 100%. */
  inkScale = 1,
): number[][] {
  return getStroke(fillBetweenSamples(steadySamples(points, inkScale), steadyPressures(pressures), strokeWidth), pressureStrokeOptions(strokeWidth));
}

function outlineToPath(outline: number[][]): string {
  if (outline.length === 0) return '';
  if (outline.length < 4) {
    return outline.reduce((path, [x, y], index) => path + (index === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`), '') + ' Z';
  }
  const [first, control, next] = outline;
  let path = `M ${first[0]} ${first[1]} Q ${control[0]} ${control[1]} ${roundMid(control[0], next[0])} ${roundMid(control[1], next[1])} T `;
  for (let index = 2; index < outline.length - 1; index += 1) {
    const point = outline[index];
    const following = outline[index + 1];
    path += `${roundMid(point[0], following[0])} ${roundMid(point[1], following[1])} `;
  }
  return `${path}Z`;
}

export function pressureStrokePath(
  points: readonly (readonly [number, number])[],
  pressures: readonly number[],
  strokeWidth: number,
  inkScale?: number,
): string {
  return outlineToPath(pressureOutlinePoints(points, pressures, strokeWidth, inkScale));
}

/** Midpoint rounded to 1/1000 so long strokes do not bloat the SVG path. */
function roundMid(a: number, b: number): number {
  return Math.round(((a + b) / 2) * 1000) / 1000;
}

// Hold-to-shape stores dense, straight edges for hit testing. Recover the
// vertices for painting so freehand smoothing cannot round only the inner
// joins. This also handles saved shapes and rotated polygons.
function closedPolygonPath(points: [number, number][]): string | null {
  const end = points.length - 1;
  if (end < 7 || points[0][0] !== points[end][0] || points[0][1] !== points[end][1]) return null;
  const corners = [];
  for (let i = 0; i < end; i++) {
    const [ax, ay] = points[i === 0 ? end - 1 : i - 1];
    const [x, y] = points[i];
    const [bx, by] = points[i + 1];
    const cross = (x - ax) * (by - y) - (y - ay) * (bx - x);
    if (Math.abs(cross) < 1e-6) continue;
    corners.push(x + ' ' + y);
    if (corners.length > 6) return null;
  }
  return corners.length >= 3 ? 'M ' + corners.join(' L ') + ' Z' : null;
}

interface StrokeRendering {
  d: string;
  filled: boolean;
  width: number;
  opacity: number;
}

const strokeRenderingCache = new WeakMap<CanvasShape, StrokeRendering>();

/** Geometry and document-unit width shared by the live, SVG and export surfaces. */
export function strokeRendering(s: CanvasShape, zoom = 1): StrokeRendering {
  if (s.type !== 'draw') return { d: '', filled: false, width: 0, opacity: 1 };
  const points = s.points ?? [];
  const width = s.strokeWidth ?? 3;
  const mode = s.drawMode ?? 'pen';
  const opacity = mode === 'highlighter' ? 0.35 : 1;
  // Keep old single-point snapshots' screen-sized cap unchanged. New styles
  // use a true document-sized circle, including the wider highlighter dot.
  if (s.inkStyle === undefined && points.length === 1) {
    return { d: strokePath(points), filled: false, width: width / zoom, opacity };
  }
  const polygon = closedPolygonPath(points);
  if (polygon) return { d: polygon, filled: false, width: mode === 'highlighter' ? width * 2.5 : width, opacity };
  const isRaw = s.inkStyle === 'raw';
  const isDot = points.length > 0 && (points.length === 1 || (isRaw && points.every(([x, y]) => x === points[0][0] && y === points[0][1])));
  if (!isDot && hasUsablePressures(s)) {
    return { d: pressureStrokePath(points, s.pressures!, width, s.inkScale), filled: true, width, opacity };
  }
  const rendering = {
    d: isDot ? freehandOutlinePath([points[0]], width, mode)
      : isRaw ? rawStrokePath(points) : freehandOutlinePath(points, width, mode),
    filled: isDot || !isRaw,
    width: mode === 'highlighter' ? width * 2.5 : width,
    opacity,
  };
  return rendering;
}

/** Cache only immutable committed shapes; active strokes mutate as samples arrive. */
export function shapeStrokeRendering(s: CanvasShape, zoom = 1): StrokeRendering {
  if (s.type !== 'draw' || (s.inkStyle === undefined && s.points?.length === 1)) return strokeRendering(s, zoom);
  const cached = strokeRenderingCache.get(s);
  if (cached) return cached;
  const rendering = strokeRendering(s);
  strokeRenderingCache.set(s, rendering);
  return rendering;
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>\"]/g, ch => ch === '&' ? '&amp;' : ch === '<' ? '&lt;' : ch === '>' ? '&gt;' : '&quot;');
}

type TextRun = { text: string; bold: boolean; italic: boolean; underline: boolean };

export function htmlToLines(html: string): TextRun[][] {
  const template = document.createElement('template');
  template.innerHTML = html;
  const lines: TextRun[][] = [[]];
  const walk = (node: Node, style: Omit<TextRun, 'text'>) => {
    node.childNodes.forEach(child => {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent ?? '';
        if (text) lines[lines.length - 1].push({ text, ...style });
        return;
      }
      if (child.nodeType !== Node.ELEMENT_NODE) return;
      const el = child as HTMLElement;
      if (el.tagName === 'BR') { lines.push([]); return; }
      const next = { bold: style.bold || el.tagName === 'B' || el.tagName === 'STRONG', italic: style.italic || el.tagName === 'I' || el.tagName === 'EM', underline: style.underline || el.tagName === 'U' };
      const isBlock = el.tagName === 'DIV' || el.tagName === 'P' || el.tagName === 'LI';
      if (isBlock && lines[lines.length - 1].length > 0) lines.push([]);
      walk(el, next);
      if (isBlock) lines.push([]);
    });
  };
  walk(template.content, { bold: false, italic: false, underline: false });
  return lines.filter(line => line.length > 0);
}

/**
 * Sanitizing rich text is the most expensive thing done per shape per render,
 * and shapes are immutable, so the result is cached against the object. A board
 * dense with rich text used to re-pay the whole parse/sanitize cost on every
 * frame of a stroke, which stalled input.
 */
const shapeHtmlCache = new WeakMap<CanvasShape, string>();

export function shapeHtml(s: CanvasShape): string {
  const cached = shapeHtmlCache.get(s);
  if (cached !== undefined) return cached;
  const html = s.html
    ? sanitizeCanvasHtml(s.html)
    : s.text
      ? escapeHtml(s.text).replace(/\n/g, '<br>')
      : '';
  shapeHtmlCache.set(s, html);
  return html;
}

export function safeAssetUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try { return validateCanvasAssetUrl(value); } catch { return undefined; }
}

export function sanitizeShapeForCanvas(shape: CanvasShape): CanvasShape | null {
  try { return parseCanvasShape(shape) as unknown as CanvasShape; } catch { return null; }
}

export function shapePlainText(s: CanvasShape): string {
  if (!s.html) return s.text ?? '';
  return htmlToLines(s.html).map(line => line.map(run => run.text).join('')).join('\n');
}
