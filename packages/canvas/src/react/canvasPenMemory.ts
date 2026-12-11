import { CANVAS_COLOR_KEYS } from '../core/index.ts';
import type { CanvasColorKey, CanvasStrokeWidth } from '../core/index.ts';

/**
 * Pen and highlighter each remember their own colour, wheel colour and width
 * across reloads, so picking up the pen again starts where it was left. The
 * note/shape colour is not part of this; it keeps its own default.
 */
export interface CanvasInkToolMemory {
  readonly color: CanvasColorKey;
  readonly customColor?: string;
  readonly strokeWidth: CanvasStrokeWidth;
}

export interface CanvasPenMemory {
  readonly pen: CanvasInkToolMemory;
  readonly highlighter: CanvasInkToolMemory;
}

const PEN_MEMORY_KEY = 'chois_canvas_pen_memory';
const STROKE_WIDTHS: readonly CanvasStrokeWidth[] = [2, 4, 6, 8];
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

export const DEFAULT_PEN_MEMORY: CanvasPenMemory = {
  pen: { color: 'ink', strokeWidth: 4 },
  highlighter: { color: 'yellow', strokeWidth: 4 },
};

function readTool(value: unknown, fallback: CanvasInkToolMemory): CanvasInkToolMemory {
  if (typeof value !== 'object' || value === null) return fallback;
  const record = value as Record<string, unknown>;
  const color = typeof record.color === 'string' && (CANVAS_COLOR_KEYS as readonly string[]).includes(record.color)
    ? record.color as CanvasColorKey
    : fallback.color;
  const strokeWidth = STROKE_WIDTHS.includes(record.strokeWidth as CanvasStrokeWidth)
    ? record.strokeWidth as CanvasStrokeWidth
    : fallback.strokeWidth;
  const customColor = typeof record.customColor === 'string' && HEX_COLOR.test(record.customColor)
    ? record.customColor
    : undefined;
  return customColor ? { color, customColor, strokeWidth } : { color, strokeWidth };
}

export function readPenMemory(fallbackWidth?: CanvasStrokeWidth): CanvasPenMemory {
  const defaults: CanvasPenMemory = fallbackWidth
    ? {
        pen: { ...DEFAULT_PEN_MEMORY.pen, strokeWidth: fallbackWidth },
        highlighter: { ...DEFAULT_PEN_MEMORY.highlighter, strokeWidth: fallbackWidth },
      }
    : DEFAULT_PEN_MEMORY;
  try {
    if (typeof window === 'undefined') return defaults;
    const raw = window.localStorage.getItem(PEN_MEMORY_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return { pen: readTool(parsed.pen, defaults.pen), highlighter: readTool(parsed.highlighter, defaults.highlighter) };
  } catch {
    return defaults;
  }
}

export function savePenMemory(memory: CanvasPenMemory): void {
  try {
    if (typeof window !== 'undefined') window.localStorage.setItem(PEN_MEMORY_KEY, JSON.stringify(memory));
  } catch { /* The editor remains usable when browser storage is unavailable. */ }
}
