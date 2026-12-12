import { useEffect, useMemo, useRef } from 'react';
import type { CanvasShape } from './InfiniteCanvas';
import type { PointerLifecycleOptions } from './canvasPointerLifecycleTypes';
import { isIosInput, pointerSamples } from './canvasInput';
import { appendDistinctLivePoints, finalizeLiveStroke, paintLiveStrokes } from './liveStrokeCanvas';
import { recognizeShape, type RecognizedShapeKind } from './canvasShapeRecognition';

export interface CanvasDrawingHandlers {
  start: (shape: CanvasShape, event: { pointerId: number; clientX?: number; clientY?: number }) => void;
  move: (event: PointerEvent) => void;
  finish: (event?: PointerEvent, immediate?: boolean) => void;
  cancel: () => void;
}

type DrawingOptions = Pick<PointerLifecycleOptions,
  | 'containerRef' | 'pointers' | 'interactionRef' | 'cameraRef' | 'toPage'
  | 'applyInteraction' | 'liveStrokeCanvasRef' | 'activeDrawRef'
  | 'pendingDrawsRef' | 'queuedDrawIdsRef' | 'commitDrawBatch'
> & {
  /** Redraw a stroke the pen pauses on as the shape it resembles. */
  holdToShape?: boolean;
  /** Told what a held stroke became, for screen-reader announcements. */
  onShapeRecognized?: (kind: RecognizedShapeKind) => void;
  /** Experimental: predicted-point tail + desynchronized live canvas. */
  fastPenInput?: boolean;
};

/** How long the pen must rest, and how still (screen px), before a stroke becomes a shape. */
export const HOLD_TO_SHAPE_MS = 550;
const HOLD_STILL_PX = 6;
/** Smallest stroke (screen px, box diagonal) that may become a shape. */
const HOLD_MIN_SIZE_PX = 28;

