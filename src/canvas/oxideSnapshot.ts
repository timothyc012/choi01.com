/** Strict public wire format for the hosted Oxide board. */
import {
  CANVAS_LIMITS,
  CANVAS_COLORS,
  parseCanvasSnapshot,
  sanitizeCanvasHtml,
  validateCanvasCssColor,
} from 'chois-canvas/core';

export const OXIDE_SNAPSHOT_VERSION = 'oxide-canvas-v1' as const;
/** Guest/file snapshot limits; the Functions D1 adapter applies its own tighter write cap. */
export const OXIDE_LIMITS = Object.freeze({
  maxElements: 10_000,
  maxPoints: 50_000,
  maxText: 100_000,
  maxSnapshotBytes: 48 * 1024 * 1024,
  maxImageDataUrlChars: 32 * 1024 * 1024,
  minZoom: .1,
  maxZoom: 5,
  coordinate: CANVAS_LIMITS.coordinate,
});
export type OxideCamera = Readonly<{ x: number; y: number; zoom: number }>;
type Common = Readonly<{ id: string; x: number; y: number; w: number; h: number; rotation?: number; locked?: boolean; groupId?: string; parentId?: string }>;
type Style = Readonly<{ color?: string; fill?: string; stroke?: string; textColor?: string; width?: number; lineStyle?: 'solid' | 'dashed' | 'dotted' }>;
export type OxideShape = Common & Style & Readonly<{ kind: 'shape'; shape: 'rect' | 'roundedRect' | 'ellipse' | 'triangle' | 'diamond' | 'hexagon' | 'star'; text?: string; html?: string; fontSize?: number; fontFamily?: string; textAlign?: 'left' | 'center' | 'right' }>;
export type OxideText = Common & Readonly<{ kind: 'text'; text: string; size?: number; color?: string; fontFamily?: string; textAlign?: 'left' | 'center' | 'right' }>;
export type OxideNoteBlockType = 'paragraph' | 'heading' | 'todo' | 'quote' | 'code' | 'bullet' | 'numbered' | 'callout' | 'table' | 'database' | 'image' | 'file' | 'embed' | 'bookmark' | 'divider';
export type OxideNoteBlock = Readonly<{ type: OxideNoteBlockType; text?: string; html?: string; checked?: boolean; indent?: number; rows?: readonly (readonly (string | boolean)[])[]; cols?: readonly Readonly<{ name: string; type: 'text' | 'checkbox' }>[] }>;
export type OxideNote = Common & Readonly<{ kind: 'note'; noteKind: 'note' | 'card'; text?: string; html?: string; blocks?: readonly OxideNoteBlock[]; category?: string; cardStyle?: 'solid' | 'glass'; color?: string; fill?: string; textColor?: string; fontSize?: number; fontFamily?: string; textAlign?: 'left' | 'center' | 'right' }>;
export type OxideFrame = Common & Style & Readonly<{ kind: 'frame'; title?: string }>;
export type OxideImage = Common & Readonly<{ kind: 'image'; url: string; fileName?: string }>;
export type OxideStroke = Common & Style & Readonly<{ kind: 'stroke' | 'highlight'; points: readonly Readonly<{ x: number; y: number; pressure?: number }>[]; inkStyle?: 'raw' | 'smoothed'; /** Board zoom while the stroke was drawn; see `inkScale` in the canvas model. */ inkScale?: number }>;
export type OxideConnector = Common & Style & Readonly<{ kind: 'connector'; x1: number; y1: number; x2: number; y2: number; startId?: string; endId?: string; startAnchor?: Readonly<{ x: number; y: number }>; endAnchor?: Readonly<{ x: number; y: number }>; connStyle?: 'straight' | 'curved' | 'elbow'; bend?: number; legacyGeometry?: boolean; orthogonalVariant?: 'elbow' | 'reverse' | 'u' | 'zigzag'; orthogonalWaypoints?: readonly Readonly<{ x: number; y: number }>[]; startDecoration?: 'none' | 'arrow' | 'triangle' | 'circle' | 'diamond'; endDecoration?: 'none' | 'arrow' | 'triangle' | 'circle' | 'diamond'; label?: string; labelOffset?: number }>;
export type OxideMermaid = Common & Readonly<{ kind: 'mermaid'; source: string; color?: string; fill?: string; textColor?: string; cardStyle?: 'solid' | 'glass' }>;
export type OxideElement = OxideMermaid | OxideShape | OxideText | OxideNote | OxideFrame | OxideImage | OxideStroke | OxideConnector;
export type OxideSnapshot = Readonly<{ version: typeof OXIDE_SNAPSHOT_VERSION; elements: readonly OxideElement[]; camera: OxideCamera }>;

