import React from 'react';
export { canvasKeyCode } from './keyboardShortcuts';
import type { CanvasColorKey, CanvasComment, CanvasShape as DocumentCanvasShape, CanvasStrokeWidth, CanvasTool as CoreCanvasTool, OrthogonalVariant } from '../core/index.js';
import { type CanvasPreferenceOptions } from './useCanvasPreferences';
/**
 * Self-contained infinite canvas engine.
 *
 * A self-contained React + DOM/SVG editor that behaves identically on local
 * and production hosts without a runtime license or service dependency.
 *
 * Dependency-free apart from React itself, and it deliberately avoids this
 * project's custom Tailwind tokens so the file can be lifted out on its own.
 */
export { CANVAS_COLORS, CANVAS_COLOR_KEYS, CANVAS_FONTS, SHAPE_TOOLS } from '../core/index.js';
export type { CanvasColorKey, CanvasFontKey, CanvasShapeType, CanvasTextAlign, OrthogonalVariant } from '../core/index.js';
export { diagramTemplate, getInspectorGroups, isDiagramShape } from './canvasDiagram';
export type { DiagramTemplateKind, InspectorGroup } from './canvasDiagram';
export { CANVAS_TEMPLATES, MAX_NOTES_FROM_LINES, TABLE_LIMITS, notesFromLines, tableShapes } from './canvasTemplates';
export { applyCanvasChanges, diffCanvasShapes, isEmptyCanvasChanges } from './canvasRemoteChanges';
export type { CanvasShapeChanges, RemoteApplyResult } from './canvasRemoteChanges';
import type { RemoteApplyResult } from './canvasRemoteChanges';
export type { CanvasTemplate } from './canvasTemplates';
export type CanvasTool = CoreCanvasTool | 'highlighter';
type EditableCanvasShape<Shape> = Shape extends DocumentCanvasShape ? Omit<Shape, 'id' | 'points' | 'pressures' | 'tags' | 'comments' | 'fromId' | 'toId' | 'bend' | 'routing' | 'orthogonalVariant' | 'orthogonalWaypoints' | 'arrowStart' | 'arrowEnd'> & {
    id: string;
    points?: [number, number][];
    pressures?: number[];
    tags?: string[];
    comments?: CanvasComment[];
    fromId?: string;
    toId?: string;
    bend?: number;
    routing?: 'straight' | 'curved' | 'orthogonal';
    orthogonalVariant?: OrthogonalVariant;
    orthogonalWaypoints?: {
        x: number;
        y: number;
    }[];
    arrowStart?: 'none' | 'arrow' | 'dot';
    arrowEnd?: 'none' | 'arrow' | 'dot';
} : never;
/** Mutable editor shape view derived from the validated core document union. */
export type CanvasShape = EditableCanvasShape<DocumentCanvasShape>;
interface Camera {
    x: number;
    y: number;
    z: number;
}
export interface CanvasSnapshot {
    version: 'canvas-v1';
    shapes: CanvasShape[];
    camera: Camera;
}
export interface CanvasSelectionInfo {
    count: number;
    canGroup: boolean;
    canUngroup: boolean;
    isTextual: boolean;
    selectedIds: readonly string[];
}
export declare function applySelectedStrokeWidth(shapes: CanvasShape[], targetIds: Set<string>, strokeWidth: CanvasStrokeWidth): CanvasShape[];
interface SelectedDrawStyle {
    readonly color?: CanvasColorKey;
    readonly strokeWidth?: CanvasStrokeWidth;
    readonly strokeColor?: string;
}
export declare function applySelectedDrawStyle(shapes: CanvasShape[], targetIds: Set<string>, style: SelectedDrawStyle): CanvasShape[];
export interface InfiniteCanvasHandle {
    addNote: (color: CanvasColorKey) => void;
    addCard: (label: string, category: string, cardStyle: 'solid' | 'glass', color: CanvasColorKey) => void;
    addText: () => void;
    addShape: (type: 'rect' | 'ellipse', color: CanvasColorKey, text?: string) => void;
    addArrow: () => void;
    addImages: (images: readonly {
        readonly src: string;
        readonly fileName: string;
        readonly w: number;
        readonly h: number;
    }[]) => void;
    addImage: (src: string, fileName: string, w: number, h: number) => void;
    addFileCard: (fileName: string, src: string, label: string) => void;
    /** Add a mind-map child to the selected node and open its text editor. */
    addMindMapChild: () => void;
    /** Add a mind-map sibling to the selected node and open its text editor. */
    addMindMapSibling: () => void;
    /**
     * Insert a prepared set of shapes (a template from `CANVAS_TEMPLATES`,
     * `notesFromLines`, `tableShapes`, or the host's own) centred in the view.
     * Every shape gets a fresh id; `fromId`/`toId`/`parentId`/`groupId` are
     * remapped inside the set, and references outside it are dropped. Invalid
     * shapes are skipped. One undo step; the new shapes are selected, and the
     * camera zooms out only if the set does not fit. Returns the new ids.
     */
    insertShapes: (shapes: readonly unknown[], options?: {
        announcement?: string;
    }) => readonly string[];
    /**
     * Apply edits relayed from another device (`{ upserts, removes }`, as made
     * by `diffCanvasShapes`). Upserts are validated; the camera, tool and
     * selection stay, minus removed shapes. No undo step and no `onDirty`, so the
     * host neither echoes nor re-saves them, and undo/redo history is rebased so
     * local undo never reverts them (history entries that become identical are
     * dropped). Removing a shape also removes its bound connectors and children.
     * The shape whose text is being edited keeps the local editor: its change is
     * reported in `skipped`; invalid upserts are reported in `rejected`. In
     * controlled mode the change reaches the parent through `onShapesChange`.
     *
     * Limits: concurrent edits of one shape are last-writer-wins per device and
     * can differ between devices until the next load; paint-order changes are
     * not part of a change set; a drag in progress may overwrite a remote edit
     * of the shape being dragged.
     */
    applyRemoteChanges: (changes: unknown) => RemoteApplyResult;
    updateShapeText: (id: string, text: string) => void;
    setSelectedStrokeWidth: (strokeWidth: CanvasStrokeWidth) => void;
    setActiveColor: (color: CanvasColorKey) => void;
    getActiveColor: () => CanvasColorKey;
    setTool: (tool: CoreCanvasTool) => void;
    /**
     * Pen settings toggle: switch a non-ink tool to `draw`, then open (or close)
     * the pen's 펜 도구 panel. Mirrors Noteful's pen button — first tap picks
     * the pen, second opens its settings.
     */
    togglePenSettings: () => void;
    undo: () => void;
    redo: () => void;
    copySelected: () => void;
    pasteClipboard: () => Promise<void>;
    deleteSelected: () => void;
    duplicateSelected: () => void;
    rotateSelected: (deltaRadians: number) => void;
    group: () => void;
    ungroup: () => void;
    reorderSelected: (direction: 'forward' | 'backward' | 'front' | 'back') => void;
    zoomBy: (factor: number) => void;
    zoomTo: (zoom: number) => void;
    resetZoom: () => void;
    zoomToFit: () => void;
    /** Frames in document order: `{ id, name }` for a host frame list. */
    listFrames: () => readonly {
        id: string;
        name: string;
    }[];
    /** Fit the camera to a shape (frames included), zoom capped at 100%. */
    focusShape: (id: string) => void;
    /** Start Miro-style frame presentation at a frame (or the first frame). */
    startPresentation: (frameId?: string) => void;
    /** End frame presentation and restore the pre-presentation camera. */
    stopPresentation: () => void;
    /** True while frame presentation is active. */
    isPresenting: () => boolean;
    autoLayout: () => void;
    exportSvg: () => string | null;
    exportPng: () => Promise<Blob | null>;
    exportSvgForSelection: () => string | null;
    exportPngForSelection: () => Promise<Blob | null>;
    getSnapshot: () => CanvasSnapshot;
    loadSnapshot: (snapshot: unknown) => void;
    /**
     * True while a gesture is in flight (a stroke under the pen, an erase, a
     * drag) or finished ink has not reached the document yet. Hosts can defer
     * autosave until it is false, so saving never competes with writing.
     */
    isInteracting: () => boolean;
}
interface InfiniteCanvasProps extends CanvasPreferenceOptions {
    /** Stable identity used to reset local interaction state on board changes. */
    boardIdentity?: string;
    isDarkMode: boolean;
    tool: CanvasTool;
    activeColor?: CanvasColorKey;
    defaultActiveColor?: CanvasColorKey;
    onActiveColorChange?: (color: CanvasColorKey) => void;
    /** Seeds a tool that has no remembered width; later changes apply to the active tool. */
    drawStrokeWidth?: CanvasStrokeWidth;
    /** Reports the active pen/highlighter width whenever it changes (palette, tool switch). */
    onDrawStrokeWidthChange?: (width: CanvasStrokeWidth) => void;
    onToolChange: (tool: CanvasTool) => void;
    onDirty: () => void;
    onZoomChange?: (zoom: number) => void;
    onSelectionChange?: (info: CanvasSelectionInfo) => void;
    /**
     * Controlled mode: when both are provided the shapes array lives outside the
     * component (usually inside a Yjs-backed collab hook) and every mutation
     * routes through `onShapesChange`. Leave both undefined for the standalone
     * mode used by the benchmark and smoke harnesses.
     */
    shapes?: CanvasShape[];
    onShapesChange?: (updater: (prev: CanvasShape[]) => CanvasShape[]) => void;
    /** Cursors from other peers, if any. Rendered as coloured pointers. */
    peerCursors?: Array<{
        id: number;
        name: string;
        color: string;
        x: number;
        y: number;
    }>;
    /** Called on every pointer move in page space so the outer layer can broadcast. */
    onLocalCursor?: (page: {
        x: number;
        y: number;
    } | null) => void;
    renderDiagram?: (shape: CanvasShape) => React.ReactNode;
    /**
     * Handwriting recognizer supplied by the host (for example an OCR service).
     * Receives a PNG of the selected ink and resolves to the recognized text.
     * When set, the floating bar offers "글자로 변환" for ink-only selections.
     */
    onRecognizeHandwriting?: (image: Blob) => Promise<string>;
    /**
     * When set, the floating bar offers "이미지로 저장": the selection is
     * rendered to a PNG and handed over, for the host to share (e.g. to the
     * iPad Photos app) or download.
     */
    onSaveSelectionImage?: (image: Blob) => void | Promise<void>;
    /**
     * Fires when frame presentation starts (true) or ends (false), so the host
     * can hide its own chrome and enter fullscreen around the slideshow.
     */
    onPresentationChange?: (active: boolean) => void;
    /**
     * Name recorded as the author of new shape comments (link/tag/vote/comment
     * metadata). Empty when the host has no signed-in identity.
     */
    currentUserName?: string;
}
/** Where recognized text replaces ink: the ink's box, at least one text line tall. */
export declare function inkTextBox(ink: readonly CanvasShape[], text: string): {
    x: number;
    y: number;
    w: number;
    h: number;
};
export declare const InfiniteCanvas: React.ForwardRefExoticComponent<InfiniteCanvasProps & React.RefAttributes<InfiniteCanvasHandle>>;
//# sourceMappingURL=InfiniteCanvas.d.ts.map