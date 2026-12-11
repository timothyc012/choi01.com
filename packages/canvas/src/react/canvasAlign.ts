import type { CanvasShape } from './InfiniteCanvas';

export type AlignMode = 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom';
export type DistributeMode = 'horizontal' | 'vertical';

interface Box {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

interface Unit {
  ids: Set<string>;
  box: Box;
}

// Kept local (same maths as canvasGeometry's centreOf/bounds) so this module
// stays importable on its own by Node tests and consumers without a bundler.
const centreOf = (s: CanvasShape): { x: number; y: number } => ({
  x: s.x + s.w / 2,
  y: s.y + s.h / 2,
});

function rawBounds(s: CanvasShape): Box {
  return {
    minX: Math.min(s.x, s.x + s.w),
    minY: Math.min(s.y, s.y + s.h),
    maxX: Math.max(s.x, s.x + s.w),
    maxY: Math.max(s.y, s.y + s.h),
  };
}

function bounds(s: CanvasShape): Box {
  const r = s.rotation ?? 0;
  const b = rawBounds(s);
  if (!r) return b;
  const c = centreOf(s);
  const cos = Math.cos(r);
  const sin = Math.sin(r);
  const corners = [
    [b.minX, b.minY],
    [b.maxX, b.minY],
    [b.maxX, b.maxY],
    [b.minX, b.maxY],
  ].map(([x, y]) => {
    const dx = x - c.x;
    const dy = y - c.y;
    return [c.x + dx * cos - dy * sin, c.y + dx * sin + dy * cos];
  });
  const xs = corners.map(p => p[0]);
  const ys = corners.map(p => p[1]);
  return {
    minX: Math.min(...xs),
    minY: Math.min(...ys),
    maxX: Math.max(...xs),
    maxY: Math.max(...ys),
  };
}

/** Expand a selection to every member of the groups it touches, as `expandToGroups` does. */
function expandGroups(shapes: readonly CanvasShape[], ids: ReadonlySet<string>): Set<string> {
  const out = new Set(ids);
  const groupIds = new Set<string>();
  for (const s of shapes) if (ids.has(s.id) && s.groupId) groupIds.add(s.groupId);
  if (groupIds.size === 0) return out;
  for (const s of shapes) if (s.groupId && groupIds.has(s.groupId)) out.add(s.id);
  return out;
}

/**
 * Build the movable set exactly as a drag would, then fold it into units.
 * A unit is a maximal set of shapes that move together: group members, a
 * parent with its children, or a single free shape. Locked shapes never move.
 */
function collectUnits(shapes: readonly CanvasShape[], ids: ReadonlySet<string>): Unit[] {
  const selected = expandGroups(shapes, ids);
  const byId = new Map(shapes.map(s => [s.id, s]));
  const movable = new Set<string>();
  for (const s of shapes) if (!s.locked) movable.add(s.id);

  // Mirror the drag origin: selected unlocked shapes, note children whose
  // parent is selected, and shapes whose centre sits inside a selected frame.
  const origin = new Set<string>();
  for (const s of shapes) {
    if (s.locked) continue;
    const parentDrags = s.parentId !== undefined && selected.has(s.parentId) && movable.has(s.parentId);
    if (selected.has(s.id) || parentDrags) origin.add(s.id);
  }
  for (const s of shapes) {
    if (s.type !== 'frame' || s.locked || !selected.has(s.id)) continue;
    const fb = bounds(s);
    for (const inner of shapes) {
      if (inner.id === s.id || inner.locked || origin.has(inner.id)) continue;
      const c = centreOf(inner);
      if (c.x >= fb.minX && c.x <= fb.maxX && c.y >= fb.minY && c.y <= fb.maxY) origin.add(inner.id);
    }
  }

  if (origin.size === 0) return [];

  // Union-find so group members and parent/child pairs form one unit.
  const parent = new Map<string, string>();
  const find = (id: string): string => {
    const p = parent.get(id);
    if (p === undefined) {
      parent.set(id, id);
      return id;
    }
    if (p === id) return id;
    const root = find(p);
    parent.set(id, root);
    return root;
  };
  const union = (a: string, b: string): void => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent.set(ra, rb);
  };

  const byGroup = new Map<string, string[]>();
  for (const s of shapes) {
    if (!origin.has(s.id) || !s.groupId) continue;
    const members = byGroup.get(s.groupId);
    if (members) members.push(s.id);
    else byGroup.set(s.groupId, [s.id]);
  }
  for (const members of byGroup.values()) {
    const first = members[0];
    for (let i = 1; i < members.length; i++) union(first, members[i]);
  }
  for (const s of shapes) {
    if (!origin.has(s.id) || s.parentId === undefined) continue;
    if (origin.has(s.parentId)) union(s.id, s.parentId);
  }