export class OxideSnapshotValidationError extends Error {
  readonly code = 'OXIDE_SNAPSHOT_VALIDATION_ERROR' as const;
  readonly issues: readonly string[];
  constructor(issues: readonly string[]) { super(issues.join(' ')); this.name = 'OxideSnapshotValidationError'; this.issues = issues; }
}
/** Migration rejection means the caller must keep the exact canvas-v1 row and offer legacy fallback. */
export class OxideMigrationError extends Error {
  readonly code = 'OXIDE_MIGRATION_UNSUPPORTED' as const;
  readonly issues: readonly string[];
  constructor(issues: readonly string[]) { super(issues.join(' ')); this.name = 'OxideMigrationError'; this.issues = issues; }
}

const MAX_ELEMENTS = OXIDE_LIMITS.maxElements, MAX_POINTS = OXIDE_LIMITS.maxPoints, MAX_SHORT = 512, MAX_TEXT = OXIDE_LIMITS.maxText, MAX_IMAGE = OXIDE_LIMITS.maxImageDataUrlChars, MAX_NOTE_BLOCKS = 1_000, MAX_TABLE_ROWS = 1_000, MAX_TABLE_COLUMNS = 100;
const SHAPES = new Set(['rect', 'roundedRect', 'ellipse', 'triangle', 'diamond', 'hexagon', 'star']);
const COLORS = new Set(['yellow', 'pink', 'purple', 'blue', 'green', 'peach', 'grey', 'brand', 'ink', 'red']);
const COMMON = ['id', 'x', 'y', 'w', 'h', 'rotation', 'locked', 'groupId', 'parentId'];
const STYLE = ['color', 'fill', 'stroke', 'textColor', 'width', 'lineStyle'];

export function emptyOxideSnapshot(): OxideSnapshot {
  return { version: OXIDE_SNAPSHOT_VERSION, elements: [], camera: { x: 0, y: 0, zoom: 1 } };
}

/** Copy and allowlist a public board; unknown fields are a validation error. */
export function parseOxideSnapshot(input: unknown): OxideSnapshot {
  const root = obj(input, 'Snapshot must be an object.');
  keys(root, ['version', 'elements', 'camera'], 'snapshot');
  if (root.version !== OXIDE_SNAPSHOT_VERSION) bad('Unsupported Oxide snapshot version.');
  if (!Array.isArray(root.elements) || root.elements.length > MAX_ELEMENTS) bad('Snapshot elements must be a bounded array.');
  const cameraRaw = obj(root.camera, 'Snapshot camera must be an object.'); keys(cameraRaw, ['x', 'y', 'zoom'], 'camera');
  const camera = { x: num(cameraRaw.x, 'camera.x'), y: num(cameraRaw.y, 'camera.y'), zoom: num(cameraRaw.zoom, 'camera.zoom') };
  if (camera.zoom < OXIDE_LIMITS.minZoom || camera.zoom > OXIDE_LIMITS.maxZoom) bad('Camera zoom is outside the supported range.');
  const elements = root.elements.map((element, index) => parseElement(element, `elements[${index}]`));
  const ids = new Set<string>();
  for (const element of elements) { if (ids.has(element.id)) bad(`Duplicate element id: ${element.id}.`); ids.add(element.id); }
  const byId = new Map(elements.map(element => [element.id, element]));
  const checkedParents = new Set<string>();
  for (const element of elements) { const chain = new Set<string>(); let current: OxideElement | undefined = element; while (current && !checkedParents.has(current.id)) { if (chain.has(current.id)) bad(`Element ${element.id} has a cyclic parentId reference.`); chain.add(current.id); ref(current.parentId, current.id, ids, 'parentId'); current = current.parentId === undefined ? undefined : byId.get(current.parentId); } for (const item of chain) checkedParents.add(item); }
  for (const element of elements) if (element.kind === 'connector') { ref(element.startId, element.id, ids, 'startId'); ref(element.endId, element.id, ids, 'endId'); }
  const snapshot = { version: OXIDE_SNAPSHOT_VERSION, elements, camera } as const;
  if (new TextEncoder().encode(JSON.stringify(snapshot)).byteLength > OXIDE_LIMITS.maxSnapshotBytes) bad('Snapshot exceeds the hosted storage limit.');
  return snapshot;
}

