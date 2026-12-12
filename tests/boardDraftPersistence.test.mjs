import '../packages/canvas/tests/helpers/canvasDom.mjs';

import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { createServer } from 'vite';

let server;
let draftModule;
let useBoardPersistence;

before(async () => {
  server = await createServer({ logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
  draftModule = await server.ssrLoadModule('/src/canvas/boardDraft.ts');
  ({ useBoardPersistence } = await server.ssrLoadModule('/src/canvas/useBoardPersistence.ts'));
});
after(async () => { await server?.close(); });

const snapshot = shapes => ({ version: 'canvas-v1', shapes, camera: { x: 0, y: 0, z: 1 } });
const note = id => ({ id, type: 'note', x: 0, y: 0, w: 180, h: 180, color: 'yellow', text: id });
const wait = ms => act(async () => { await new Promise(resolve => setTimeout(resolve, ms)); });

function fakeClient(row) {
  const updates = [];
  return {
    updates,
    selectOwnBoard: async () => row,
    insertBoard: async () => { throw new Error('unused'); },
    updateBoard: async (id, expectedRevision, saved) => {
      updates.push({ id, expectedRevision, saved });
      row = { ...row, revision: row.revision + 1, snapshot: saved };
      return { id, revision: row.revision };
    },
  };
}

function memoryDraftStore(initial = null) {
  let draft = initial;
  return {
    get draft() { return draft; },
    read: async () => draft,
    write: async next => { draft = next; },
    clear: async () => { draft = null; },
  };
}

async function mount({ client, store, canvas, confirm = () => true }) {
  const container = document.createElement('div');
  const root = createRoot(container);
  const canvasRef = { current: canvas };
  let persistence;
  function Host() {
    persistence = useBoardPersistence({ client, userId: 'u1', canvasRef, confirmReplace: confirm, draftStore: store });
    return null;
  }
  await act(async () => { root.render(React.createElement(Host)); });
  await wait(20);
  return { get persistence() { return persistence; }, unmount: () => act(async () => root.unmount()) };
}

describe('draft restore decision', () => {
  it('offers a draft only for the same board, and says whether another device saved since', () => {
    const draft = { userId: 'u1', boardId: 'b1', baseRevision: 3, snapshot: snapshot([note('a')]), savedAt: 0 };
    assert.equal(draftModule.draftRestoreKind(null, { id: 'b1', revision: 3 }), 'none');
    assert.equal(draftModule.draftRestoreKind(draft, { id: 'other', revision: 3 }), 'none');
    assert.equal(draftModule.draftRestoreKind(draft, { id: 'b1', revision: 3 }), 'same-base');
    assert.equal(draftModule.draftRestoreKind(draft, { id: 'b1', revision: 5 }), 'diverged');
    assert.match(draftModule.draftRestoreMessage('diverged', 0), /덮어씁니다/);
  });

  it('has no store where the browser offers no IndexedDB', () => {
    assert.equal(draftModule.createIndexedDbDraftStore(undefined), null);
  });
});

describe('board persistence with drafts', () => {
  it('restores a confirmed draft onto the canvas and saves it', async () => {
    const client = fakeClient({ id: 'b1', owner_id: 'u1', revision: 3, snapshot: snapshot([]), created_at: '' });
    const store = memoryDraftStore({ userId: 'u1', boardId: 'b1', baseRevision: 3, snapshot: snapshot([note('kept')]), savedAt: 0 });
    let loaded = null;
    const canvas = {
      getSnapshot: () => loaded ?? snapshot([]),
      loadSnapshot: value => { loaded = value; },
      isInteracting: () => false,
    };
    const view = await mount({ client, store, canvas });
    assert.deepEqual(loaded.shapes.map(shape => shape.id), ['kept'], 'the draft is back on the canvas');
    assert.equal(client.updates.length, 1, 'and saved to the server');
    assert.equal(store.draft, null, 'a successful save clears the draft');
    await view.unmount();
  });

  it('drops a declined draft and loads the server board', async () => {
    const client = fakeClient({ id: 'b1', owner_id: 'u1', revision: 3, snapshot: snapshot([note('server')]), created_at: '' });
    const store = memoryDraftStore({ userId: 'u1', boardId: 'b1', baseRevision: 3, snapshot: snapshot([note('local')]), savedAt: 0 });
    let loaded = null;
    const canvas = { getSnapshot: () => snapshot([]), loadSnapshot: value => { loaded = value; }, isInteracting: () => false };
    const view = await mount({ client, store, canvas, confirm: () => false });
    assert.deepEqual(loaded.shapes.map(shape => shape.id), ['server']);
    assert.equal(store.draft, null);
    await view.unmount();
  });

  it('waits for a stroke in progress before saving or copying a draft', async () => {
    const client = fakeClient({ id: 'b1', owner_id: 'u1', revision: 1, snapshot: snapshot([]), created_at: '' });
    const store = memoryDraftStore();
    let interacting = true;
    let snapshots = 0;
    const canvas = {
      getSnapshot: () => { snapshots += 1; return snapshot([note('ink')]); },
      loadSnapshot: () => {},
      isInteracting: () => interacting,
    };
    const view = await mount({ client, store, canvas });
    snapshots = 0;
    await act(async () => { view.persistence.markDirty(); });
    await wait(1700);
    assert.equal(client.updates.length, 0, 'no save while the pen is down');
    assert.equal(snapshots, 0, 'and no snapshot is taken mid-stroke');
    assert.equal(store.draft, null, 'no draft copy mid-stroke either');
    interacting = false;
    await wait(500);
    assert.equal(client.updates.length, 1, 'the save runs once the stroke is done');
    assert.equal(store.draft, null, 'a saved board leaves no stale draft');
    await view.unmount();
  });
});

describe('board persistence with live sync', () => {
  it('exposes the board id once loaded, reports saves, and continues from an adopted revision', async () => {
    const client = fakeClient({ id: 'b1', owner_id: 'u1', revision: 3, snapshot: snapshot([note('server')]), created_at: '' });
    let loaded = null;
    const canvas = {
      getSnapshot: () => loaded ?? snapshot([]),
      loadSnapshot: value => { loaded = value; },
      isInteracting: () => false,
    };
    const saved = [];
    const container = document.createElement('div');
    const root = createRoot(container);
    let persistence;
    const canvasRef = { current: canvas };
    function Host() {
      // An inline confirmReplace, as a careless caller would pass: it must not reload the board each render.
      persistence = useBoardPersistence({ client, userId: 'u1', canvasRef, confirmReplace: () => true, draftStore: null, onSaved: revision => saved.push(revision) });
      return null;
    }
    await act(async () => { root.render(React.createElement(Host)); });
    await wait(20);
    assert.equal(persistence.boardId, 'b1');

    // Another device saved revision 9 and this device already holds its content.
    persistence.adoptRevision(9);
    persistence.adoptRevision(2);
    await act(async () => { persistence.markDirty(); });
    await act(async () => { await persistence.flush(); });
    assert.equal(client.updates.at(-1).expectedRevision, 9, 'the save continues from the adopted revision, never backwards');
    assert.deepEqual(saved, [4]);
    await act(async () => root.unmount());
  });
});