  const grouped = new Map<string, string[]>();
  for (const id of origin) {
    const root = find(id);
    const members = grouped.get(root);
    if (members) members.push(id);
    else grouped.set(root, [id]);
  }

  const units: Unit[] = [];
  for (const members of grouped.values()) {
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const id of members) {
      const s = byId.get(id);
      if (!s) continue;
      const b = bounds(s);
      if (b.minX < minX) minX = b.minX;
      if (b.minY < minY) minY = b.minY;
      if (b.maxX > maxX) maxX = b.maxX;
      if (b.maxY > maxY) maxY = b.maxY;
    }
    units.push({ ids: new Set(members), box: { minX, minY, maxX, maxY } });
  }
  return units;
}

/** Move a shape the same way the drag does: box origin plus ink points and arrow waypoints. */
function translateShape(s: CanvasShape, dx: number, dy: number): CanvasShape {
  return {
    ...s,
    x: s.x + dx,
    y: s.y + dy,
    points: s.points?.map(([px, py]) => [px + dx, py + dy] as [number, number]),
    ...(s.type === 'arrow' && s.orthogonalWaypoints
      ? { orthogonalWaypoints: s.orthogonalWaypoints.map(point => ({ x: point.x + dx, y: point.y + dy })) }
      : {}),
  };
}

/**
 * Align every selected unit to the bounding box of the whole selection, the
 * same reference Miro uses. Returns the input array unchanged when nothing
 * moved so callers can skip a no-op commit.
 */
export function alignShapes(
  shapes: CanvasShape[],
  ids: ReadonlySet<string>,
  mode: AlignMode,
): CanvasShape[] {
  const units = collectUnits(shapes, ids);
  if (units.length < 2) return shapes;

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const unit of units) {
    if (unit.box.minX < minX) minX = unit.box.minX;
    if (unit.box.minY < minY) minY = unit.box.minY;
    if (unit.box.maxX > maxX) maxX = unit.box.maxX;
    if (unit.box.maxY > maxY) maxY = unit.box.maxY;
  }
  const target: Box = { minX, minY, maxX, maxY };

  const deltas = new Map<string, { dx: number; dy: number }>();
  for (const unit of units) {
    let dx = 0;
    let dy = 0;
    switch (mode) {
      case 'left': dx = target.minX - unit.box.minX; break;
      case 'center': dx = (target.minX + target.maxX) / 2 - (unit.box.minX + unit.box.maxX) / 2; break;
      case 'right': dx = target.maxX - unit.box.maxX; break;
      case 'top': dy = target.minY - unit.box.minY; break;
      case 'middle': dy = (target.minY + target.maxY) / 2 - (unit.box.minY + unit.box.maxY) / 2; break;
      case 'bottom': dy = target.maxY - unit.box.maxY; break;
    }
    if (dx === 0 && dy === 0) continue;
    for (const id of unit.ids) deltas.set(id, { dx, dy });
  }

  if (deltas.size === 0) return shapes;
  return shapes.map(s => {
    const delta = deltas.get(s.id);
    return delta ? translateShape(s, delta.dx, delta.dy) : s;
  });
}

/**
 * Space the middle units so the gaps between bounding boxes are equal, keeping
 * the two outermost units fixed. The gaps are measured edge-to-edge, not
 * centre-to-centre. Returns the input array unchanged when nothing moved.
 */
export function distributeShapes(
  shapes: CanvasShape[],
  ids: ReadonlySet<string>,
  mode: DistributeMode,
): CanvasShape[] {
  const units = collectUnits(shapes, ids);
  if (units.length < 3) return shapes;

  const horizontal = mode === 'horizontal';
  const sorted = [...units].sort((a, b) => (horizontal
    ? a.box.minX - b.box.minX
    : a.box.minY - b.box.minY));

  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  const middle = sorted.slice(1, -1);
  const start = horizontal ? first.box.maxX : first.box.maxY;
  const end = horizontal ? last.box.minX : last.box.minY;
  const middleSpan = middle.reduce((sum, unit) => sum + (horizontal
    ? unit.box.maxX - unit.box.minX
    : unit.box.maxY - unit.box.minY), 0);
  const gap = (end - start - middleSpan) / (sorted.length - 1);

  const deltas = new Map<string, { dx: number; dy: number }>();
  let cursor = start + gap;
  for (const unit of middle) {
    const offset = cursor - (horizontal ? unit.box.minX : unit.box.minY);
    const size = horizontal ? unit.box.maxX - unit.box.minX : unit.box.maxY - unit.box.minY;
    const delta = horizontal ? { dx: offset, dy: 0 } : { dx: 0, dy: offset };
    for (const id of unit.ids) deltas.set(id, delta);
    cursor += size + gap;
  }

  if (deltas.size === 0) return shapes;
  return shapes.map(s => {
    const delta = deltas.get(s.id);
    return delta ? translateShape(s, delta.dx, delta.dy) : s;
  });
}