function parseElement(value: unknown, path: string): OxideElement {
  const input = obj(value, `${path} must be an object.`), kind = input.kind;
  const common = parseCommon(input, path);
  if (kind === 'mermaid') { keys(input, [...COMMON, 'kind', 'source', 'color', 'fill', 'textColor', 'cardStyle'], path); return { ...common, kind, source: str(input.source, `${path}.source`, MAX_TEXT), color: color(input.color, `${path}.color`), fill: css(input.fill, `${path}.fill`), textColor: css(input.textColor, `${path}.textColor`), cardStyle: optOne(input.cardStyle, new Set(['solid', 'glass']), `${path}.cardStyle`) as OxideMermaid['cardStyle'] }; }
  if (kind === 'shape') {
    keys(input, [...COMMON, ...STYLE, 'kind', 'shape', 'text', 'html', 'fontSize', 'fontFamily', 'textAlign'], path);
    const style = parseStyle(input, path); if (style.lineStyle === 'dashed') bad(`${path}.lineStyle is not renderable on shapes.`);
    return { ...common, kind, shape: one(input.shape, SHAPES, `${path}.shape`) as OxideShape['shape'], ...style, ...content(input, path) };
  }
  if (kind === 'text') {
    keys(input, [...COMMON, 'kind', 'text', 'size', 'color', 'fontFamily', 'textAlign'], path);
    return { ...common, kind, text: str(input.text, `${path}.text`, MAX_TEXT), size: fontSize(input.size, `${path}.size`), color: color(input.color, `${path}.color`), fontFamily: font(input.fontFamily, `${path}.fontFamily`), textAlign: align(input.textAlign, `${path}.textAlign`) };
  }
  if (kind === 'note') {
    keys(input, [...COMMON, 'kind', 'noteKind', 'text', 'html', 'blocks', 'category', 'cardStyle', 'color', 'fill', 'textColor', 'fontSize', 'fontFamily', 'textAlign'], path);
    return { ...common, kind, noteKind: one(input.noteKind, new Set(['note', 'card']), `${path}.noteKind`) as OxideNote['noteKind'], text: optStr(input.text, `${path}.text`, MAX_TEXT), html: html(input.html, `${path}.html`), blocks: noteBlocks(input.blocks, `${path}.blocks`), category: optStr(input.category, `${path}.category`, MAX_TEXT), cardStyle: optOne(input.cardStyle, new Set(['solid', 'glass']), `${path}.cardStyle`) as OxideNote['cardStyle'], color: color(input.color, `${path}.color`), fill: css(input.fill, `${path}.fill`), textColor: css(input.textColor, `${path}.textColor`), fontSize: fontSize(input.fontSize, `${path}.fontSize`), fontFamily: font(input.fontFamily, `${path}.fontFamily`), textAlign: align(input.textAlign, `${path}.textAlign`) };
  }
  if (kind === 'frame') { keys(input, [...COMMON, ...STYLE, 'kind', 'title'], path); const style = parseStyle(input, path); if (style.lineStyle === 'dashed') bad(`${path}.lineStyle is not renderable on frames.`); return { ...common, kind, ...style, title: optStr(input.title, `${path}.title`, MAX_TEXT) }; }
  if (kind === 'image') { keys(input, [...COMMON, 'kind', 'url', 'fileName'], path); const url = str(input.url, `${path}.url`, MAX_IMAGE); if (!raster(url)) bad(`${path}.url must be an embedded PNG, JPEG, or WebP.`); return { ...common, kind, url, fileName: optStr(input.fileName, `${path}.fileName`, MAX_SHORT) }; }
  if (kind === 'stroke' || kind === 'highlight') {
    keys(input, [...COMMON, ...STYLE, 'kind', 'points', 'inkStyle', 'inkScale'], path);
    if (!Array.isArray(input.points) || input.points.length > MAX_POINTS) bad(`${path}.points must be bounded.`);
    const points = input.points.map((point, index) => { const item = obj(point, `${path}.points[${index}] must be an object.`); keys(item, ['x', 'y', 'pressure'], `${path}.points[${index}]`); const pressure = fraction(item.pressure, `${path}.points[${index}].pressure`); return { x: num(item.x, `${path}.points[${index}].x`), y: num(item.y, `${path}.points[${index}].y`), ...(pressure === undefined ? {} : { pressure }) }; });
    const style = parseStyle(input, path); if (style.lineStyle === 'dashed') bad(`${path}.lineStyle is not renderable on ink.`);
    const inkScale = input.inkScale === undefined ? undefined : num(input.inkScale, `${path}.inkScale`);
    if (inkScale !== undefined && (inkScale < 0.01 || inkScale > 100)) bad(`${path}.inkScale must be within [0.01, 100].`);
    return { ...common, kind, ...style, points, inkStyle: optOne(input.inkStyle, new Set(['raw', 'smoothed']), `${path}.inkStyle`) as OxideStroke['inkStyle'], ...(inkScale === undefined ? {} : { inkScale }) };
  }
  if (kind === 'connector') {
    keys(input, [...COMMON, ...STYLE, 'kind', 'x1', 'y1', 'x2', 'y2', 'startId', 'endId', 'startAnchor', 'endAnchor', 'connStyle', 'bend', 'legacyGeometry', 'orthogonalVariant', 'orthogonalWaypoints', 'startDecoration', 'endDecoration', 'label', 'labelOffset'], path);
    return { ...common, kind, ...parseStyle(input, path), x1: num(input.x1, `${path}.x1`), y1: num(input.y1, `${path}.y1`), x2: num(input.x2, `${path}.x2`), y2: num(input.y2, `${path}.y2`), startId: id(input.startId, `${path}.startId`), endId: id(input.endId, `${path}.endId`), startAnchor: anchor(input.startAnchor, `${path}.startAnchor`), endAnchor: anchor(input.endAnchor, `${path}.endAnchor`), connStyle: optOne(input.connStyle, new Set(['straight', 'curved', 'elbow']), `${path}.connStyle`) as OxideConnector['connStyle'], bend: optNum(input.bend, `${path}.bend`), legacyGeometry: bool(input.legacyGeometry, `${path}.legacyGeometry`), orthogonalVariant: optOne(input.orthogonalVariant, new Set(['elbow', 'reverse', 'u', 'zigzag']), `${path}.orthogonalVariant`) as OxideConnector['orthogonalVariant'], orthogonalWaypoints: waypoints(input.orthogonalWaypoints, `${path}.orthogonalWaypoints`), startDecoration: optOne(input.startDecoration, new Set(['none', 'arrow', 'triangle', 'circle', 'diamond']), `${path}.startDecoration`) as OxideConnector['startDecoration'], endDecoration: optOne(input.endDecoration, new Set(['none', 'arrow', 'triangle', 'circle', 'diamond']), `${path}.endDecoration`) as OxideConnector['endDecoration'], label: optStr(input.label, `${path}.label`, MAX_TEXT), labelOffset: fraction(input.labelOffset, `${path}.labelOffset`) };
  }
  return bad(`${path}.kind is not supported.`);
}

