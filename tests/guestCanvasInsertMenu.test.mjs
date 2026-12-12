import '../packages/canvas/tests/helpers/canvasDom.mjs';

import { after, before, it } from 'node:test';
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
  const notice = [...container.querySelectorAll('button')].find(button => button.textContent?.trim() === '알겠어요');
  if (notice) await act(async () => { notice.click(); });
});

after(async () => {
  try {
    if (root) await act(async () => { root.unmount(); });
    container?.remove();
  } finally {
    await server?.close();
  }
});

const insertButton = () => container.querySelector('.gc-toolbar button[aria-label="넣기"]');
const panel = () => container.querySelector('.gc-insert-menu');
// The test DOM has a 0×0 viewport, so off-screen culling hides shapes; the
// canvas announcement says what was inserted instead.
const announced = () => container.querySelector('.invoicex-canvas > [role="status"]')?.textContent ?? '';

async function openPanel() {
  if (!panel()) await act(async () => { insertButton().click(); });
  assert.ok(panel(), 'the 넣기 panel opens');
}

function typeInto(element, value) {
  const prototype = element instanceof window.HTMLTextAreaElement ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(prototype, 'value').set.call(element, value);
  element.dispatchEvent(new window.Event('input', { bubbles: true }));
}

it('inserts a template and closes the panel', async () => {
  await openPanel();
  const kanban = [...panel().querySelectorAll('.gc-insert-template')].find(button => button.textContent?.includes('칸반'));
  await act(async () => { kanban.click(); });
  assert.equal(announced(), '칸반 템플릿 추가됨');
  assert.equal(panel(), null, 'the panel closes after inserting');
});

it('turns lines into that many sticky notes, ignoring blank lines', async () => {
  await openPanel();
  const textarea = panel().querySelector('textarea');
  await act(async () => { typeInto(textarea, '첫째\n\n둘째\n셋째\n'); });
  const submit = [...panel().querySelectorAll('button')].find(button => button.textContent === '3장 넣기');
  assert.ok(submit, 'the button counts the non-blank lines');
  await act(async () => { submit.click(); });
  assert.equal(announced(), '메모지 3장 추가됨');
});

it('inserts a table of the chosen size, clamped to the limits', async () => {
  await openPanel();
  const [rows, cols] = panel().querySelectorAll('input[type="number"]');
  await act(async () => { typeInto(rows, '2'); typeInto(cols, '99'); });
  const submit = [...panel().querySelectorAll('button')].find(button => button.textContent === '표 넣기');
  await act(async () => { submit.click(); });
  assert.equal(announced(), '2×10 표 추가됨', 'columns clamp to 10');
});

it('the pen button picks the pen first, and a second tap opens 펜 도구', async () => {
  const pen = () => container.querySelector('.gc-toolbar button[aria-label="펜"]');
  const dialog = () => container.querySelector('[role="dialog"][aria-label="펜 도구"]');
  await act(async () => { pen().click(); });
  assert.equal(dialog(), null, 'the first tap only selects the pen');
  await act(async () => { pen().click(); });
  assert.ok(dialog(), 'the second tap opens the pen tool panel');
  await act(async () => { pen().click(); });
  assert.equal(dialog(), null, 'and a third closes it');
});
