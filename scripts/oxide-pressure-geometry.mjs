import getStroke from 'perfect-freehand';
import { strokeRendering } from '../packages/canvas/src/react/canvasShapeStyle';

// Only use hardware pressure when every point has a valid sample and the
// device actually varies it. Constant-pressure pens retain the legacy path.
export function pressureStrokeRendering(element, zoom = 1) {
  const points = element.points || [];
  const width = element.width || 3;
  const mode = element.kind === 'highlight' ? 'highlighter' : 'pen';
  const fallback = () => strokeRendering({ type: 'draw', points: points.map(p => [p.x, p.y]), strokeWidth: width, drawMode: mode, inkStyle: element.inkStyle }, zoom);
  if (points.length < 2) return fallback();
  let min = 1, max = 0;
  for (const p of points) {
    if (!Number.isFinite(p.pressure) || p.pressure < 0 || p.pressure > 1) return fallback();
    min = Math.min(min, p.pressure); max = Math.max(max, p.pressure);
  }
  if (max - min < 0.05) return fallback();
  // The basic pen shares Classic's exact ink: the line runs through the samples.
  if (mode === 'pen' && element.inkStyle === 'raw') {
    return strokeRendering({ type: 'draw', points: points.map(p => [p.x, p.y]), pressures: points.map(p => p.pressure), strokeWidth: width, drawMode: mode, inkStyle: 'raw', inkScale: element.inkScale >= 0.01 && element.inkScale <= 100 ? element.inkScale : undefined }, zoom);
  }
  const outline = getStroke(points.map(p => [p.x, p.y, p.pressure]), {
    size: mode === 'highlighter' ? width * 2.5 : width,
    thinning: 0.5, smoothing: 0.62, streamline: 0.62, simulatePressure: false, last: true,
  });
  if (!outline.length) return fallback();
  const d = outline.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ') + ' Z';
  return { d, filled: true, width, opacity: mode === 'highlighter' ? 0.35 : 1 };
}
