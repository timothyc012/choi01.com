import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const renderer = readFileSync(new URL('../public/oxide-editor/edgeless.js', import.meta.url), 'utf8');
const bundle = readFileSync(new URL('../public/oxide-editor/classic-geometry.js', import.meta.url), 'utf8');
function harness() {
  const c = vm.createContext({ window: {}, Math, JSON, Set, Map, Number });
  vm.runInContext(bundle, c);
  vm.runInContext(`let elements=[],selection=[]; let counter=0; const uid=()=>String(++counter); const normalizeEl=e=>e; const elBBox=e=>({x:e.x,y:e.y,w:e.w,h:e.h}); const connEnds=e=>({x1:e.x1,y1:e.y1,x2:e.x2,y2:e.y2});\n${renderer.slice(renderer.indexOf('function offsetEl('), renderer.indexOf('function zoomCanvas('))}`, c);
  return c;
}
test('locked standalone elements survive deletion while parent duplication and deletion include locked children', () => {
  const c=harness();
  vm.runInContext(`elements=[{id:'p',kind:'doc',x:0,y:0,w:10,h:10},{id:'c',kind:'shape',parentId:'p',locked:true,x:1,y:1,w:2,h:2},{id:'u',kind:'shape',parentId:'p',x:2,y:2,w:2,h:2}];`,c);
  assert.equal(vm.runInContext('cloneCanvasElements(selectedWithFrameContents([0]).map(i=>elements[i])).length',c),3);
  vm.runInContext('removeCanvasElements([1])',c); assert.equal(vm.runInContext('elements.length',c),3);
  vm.runInContext('removeCanvasElements([0])',c);
  assert.equal(vm.runInContext('elements.length',c),0);
});
test('Classic polygon and ink geometry are available to canvas and SVG', () => {
  const c=harness();
  const result=vm.runInContext(`JSON.stringify({star:window.__oxideClassicGeometry.polygonPoints('star',100,40), hex:window.__oxideClassicGeometry.polygonPoints('hexagon',100,40), ink:window.__oxideClassicGeometry.strokeRendering({type:'draw',points:[[0,0],[10,4],[20,0]],strokeWidth:3,drawMode:'pen'})})`,c);
  const {star,hex,ink}=JSON.parse(result);
  assert.equal(star.split(' ').length,10);assert.equal(hex.split(' ').length,6);assert.equal(ink.filled,true);assert.match(ink.d,/Z$/);
  assert.match(renderer,/if\(polygonPoints\(el\)\)d=polygonPoints\(el\)/);
  assert.match(renderer,/const ink=inkRendering\(el\),color=/);
});

test('migrated endpoints and routing match Classic geometry for rotated shapes', () => {
  const c=vm.createContext({window:{},Math,JSON,Set,Map,Number}); vm.runInContext(bundle,c); vm.runInContext('let elements=[];',c);
  const functions=renderer.slice(renderer.indexOf('function classicConnectorGeometry('),renderer.indexOf('function finiteNumber('));
  vm.runInContext(`function connectorCenter(e){return {x:e.x+e.w/2,y:e.y+e.h/2}}; function connectorAnchorToward(t,a,f){return f}; function connectorBoundary(t,p){return p}; ${functions}`,c);
  vm.runInContext(`elements=[{id:'hex',kind:'shape',shape:'hexagon',x:10,y:20,w:100,h:60,rot:35},{id:'rect',kind:'shape',shape:'rect',x:270,y:160,w:90,h:60,rot:-20},{id:'obstacle',kind:'shape',shape:'rect',x:150,y:55,w:40,h:90,rot:25},{id:'a',kind:'connector',x1:40,y1:50,x2:300,y2:190,startId:'hex',endId:'rect',legacyGeometry:true}];`,c);
  const value=JSON.parse(vm.runInContext(`JSON.stringify((()=>{const e=elements[3], g=classicConnectorGeometry(e), ends=connEnds(e); const shapes=elements.slice(0,3).map(s=>({id:s.id,type:s.shape,x:s.x,y:s.y,w:s.w,h:s.h,rotation:s.rot*Math.PI/180})); const oracle=window.__oxideClassicGeometry.arrowGeometry({id:'a',type:'arrow',x:40,y:50,w:260,h:140,fromId:'hex',toId:'rect'},new Map(shapes.map(s=>[s.id,s])),shapes); return {g,ends,oracle}})())`,c));
  assert.equal(value.g.routing,'orthogonal');
  assert.deepEqual(value.g.start,value.oracle.start); assert.deepEqual(value.g.end,value.oracle.end);
  assert.deepEqual(value.g.pathPoints,value.oracle.pathPoints);
  assert.deepEqual(value.ends,{x1:value.oracle.start.x,y1:value.oracle.start.y,x2:value.oracle.end.x,y2:value.oracle.end.y});
  assert.equal(vm.runInContext(`classicConnectorGeometry({id:'free',x1:0,y1:0,x2:20,y2:20,bend:12,legacyGeometry:true}).routing`,c),'curved');
});