function parseCommon(input: Record<string, unknown>, path: string): Common {
  return { id: requiredId(input.id, `${path}.id`), x: num(input.x, `${path}.x`), y: num(input.y, `${path}.y`), w: num(input.w, `${path}.w`), h: num(input.h, `${path}.h`), rotation: optNum(input.rotation, `${path}.rotation`), locked: bool(input.locked, `${path}.locked`), groupId: optStr(input.groupId, `${path}.groupId`, MAX_SHORT), parentId: id(input.parentId, `${path}.parentId`) };
}
function parseStyle(input: Record<string, unknown>, path: string): Style { const width = optNum(input.width, `${path}.width`); if (width !== undefined && (width <= 0 || width > 512)) bad(`${path}.width is invalid.`); const stroke = css(input.stroke, `${path}.stroke`); return { color: stroke ?? color(input.color, `${path}.color`), fill: css(input.fill, `${path}.fill`), stroke, textColor: css(input.textColor, `${path}.textColor`), width, lineStyle: optOne(input.lineStyle, new Set(['solid', 'dashed']), `${path}.lineStyle`) as Style['lineStyle'] }; }
function content(input: Record<string, unknown>, path: string) { return { text: optStr(input.text, `${path}.text`, MAX_TEXT), html: html(input.html, `${path}.html`), fontSize: fontSize(input.fontSize, `${path}.fontSize`), fontFamily: font(input.fontFamily, `${path}.fontFamily`), textAlign: align(input.textAlign, `${path}.textAlign`) }; }

