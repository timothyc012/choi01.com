import '../packages/canvas/tests/helpers/canvasDom.mjs';

import { after, before, it } from 'node:test';
import assert from 'node:assert/strict';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { createServer } from 'vite';

let server;
let timer;
before(async () => {
  server = await createServer({ logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
  timer = await server.ssrLoadModule('/src/CanvasTimer.tsx');
});
after(async () => { await server?.close(); });

it('formats the remaining time as mm:ss, rounding partial seconds up', () => {
  assert.equal(timer.formatRemaining(60_000), '01:00');
  assert.equal(timer.formatRemaining(59_001), '01:00');
  assert.equal(timer.formatRemaining(61_000), '01:01');
  assert.equal(timer.formatRemaining(0), '00:00');
  assert.equal(timer.formatRemaining(-5), '00:00');
});

it('starts from a preset, pauses, resumes and stops', async () => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  const button = label => container.querySelector(`button[aria-label="${label}"]`);
  try {
    await act(async () => { root.render(React.createElement(timer.CanvasTimer)); });
    await act(async () => { button('타이머').click(); });
    const five = [...container.querySelectorAll('#gc-timer-presets button')].find(item => item.textContent === '5분');
    assert.ok(five, 'presets are listed');
    await act(async () => { five.click(); });
    assert.equal(container.querySelector('.gc-timer-time').textContent, '05:00', 'counting down from five minutes');
    assert.equal(document.activeElement, button('일시정지'), 'focus moves to pause after starting');

    await act(async () => { button('일시정지').click(); });
    assert.ok(button('계속'), 'paused shows resume');
    assert.match(container.querySelector('[role="timer"]').getAttribute('aria-label'), /^일시정지됨/, 'paused is announced in the label');
    await act(async () => { button('계속').click(); });
    assert.ok(button('일시정지'), 'running again');

    await act(async () => { button('타이머 끄기').click(); });
    assert.equal(container.querySelector('[role="timer"]'), null, 'stopped returns to the button');
    assert.equal(document.activeElement, button('타이머'), 'focus returns to the timer button');
  } finally {
    await act(async () => { root.unmount(); });
    container.remove();
  }
});

async function withTimer(onFinished, run) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  const realNow = Date.now;
  try {
    await act(async () => { root.render(React.createElement(timer.CanvasTimer, { onFinished })); });
    await run(container, label => container.querySelector(`button[aria-label="${label}"]`), ms => { const base = realNow(); Date.now = () => base + ms; });
  } finally {
    Date.now = realNow;
    await act(async () => { root.unmount(); });
    container.remove();
  }
}

it('finishes at the deadline: back to idle and onFinished fires once', async () => {
  let finished = 0;
  await withTimer(() => { finished += 1; }, async (container, button, advance) => {
    await act(async () => { button('타이머').click(); });
    await act(async () => { container.querySelector('#gc-timer-presets button').click(); });
    advance(61_000);
    // Returning to the tab re-checks at once, even if timers were throttled.
    await act(async () => { document.dispatchEvent(new window.Event('visibilitychange')); });
    assert.equal(finished, 1);
    assert.equal(container.querySelector('[role="timer"]'), null, 'idle again');
  });
});

it('treats a pause after the deadline as the finish', async () => {
  let finished = 0;
  await withTimer(() => { finished += 1; }, async (container, button, advance) => {
    await act(async () => { button('타이머').click(); });
    await act(async () => { container.querySelector('#gc-timer-presets button').click(); });
    advance(60_100);
    await act(async () => { button('일시정지').click(); });
    assert.equal(finished, 1, 'the finish is not skipped');
    assert.equal(button('계속'), null, 'not left paused at 00:00');
  });
});
