export type CanvasShortcutTool = 'select' | 'lasso' | 'draw' | 'text' | 'frame';
export interface CanvasShortcutEvent {
    readonly key: string;
    readonly code: string;
    readonly altKey?: boolean;
    readonly ctrlKey?: boolean;
    readonly metaKey?: boolean;
    readonly shiftKey?: boolean;
}
export type CanvasHistoryShortcut = 'undo' | 'redo';
/** Resolve history chords from the physical key so non-Latin layouts work. */
export declare function historyShortcutFromKeyboardEvent(event: CanvasShortcutEvent): CanvasHistoryShortcut | null;
export declare function toolShortcutFromKeyboardEvent(event: CanvasShortcutEvent): CanvasShortcutTool | null;
export type CanvasPresentationAction = 'next' | 'previous' | 'first' | 'last' | 'end';
/** Presentation keys work unmodified: arrows/Space/PageUp/PageDown step, Home/End jump, Esc ends. */
export declare function presentationShortcutFromKeyboardEvent(event: CanvasShortcutEvent): CanvasPresentationAction | null;
//# sourceMappingURL=keyboardShortcuts.d.ts.map