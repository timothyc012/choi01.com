import type { CanvasColorKey, CanvasStrokeWidth } from '../core/index.js';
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
export declare const DEFAULT_PEN_MEMORY: CanvasPenMemory;
export declare function readPenMemory(fallbackWidth?: CanvasStrokeWidth): CanvasPenMemory;
export declare function savePenMemory(memory: CanvasPenMemory): void;
//# sourceMappingURL=canvasPenMemory.d.ts.map