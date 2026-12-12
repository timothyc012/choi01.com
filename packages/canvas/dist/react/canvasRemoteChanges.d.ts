import type { CanvasShape } from './InfiniteCanvas';
/**
 * Per-shape changes a host relays between devices editing the same board.
 * Pure and DOM-free, so it loads under `node --experimental-strip-types`.
 */
export interface CanvasShapeChanges {
    /** New shapes, or new versions of existing ones (replaced by id). */
    readonly upserts: readonly CanvasShape[];
    /** Ids of shapes that were deleted. */
    readonly removes: readonly string[];
}
/**
 * What changed from `previous` to `next`. Shapes are immutable, so the same
 * object means "unchanged"; a different object counts only when its JSON
 * differs too (an edit that produced an equal copy sends nothing).
 */
export declare function diffCanvasShapes(previous: readonly CanvasShape[], next: readonly CanvasShape[]): CanvasShapeChanges;
/** True when the change set carries nothing. */
export declare function isEmptyCanvasChanges(changes: CanvasShapeChanges): boolean;
/**
 * `shapes` with `changes` applied. An upsert replaces the shape with its id in
 * place, keeping the paint order; an unknown id is appended. A listed remove
 * is dropped, and wins over an upsert of the same id. Returns the input array
 * itself when nothing changes, so callers can skip a render.
 *
 * Upserts are trusted here: callers validate them first (the canvas handle
 * runs each through the shape sanitizer).
 */
export declare function applyCanvasChanges(shapes: readonly CanvasShape[], changes: CanvasShapeChanges): CanvasShape[];
/**
 * `removes` plus every shape that cannot outlive them: connectors bound to a
 * removed shape and shapes parented to one, mirroring a local delete. Without
 * this a concurrent or truncated remote delete leaves dangling arrows.
 */
export declare function withDependentRemoves(shapes: readonly CanvasShape[], removes: readonly string[]): string[];
/** Same shapes in the same order, by identity (history entries share objects). */
export declare function sameShapes(a: readonly CanvasShape[], b: readonly CanvasShape[]): boolean;
/**
 * Apply `changes` to every entry of an undo (or redo) stack and drop the
 * entries that become identical to their neighbour, so no undo step turns
 * into a no-op. `nearest` is the state the stack steps back from: the
 * current shapes, which the last undo entry (or first redo entry) must differ
 * from. `order` says which end is nearest.
 */
export declare function rebaseHistory(entries: readonly (readonly CanvasShape[])[], changes: CanvasShapeChanges, nearest: readonly CanvasShape[], order: 'undo' | 'redo'): CanvasShape[][];
/** What `applyRemoteChanges` did with a change set. */
export interface RemoteApplyResult {
    /** Shapes added, replaced or removed (dependent connectors included). */
    readonly applied: number;
    /** Ids held back because the shape's text is open in the editor; the host may send the local version later. */
    readonly skipped: string[];
    /** Ids of upserts that failed validation; retrying will not help. */
    readonly rejected: string[];
}
//# sourceMappingURL=canvasRemoteChanges.d.ts.map