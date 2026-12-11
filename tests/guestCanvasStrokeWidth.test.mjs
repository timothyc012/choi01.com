import '../packages/canvas/tests/helpers/canvasDom.mjs';

import { after, before, it } from 'node:test';
import assert from 'node:assert/strict';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { createServer } from 'vite';

let canvasElement;
let container;
let root;
let server;

for (const proto of [window.HTMLElement.prototype, window.SVGElement.prototype]) {
  Object.defineProperty(proto, 'clientWidth', { get: () => 1280, configurable: true });
  Object.defineProperty(proto, 'clientHeight', { get: () => 800, configurable: true });
  proto.getBoundingClientRect = function getBoundingClientRect() {
    return { x: 0, y: 0, left: 0, top: 0, right: 1280, bottom: 800, width: 1280, height: 800, toJSON: () => ({}) };
  };
}

function button(label) {
  return container.querySelector(`button[aria-label="${label}"]`)
    ?? container.querySelector(`button[title="${label}"]`)
    ?? [...container.querySelectorAll('button')].find(candidate => candidate.textContent?.trim() === label);
}

function toolbarButton(label) {
  return container.querySelector(`.gc-toolbar button[aria-label="${label}"]`)
    ?? container.querySelector(`.gc-toolbar button[title="${label}"]`);
}

function pointer(type, clientX, clientY) {
  const EventCtor = window.PointerEvent ?? window.MouseEvent;
  const event = new EventCtor(type, { bubbles: true, cancelable: true, clientX, clientY, button: 0 });
  Object.defineProperty(event, 'pointerId', { value: 1 });
  return event;
}

async function dispatch(target, event) {
  await act(async () => { target.dispatchEvent(event); });
}

async function drag(from, to) {
  await dispatch(canvasElement, pointer('pointerdown', from.x, from.y));
  await dispatch(window, pointer('pointermove', to.x, to.y));
  await dispatch(window, pointer('pointerup', to.x, to.y));
}

async function click(target) {
  assert.ok(target, 'expected toolbar control to exist');
  await act(async () => { target.click(); });
}

before(async () => {
  server = await createServer({
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
    optimizeDeps: { noDiscovery: true },
  });
  const { GuestCanvasPage } = await server.ssrLoadModule('/src/GuestCanvasPage.tsx');
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => { root.render(React.createElement(GuestCanvasPage)); });
  canvasElement = container.querySelector('[data-canvas-board-id]');
});

after(async () => {
  try {
    if (root) await act(async () => { root.unmount(); });
    container?.remove();
  } finally {
    await server?.close();
  }
});

function stripButton(label) {
  return container.querySelector(`[data-canvas-pen-palette] button[aria-label="${label}"]`);
}

it('applies a strip width to the selected stroke and the next stroke', async () => {
  await click(button('알겠어요'));
  await click(toolbarButton('펜'));
  // Width lives on the handwriting strip; the rail has no width menu any more.
  assert.equal(toolbarButton('굵기 2'), null);
  await click(stripButton('두께 2px'));
  await drag({ x: 200, y: 200 }, { x: 440, y: 200 });

  await click(toolbarButton('선택 / 이동'));
  await drag({ x: 160, y: 160 }, { x: 480, y: 240 });
  await click(toolbarButton('펜'));
  await click(stripButton('두께 8px'));

  const firstStroke = container.querySelector('[data-canvas-vector-shape-type="draw"]');
  assert.equal(firstStroke?.getAttribute('data-canvas-stroke-width'), '8');

  await click(toolbarButton('펜'));
  await drag({ x: 200, y: 320 }, { x: 440, y: 320 });
  const widths = [...container.querySelectorAll('[data-canvas-vector-shape-type="draw"]')]
    .map(path => path.getAttribute('data-canvas-stroke-width'));
  assert.deepEqual(widths, ['8', '8']);
});

it('returns the 필기 rail button to the last writing tool while its icon stays a pen', async () => {
  await click(toolbarButton('펜'));
  await click(stripButton('올가미 선택'));
  assert.equal(canvasElement.dataset.canvasActiveTool, 'lasso');
  assert.equal(toolbarButton('펜').getAttribute('aria-pressed'), 'true', 'lasso still lights the 필기 entry');
  await click(toolbarButton('선택 / 이동'));
  await click(toolbarButton('펜'));
  assert.equal(canvasElement.dataset.canvasActiveTool, 'lasso', 'the entry returns to the last writing tool');
  await click(toolbarButton('지우개'));
  assert.equal(canvasElement.dataset.canvasActiveTool, 'eraser', 'the eraser is one tap from anywhere');
  assert.equal(toolbarButton('펜').getAttribute('aria-pressed'), 'false');
  await click(stripButton('펜'));
});

it('does not let a drag that starts on the floating toolbar become a native browser drag', async () => {
  const toolbar = container.querySelector('.gc-toolbar');
  const pen = toolbar?.querySelector('button[aria-label="펜"]');
  assert.ok(toolbar && pen, 'expected the floating toolbar and pen control to exist');

  const dragStart = new window.Event('dragstart', { bubbles: true, cancelable: true });
  await act(async () => { pen.dispatchEvent(dragStart); });

  assert.equal(toolbar.getAttribute('draggable'), 'false');
  assert.equal(dragStart.defaultPrevented, true, 'toolbar drag must be cancelled before it can move a tool');
});

it('keeps object actions in the selection popup and exposes movable toolbar grips', async () => {
  const noticeButton = button('알겠어요');
  if (noticeButton) await click(noticeButton);
  const canvasToolbar = container.querySelector('.gc-toolbar');
  const canvasGrip = canvasToolbar?.querySelector('button[aria-label="캔버스 도구 모음 이동"]');
  const headerGrip = container.querySelector('button[aria-label="상단 도구 모음 이동"]');
  assert.ok(canvasGrip, 'the canvas tool column has a move grip');
  assert.ok(headerGrip, 'the header action bar has a move grip');
  assert.equal(canvasToolbar?.querySelector('button[aria-label="선택 항목 복제"]'), null);
  assert.equal(canvasToolbar?.querySelector('button[aria-label="선택 항목 삭제 (Delete)"]'), null);

  const canvasLeftBefore = canvasToolbar.style.left;
  const headerLeftBefore = headerGrip.parentElement?.style.left;
  await act(async () => {
    canvasGrip.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    headerGrip.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
  });
  assert.notEqual(canvasToolbar?.style.left, canvasLeftBefore, 'arrow keys move the canvas toolbar');
  assert.notEqual(headerGrip.parentElement?.style.left, headerLeftBefore, 'arrow keys move the header toolbar');
});
