import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

test('board search finds text and navigates without changing board data', () => {
  const dom = new JSDOM('<main id="canvas" class="active"><div id="canvasWrap"></div></main>', { runScripts: 'outside-only' });
  const { window } = dom;
  window.eval(`var elements = [
    {kind:'shape', text:'한글 제목', x:100, y:20, w:40, h:20},
    {kind:'doc', id:'note', localBlocks:[{text:'한글 본문', rows:[['표내용']]}], x:300, y:40, w:40, h:20},
    {kind:'mermaid', source:'graph TD; A-->B', x:500, y:60, w:40, h:20},
    {kind:'connector', label:'연결', x:600, y:70, w:40, h:20}
  ]; var selection = [], cam = {x:0,y:0,zoom:1};
  var board = {clientWidth:400,clientHeight:200};
  function elBBox(el) { return el; } function drawCanvas() {}
  var noteEdit = null; window.setNote = value => { noteEdit = value; };
  window.__oxideRenderer = {load(next) { elements = next; }};
  window.state = () => ({elements, selection, cam});`);
  window.eval(readFileSync(new URL('../public/oxide-editor/board-find.js', import.meta.url), 'utf8'));
  const original = JSON.stringify(window.state().elements);
  window.dispatchEvent(new window.KeyboardEvent('keydown', {key:'f', code:'KeyF', ctrlKey:true, bubbles:true, cancelable:true}));
  const input = window.document.querySelector('#boardFindInput');
  assert.equal(window.document.activeElement, input);
  input.value = '한글'; input.dispatchEvent(new window.Event('input', {bubbles:true}));
  assert.equal(window.document.querySelector('.board-find-count').textContent, '1 / 2');
  assert.deepEqual([...window.state().selection], [0]);
  input.dispatchEvent(new window.KeyboardEvent('keydown', {key:'Enter', bubbles:true}));
  assert.deepEqual([...window.state().selection], [1]);
  assert.equal(window.state().cam.x, 120);
  input.dispatchEvent(new window.KeyboardEvent('keydown', {key:'Enter', shiftKey:true, bubbles:true}));
  assert.deepEqual([...window.state().selection], [0]);
  input.value = '표내용'; input.dispatchEvent(new window.Event('input', {bubbles:true}));
  assert.deepEqual([...window.state().selection], [1]);
  window.setNote({cardId:'note', blocks:[{rows:[['실시간']]}]});
  input.value = '실시간'; input.dispatchEvent(new window.Event('input', {bubbles:true}));
  assert.deepEqual([...window.state().selection], [1]);
  input.value = 'graph'; input.dispatchEvent(new window.Event('input', {bubbles:true}));
  assert.deepEqual([...window.state().selection], [2]);
  input.value = '연결'; input.dispatchEvent(new window.Event('input', {bubbles:true}));
  assert.deepEqual([...window.state().selection], [3]);
  input.value = 'missing'; input.dispatchEvent(new window.Event('input', {bubbles:true}));
  assert.equal(window.document.querySelector('.board-find-count').textContent, '결과 없음');
  input.dispatchEvent(new window.KeyboardEvent('keydown', {key:'Escape', bubbles:true}));
  assert.equal(window.document.querySelector('.board-find').hidden, true);
  assert.equal(JSON.stringify(window.state().elements), original);
  window.__oxideRenderer.load([{kind:'text',text:'replacement',x:0,y:0,w:10,h:10}]);
  assert.equal(window.document.querySelector('.board-find-count').textContent, '');
  window.document.querySelector('[data-find=next]').click();
  assert.equal(window.state().elements[0].text, 'replacement');
});
