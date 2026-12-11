import '../packages/canvas/tests/helpers/canvasDom.mjs';

import { after, before, it } from 'node:test';
import assert from 'node:assert/strict';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { createServer } from 'vite';

let container;
let root;
let server;

for (const proto of [window.HTMLElement.prototype, window.SVGElement.prototype]) {
  Object.defineProperty(proto, 'clientWidth', { get: () => 1280, configurable: true });
  Object.defineProperty(proto, 'clientHeight', { get: () => 800, configurable: true });
  proto.getBoundingClientRect = () => ({ x: 0, y: 0, left: 0, top: 0, right: 1280, bottom: 800, width: 1280, height: 800, toJSON: () => ({}) });
}

before(async () => {
  window.localStorage.clear();
  server = await createServer({ logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
  const { GuestCanvasPage } = await server.ssrLoadModule('/src/GuestCanvasPage.tsx');
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => { root.render(React.createElement(GuestCanvasPage)); });
});

after(async () => {
  try {
    if (root) await act(async () => { root.unmount(); });
    container?.remove();
  } finally {
    await server?.close();
  }
});

const button = label => container.querySelector(`button[aria-label="${label}"]`);
const gcRoot = () => container.querySelector('.gc-root');
const canvas = () => container.querySelector('[data-canvas-board-id]');

function pointer(type, clientX, clientY) {
  const event = new window.PointerEvent(type, { bubbles: true, cancelable: true, clientX, clientY, button: 0 });
  Object.defineProperty(event, 'pointerId', { value: 1 });
  return event;
}

it('says there is nothing to present when the board has no frames', async () => {
  const notice = [...container.querySelectorAll('button')].find(b => b.textContent?.trim() === '알겠어요');
  if (notice) await act(async () => { notice.click(); });
  await act(async () => { button('발표').click(); });
  assert.match(container.textContent, /발표할 프레임이 없습니다/);
  assert.equal(gcRoot().classList.contains('is-presenting'), false);
});

it('hides the page chrome while presenting and Esc ends the show', async () => {
  await act(async () => { container.querySelector('.gc-toolbar button[aria-label="프레임"]').click(); });
  await act(async () => { canvas().dispatchEvent(pointer('pointerdown', 300, 300)); });
  await act(async () => { window.dispatchEvent(pointer('pointermove', 700, 600)); });
  await act(async () => { window.dispatchEvent(pointer('pointerup', 700, 600)); });

  await act(async () => { button('발표').click(); });
  assert.ok(gcRoot().classList.contains('is-presenting'), 'the page marks the presentation');
  assert.ok(container.querySelector('[data-canvas-presentation-controls]'), 'the canvas shows its slide controls');

  const esc = new window.KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true });
  await act(async () => { canvas().dispatchEvent(esc); });
  assert.equal(gcRoot().classList.contains('is-presenting'), false, 'Esc ends it and the chrome returns');
});
