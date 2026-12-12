/**
 * Imperative overlay for strokes that are not in React state yet.
 *
 * A stroke in progress is held in a ref and rasterised straight onto a 2D
 * canvas sitting over the SVG layer. Drawing therefore costs zero React
 * renders per pointer sample, which is what keeps fast handwriting from
 * falling behind the pen.
 *
 * Two kinds of stroke live here:
 *   - the ACTIVE stroke, still being drawn;
 *   - PENDING strokes, finished but not yet visible in React state. They stay
 *     painted until the committed shape appears, so there is no blink between
 *     lifting the pen and the SVG shape rendering.
 *
 * Geometry uses the same stroke renderer as committed SVG and export.
 */
import type { CanvasShape } from './InfiniteCanvas';
import type { Camera } from './canvasPointerTypes';
import { type CanvasInkStyle } from '../core/index.js';
/**
 * Append samples to a live stroke, dropping any that land on top of the
 * previous one. Raw ink only drops exact duplicates; smoothed ink retains
 * its existing screen-space threshold and interpolation.
 */
export declare function appendDistinctLivePoints(points: [number, number][], samples: readonly [number, number][], zoom: number, inkStyle?: CanvasInkStyle, 
/** Raw ink only: the stroke's pressure list, kept parallel to `points`. */
pressures?: number[], 
/** Pressure of each sample; NaN or missing repeats the previous value. */
samplePressures?: readonly number[]): void;
/**
 * Freeze a finished stroke: copy its points and fit the bounding box around
 * every one of them, so hit-testing and marquee selection match the ink.
 */
export declare function finalizeLiveStroke(shape: CanvasShape): CanvasShape;
/** Size the backing store to the container, capped at 2× for memory. */
export declare function prepareLiveStrokeCanvas(canvas: HTMLCanvasElement, width: number, height: number, devicePixelRatio: number): number;
/**
 * @param tail Predicted pen tail, appended to the active stroke on this live
 *   canvas only; it never becomes part of the committed shape.
 * @param desynchronized Pass `{ desynchronized: true }` to `getContext`. Context
 *   attributes are fixed by the first `getContext` call on an element, so every
 *   repaint of a fast-pen canvas requests the same options.
 */
export declare function paintLiveStrokes(canvas: HTMLCanvasElement | null, pending: readonly CanvasShape[], active: CanvasShape | null, camera: Camera, devicePixelRatio?: number, tail?: readonly [number, number][] | null, desynchronized?: boolean): void;
//# sourceMappingURL=liveStrokeCanvas.d.ts.map