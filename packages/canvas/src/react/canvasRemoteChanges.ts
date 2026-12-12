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
export function diffCanvasShapes(previous: readonly CanvasShape[], next: readonly CanvasShape[]): CanvasShapeChanges {
  const before = new Map(previous.map(shape => [shape.id, shape] as const));
  const upserts: CanvasShape[] = [];
  const present = new Set<string>();
  for (const shape of next) {
    present.add(shape.id);
    const old = before.get(shape.id);
    if (old === shape) continue;
    if (old && JSON.stringify(old) === JSON.stringify(shape)) continue;
    upserts.push(shape);
  }
  const removes = previous.filter(shape => !present.has(shape.id)).map(shape => shape.id);
  return { upserts, removes };
}

/** True when the change set carries nothing. */
export function isEmptyCanvasChanges(changes: CanvasShapeChanges): boolean {
  return changes.upserts.length === 0 && changes.removes.length === 0;
}

/**
 * `shapes` with `changes` applied. An upsert replaces the shape with its id in
 * place, keeping the paint order; an unknown id is appended. A listed remove
 * is dropped, and wins over an upsert of the same id. Returns the input array
 * itself when nothing changes, so callers can skip a render.
 *
 * Upserts are trusted here: callers validate them first (the canvas handle
 * runs each through the shape sanitizer).
 */
export function applyCanvasChanges(shapes: readonly CanvasShape[], changes: CanvasShapeChanges): CanvasShape[] {
  const removed = new Set(changes.removes);
  const pending = new Map<string, CanvasShape>();
  for (const shape of changes.upserts) if (!removed.has(shape.id)) pending.set(shape.id, shape);
  let changed = false;
  const result: CanvasShape[] = [];
  for (const shape of shapes) {
    if (removed.has(shape.id)) { changed = true; continue; }
    const replacement = pending.get(shape.id);
    if (replacement) {
      pending.delete(shape.id);
      if (replacement !== shape) changed = true;
      result.push(replacement);
    } else {
      result.push(shape);
    }
  }
  for (const shape of pending.values()) { result.push(shape); changed = true; }
  return changed ? result : (shapes as CanvasShape[]);
}

/**
 * `removes` plus every shape that cannot outlive them: connectors bound to a
 * removed shape and shapes parented to one, mirroring a local delete. Without
 * this a concurrent or truncated remote delete leaves dangling arrows.
 */
export function withDependentRemoves(shapes: readonly CanvasShape[], removes: readonly string[]): string[] {
  const gone = new Set(removes);
  if (gone.size === 0) return [];
  for (const shape of shapes) {
    if (gone.has(shape.id)) continue;
    if (shape.parentId && gone.has(shape.parentId)) gone.add(shape.id);
    else if (shape.type === 'arrow' && ((shape.fromId && gone.has(shape.fromId)) || (shape.toId && gone.has(shape.toId)))) gone.add(shape.id);
  }
  return [...gone];
}

/** Same shapes in the same order, by identity (history entries share objects). */
export function sameShapes(a: readonly CanvasShape[], b: readonly CanvasShape[]): boolean {
  if (a === b) return true;
  if (a.length !== b.length) return false;
  for (let index = 0; index < a.length; index += 1) if (a[index] !== b[index]) return false;
  return true;
}

/**
 * Apply `changes` to every entry of an undo (or redo) stack and drop the
 * entries that become identical to their neighbour, so no undo step turns
 * into a no-op. `nearest` is the state the stack steps back from: the
 * current shapes, which the last undo entry (or first redo entry) must differ
 * from. `order` says which end is nearest.
 */
export function rebaseHistory(
  entries: readonly (readonly CanvasShape[])[],
  changes: CanvasShapeChanges,
  nearest: readonly CanvasShape[],
  order: 'undo' | 'redo',
): CanvasShape[][] {
  const rebased = entries.map(entry => applyCanvasChanges(entry, changes));
  // Walk from the nearest end outwards, keeping an entry only when it differs
  // from the state one step closer to the present.
  const fromNearest = order === 'undo' ? [...rebased].reverse() : rebased;
  const kept: CanvasShape[][] = [];
  let closer = nearest;
  for (const entry of fromNearest) {
    if (sameShapes(entry, closer)) continue;
    kept.push(entry);
    closer = entry;
  }
  return order === 'undo' ? kept.reverse() : kept;
}

/** What `applyRemoteChanges` did with a change set. */
export interface RemoteApplyResult {
  /** Shapes added, replaced or removed (dependent connectors included). */
  readonly applied: number;
  /** Ids held back because the shape's text is open in the editor; the host may send the local version later. */
  readonly skipped: string[];
  /** Ids of upserts that failed validation; retrying will not help. */
  readonly rejected: string[];
}