/** Owns the complete lifetime of an ink stroke, including interrupted contacts. */
export function useCanvasDrawing(options: DrawingOptions): CanvasDrawingHandlers {
  const latest = useRef(options);
  latest.current = options;
  const pendingPoints = useRef<[number, number][]>([]);
  /** Parallel to `pendingPoints`; NaN where a sample carried no pen pressure. */
  const pendingPressures = useRef<number[]>([]);
  /** Predicted pen tail in page space; drawn on the live canvas only. */
  const predictedTail = useRef<[number, number][]>([]);
  const paintFrame = useRef<number | null>(null);
  const commitFrame = useRef<number | null>(null);
  const session = useRef<{
    shapeId: string; pointerId: number; raw: boolean;
    /** Screen position the hold timer measures stillness against. */
    anchor: { x: number; y: number } | null;
    /** Set once the stroke became a shape; later samples no longer change it. */
    snapped: boolean;
  } | null>(null);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handlers = useMemo<CanvasDrawingHandlers>(() => {
    const clearHold = () => {
      if (holdTimer.current !== null) clearTimeout(holdTimer.current);
      holdTimer.current = null;
    };
    const snapToShape = () => {
      holdTimer.current = null;
      const o = latest.current;
      const owner = session.current;
      const active = o.activeDrawRef.current;
      if (!o.holdToShape || !owner || owner.snapped || active?.id !== owner.shapeId || !active.points) return;
      clearPaint();
      drain();
      const zoom = Math.max(o.cameraRef.current.z, 0.1);
      const shape = recognizeShape(active.points, HOLD_MIN_SIZE_PX / zoom);
      if (!shape) return;
      owner.snapped = true;
      predictedTail.current = [];
      // Pressure on a tidy shape would only reintroduce the wobble: keep the
      // stroke's average weight, evenly.
      if (active.pressures && active.pressures.length > 0) {
        const mean = active.pressures.reduce((sum, value) => sum + value, 0) / active.pressures.length;
        active.pressures = shape.points.map(() => mean);
      }
      active.points = shape.points;
      repaint();
      o.onShapeRecognized?.(shape.kind);
    };
    const armHold = (x: number, y: number) => {
      const owner = session.current;
      if (!latest.current.holdToShape || !owner || owner.snapped) return;
      if (owner.anchor && Math.hypot(x - owner.anchor.x, y - owner.anchor.y) <= HOLD_STILL_PX) return;
      owner.anchor = { x, y };
      clearHold();
      holdTimer.current = setTimeout(snapToShape, HOLD_TO_SHAPE_MS);
    };
    const repaint = () => {
      const o = latest.current;
      paintLiveStrokes(o.liveStrokeCanvasRef.current, o.pendingDrawsRef.current,
        o.activeDrawRef.current, o.cameraRef.current, window.devicePixelRatio || 1,
        predictedTail.current, o.fastPenInput);
    };
    const clearPaint = () => {
      if (paintFrame.current !== null) cancelAnimationFrame(paintFrame.current);
      paintFrame.current = null;
    };
    const drain = () => {
      const o = latest.current;
      const active = o.activeDrawRef.current;
      const points = pendingPoints.current.splice(0);
      const pressures = pendingPressures.current.splice(0);
      if (active?.id === session.current?.shapeId && active?.points) {
        appendDistinctLivePoints(active.points, points, o.cameraRef.current.z,
          active.type === 'draw' ? active.inkStyle : undefined, active.pressures, pressures);
      }
    };
    const commitPending = () => {
      commitFrame.current = null;
      const o = latest.current;
      const batch = o.pendingDrawsRef.current.filter(stroke => !o.queuedDrawIdsRef.current.has(stroke.id));
      if (batch.length === 0) return;
      for (const stroke of batch) o.queuedDrawIdsRef.current.add(stroke.id);
      o.commitDrawBatch(batch);
    };
    const finish: CanvasDrawingHandlers['finish'] = (event, immediate = false) => {
      const owner = session.current;
      if (event && owner?.pointerId !== event.pointerId) return;
      const o = latest.current;
      clearHold();
      clearPaint();
      predictedTail.current = [];
      // A recognised shape is final: samples after the hold are not ink.
      if (owner?.snapped) pendingPoints.current = [];
      if (owner?.snapped) pendingPressures.current = [];
      drain();
      const active = o.activeDrawRef.current;
      if (owner && active?.id === owner.shapeId && active.points) {
        // Cancellation/capture-loss coordinates are not new ink samples.
        if (!owner.snapped && event?.type === 'pointerup' && Number.isFinite(event.clientX) && Number.isFinite(event.clientY)) {
          const point = o.toPage(event.clientX, event.clientY);
          // A lifting pen reports pressure 0; the final point repeats the last real value.
          appendDistinctLivePoints(active.points, [[point.x, point.y]], o.cameraRef.current.z,
            active.type === 'draw' ? active.inkStyle : undefined, active.pressures, [Number.NaN]);
        }
        o.pendingDrawsRef.current.push(finalizeLiveStroke(active));
        o.activeDrawRef.current = null;
        o.pointers.current.delete(owner.pointerId);
        if (o.interactionRef.current.kind === 'drawing') o.applyInteraction({ kind: 'none' });
        repaint();
      }
      session.current = null;
      if (immediate) {
        if (commitFrame.current !== null) cancelAnimationFrame(commitFrame.current);
        commitPending();
      } else if (commitFrame.current === null) {
        commitFrame.current = requestAnimationFrame(commitPending);
      }
    };
    return {
      start(shape, event) {
        clearPaint();
        pendingPoints.current = [];
        pendingPressures.current = [];
        predictedTail.current = [];
        clearHold();
        session.current = { shapeId: shape.id, pointerId: event.pointerId, raw: false, anchor: null, snapped: false };
        latest.current.activeDrawRef.current = shape;
        latest.current.applyInteraction({ kind: 'drawing', id: shape.id, pointerId: event.pointerId });
        if (Number.isFinite(event.clientX) && Number.isFinite(event.clientY)) armHold(event.clientX!, event.clientY!);
        repaint();
      },
      move(event) {
        const o = latest.current;
        const owner = session.current;
        const active = o.activeDrawRef.current;
        if (!owner || owner.pointerId !== event.pointerId || active?.id !== owner.shapeId || !active.points
          || o.interactionRef.current.kind !== 'drawing') return;
        if (event.type === 'pointerrawupdate') {
          if (isIosInput()) return;
          owner.raw = true;
        } else if (owner.raw) {
          // The browser dispatches the same hardware samples again in its
          // frame-aligned pointermove. Never append that path a second time.
          return;
        }
        // The stroke already became a shape; the pen is only resting.
        if (owner.snapped) return;
        if (event.shiftKey) {
          clearPaint();
          pendingPoints.current = [];
          pendingPressures.current = [];
          predictedTail.current = [];
          const p = o.toPage(event.clientX, event.clientY);
          active.points = [active.points[0], [p.x, p.y]];
          if (active.pressures) active.pressures = [active.pressures[0], active.pressures[active.pressures.length - 1]];
          repaint();
          return;
        }
        predictedTail.current = [];
        for (const sample of pointerSamples(event)) {
          const p = o.toPage(sample.clientX, sample.clientY);
          pendingPoints.current.push([p.x, p.y]);
          pendingPressures.current.push(sample.pointerType === 'pen' && sample.pressure > 0 ? sample.pressure : Number.NaN);
        }
        // Predicted points stay on the live canvas only; they never join the stroke.
        if (o.fastPenInput && event.pointerType === 'pen' && typeof event.getPredictedEvents === 'function') {
          let predictions: PointerEvent[] = [];
          try { predictions = event.getPredictedEvents(); } catch { predictions = []; }
          const tail: [number, number][] = [];
          for (const predicted of predictions) {
            if (!Number.isFinite(predicted.clientX) || !Number.isFinite(predicted.clientY)) continue;
            // A prediction far from the real pen tip is a bad one: stop, never
            // draw a long stray line. Measured on screen, so zoom does not change it.
            if (Math.hypot(predicted.clientX - event.clientX, predicted.clientY - event.clientY) > 24) break;
            const point = o.toPage(predicted.clientX, predicted.clientY);
            tail.push([point.x, point.y]);
            if (tail.length >= 4) break;
          }
          predictedTail.current = tail;
        }
        // Each real movement restarts the hold countdown.
        if (Number.isFinite(event.clientX) && Number.isFinite(event.clientY)) armHold(event.clientX, event.clientY);
        if (paintFrame.current !== null) return;
        paintFrame.current = requestAnimationFrame(() => {
          paintFrame.current = null;
          drain();
          repaint();
        });
      },
      finish,
      cancel() {
        clearHold();
        clearPaint();
        pendingPoints.current = [];
        pendingPressures.current = [];
        predictedTail.current = [];
        const o = latest.current;
        const owner = session.current;
        if (owner && o.activeDrawRef.current?.id === owner.shapeId) {
          o.activeDrawRef.current = null;
          o.pointers.current.delete(owner.pointerId);
          if (o.interactionRef.current.kind === 'drawing') o.applyInteraction({ kind: 'none' });
          repaint();
        }
        session.current = null;
      },
    };
  }, []);

  useEffect(() => {
    const container = options.containerRef.current;
    const onLostCapture = (event: PointerEvent) => {
      if (event.target === container && latest.current.pointers.current.has(event.pointerId)
        && !container?.hasPointerCapture(event.pointerId)) handlers.finish(event);
    };
    const onBlur = () => {
      // rAF can stop while a tab is hidden; commit the last real samples now.
      handlers.finish(undefined, true);
      const o = latest.current;
      if (o.interactionRef.current.kind === 'pinch') o.applyInteraction({ kind: 'none' });
      // Other tools still own their release and history transaction.
      if (o.interactionRef.current.kind === 'none') o.pointers.current.clear();
    };
    const onVisibility = () => { if (document.visibilityState === 'hidden') onBlur(); };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && session.current && event.target instanceof Node && container?.contains(event.target)) {
        event.preventDefault();
        handlers.cancel();
      }
    };
    window.addEventListener('pointerrawupdate', handlers.move);
    window.addEventListener('blur', onBlur);
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('visibilitychange', onVisibility);
    container?.addEventListener('lostpointercapture', onLostCapture);
    return () => {
      window.removeEventListener('pointerrawupdate', handlers.move);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('visibilitychange', onVisibility);
      container?.removeEventListener('lostpointercapture', onLostCapture);
      if (paintFrame.current !== null) cancelAnimationFrame(paintFrame.current);
      if (commitFrame.current !== null) cancelAnimationFrame(commitFrame.current);
      if (holdTimer.current !== null) clearTimeout(holdTimer.current);
      holdTimer.current = null;
      paintFrame.current = null;
      commitFrame.current = null;
      pendingPoints.current = [];
      session.current = null;
    };
  }, [handlers, options.containerRef]);
  return handlers;
}
