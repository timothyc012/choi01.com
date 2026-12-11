import React from 'react';
import type { CanvasShape } from './InfiniteCanvas';
interface Camera {
    x: number;
    y: number;
    z: number;
}
type VectorInteraction = {
    kind: string;
    fromId?: string;
    toX?: number;
    toY?: number;
    hoverId?: string | null;
};
interface Guide {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
}
interface Marquee {
    startX: number;
    startY: number;
    curX: number;
    curY: number;
}
interface Lasso {
    points: readonly {
        x: number;
        y: number;
    }[];
}
interface CanvasVectorLayerProps {
    visiblePaintOrder: CanvasShape[];
    selected: Set<string>;
    shapeById: Map<string, CanvasShape>;
    allShapes: CanvasShape[];
    camera: Camera;
    interaction: VectorInteraction;
    eraserPos: {
        x: number;
        y: number;
    } | null;
    /** Screen-pixel radius of the eraser cursor; defaults to the medium size. */
    eraserRadius?: number;
    guides: Guide[];
    marquee: Marquee | null;
    lasso: Lasso | null;
    strokeColorOf: (shape: CanvasShape) => string;
}
/**
 * Consecutive vector shapes in paint order, each with the stacking level of its
 * first member. DOM shapes use `index + 1` for their level, so a run slots in
 * between them and a stroke drawn over a box stays above that box.
 */
export declare function vectorRuns(paintOrder: readonly CanvasShape[]): {
    zIndex: number;
    shapes: CanvasShape[];
}[];
/** SVG scenes for freehand strokes and connectors, interleaved with DOM shapes, plus transient guides on top. */
export declare function CanvasVectorLayer({ visiblePaintOrder, selected, shapeById, allShapes, camera, interaction, eraserPos, eraserRadius, guides, marquee, lasso, strokeColorOf, }: CanvasVectorLayerProps): React.JSX.Element;
export {};
//# sourceMappingURL=CanvasVectorLayer.d.ts.map