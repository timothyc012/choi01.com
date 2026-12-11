import React from 'react';
import type { CanvasColorKey, CanvasInkStyle, CanvasStrokeWidth } from '../core/index.js';
import type { CanvasTool } from './InfiniteCanvas';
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
}
/**
 * Circle drawn around the chosen swatch. Inline box-shadow rather than
 * Tailwind ring utilities: the package stylesheet ships only the utilities it
 * defines, and `ring-*` is not among them, so a class-based ring never showed.
 */
export declare function selectedSwatchRing(color: string, isDarkMode: boolean): React.CSSProperties;
export declare function CanvasPenPalette({ tool, activeColor, customColor, onSelectCustomColor, drawStrokeWidth, drawInkStyle, objectSnapEnabled, onSelectInkStyle, onSelectObjectSnap, isDarkMode, onSelectColor, onSelectStrokeWidth, }: CanvasPenPaletteProps): React.JSX.Element | null;
export {};
//# sourceMappingURL=CanvasPenPalette.d.ts.map