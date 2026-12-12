import React from 'react';
import type { CanvasColorKey, CanvasInkStyle, CanvasStrokeWidth } from '../core/index.js';
import type { CanvasTool } from './InfiniteCanvas';
import { type CanvasEraserSettings } from './canvasPointerTypes';
interface CanvasPenPaletteProps {
    tool: CanvasTool;
    activeColor: CanvasColorKey;
    /** Colour-wheel colour in use; when set it, not `activeColor`, is the pen colour. */
    customColor?: string;
    onSelectCustomColor?: (color: string) => void;
    drawStrokeWidth: CanvasStrokeWidth;
    drawInkStyle: CanvasInkStyle;
    objectSnapEnabled: boolean;
    onSelectInkStyle: (style: CanvasInkStyle) => void;
    onSelectObjectSnap: (enabled: boolean) => void;
    isDarkMode: boolean;
    onSelectColor: (color: CanvasColorKey) => void;
    onSelectStrokeWidth: (width: CanvasStrokeWidth) => void;
    /** Switch between pen, highlighter, eraser and lasso without leaving the strip. */
    onSelectTool?: (tool: CanvasTool) => void;
    eraserSettings?: CanvasEraserSettings;
    onSelectEraserSettings?: (patch: Partial<CanvasEraserSettings>) => void;
    /** Draw and hold to turn a stroke into a line, circle, rectangle… */
    holdToShape?: boolean;
    onSelectHoldToShape?: (enabled: boolean) => void;
    /** Which sub-panel is open: the colour wheel or the 펜 도구 dialog. */
    openPanel?: 'wheel' | 'settings' | null;
    onOpenPanelChange?: (panel: 'wheel' | 'settings' | null) => void;
    /** Experimental fast pen input: predicted-point tail + desynchronized canvas. */
    fastPenInput?: boolean;
    onSelectFastPenInput?: (enabled: boolean) => void;
}
export type StripOrientation = 'horizontal' | 'vertical';
/** Tools that show the strip: everything needed while writing by hand. */
export declare function isInkStripTool(tool: CanvasTool): boolean;
/**
 * Circle drawn around the chosen swatch. Inline box-shadow rather than
 * Tailwind ring utilities: the package stylesheet ships only the utilities it
 * defines, and `ring-*` is not among them, so a class-based ring never showed.
 */
export declare function selectedSwatchRing(color: string, isDarkMode: boolean): React.CSSProperties;
/**
 * One slim strip for handwriting: pen · highlighter · eraser · lasso on the
 * left, then whatever the active tool needs — colours and widths for ink,
 * size and scope for the eraser. Switching pen ↔ eraser ↔ lasso therefore
 * never leaves the strip. Smoothing and object snap, which rarely change,
 * open from the gear. Hosts can move the strip below their own chrome with
 * `[data-canvas-pen-palette] { top: … }`.
 */
export declare function CanvasPenPalette({ tool, activeColor, customColor, onSelectCustomColor, drawStrokeWidth, drawInkStyle, objectSnapEnabled, onSelectInkStyle, onSelectObjectSnap, openPanel: openPanelProp, onOpenPanelChange, isDarkMode, onSelectColor, onSelectStrokeWidth, onSelectTool, eraserSettings, onSelectEraserSettings, holdToShape, onSelectHoldToShape, fastPenInput, onSelectFastPenInput, }: CanvasPenPaletteProps): React.JSX.Element | null;
export {};
//# sourceMappingURL=CanvasPenPalette.d.ts.map