function obj(value: unknown, message: string): Record<string, unknown> { if (typeof value !== 'object' || value === null || Array.isArray(value)) bad(message); return value as Record<string, unknown>; }
function keys(value: Record<string, unknown>, allowed: readonly string[], path: string) { const set = new Set(allowed); for (const key of Object.keys(value)) if (!set.has(key)) bad(`${path}.${key} is not allowed.`); }
function bad(message: string): never { throw new OxideSnapshotValidationError([message]); }
function num(value: unknown, path: string): number { if (typeof value !== 'number' || !Number.isFinite(value) || Math.abs(value) > CANVAS_LIMITS.coordinate) bad(`${path} must be a bounded finite number.`); return value; }
function optNum(value: unknown, path: string) { return value === undefined ? undefined : num(value, path); }
function str(value: unknown, path: string, length: number): string { if (typeof value !== 'string' || value.length > length) bad(`${path} must be a bounded string.`); return value; }
function optStr(value: unknown, path: string, length: number) { return value === undefined ? undefined : str(value, path, length); }
function requiredId(value: unknown, path: string) { const result = str(value, path, MAX_SHORT); if (!result.trim()) bad(`${path} cannot be empty.`); return result; }
function id(value: unknown, path: string) { const result = optStr(value, path, MAX_SHORT); if (result !== undefined && !result.trim()) bad(`${path} cannot be empty.`); return result; }
function bool(value: unknown, path: string) { if (value === undefined) return undefined; if (typeof value !== 'boolean') bad(`${path} must be a boolean.`); return value; }
function one(value: unknown, allowed: Set<string>, path: string): string { if (typeof value !== 'string' || !allowed.has(value)) bad(`${path} is invalid.`); return value; }
function optOne(value: unknown, allowed: Set<string>, path: string) { return value === undefined ? undefined : one(value, allowed, path); }
function color(value: unknown, path: string) { if (value === undefined) return undefined; const result = str(value, path, 64); return COLORS.has(result) ? result : validateCanvasCssColor(result); }
function css(value: unknown, path: string) { return value === undefined ? undefined : validateCanvasCssColor(str(value, path, 64)); }
function fontSize(value: unknown, path: string) { const result = optNum(value, path); if (result !== undefined && (result < 1 || result > 512)) bad(`${path} is invalid.`); return result; }
function font(value: unknown, path: string) { if (value === undefined) return undefined; const result = str(value, path, 120); if (/[{};<>\\\u0000-\u001f\u007f]/.test(result) || /url\(|\/\*/i.test(result)) bad(`${path} is unsafe.`); return result; }
function align(value: unknown, path: string) { return optOne(value, new Set(['left', 'center', 'right']), path) as 'left' | 'center' | 'right' | undefined; }
function anchor(value: unknown, path: string): Readonly<{ x: number; y: number }> | undefined { if (value === undefined) return undefined; const result = obj(value, `${path} must be an object.`); keys(result, ['x', 'y'], path); const x = num(result.x, `${path}.x`), y = num(result.y, `${path}.y`); if (Math.abs(x) > 1 || Math.abs(y) > 1) bad(`${path} must use normalized local coordinates.`); return { x, y }; }
function waypoints(value: unknown, path: string): OxideConnector['orthogonalWaypoints'] { if (value === undefined) return undefined; if (!Array.isArray(value) || value.length > MAX_POINTS) bad(`${path} must be bounded.`); return value.map((point, index) => { const item = obj(point, `${path}[${index}] must be an object.`); keys(item, ['x', 'y'], `${path}[${index}]`); return { x: num(item.x, `${path}[${index}].x`), y: num(item.y, `${path}[${index}].y`) }; }); }
function fraction(value: unknown, path: string) { if (value === undefined) return undefined; const result = num(value, path); if (result < 0 || result > 1) bad(`${path} must be within [0, 1].`); return result; }
function noteBlocks(value: unknown, path: string): readonly OxideNoteBlock[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value) || value.length > MAX_NOTE_BLOCKS) bad(`${path} must contain at most ${MAX_NOTE_BLOCKS} blocks.`);
  return value.map((raw, index) => noteBlock(raw, `${path}[${index}]`));
}
function noteBlock(value: unknown, path: string): OxideNoteBlock {
  const block = obj(value, `${path} must be an object.`);
  keys(block, ['type', 'text', 'html', 'checked', 'indent', 'rows', 'cols'], path);
  const type = one(block.type, new Set(['paragraph', 'heading', 'todo', 'quote', 'code', 'bullet', 'numbered', 'callout', 'table', 'database', 'image', 'file', 'embed', 'bookmark', 'divider']), `${path}.type`) as OxideNoteBlockType;
  const checked = bool(block.checked, `${path}.checked`);
  const indent = block.indent === undefined ? undefined : integer(block.indent, `${path}.indent`, 0, 8);
  const rows = noteRows(block.rows, `${path}.rows`);
  const cols = noteColumns(block.cols, `${path}.cols`);
  if ((type === 'table' || type === 'database') && rows === undefined) bad(`${path}.${type} requires rows.`);
  if (type === 'database' && cols === undefined) bad(`${path}.database requires cols.`);
  if (type !== 'todo' && checked !== undefined) bad(`${path}.checked is only valid on todo blocks.`);
  if (type !== 'table' && type !== 'database' && (rows !== undefined || cols !== undefined)) bad(`${path}.rows/cols are only valid on table or database blocks.`);
  return { type, text: optStr(block.text, `${path}.text`, MAX_TEXT), html: html(block.html, `${path}.html`), checked, indent, rows, cols };
}
function noteRows(value: unknown, path: string): readonly (readonly (string | boolean)[])[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value) || value.length > MAX_TABLE_ROWS) bad(`${path} must contain at most ${MAX_TABLE_ROWS} rows.`);
  return value.map((row, rowIndex) => {
    if (!Array.isArray(row) || row.length > MAX_TABLE_COLUMNS) bad(`${path}[${rowIndex}] must contain at most ${MAX_TABLE_COLUMNS} cells.`);
    return row.map((cell, columnIndex) => {
      if (typeof cell !== 'string' && typeof cell !== 'boolean') bad(`${path}[${rowIndex}][${columnIndex}] must be text or boolean.`);
      if (typeof cell === 'string' && cell.length > MAX_TEXT) bad(`${path}[${rowIndex}][${columnIndex}] is too long.`);
      return cell;
    });
  });
}
function noteColumns(value: unknown, path: string): readonly Readonly<{ name: string; type: 'text' | 'checkbox' }>[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value) || value.length > MAX_TABLE_COLUMNS) bad(`${path} must contain at most ${MAX_TABLE_COLUMNS} columns.`);
  return value.map((raw, index) => { const column = obj(raw, `${path}[${index}] must be an object.`); keys(column, ['name', 'type'], `${path}[${index}]`); return { name: str(column.name, `${path}[${index}].name`, MAX_SHORT), type: one(column.type, new Set(['text', 'checkbox']), `${path}[${index}].type`) as 'text' | 'checkbox' }; });
}
function integer(value: unknown, path: string, min: number, max: number): number { const result = num(value, path); if (!Number.isInteger(result) || result < min || result > max) bad(`${path} must be an integer within supported limits.`); return result; }
function html(value: unknown, path: string) { if (value === undefined) return undefined; const result = str(value, path, CANVAS_LIMITS.maxHtmlLength); try { if (sanitizeCanvasHtml(result) !== result) bad(`${path} must be safe canonical canvas HTML.`); } catch (error) { if (error instanceof OxideSnapshotValidationError) throw error; bad(`${path} is unsafe.`); } return result; }
function raster(value: string) { const comma = value.indexOf(','); return comma > 0 && value.length <= MAX_IMAGE && /^data:image\/(png|jpeg|webp);base64$/i.test(value.slice(0, comma)) && /^[A-Za-z0-9+/]+={0,2}$/.test(value.slice(comma + 1)); }
function ref(value: string | undefined, owner: string, ids: Set<string>, name: string) { if (value !== undefined && (value === owner || !ids.has(value))) bad(`Element ${owner} has an invalid ${name} reference.`); }

