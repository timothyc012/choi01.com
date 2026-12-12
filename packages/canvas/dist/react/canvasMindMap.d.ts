import type { CanvasShape } from './InfiniteCanvas';
/** Horizontal gap between a parent's right edge and its children column. */
export declare const MIND_MAP_HORIZONTAL_GAP = 80;
/** Vertical gap between stacked nodes, as a fraction of the node height. */
export declare const MIND_MAP_VERTICAL_GAP = 0.5;
export declare function isMindMapNode(type: CanvasShape['type']): boolean;
/** Mind-map children: the nodes arrows lead to from `parentId` (never itself). */
export declare function childrenOf(shapes: readonly CanvasShape[], parentId: string): CanvasShape[];
/** The node's mind-map parent: the source of an incoming arrow that is itself a node. */
export declare function parentOf(shapes: readonly CanvasShape[], nodeId: string): CanvasShape | null;
export interface MindMapPlacement {
    x: number;
    y: number;
}
/** Where a new child of `parent` goes: right of it, below its existing children, never on top of anything. */
export declare function childPlacement(shapes: readonly CanvasShape[], parent: CanvasShape, size?: {
    w: number;
    h: number;
}): MindMapPlacement;
/** Where a new sibling of `node` goes, plus which shape (if any) it links from. */
export declare function siblingPlacement(shapes: readonly CanvasShape[], node: CanvasShape): {
    placement: MindMapPlacement;
    parent: CanvasShape | null;
};
export interface MindMapBuild {
    additions: CanvasShape[];
    nodeId: string;
}
/**
 * Clone `template` into `at` as an empty, unlinked node of the same kind,
 * size and colour. Content-bearing fields (text, attached file) are cleared.
 */
export declare function cloneAsEmptyNode(template: CanvasShape, at: MindMapPlacement, id: string): CanvasShape;
/** The connector a quick-create or mind-map branch draws from `fromId` to `toId`. */
export declare function connectorArrow(fromId: string, toId: string, id: string): CanvasShape;
/** Build the node plus its parent-to-child arrow. */
export declare function buildMindMapChild(shapes: readonly CanvasShape[], parent: CanvasShape, createId: (prefix?: string) => string): MindMapBuild;
/** Build a node like the selected one, plus an arrow only when it links from a shared parent. */
export declare function buildMindMapSibling(shapes: readonly CanvasShape[], node: CanvasShape, createId: (prefix?: string) => string): MindMapBuild;
//# sourceMappingURL=canvasMindMap.d.ts.map