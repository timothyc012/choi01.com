import type { CanvasShape } from './InfiniteCanvas';

/**
 * Pure placement and shape-building helpers for mind-map branching. Kept
 * dependency-free (a type-only shape import, erased by `node
 * --experimental-strip-types`) so the geometry rules are unit-testable and
 * importable without a bundler, the same way `canvasAlign.ts` is.
 *
 * `cloneAsEmptyNode` and `connectorArrow` are the single definition of a
 * quick-created node and its connector: the edge-dot quick-create in
 * `useCanvasPointerFinish.ts` builds its shapes with them too, so the two
 * ways of branching cannot drift apart.
 *
 * "Mind-map parent" below always means the shape an arrow comes *from*
 * (`fromId`); it is unrelated to a shape's `parentId` container field.
 */

/** Shape types that count as a mind-map node: TEXTUAL minus `frame` and `arrow`. */
const MIND_MAP_NODE_TYPES: Readonly<Partial<Record<CanvasShape['type'], true>>> = {
  note: true, card: true, text: true, rect: true, ellipse: true,
  triangle: true, diamond: true, hexagon: true, star: true,
};

/** Horizontal gap between a parent's right edge and its children column. */
export const MIND_MAP_HORIZONTAL_GAP = 80;
/** Vertical gap between stacked nodes, as a fraction of the node height. */
export const MIND_MAP_VERTICAL_GAP = 0.5;

export function isMindMapNode(type: CanvasShape['type']): boolean {
  return MIND_MAP_NODE_TYPES[type] === true;
}

interface Box { minX: number; minY: number; maxX: number; maxY: number }

/** Normalised box: shapes drawn up-left can carry a negative width or height. */
function boxOf(s: CanvasShape): Box {
  return {
    minX: Math.min(s.x, s.x + s.w), minY: Math.min(s.y, s.y + s.h),
    maxX: Math.max(s.x, s.x + s.w), maxY: Math.max(s.y, s.y + s.h),
  };
}

/** Mind-map children: the nodes arrows lead to from `parentId` (never itself). */
export function childrenOf(shapes: readonly CanvasShape[], parentId: string): CanvasShape[] {
  const byId = new Map(shapes.map(s => [s.id, s]));
  const out: CanvasShape[] = [];
  for (const s of shapes) {
    if (s.type !== 'arrow' || s.fromId !== parentId || typeof s.toId !== 'string' || s.toId === parentId) continue;
    const child = byId.get(s.toId);
    if (child && isMindMapNode(child.type) && !out.includes(child)) out.push(child);
  }
  return out;
}

/** The node's mind-map parent: the source of an incoming arrow that is itself a node. */
export function parentOf(shapes: readonly CanvasShape[], nodeId: string): CanvasShape | null {
  const byId = new Map(shapes.map(s => [s.id, s]));
  for (const s of shapes) {
    if (s.type !== 'arrow' || s.toId !== nodeId || typeof s.fromId !== 'string' || s.fromId === nodeId) continue;
    const parent = byId.get(s.fromId);
    if (parent && isMindMapNode(parent.type)) return parent;
  }
  return null;
}

export interface MindMapPlacement { x: number; y: number }

/**
 * Slide a box of `size` straight down from `start` until it overlaps no
 * existing shape (arrows excluded), keeping `gap` clear above and below.
 */
function firstFreeSpot(
  shapes: readonly CanvasShape[],
  start: MindMapPlacement,
  size: { w: number; h: number },
  gap: number,
): MindMapPlacement {
  const obstacles = shapes.filter(s => s.type !== 'arrow' && s.type !== 'draw').map(boxOf);
  let y = start.y;
  // Bounded: each step moves strictly below one obstacle.
  for (let guard = 0; guard <= obstacles.length; guard++) {
    const blocker = obstacles.find(b =>
      start.x < b.maxX && start.x + size.w > b.minX && y < b.maxY + gap && y + size.h > b.minY - gap);
    if (!blocker) break;
    y = blocker.maxY + gap;
  }
  return { x: start.x, y };
}

