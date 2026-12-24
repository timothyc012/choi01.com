import { useEffect, useState } from 'react';
import type { CanvasInkStyle } from '../core/index.ts';
import { type CanvasEraserSettings, DEFAULT_ERASER_SETTINGS } from './canvasPointerTypes';

const INK_STYLE_KEY = 'chois_canvas_ink_style';
const OBJECT_SNAP_KEY = 'chois_canvas_object_snap';
const SHOW_GRID_KEY = 'chois_canvas_show_grid';
const SHOW_MINIMAP_KEY = 'chois_canvas_show_minimap';
const ERASER_KEY = 'chois_canvas_eraser';
// The `_v2` keys start fresh: the old keys were written on every visit, so
// they hold the previous defaults (shape on, fast pen off), not a choice.
const HOLD_TO_SHAPE_KEY = 'chois_canvas_hold_to_shape_v2';
const FAST_PEN_INPUT_KEY = 'chois_canvas_fast_pen_input_v2';

function readEraserSettings(): CanvasEraserSettings {
  try {
    const raw = readPreference(ERASER_KEY);
    if (!raw) return DEFAULT_ERASER_SETTINGS;
    const value = JSON.parse(raw) as Partial<CanvasEraserSettings>;
    return {
      size: value.size === 'small' || value.size === 'large' || value.size === 'medium' ? value.size : DEFAULT_ERASER_SETTINGS.size,
      inkOnly: typeof value.inkOnly === 'boolean' ? value.inkOnly : DEFAULT_ERASER_SETTINGS.inkOnly,
      wholeStroke: typeof value.wholeStroke === 'boolean' ? value.wholeStroke : DEFAULT_ERASER_SETTINGS.wholeStroke,
    };
  } catch {
    return DEFAULT_ERASER_SETTINGS;
  }
}

function readPreference(key: string): string | null {
  try { return typeof window === 'undefined' ? null : window.localStorage.getItem(key); }
  catch { return null; }
}

function savePreference(key: string, value: string): void {
  try { if (typeof window !== 'undefined') window.localStorage.setItem(key, value); }
  catch { /* The editor remains usable when browser storage is unavailable. */ }
}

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
export function useCanvasPreferences(options: CanvasPreferenceOptions) {
  const [localInkStyle, setLocalInkStyle] = useState<CanvasInkStyle>(() =>
    readPreference(INK_STYLE_KEY) === 'smoothed' ? 'smoothed' : 'raw');
  const [localObjectSnap, setLocalObjectSnap] = useState(() => readPreference(OBJECT_SNAP_KEY) !== 'false');
  const [localShowGrid, setLocalShowGrid] = useState(() => readPreference(SHOW_GRID_KEY) !== 'false');
  const [localShowMinimap, setLocalShowMinimap] = useState(() => readPreference(SHOW_MINIMAP_KEY) !== 'false');
  const drawInkStyle = options.drawInkStyle ?? localInkStyle;
  const objectSnapEnabled = options.objectSnapEnabled ?? localObjectSnap;
  const showGrid = options.showGrid ?? localShowGrid;
  const showMinimap = options.showMinimap ?? localShowMinimap;
  useEffect(() => savePreference(INK_STYLE_KEY, drawInkStyle), [drawInkStyle]);
  useEffect(() => savePreference(OBJECT_SNAP_KEY, String(objectSnapEnabled)), [objectSnapEnabled]);
  useEffect(() => savePreference(SHOW_GRID_KEY, String(showGrid)), [showGrid]);
  useEffect(() => savePreference(SHOW_MINIMAP_KEY, String(showMinimap)), [showMinimap]);
  const [holdToShape, setHoldToShape] = useState(() => readPreference(HOLD_TO_SHAPE_KEY) === 'true');
  useEffect(() => savePreference(HOLD_TO_SHAPE_KEY, String(holdToShape)), [holdToShape]);
  const [localFastPenInput, setLocalFastPenInput] = useState(() => readPreference(FAST_PEN_INPUT_KEY) !== 'false');
  const fastPenInput = options.fastPenInput ?? localFastPenInput;
  useEffect(() => savePreference(FAST_PEN_INPUT_KEY, String(fastPenInput)), [fastPenInput]);
  const [eraserSettings, setEraserSettings] = useState<CanvasEraserSettings>(readEraserSettings);
  useEffect(() => savePreference(ERASER_KEY, JSON.stringify(eraserSettings)), [eraserSettings]);
  const selectEraserSettings = (patch: Partial<CanvasEraserSettings>) => setEraserSettings(prev => ({ ...prev, ...patch }));

  const selectInkStyle = (style: CanvasInkStyle) => {
    if (options.drawInkStyle === undefined) setLocalInkStyle(style);
    options.onDrawInkStyleChange?.(style);
  };
  const selectObjectSnap = (enabled: boolean) => {
    if (options.objectSnapEnabled === undefined) setLocalObjectSnap(enabled);
    options.onObjectSnapEnabledChange?.(enabled);
  };
  const selectShowGrid = (enabled: boolean) => {
    if (options.showGrid === undefined) setLocalShowGrid(enabled);
    options.onShowGridChange?.(enabled);
  };
  const selectMinimap = (enabled: boolean) => {
    if (options.showMinimap === undefined) setLocalShowMinimap(enabled);
    options.onShowMinimapChange?.(enabled);
  };
  const selectFastPenInput = (enabled: boolean) => {
    if (options.fastPenInput === undefined) setLocalFastPenInput(enabled);
    options.onFastPenInputChange?.(enabled);
  };
  return {
    drawInkStyle, objectSnapEnabled, showGrid, minimapEnabled: showMinimap, eraserSettings, holdToShape, fastPenInput,
    selectInkStyle, selectObjectSnap, selectShowGrid, selectMinimap, selectEraserSettings, selectHoldToShape: setHoldToShape, selectFastPenInput,
  };
}
