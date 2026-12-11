import '../packages/canvas/tests/helpers/canvasDom.mjs';

import { after, before, it } from 'node:test';
import { File as NodeFile } from 'node:buffer';
import assert from 'node:assert/strict';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { createServer } from 'vite';

let container;
let root;
let server;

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

it('offers 이미지로 저장 on a selection, because the page can share or download images', async () => {
  const notice = [...container.querySelectorAll('button')].find(button => button.textContent?.trim() === '알겠어요');
  if (notice) await act(async () => { notice.click(); });
  const sticky = container.querySelector('.gc-toolbar button[aria-label="메모지"]');
  await act(async () => { sticky.click(); });
  const swatch = container.querySelector('.gc-sticky-swatch');
  await act(async () => { swatch.click(); });
  const bar = container.querySelector('[data-canvas-floating-bar]');
  assert.ok(bar, 'the new note is selected and the bar shows');
  assert.ok(bar.querySelector('button[aria-label="이미지로 저장"]'), 'the save-image button is there');
});

const stage = () => container.querySelector('.gc-stage');
const pane = () => container.querySelector('[data-gc-doc-pane]');

it('opens an image beside the canvas, resizes the split, and closes it', async () => {
  const input = container.querySelector('input[aria-label="옆에 열 문서"]');
  assert.ok(input, 'the 문서 옆에 file input exists');
  assert.equal(pane(), null);
  assert.equal(stage().style.getPropertyValue('--gc-doc-width'), '0px');

  // Node's URL.createObjectURL only accepts Node's own Blob/File.
  const file = new NodeFile([new Uint8Array([137, 80, 78, 71])], 'handout.png', { type: 'image/png' });
  Object.defineProperty(input, 'files', { value: [file], configurable: true });
  await act(async () => { input.dispatchEvent(new window.Event('change', { bubbles: true })); });

  assert.ok(pane(), 'the document pane opens');
  assert.match(pane().getAttribute('aria-label'), /handout\.png/);
  assert.ok(stage().classList.contains('has-doc'));
  assert.equal(stage().style.getPropertyValue('--gc-doc-width'), '50%', 'half and half by default');
  assert.ok(container.querySelector('.gc-canvas-area [data-canvas-board-id]'), 'the canvas lives in the remaining area');

  const divider = container.querySelector('.gc-doc-divider');
  await act(async () => { divider.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true })); });
  assert.equal(stage().style.getPropertyValue('--gc-doc-width'), '45%', 'the divider moves the split');
  assert.equal(window.localStorage.getItem('choi01_canvas_doc_split'), '0.45', 'and the split is remembered');

  const close = [...pane().querySelectorAll('button')].find(button => button.getAttribute('aria-label') === '문서 닫기');
  await act(async () => { close.click(); });
  assert.equal(pane(), null, 'closing removes the pane');
  assert.equal(stage().style.getPropertyValue('--gc-doc-width'), '0px', 'and the canvas takes the full width again');
});
