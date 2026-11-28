import { pressureStrokeRendering } from './oxide-pressure-geometry.mjs';
import { polygonPoints, strokeRendering } from '../packages/canvas/src/react/canvasShapeStyle';
import { arrowGeometry } from '../packages/canvas/src/react/canvasGeometry';
import { orthogonalPathPoints } from '../packages/canvas/src/react/canvasRouting';

Object.assign(window, { __oxideClassicGeometry: { polygonPoints, strokeRendering, pressureStrokeRendering, orthogonalPathPoints, arrowGeometry } });