/**
 * Convert a canvas-v1 *copy* into the native format.  Parsing canvas-v1 with
 * chois-canvas is non-negotiable: it is the existing data contract.  We then
 * reject features Oxide cannot faithfully display instead of approximating
 * them (notably stars, hexagons, and advanced elbow routes).
 */
export function migrateCanvasV1(input: unknown): { snapshot: OxideSnapshot; warnings: string[] } {
  let legacy: ReturnType<typeof parseCanvasSnapshot>;
  try { legacy = parseCanvasSnapshot(input); }
  catch (error) { throw new OxideMigrationError([error instanceof Error ? error.message : 'Invalid canvas-v1 snapshot.']); }
  const raw = obj(input, 'Legacy snapshot must be an object.');
  const rawShapes = Array.isArray(raw.shapes) ? raw.shapes : [];
  const issues: string[] = [];
  const elements: OxideElement[] = [];
  for (let index = 0; index < legacy.shapes.length; index += 1) {
    const shape = legacy.shapes[index];
    const source = rawShapes[index];
    const prefix = `Shape ${shape.id}`;
    if (isObject(source)) {
      const unknown = Object.keys(source).filter(key => !LEGACY_FIELDS.has(key));
      if (unknown.length) { issues.push(`${prefix}: unsupported stored fields (${unknown.join(', ')}) require legacy fallback.`); continue; }
      const dropped = shape.type === 'card' && shape.category?.toLowerCase() === 'diagram' ? legacyDroppedFields('diagram', source) : legacyDroppedFields(shape.type, source);
      if (dropped.length) { issues.push(`${prefix}: unsupported ${dropped.join(', ')} data requires legacy fallback.`); continue; }
    }
    // The legacy parser sanitises HTML. Refuse to relabel a sanitised hostile
    // payload as a trusted native snapshot; the untouched legacy row remains
    // the only fallback source.
    if (isObject(source) && typeof source.html === 'string' && !safeHtml(source.html)) {
      issues.push(`${prefix}: rich HTML requires legacy fallback.`); continue;
    }
    if (shape.rotation !== undefined && !ROTATABLE_LEGACY_TYPES.has(shape.type)) {
      issues.push(`${prefix}: rotated ${shape.type} needs legacy fallback.`); continue;
    }
    if (shape.type === 'arrow' && shape.strokeStyle === 'dotted') {
      issues.push(`${prefix}: dotted connector style needs legacy fallback.`); continue;
    }
    const common = fromCommon(shape);
    switch (shape.type) {
      case 'rect': case 'ellipse': case 'triangle': case 'diamond': case 'hexagon': case 'star':
        elements.push({ ...common, kind: 'shape', shape: shape.type, ...fromStyle(shape), ...fromContent(shape) }); break;
      case 'frame':
        elements.push({ ...common, kind: 'frame', ...fromStyle(shape), title: shape.text }); break;
      case 'note': case 'card':
        if (shape.type === 'card' && shape.category?.toLowerCase() === 'diagram') { elements.push({ ...common, kind: 'mermaid', source: shape.text ?? '', color: legacyPaint(shape, 'stroke'), fill: legacyPaint(shape, 'fill'), textColor: legacyPaint(shape, 'text'), cardStyle: shape.cardStyle }); break; }
        elements.push({ ...common, kind: 'note', noteKind: shape.type, text: shape.text, html: shape.html, category: shape.category, cardStyle: shape.cardStyle, color: legacyPaint(shape, 'stroke'), fill: legacyPaint(shape, 'fill'), textColor: legacyPaint(shape, 'text'), fontSize: shape.fontSize, fontFamily: legacyFont(shape.fontFamily, shape.customFontFamily), textAlign: shape.textAlign }); break;
      case 'text':
        elements.push({ ...common, kind: 'text', text: shape.text ?? '', size: shape.fontSize, color: legacyPaint(shape, 'text'), fontFamily: legacyFont(shape.fontFamily, shape.customFontFamily), textAlign: shape.textAlign }); break;
      case 'image':
        if (!shape.src || !raster(shape.src)) issues.push(`${prefix}: only embedded PNG, JPEG, or WebP images can be imported.`);
        else elements.push({ ...common, kind: 'image', url: shape.src, fileName: shape.fileName });
        break;
      case 'draw':
        elements.push({ ...common, kind: shape.drawMode === 'highlighter' ? 'highlight' : 'stroke', ...fromStyle(shape), points: shape.points.map(([x, y]) => ({ x, y })), inkStyle: shape.inkStyle ?? 'smoothed' }); break;
      case 'arrow':
        {
          const connector = legacyConnectorExtras(source, prefix, issues);
          if (connector) elements.push({ ...common, kind: 'connector', ...fromStyle(shape), x1: shape.x, y1: shape.y, x2: shape.x + shape.w, y2: shape.y + shape.h, startId: shape.fromId, endId: shape.toId, connStyle: shape.routing === 'orthogonal' ? 'elbow' : shape.routing, bend: shape.bend, legacyGeometry: true, orthogonalVariant: shape.orthogonalVariant, orthogonalWaypoints: shape.orthogonalWaypoints, startDecoration: connector.startDecoration ?? fromCap(shape.arrowStart ?? 'none'), endDecoration: connector.endDecoration ?? (shape.arrowEnd === undefined ? legacyArrowHead(source) : fromCap(shape.arrowEnd)), startAnchor: connector.startAnchor, endAnchor: connector.endAnchor, labelOffset: connector.labelOffset });
          break;
        }
      default: issues.push(`${prefix}: unsupported shape requires legacy fallback.`);
    }
  }
  if (issues.length) throw new OxideMigrationError(issues);
  try {
    // Both renderers use world-top-left camera coordinates: screen =
    // (world - camera) * zoom.  `z` therefore maps directly to `zoom`; no
    // origin flip, viewport offset, or inverse transform belongs here.
    return { snapshot: parseOxideSnapshot({ version: OXIDE_SNAPSHOT_VERSION, elements, camera: { x: legacy.camera.x, y: legacy.camera.y, zoom: legacy.camera.z } }), warnings: [] };
  } catch (error) {
    throw new OxideMigrationError([error instanceof Error ? error.message : 'Migration produced an invalid Oxide snapshot.']);
  }
}

