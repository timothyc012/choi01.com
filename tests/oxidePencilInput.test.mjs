import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source=readFileSync(new URL('../public/oxide-editor/edgeless.js',import.meta.url),'utf8');
function harness(touch=5,userAgent="",coarse=false){
  const handlers={},windowHandlers={};
  const board={style:{},addEventListener:(name,fn)=>handlers[name]=fn,setPointerCapture(){},hasPointerCapture(){return false},getBoundingClientRect:()=>({left:0,top:0})};
  const document={addEventListener(){},querySelectorAll:()=>[],hidden:false};
  const c=vm.createContext({board,document,navigator:{userAgent,platform:'MacIntel',maxTouchPoints:touch},window:{matchMedia:()=>({matches:coarse}),addEventListener:(name,fn)=>windowHandlers[name]=fn},ResizeObserver:class{observe(){}},canvasWrap:{},penColor:{value:'#000'},penWidth:{value:'3'},fillColor:{value:'#fff'},Math,JSON,Number,Set});
  const ink=source.slice(source.indexOf('// An ink gesture owns'),source.indexOf('let canvasDocId='));
  const setup=source.slice(source.indexOf('function setupCanvas(){'),source.indexOf('// The frame title'));
  const setTool=source.slice(source.indexOf('function setTool('),source.indexOf("\ndocument.querySelectorAll('#canvasToolbar"));
  vm.runInContext(`let elements=[{kind:'shape',x:5,y:5,w:20,h:20}],tool='select',drawing=false,draft=null,dragMode=null,dragStart=null,marquee=null,selection=[],undoStack=[],redoStack=[],inkPointer=null,canvasToolChosen=false,spaceDown=false,textOpen=false,canvasGeneration=0,activeWorkspaceId='',canvasDocId='',cam={x:0,y:0,zoom:1};
  function boardPos(e){return {x:e.clientX,y:e.clientY}} function s2w(p){return p} function snapshot(){undoStack.push(JSON.stringify(elements));redoStack=[]} function drawCanvas(){} function scheduleCanvasSave(){} function resizeBoard(){} function cancelQuickConnect(){} function cancelConnectorDrag(){} function syncCanvasToolUI(){} function selectedWithFrameContents(){return [0]} function hitTest(){return 0} function connectorHandleAt(p){return selection.length===1&&elements[selection[0]]?.kind==='connector'&&p.x===40&&p.y===40?'start':null} function hitConnectorLabel(e,x,y){return !!e.label&&x===50&&y===50} function connGeometry(){return {d:'M0 0'}} function commitText(){} function elBBox(e){return e} function normalizeEl(e){return e} function isNear(){return false}
  ${ink}\n${setTool}\n${setup}\nsetupCanvas();`,c);
  const send=(name,id,type,x,y,extra={})=>handlers[name]({pointerId:id,pointerType:type,clientX:x,clientY:y,pressure:.5,button:0,buttons:name==='pointerup'?0:1,preventDefault(){},...extra});
  const read=expr=>JSON.parse(vm.runInContext(`JSON.stringify(${expr})`,c));
  return {send,read,run:code=>vm.runInContext(code,c),blur:()=>windowHandlers.blur()};
}
test('successive Pencil strokes over a shape remain separate after a missed lift',()=>{
  const h=harness();h.send('pointerdown',1,'pen',10,10);h.send('pointermove',1,'pen',15,10);h.send('pointermove',1,'pen',90,90,{buttons:0});h.send('pointerdown',1,'pen',20,20);h.send('pointermove',1,'pen',25,20);h.send('pointerup',1,'pen',30,20);
  const e=h.read('elements');assert.deepEqual(e[0],{kind:'shape',x:5,y:5,w:20,h:20});assert.deepEqual(e.slice(1).map(s=>s.points.map(p=>[p.x,p.y])),[[[10,10],[15,10]],[[20,20],[25,20],[30,20]]]);
});
test('Pencil preempts palm and competing touches cannot alter ink',()=>{
  const h=harness();h.run("setTool('pen')");h.send('pointerdown',3,'touch',80,80);h.send('pointerdown',1,'pen',10,10);h.send('pointermove',3,'touch',100,100);h.send('pointerup',3,'touch',100,100);h.send('pointerdown',4,'touch',60,60);h.send('pointerup',4,'touch',60,60);h.send('pointerup',1,'pen',20,20);assert.deepEqual(h.read('elements.slice(1).map(s=>s.points.map(p=>[p.x,p.y]))'),[[[10,10],[20,20]]]);
});
test('cancel, lost capture and tool changes discard the draft and preserve history',()=>{
  for(const terminal of ['pointercancel','lostpointercapture','tool']){const h=harness();h.run("setTool('pen');redoStack=['prior'];");h.send('pointerdown',1,'pen',10,10);if(terminal==='tool')h.run("setTool('select')");else h.send(terminal,1,'pen',10,10);assert.equal(h.read('elements.length'),1);assert.deepEqual(h.read('redoStack'),['prior']);assert.equal(h.read('undoStack.length'),0)}
});
test('explicit select and desktop tablet preserve selection; blur ends a pan',()=>{
  const h=harness(0);h.run("setTool('pan')");h.send('pointerdown',1,'mouse',10,10);h.blur();assert.equal(h.read('dragMode'),null);
  const explicit=harness();explicit.run("setTool('select')");explicit.send('pointerdown',1,'pen',10,10);assert.equal(explicit.read('tool'),'select');
  const desktop=harness(0);desktop.send('pointerdown',1,'pen',10,10);assert.equal(desktop.read('tool'),'select');
});

test('iPad user agent and coarse direct touch enable pen without maxTouchPoints',()=>{
  for(const h of [harness(0,'Mozilla/5.0 (iPad)'),harness(0,'',true)]){h.send('pointerdown',1,'pen',10,10);assert.equal(h.read('tool'),'pen');h.send('pointerup',1,'pen',12,12);assert.equal(h.read('elements.length'),2)}
});
test('implicit Pencil preserves the selected connector label control',()=>{
  const h=harness();h.run("elements=[{kind:'connector',id:'c',label:'label',labelOffset:.5}];selection=[0];");
  h.send('pointerdown',1,'pen',50,50);assert.equal(h.read('tool'),'select');assert.equal(h.read('dragMode'),'connector-label');
});

test('implicit Pencil preserves the selected connector endpoint control',()=>{
  const h=harness();h.run("elements=[{kind:'connector',id:'c'}];selection=[0];");
  h.send('pointerdown',1,'pen',40,40);assert.equal(h.read('tool'),'select');assert.equal(h.read('dragMode'),'connector-end');
});
