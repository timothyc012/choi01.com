import type { CanvasColorKey } from '../core/index.js';
import type { CanvasShape } from './InfiniteCanvas';
/**
 * Ready-made shape sets for `InfiniteCanvasHandle.insertShapes`: Miro-style
 * templates, many sticky notes from lines of text, and a table.
 *
 * Pure and DOM-free. Coordinates are relative and the ids are local
 * placeholders: `insertShapes` gives every shape a fresh id, remaps the
 * arrows' `fromId`/`toId` and the table's `groupId`, and centres the set in
 * the view.
 */
export interface CanvasTemplate {
    readonly id: string;
    readonly name: string;
    readonly description: string;
    readonly build: () => CanvasShape[];
}
/** Same size as a note made with `addNote`. */
export declare const NOTE_SIZE = 180;
export declare const CANVAS_TEMPLATES: readonly CanvasTemplate[];
export declare const MAX_NOTES_FROM_LINES = 50;
/**
 * One sticky note per non-blank line (trimmed), at most 50, in rows of five
 * with a 24px gap.
 */
export declare function notesFromLines(text: string, color?: CanvasColorKey): CanvasShape[];
export declare const TABLE_LIMITS: {
    readonly minRows: 1;
    readonly maxRows: 20;
    readonly minCols: 1;
    readonly maxCols: 10;
};
/**
 * A table as a grid of text `rect` cells sharing one group, so it moves as a
 * unit and each cell still edits on double click. The first row is a tinted
 * header. Rows are clamped to 1–20 and columns to 1–10.
 */
export declare function tableShapes(rows: number, cols: number): CanvasShape[];
//# sourceMappingURL=canvasTemplates.d.ts.map