/** Where a new child of `parent` goes: right of it, below its existing children, never on top of anything. */
export function childPlacement(shapes: readonly CanvasShape[], parent: CanvasShape, size?: { w: number; h: number }): MindMapPlacement {
  const box = boxOf(parent);
  const nodeSize = size ?? { w: box.maxX - box.minX, h: box.maxY - box.minY };
  const gap = nodeSize.h * MIND_MAP_VERTICAL_GAP;
  const x = box.maxX + MIND_MAP_HORIZONTAL_GAP;
  const children = childrenOf(shapes, parent.id).map(boxOf);
  // The first child lines up with the parent; later ones start under the lowest.
  const startY = children.length === 0 ? box.minY : Math.max(...children.map(c => c.maxY)) + gap;
  return firstFreeSpot(shapes, { x, y: startY }, nodeSize, gap);
}

/** Where a new sibling of `node` goes, plus which shape (if any) it links from. */
export function siblingPlacement(
  shapes: readonly CanvasShape[],
  node: CanvasShape,
): { placement: MindMapPlacement; parent: CanvasShape | null } {
  const box = boxOf(node);
  const size = { w: box.maxX - box.minX, h: box.maxY - box.minY };
  const parent = parentOf(shapes, node.id);
  // A child's sibling is another child of the same parent, sized like the selected node.
  if (parent) return { placement: childPlacement(shapes, parent, size), parent };
  // A root's sibling goes below it, past anything already there, with no connector.
  const gap = size.h * MIND_MAP_VERTICAL_GAP;
  return { placement: firstFreeSpot(shapes, { x: box.minX, y: box.maxY + gap }, size, gap), parent: null };
}

export interface MindMapBuild {
  additions: CanvasShape[];
  nodeId: string;
}

/**
 * Clone `template` into `at` as an empty, unlinked node of the same kind,
 * size and colour. Content-bearing fields (text, attached file) are cleared.
 */
export function cloneAsEmptyNode(template: CanvasShape, at: MindMapPlacement, id: string): CanvasShape {
  return {
    ...template,
    id,
    x: at.x,
    y: at.y,
    w: Math.abs(template.w),
    h: Math.abs(template.h),
    locked: undefined,
    html: undefined,
    text: '',
    src: undefined,
    fileName: undefined,
    rotation: 0,
    groupId: undefined,
    parentId: undefined,
    points: undefined,
    fromId: undefined,
    toId: undefined,
    bend: undefined,
    // A branch is a fresh node, not a copy of its parent's annotations.
    link: undefined,
    tags: undefined,
    votes: undefined,
    comments: undefined,
  };
}

/** The connector a quick-create or mind-map branch draws from `fromId` to `toId`. */
export function connectorArrow(fromId: string, toId: string, id: string): CanvasShape {
  return {
    id,
    type: 'arrow',
    x: 0, y: 0, w: 0, h: 0,
    fromId,
    toId,
    routing: 'orthogonal',
    arrowEnd: 'arrow',
    text: '',
  };
}

/** Build the node plus its parent-to-child arrow. */
export function buildMindMapChild(
  shapes: readonly CanvasShape[],
  parent: CanvasShape,
  createId: (prefix?: string) => string,
): MindMapBuild {
  const node = cloneAsEmptyNode(parent, childPlacement(shapes, parent), createId());
  return { additions: [node, connectorArrow(parent.id, node.id, createId())], nodeId: node.id };
}

/** Build a node like the selected one, plus an arrow only when it links from a shared parent. */
export function buildMindMapSibling(
  shapes: readonly CanvasShape[],
  node: CanvasShape,
  createId: (prefix?: string) => string,
): MindMapBuild {
  const { placement, parent } = siblingPlacement(shapes, node);
  const created = cloneAsEmptyNode(node, placement, createId());
  const additions = parent
    ? [created, connectorArrow(parent.id, created.id, createId())]
    : [created];
  return { additions, nodeId: created.id };
}
