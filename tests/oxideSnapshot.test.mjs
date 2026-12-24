import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  OxideMigrationError,
  OxideSnapshotValidationError,
  emptyOxideSnapshot,
  migrateCanvasV1,
  parseOxideSnapshot,
} from '../src/canvas/oxideSnapshot.ts';

const png = 'data:image/png;base64,AAAA';
const camera = { x: -240.5, y: 91.25, z: 1.75 };
const base = (type, id, extra = {}) => ({ id, type, x: 10, y: 20, w: 120, h: 80, ...extra });

describe('Oxide hosted snapshot boundary', () => {
  it('creates a native empty board', () => {
    assert.deepEqual(emptyOxideSnapshot(), { version: 'oxide-canvas-v1', elements: [], camera: { x: 0, y: 0, zoom: 1 } });
  });

  it('accepts a bounded native board and preserves IDs, order, references, and local image bytes', () => {
    const snapshot = parseOxideSnapshot({
      version: 'oxide-canvas-v1',
      camera: { x: -12, y: 4, zoom: 1.5 },
      elements: [
        { id: 'a', kind: 'shape', shape: 'diamond', x: 1, y: 2, w: 3, h: 4, rotation: 15, groupId: 'g', color: '#123456' },
        { id: 'b', kind: 'note', noteKind: 'note', x: 4, y: 5, w: 100, h: 100, text: 'local note', html: '<p>local note</p>', blocks: [
          { type: 'paragraph', text: 'first paragraph', html: '<p>first paragraph</p>', indent: 0 },
          { type: 'bullet', text: 'second item', html: '<ul><li>second item</li></ul>', indent: 1 },
          { type: 'todo', text: 'done', checked: true, indent: 0 },
          { type: 'database', rows: [['task', true]], cols: [{ name: 'Title', type: 'text' }, { name: 'Done', type: 'checkbox' }] },
        ] },
        { id: 'c', kind: 'image', x: 0, y: 0, w: 10, h: 10, url: png },
        { id: 'd', kind: 'connector', x: 0, y: 0, w: 0, h: 0, x1: 2, y1: 3, x2: 5, y2: 6, startId: 'a', endId: 'b', startAnchor: { x: -.5, y: 0 }, endAnchor: { x: .5, y: .1 }, labelOffset: .35, connStyle: 'elbow', startDecoration: 'circle', endDecoration: 'triangle' },
      ],
    });
    assert.deepEqual(snapshot.elements.map(element => element.id), ['a', 'b', 'c', 'd']);
    assert.equal(snapshot.elements[3].startId, 'a');
    assert.deepEqual(snapshot.elements[1].kind === 'note' ? snapshot.elements[1].blocks?.map(block => block.type) : [], ['paragraph', 'bullet', 'todo', 'database']);
    assert.deepEqual(snapshot.elements[1].kind === 'note' ? snapshot.elements[1].blocks?.[3].cols : [], [{ name: 'Title', type: 'text' }, { name: 'Done', type: 'checkbox' }]);
    assert.deepEqual(snapshot.elements[3].startAnchor, { x: -.5, y: 0 });
    assert.equal(snapshot.elements[3].labelOffset, .35);
    assert.equal(snapshot.elements[2].url, png);
  });

  it('rejects unsafe fields, hostile HTML, unsafe image URLs, and malformed references', () => {
    const valid = { version: 'oxide-canvas-v1', camera: { x: 0, y: 0, zoom: 1 }, elements: [{ id: 'a', kind: 'note', noteKind: 'note', x: 0, y: 0, w: 1, h: 1, text: 'x' }] };
    assert.throws(() => parseOxideSnapshot({ ...valid, surprise: true }), OxideSnapshotValidationError);
    assert.throws(() => parseOxideSnapshot({ ...valid, elements: [{ ...valid.elements[0], html: '<img src=x onerror=alert(1)>' }] }), OxideSnapshotValidationError);
    assert.throws(() => parseOxideSnapshot({ ...valid, elements: [{ ...valid.elements[0], kind: 'image', url: 'https://example.test/a.png' }] }), OxideSnapshotValidationError);
    assert.throws(() => parseOxideSnapshot({ ...valid, elements: [{ ...valid.elements[0], kind: 'image', url: 'data:image/svg+xml;base64,PHN2Zz4=' }] }), OxideSnapshotValidationError);
    assert.throws(() => parseOxideSnapshot({ ...valid, elements: [{ ...valid.elements[0], id: '   ' }] }), OxideSnapshotValidationError);
    assert.throws(() => parseOxideSnapshot({ ...valid, elements: [{ ...valid.elements[0], locked: 'yes' }] }), OxideSnapshotValidationError);
    assert.throws(() => parseOxideSnapshot({ ...valid, elements: [{ ...valid.elements[0], parentId: 'missing' }] }), OxideSnapshotValidationError);
    assert.throws(() => parseOxideSnapshot({ ...valid, elements: [{ id: 'line', kind: 'connector', x: 0, y: 0, w: 1, h: 1, x1: 0, y1: 0, x2: 1, y2: 1, startAnchor: { x: 2, y: 0 } }] }), OxideSnapshotValidationError);
    assert.throws(() => parseOxideSnapshot({ ...valid, elements: [{ ...valid.elements[0], blocks: [{ type: 'paragraph', text: 'x', checked: true }] }] }), OxideSnapshotValidationError);
    assert.throws(() => parseOxideSnapshot({ ...valid, elements: [{ ...valid.elements[0], blocks: [{ type: 'paragraph', text: 'x', href: 'https://unsafe.example' }] }] }), OxideSnapshotValidationError);
  });

  it('accepts a >2 MB embedded raster for guest/file import; server storage applies its separate D1 cap', () => {
    const dataUrl = `data:image/png;base64,${'A'.repeat(2_100_000)}`;
    const parsed = parseOxideSnapshot({
      version: 'oxide-canvas-v1', camera: { x: 0, y: 0, zoom: 1 },
      elements: [{ id: 'guest-image', kind: 'image', x: 0, y: 0, w: 1, h: 1, url: dataUrl }],
    });
    assert.equal(parsed.elements[0].kind, 'image');
    assert.equal(parsed.elements[0].kind === 'image' ? parsed.elements[0].url.length : 0, dataUrl.length);
  });
});

