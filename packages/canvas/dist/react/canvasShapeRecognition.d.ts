/**
 * "Draw and hold" shape recognition, as in iPadOS Notes and GoodNotes: a
 * stroke the pen pauses on is redrawn as the shape it resembles. The result
 * stays ink (a draw stroke with tidy points), so colour, width, the eraser
 * and the lasso keep working on it exactly as on handwriting.
 *
 * Pure geometry, no DOM: everything is in page units.
 */
export type RecognizedShapeKind = 'line' | 'circle' | 'ellipse' | 'triangle' | 'rectangle' | 'polygon';
export interface RecognizedShape {
    readonly kind: RecognizedShapeKind;
    readonly points: [number, number][];
}
type Point = readonly [number, number];
/**
 * The shape a held stroke resembles, or null when it is not clearly one.
 * `minSize` is the smallest bounding-box diagonal worth recognising, so a
 * pause inside small handwriting does not turn letters into shapes.
 */
export declare function recognizeShape(input: readonly Point[], minSize?: number): RecognizedShape | null;
export {};
//# sourceMappingURL=canvasShapeRecognition.d.ts.map