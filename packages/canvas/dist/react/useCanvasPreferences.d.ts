import type { CanvasInkStyle } from '../core/index.js';
import { type CanvasEraserSettings } from './canvasPointerTypes';
export interface CanvasPreferenceOptions {
    /** Style for newly created strokes; omitted values restore the local choice, initially raw. */
    drawInkStyle?: CanvasInkStyle;
    onDrawInkStyleChange?: (style: CanvasInkStyle) => void;
    /** Align moved objects to neighbours; enabled by default, independently of pen correction. */
    objectSnapEnabled?: boolean;
    onObjectSnapEnabledChange?: (enabled: boolean) => void;
    /** View-only dot grid; exports deliberately remain background-stable. */
    showGrid?: boolean;
    onShowGridChange?: (enabled: boolean) => void;
    /** Bottom-right minimap; enabled by default. */
    showMinimap?: boolean;
    onShowMinimapChange?: (enabled: boolean) => void;
    /**
     * Experimental fast pen input: predicted-point tail and a desynchronized
     * live-stroke canvas. Off by default so the owner can compare on an iPad.
     */
    fastPenInput?: boolean;
    onFastPenInputChange?: (enabled: boolean) => void;
}
/** Preferences never mutate the document or the stroke already under the pen. */
export declare function useCanvasPreferences(options: CanvasPreferenceOptions): {
    drawInkStyle: CanvasInkStyle;
    objectSnapEnabled: boolean;
    showGrid: boolean;
    minimapEnabled: boolean;
    eraserSettings: CanvasEraserSettings;
    holdToShape: boolean;
    fastPenInput: boolean;
    selectInkStyle: (style: CanvasInkStyle) => void;
    selectObjectSnap: (enabled: boolean) => void;
    selectShowGrid: (enabled: boolean) => void;
    selectMinimap: (enabled: boolean) => void;
    selectEraserSettings: (patch: Partial<CanvasEraserSettings>) => void;
    selectHoldToShape: import("react").Dispatch<import("react").SetStateAction<boolean>>;
    selectFastPenInput: (enabled: boolean) => void;
};
//# sourceMappingURL=useCanvasPreferences.d.ts.map