describe('canvas-v1 migration', () => {
  it('keeps representative geometry, order, camera coordinates, notes, ink, images and connector direction', () => {
    const source = {
      version: 'canvas-v1', camera,
      shapes: [
        base('note', 'note-1', { html: '<p>first note</p>', text: 'first note', color: 'yellow', rotation: .2, groupId: 'g1' }),
        base('rect', 'rect-1', { x: 400, y: -10, fillColor: '#abc', strokeColor: '#112233', text: 'rectangle', rotation: .5, groupId: 'g1', strokeWidth: 4 }),
        base('image', 'image-1', { x: 44, y: 55, src: png, fileName: 'diagram.png' }),
        base('draw', 'draw-1', { x: 100, y: 200, w: 0, h: 0, points: [[501, 302], [703, 505]], color: 'blue', strokeWidth: 6, drawMode: 'highlighter', inkStyle: 'raw' }),
        base('arrow', 'arrow-1', { x: 130, y: 60, w: 250, h: -20, fromId: 'note-1', toId: 'rect-1', routing: 'orthogonal', orthogonalVariant: 'elbow', arrowStart: 'dot', arrowEnd: 'arrow', startAnchor: { x: -.5, y: 0 }, endAnchor: { x: .5, y: 0 }, labelOffset: .35, color: 'ink', strokeWidth: 4 }),
      ],
    };
    const { snapshot, warnings } = migrateCanvasV1(source);
    assert.deepEqual(warnings, []);
    assert.deepEqual(snapshot.camera, { x: camera.x, y: camera.y, zoom: camera.z });
    assert.deepEqual(snapshot.elements.map(element => element.id), ['note-1', 'rect-1', 'image-1', 'draw-1', 'arrow-1']);
    const [note, rect, image, draw, connector] = snapshot.elements;
    assert.equal(note.kind, 'note'); assert.equal(note.rotation, .2 * 180 / Math.PI); assert.equal(note.html, '<p>first note</p>');
    assert.equal(rect.kind, 'shape'); assert.equal(rect.shape, 'rect'); assert.equal(rect.fill, '#abc'); assert.equal(rect.color, '#112233'); assert.equal(rect.stroke, '#112233');
    assert.equal(image.kind, 'image'); assert.equal(image.url, png);
    assert.deepEqual(draw.kind === 'highlight' ? draw.points : [], [{ x: 501, y: 302 }, { x: 703, y: 505 }], 'draw points are already world coordinates, not offsets from x/y');
    assert.equal(draw.inkStyle, 'raw');
    assert.equal(connector.kind, 'connector'); assert.deepEqual([connector.x1, connector.y1, connector.x2, connector.y2], [130, 60, 380, 40]);
    assert.deepEqual([connector.startId, connector.endId, connector.startDecoration, connector.endDecoration, connector.connStyle], ['note-1', 'rect-1', 'circle', 'arrow', 'elbow']);
    assert.deepEqual(connector.startAnchor, { x: -.5, y: 0 }); assert.equal(connector.labelOffset, .35);
  });

  it('requires legacy fallback for unsupported visual or route variants, instead of changing their appearance', () => {
    const unsupported = shape => ({ version: 'canvas-v1', camera: { x: 0, y: 0, z: 1 }, shapes: [shape] });
    assert.throws(() => migrateCanvasV1(unsupported(base('draw', 'child', { parentId: 'missing', points: [[1, 1]], inkStyle: 'raw' }))), OxideMigrationError);
    assert.throws(() => migrateCanvasV1(unsupported(base('rect', 'dashed', { strokeStyle: 'dashed' }))), OxideMigrationError);
    assert.throws(() => migrateCanvasV1(unsupported(base('note', 'formatted', { fontFamily: 'serif' }))), OxideMigrationError);
    assert.throws(() => migrateCanvasV1(unsupported(base('text', 'turned', { text: 'cannot rotate here', rotation: Math.PI / 2 }))), OxideMigrationError);
    assert.throws(() => migrateCanvasV1(unsupported(base('draw', 'turned-ink', { points: [[1, 1]], inkStyle: 'raw', rotation: Math.PI / 2 }))), OxideMigrationError);
    assert.throws(() => migrateCanvasV1(unsupported(base('text', 't', { text: 'x', html: '<p>x</p>' }))), OxideMigrationError);
    assert.throws(() => migrateCanvasV1(unsupported({ ...base('rect', 'r'), futureFeature: 'must not vanish' })), OxideMigrationError);
  });

  it('preserves classic shapes, locking, parents, smooth ink, routes, and editable Mermaid', () => {
    const source = { version: 'canvas-v1', camera: { x: 0, y: 0, z: 1 }, shapes: [
      base('frame', 'frame'), base('hexagon', 'hex', { locked: true, parentId: 'frame' }), base('star', 'star'),
      base('draw', 'ink', { points: [[1, 2], [3, 4]] }),
      base('arrow', 'route', { routing: 'orthogonal', orthogonalVariant: 'zigzag', orthogonalWaypoints: [{ x: 12, y: 13 }] }),
      base('arrow', 'curve', { routing: 'curved', bend: 75 }),
      base('card', 'diagram', { category: 'diagram', cardStyle: 'solid', color: 'blue', text: 'graph TD; A-->B' }),
    ] };
    const elements = migrateCanvasV1(source).snapshot.elements;
    assert.equal(elements[1].shape, 'hexagon'); assert.equal(elements[1].locked, true); assert.equal(elements[1].parentId, 'frame');
    assert.equal(elements[2].shape, 'star'); assert.equal(elements[3].inkStyle, 'smoothed');
    assert.equal(elements[4].orthogonalVariant, 'zigzag'); assert.deepEqual(elements[4].orthogonalWaypoints, [{ x: 12, y: 13 }]);
    assert.equal(elements[5].bend, 75); assert.equal(elements[6].kind, 'mermaid'); assert.equal(elements[6].source, 'graph TD; A-->B');
    assert.throws(() => parseOxideSnapshot({ version: 'oxide-canvas-v1', camera: { x: 0, y: 0, zoom: 1 }, elements: [{ ...elements[1], parentId: 'star' }, { ...elements[2], parentId: 'hex' }] }), OxideSnapshotValidationError);
  });

  it('marks classic connector geometry and preserves routing defaults, bindings and explicit anchors', () => {
    const source = { version: 'canvas-v1', camera: { x: 0, y: 0, z: 1 }, shapes: [
      base('hexagon', 'hex', { rotation: Math.PI / 3 }), base('star', 'star', { x: 350 }),
      base('arrow', 'bound', { fromId: 'hex', toId: 'star', startAnchor: { x: .5, y: 0 }, endAnchor: { x: -.5, y: 0 } }),
      base('arrow', 'unbound', { bend: 40 }),
    ] };
    const snapshot = migrateCanvasV1(source).snapshot;
    assert.ok(Math.abs(snapshot.elements[0].rotation - 60) < 1e-10);
    const bound = snapshot.elements[2];
    assert.equal(bound.legacyGeometry, true); assert.equal(bound.connStyle, undefined);
    assert.deepEqual([bound.startId, bound.endId], ['hex', 'star']);
    assert.deepEqual(bound.startAnchor, { x: .5, y: 0 }); assert.deepEqual(bound.endAnchor, { x: -.5, y: 0 });
    assert.equal(snapshot.elements[3].legacyGeometry, true); assert.equal(snapshot.elements[3].bend, 40);
    assert.equal(parseOxideSnapshot(JSON.parse(JSON.stringify(snapshot))).elements[2].legacyGeometry, true);
    assert.equal(parseOxideSnapshot({ ...snapshot, elements: [{ ...bound, legacyGeometry: undefined, startId: undefined, endId: undefined }] }).elements[0].legacyGeometry, undefined);
  });

  it('maps a legacy connector arrowHead while preserving safe endpoint anchors', () => {
    const source = { version: 'canvas-v1', camera: { x: 0, y: 0, z: 1 }, shapes: [
      base('rect', 'one'), base('rect', 'two', { x: 300 }),
      base('arrow', 'line', { fromId: 'one', toId: 'two', arrowHead: 'filled', startAnchor: { x: .5, y: 0 }, endAnchor: { x: -.5, y: 0 }, labelOffset: .6 }),
    ] };
    const line = migrateCanvasV1(source).snapshot.elements[2];
    assert.equal(line.kind, 'connector');
    assert.equal(line.endDecoration, 'triangle');
    assert.deepEqual(line.endAnchor, { x: -.5, y: 0 });
    assert.equal(line.labelOffset, .6);
  });

  it('keeps a left/up legacy arrow direction instead of normalizing its signed geometry', () => {
    const source = { version: 'canvas-v1', camera: { x: 0, y: 0, z: 1 }, shapes: [base('arrow', 'left-up', { x: 220, y: 180, w: -75, h: -55, arrowEnd: 'arrow' })] };
    const line = migrateCanvasV1(source).snapshot.elements[0];
    assert.equal(line.kind, 'connector');
    assert.deepEqual([line.x1, line.y1, line.x2, line.y2], [220, 180, 145, 125]);
  });

  it('converts classic radians to Edgeless degrees without changing world bounds or camera', () => {
    const source = { version: 'canvas-v1', camera: { x: -45, y: 23, z: 1.5 }, shapes: [base('rect', 'quarter-turn', { x: 120, y: -30, w: 200, h: 80, rotation: Math.PI / 2 })] };
    const migrated = migrateCanvasV1(source).snapshot;
    const rectangle = migrated.elements[0];
    assert.equal(rectangle.kind, 'shape');
    assert.equal(rectangle.rotation, 90);
    assert.deepEqual([rectangle.x, rectangle.y, rectangle.w, rectangle.h], [120, -30, 200, 80]);
    assert.deepEqual(migrated.camera, { x: -45, y: 23, zoom: 1.5 });
  });
});

