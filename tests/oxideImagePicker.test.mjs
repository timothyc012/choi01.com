import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const bridge=readFileSync(new URL('../public/oxide-editor/hosted-bridge.js',import.meta.url),'utf8');
function setup(){
  const pending=[],added=[]; let rendererGeneration=4;
  class FileReader { readAsDataURL(){ pending.push(()=>{this.result='data:image/png;base64,AA==';this.onload()}) } }
  class Image { set src(value){this.width=20;this.height=10;this.onload()} }
  const window={__oxideRenderer:{generation:()=>rendererGeneration}};
  const c=vm.createContext({window,FileReader,Image,Promise,TypeError,Error,oxToast:()=>{},addImages:async (rows,origin)=>added.push({rows,origin})});
  const code=bridge.slice(bridge.indexOf('  let imagePickOrigin = null;'),bridge.indexOf('  let renderMermaid = null'));
  vm.runInContext('let loadGeneration=7;'+code,c);
  return {c,window,pending,added,changeLoad:()=>vm.runInContext('loadGeneration++',c),changeRenderer:()=>rendererGeneration++};
}
test('picker inserts at the original canvas click position after reading', async()=>{
  const h=setup();h.window.__oxideBeginImagePick({x:42,y:73,generation:4});const task=h.window.__oxidePickedImages([{name:'x.png',type:'image/png'}]);h.pending.shift()();await task;
  assert.equal(h.added.length,1);assert.equal(h.added[0].origin.x,42);assert.equal(h.added[0].origin.y,73);
});
test('picker discards delayed image when loading starts or renderer changes', async()=>{
  for(const change of ['changeLoad','changeRenderer']){const h=setup();h.window.__oxideBeginImagePick({x:42,y:73,generation:4});const task=h.window.__oxidePickedImages([{name:'x.png',type:'image/png'}]);h[change]();h.pending.shift()();await task;assert.equal(h.added.length,0)}
});