function isObject(value: unknown): value is Record<string, unknown> { return typeof value === 'object' && value !== null && !Array.isArray(value); }
function safeHtml(value: string): boolean { try { return sanitizeCanvasHtml(value) === value; } catch { return false; } }
const ROTATABLE_LEGACY_TYPES = new Set(['note', 'card', 'image', 'frame', 'rect', 'ellipse', 'triangle', 'diamond', 'hexagon', 'star']);
function fromCommon(shape: { id: string; x: number; y: number; w: number; h: number; rotation?: number; locked?: boolean; groupId?: string; parentId?: string }): Common { return { id: shape.id, x: shape.x, y: shape.y, w: shape.w, h: shape.h, rotation: shape.rotation === undefined ? undefined : shape.rotation * 180 / Math.PI, locked: shape.locked, groupId: shape.groupId, parentId: shape.parentId }; }
function fromStyle(shape: { color?: string; fillColor?: string; strokeColor?: string; textColor?: string; strokeWidth?: number; strokeStyle?: 'solid' | 'dashed' | 'dotted' }): Style { return { color: legacyPaint(shape, 'stroke'), fill: legacyPaint(shape, 'fill'), stroke: legacyPaint(shape, 'stroke'), textColor: legacyPaint(shape, 'text'), width: shape.strokeWidth, lineStyle: shape.strokeStyle }; }
function fromContent(shape: { text?: string; html?: string; fontSize?: number; fontFamily?: string; customFontFamily?: string; textAlign?: 'left' | 'center' | 'right' }) { return { text: shape.text, html: shape.html, fontSize: shape.fontSize, fontFamily: legacyFont(shape.fontFamily, shape.customFontFamily), textAlign: shape.textAlign }; }
function legacyFont(fontFamily?: string, customFontFamily?: string) { return fontFamily === 'custom' ? customFontFamily : fontFamily; }
function legacyPaint(shape: { color?: string; fillColor?: string; strokeColor?: string; textColor?: string }, target: 'fill' | 'stroke' | 'text') {
  const palette = shape.color && shape.color in CANVAS_COLORS ? CANVAS_COLORS[shape.color as keyof typeof CANVAS_COLORS] : CANVAS_COLORS.blue;
  return target === 'fill' ? shape.fillColor ?? palette.bg : target === 'stroke' ? shape.strokeColor ?? palette.border : shape.textColor ?? palette.text;
}
function fromCap(cap: 'none' | 'arrow' | 'dot'): 'none' | 'arrow' | 'circle' { return cap === 'dot' ? 'circle' : cap; }