it('round trips the zoom a stroke was drawn at and rejects an unusable one', () => {
  const stroke = {id:'ink',kind:'stroke',x:0,y:0,w:10,h:1,points:[{x:0,y:0,pressure:0.1},{x:10,y:1,pressure:0.9}]};
  const snapshot = inkScale => ({ version:'oxide-canvas-v1', camera:{x:0,y:0,zoom:1}, elements:[{...stroke,inkScale}] });
  assert.equal(parseOxideSnapshot(snapshot(4)).elements[0].inkScale, 4);
  assert.equal('inkScale' in parseOxideSnapshot({ ...snapshot(1), elements:[stroke] }).elements[0], false);
  for (const inkScale of [0, 101, '4', null]) assert.throws(() => parseOxideSnapshot(snapshot(inkScale)), OxideSnapshotValidationError);
});

it('round trips bounded optional ink pressure and rejects invalid pressure', () => {
  const snapshot = { version:'oxide-canvas-v1', camera:{x:0,y:0,zoom:1}, elements:[{id:'ink',kind:'stroke',x:0,y:0,w:10,h:1,points:[{x:0,y:0,pressure:0.1},{x:10,y:1,pressure:0.9}]}] };
  assert.deepEqual(parseOxideSnapshot(JSON.parse(JSON.stringify(snapshot))).elements[0].points, snapshot.elements[0].points);
  for (const pressure of [-0.01, 1.01, '0.5', null]) assert.throws(() => parseOxideSnapshot({...snapshot,elements:[{...snapshot.elements[0],points:[{x:0,y:0,pressure}]}]}), OxideSnapshotValidationError);
});
