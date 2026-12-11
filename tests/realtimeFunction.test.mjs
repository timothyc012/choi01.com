import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createServer } from 'vite';
import { ownsBoard } from '../functions/_lib/boardRepo.ts';

let server;
let onRequestGet;

before(async () => {
  server = await createServer({
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
    optimizeDeps: { noDiscovery: true },
  });
  ({ onRequestGet } = await server.ssrLoadModule('/functions/api/realtime/[id].ts'));
});

after(async () => { await server?.close(); });

function fakeD1(firstResult) {
  return {
    prepare() {
      return {
        bind() { return this; },
        async first() { return firstResult; },
        async run() { return { meta: { changes: 1 } }; },
      };
    },
  };
}

test('ownsBoard is true only for the matching owner', async () => {
  assert.equal(await ownsBoard(fakeD1({ id: 'board-1' }), 'owner@example.com', 'board-1'), true);
  assert.equal(await ownsBoard(fakeD1(null), 'owner@example.com', 'board-1'), false);
});

test('realtime requires a websocket upgrade', async () => {
  const response = await onRequestGet({
    request: new Request('https://choi01.com/api/realtime/board-1'),
    env: { DB: fakeD1({ id: 'board-1' }) },
    params: { id: 'board-1' },
  });
  assert.equal(response.status, 426);
});

test('realtime rejects unauthenticated requests with 401', async () => {
  const response = await onRequestGet({
    request: new Request('https://choi01.com/api/realtime/board-1', { headers: { Upgrade: 'websocket' } }),
    env: { DB: fakeD1({ id: 'board-1' }) },
    params: { id: 'board-1' },
  });
  assert.equal(response.status, 401);
});

test('realtime returns 503 when the relay Worker binding is not deployed', async () => {
  const response = await onRequestGet({
    request: new Request('https://choi01.com/api/realtime/board-1', { headers: { Upgrade: 'websocket' } }),
    env: { DB: fakeD1({ id: 'board-1' }), DEV_USER_EMAIL: 'owner@example.com' },
    params: { id: 'board-1' },
  });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: 'realtime not available' });
});