test('hardware pressure produces variable-width geometry while constant pressure retains raw geometry', () => {
  const c = harness();
  const value = JSON.parse(vm.runInContext(`JSON.stringify((()=>{const render=window.__oxideClassicGeometry.pressureStrokeRendering; const points=Array.from({length:21},(_,i)=>({x:i*10,y:0,pressure:i<10?.1:.9})); const base={kind:'stroke',width:20,inkStyle:'raw'}; return {variable:render({...base,points}), constant:render({...base,points:points.map(p=>({...p,pressure:.5}))}), legacy:render({...base,points:points.map(({x,y})=>({x,y}))})}})())`,c));
  assert.equal(value.variable.filled, true);
  assert.equal(value.constant.filled, false);
  assert.deepEqual(value.constant, value.legacy);
  const coordinates = [...value.variable.d.matchAll(/(-?[\d.]+(?:e-?\d+)?) (-?[\d.]+(?:e-?\d+)?)/g)].map(m=>[+m[1],+m[2]]);
  const spread = (lo, hi) => {const ys=coordinates.filter(([x])=>x>lo&&x<hi).map(([,y])=>y); return Math.max(...ys)-Math.min(...ys)};
  assert.ok(spread(130, 180) > spread(20, 70) * 1.2);
});

test('the Oxide basic pen draws through sparse pen samples at a corner', () => {
  const c = harness();
  const d = vm.runInContext(`window.__oxideClassicGeometry.pressureStrokeRendering({kind:'stroke',width:4,inkStyle:'raw',points:[[0,0],[6,0],[12,0],[18,0],[24,0],[24,6],[24,12],[24,18],[24,24]].map(([x,y],i)=>({x,y,pressure:i%2?.46:.54}))}).d`, c);
  const edge = [...d.matchAll(/(-?[\d.]+(?:e-?\d+)?) (-?[\d.]+(?:e-?\d+)?)/g)].map(m => [+m[1], +m[2]]);
  for (const [x, y] of [[18,0],[24,0],[24,6]]) {
    const nearest = Math.min(...edge.map(p => Math.hypot(p[0] - x, p[1] - y)));
    assert.ok(Math.abs(nearest - 2) < 0.65, `ink is off the sample ${x},${y}: ${nearest}`);
  }
});

test('Oxide steadies a stroke by the zoom it was drawn at', () => {
  const c = harness();
  // The corner above written at 400% zoom: a quarter the size on the page.
  const d = inkScale => vm.runInContext(`window.__oxideClassicGeometry.pressureStrokeRendering({kind:'stroke',width:1,inkStyle:'raw',inkScale:${inkScale},points:[[0,0],[6,0],[12,0],[18,0],[24,0],[24,6],[24,12],[24,18],[24,24]].map(([x,y],i)=>({x:x/4,y:y/4,pressure:i%2?.46:.54}))}).d`, c);
  const offCorner = path => {
    const edge = [...path.matchAll(/(-?[\d.]+(?:e-?\d+)?) (-?[\d.]+(?:e-?\d+)?)/g)].map(m => [+m[1], +m[2]]);
    return Math.abs(Math.min(...edge.map(p => Math.hypot(p[0] - 6, p[1]))) - 0.5) * 4;
  };
  assert.ok(offCorner(d(4)) < 0.75, `screen pixels off the corner: ${offCorner(d(4))}`);
  assert.ok(offCorner(d('undefined')) > 1, 'a stroke without its zoom keeps the page-based steadying');
  for (const bad of [0, -4, 'null', 1e9]) assert.equal(d(bad), d('undefined'), `an unusable zoom (${bad}) counts as none`);
  assert.match(renderer, /tool==='pen'&&e\.pointerType==='pen'\?\{inkScale:/);
  assert.match(renderer, /el\.inkStyle,el\.inkScale,/);
});

test('Oxide keeps ink fully opaque while drawing and rebuilds only the growing stroke', () => {
  const start = renderer.indexOf('const inkCache='), end = renderer.indexOf('function shapePath(');
  const c = vm.createContext({ WeakMap, cam: { zoom: 1 }, built: [], window: { __oxideClassicGeometry: { pressureStrokeRendering: el => { c.built.push(el.id); return { d: 'M 0 0' }; } } } });
  vm.runInContext(renderer.slice(start, end), c);
  vm.runInContext(`const done={id:'done',points:[{x:0,y:0},{x:1,y:1}]},live={id:'live',points:[{x:0,y:0}]};
    for(let i=0;i<3;i++){inkRendering(done);live.points.push({x:i,y:i});inkRendering(live)}
    done.points=done.points.map(p=>({x:p.x+5,y:p.y}));inkRendering(done);
    cam.zoom=2;inkRendering(done);const dot={id:'dot',points:[{x:0,y:0}]};inkRendering(dot);cam.zoom=3;inkRendering(dot);`, c);
  assert.deepEqual([...c.built], ['done', 'live', 'live', 'live', 'done', 'dot', 'dot']);
  assert.match(renderer, /if\(draft\)drawElement\(ctx,draft,!inkPointer\)/);
});