// parseCanvasSnapshot intentionally tolerates future fields for its own
// backwards compatibility.  A native import cannot do that: otherwise it
// would silently discard a newly-added legacy feature during migration.
const LEGACY_FIELDS = new Set([
  'id', 'type', 'x', 'y', 'w', 'h', 'rotation', 'locked', 'groupId', 'parentId',
  'html', 'text', 'color', 'src', 'fileName', 'category', 'cardStyle', 'fontSize',
  'fontFamily', 'customFontFamily', 'textAlign', 'manualSize', 'fillColor',
  'strokeColor', 'textColor', 'strokeStyle', 'strokeWidth', 'points', 'drawMode',
  'inkStyle', 'fromId', 'toId', 'bend', 'routing', 'orthogonalVariant',
  'orthogonalWaypoints', 'arrowStart', 'arrowEnd', 'arrowHead', 'startAnchor', 'endAnchor', 'labelOffset', 'startDecoration', 'endDecoration',
]);
function legacyDroppedFields(type: string, source: Record<string, unknown>): string[] {
  const drops = (fields: readonly string[]) => fields.filter(field => source[field] !== undefined);
  // These fields change legacy editing/rendering semantics and have no native
  // counterpart. false still counts: it is a persisted choice, not absence.
  const manual = drops(['manualSize']);
  if (type === 'diagram') return [...manual, ...drops(['html', 'src', 'fileName', 'strokeStyle', 'strokeWidth', 'fontSize', 'fontFamily', 'customFontFamily', 'textAlign'])];
  if (type === 'note' || type === 'card') return [...manual, ...drops(['src', 'fileName', 'category', 'cardStyle', 'strokeStyle', 'strokeWidth', 'fontSize', 'fontFamily', 'customFontFamily', 'textAlign'])];
  if (type === 'rect' || type === 'ellipse' || type === 'triangle' || type === 'diamond' || type === 'hexagon' || type === 'star') return [...manual, ...drops(['src', 'fileName', 'category', 'cardStyle', 'html', 'fontFamily', 'customFontFamily', 'textAlign', 'strokeStyle'])];
  if (type === 'frame') return [...manual, ...drops(['html', 'src', 'fileName', 'category', 'cardStyle', 'color', 'fontSize', 'fontFamily', 'customFontFamily', 'textAlign', 'fillColor', 'strokeColor', 'textColor', 'strokeStyle', 'strokeWidth'])];
  if (type === 'text') return [...manual, ...drops(['html', 'src', 'fileName', 'category', 'cardStyle', 'fontFamily', 'customFontFamily', 'textAlign', 'fillColor', 'strokeColor', 'strokeStyle', 'strokeWidth'])];
  if (type === 'image') return [...manual, ...drops(['html', 'text', 'color', 'category', 'cardStyle', 'fontSize', 'fontFamily', 'customFontFamily', 'textAlign', 'fillColor', 'strokeColor', 'textColor', 'strokeStyle', 'strokeWidth'])];
  if (type === 'draw') return [...manual, ...drops(['html', 'text', 'src', 'fileName', 'category', 'cardStyle', 'fontSize', 'fontFamily', 'customFontFamily', 'textAlign', 'fillColor', 'textColor', 'strokeStyle'])];
  if (type === 'arrow') return [...manual, ...drops(['html', 'text', 'src', 'fileName', 'category', 'cardStyle', 'fontSize', 'fontFamily', 'customFontFamily', 'textAlign', 'fillColor', 'textColor'])];
  return manual;
}
function legacyConnectorExtras(raw: unknown, prefix: string, issues: string[]): Pick<OxideConnector, 'startAnchor' | 'endAnchor' | 'labelOffset' | 'startDecoration' | 'endDecoration'> | null {
  if (!isObject(raw)) return {};
  try {
    return {
      startAnchor: anchor(raw.startAnchor, `${prefix}.startAnchor`),
      endAnchor: anchor(raw.endAnchor, `${prefix}.endAnchor`),
      labelOffset: fraction(raw.labelOffset, `${prefix}.labelOffset`),
      startDecoration: legacyDecoration(raw.startDecoration, `${prefix}.startDecoration`),
      endDecoration: legacyDecoration(raw.endDecoration, `${prefix}.endDecoration`),
    };
  } catch (error) {
    issues.push(error instanceof Error ? error.message : `${prefix}: connector data is invalid.`);
    return null;
  }
}
function legacyDecoration(value: unknown, path: string): OxideConnector['startDecoration'] {
  return value === undefined ? undefined : one(value, new Set(['none', 'arrow', 'triangle', 'circle', 'diamond']), path) as OxideConnector['startDecoration'];
}
function legacyArrowHead(raw: unknown): 'none' | 'arrow' | 'triangle' {
  if (!isObject(raw) || raw.arrowHead === undefined) return 'arrow';
  if (raw.arrowHead === 'none') return 'none';
  if (raw.arrowHead === 'filled') return 'triangle';
  if (raw.arrowHead === 'open') return 'arrow';
  throw new OxideMigrationError(['Legacy arrowHead is invalid and requires legacy fallback.']);
}
