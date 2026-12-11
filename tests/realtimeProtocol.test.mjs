import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  MAX_LIST_ITEMS,
  MAX_TEXT_BYTES,
  outgoingFor,
  parseClientMessage,
} from '../workers/realtime/src/protocol.ts';

const sender = { clientId: 'client-a', color: '#e6194b' };

test('malformed JSON is rejected', () => {
  assert.equal(parseClientMessage('not json'), null);
  assert.equal(parseClientMessage(''), null);
});

test('non-object top-level values are rejected', () => {
  assert.equal(parseClientMessage('null'), null);
  assert.equal(parseClientMessage('42'), null);
  assert.equal(parseClientMessage('"hello"'), null);
  assert.equal(parseClientMessage('[1,2,3]'), null);
});

test('unknown message types are rejected', () => {
  assert.equal(parseClientMessage('{"type":"nope"}'), null);
});

test('oversize text is rejected', () => {
  const big = JSON.stringify({ type: 'presence', x: 0, y: 0, name: 'a'.repeat(MAX_TEXT_BYTES) });
  assert.ok(new TextEncoder().encode(big).length > MAX_TEXT_BYTES);
  assert.equal(parseClientMessage(big), null);
});

test('non-finite coordinates are rejected', () => {
  // 1e999 parses to Infinity: a finite check must reject it, not JSON.parse.
  assert.equal(parseClientMessage('{"type":"presence","x":1e999,"y":0}'), null);
  assert.equal(parseClientMessage('{"type":"presence","x":0,"y":-1e999}'), null);
  assert.equal(parseClientMessage('{"type":"presence","x":"12","y":0}'), null);
});

test('presence with null coordinates is accepted', () => {
  assert.deepEqual(parseClientMessage('{"type":"presence","x":null,"y":null}'), {
    type: 'presence',
    x: null,
    y: null,
  });
});

test('upserts above the cap are rejected', () => {
  const upserts = new Array(MAX_LIST_ITEMS + 1).fill(0).map(() => ({}));
  const message = JSON.stringify({ type: 'changes', upserts, removes: [] });
  assert.equal(parseClientMessage(message), null);
});

test('removes above the cap are rejected', () => {
  const removes = new Array(MAX_LIST_ITEMS + 1).fill('id');
  const message = JSON.stringify({ type: 'changes', upserts: [], removes });
  assert.equal(parseClientMessage(message), null);
});

test('changes with non-object upserts or non-string removes are rejected', () => {
  assert.equal(parseClientMessage('{"type":"changes","upserts":[1],"removes":[]}'), null);
  assert.equal(parseClientMessage('{"type":"changes","upserts":[],"removes":[1]}'), null);
});

test('presence is relayed with clientId and colour', () => {
  const message = parseClientMessage('{"type":"presence","x":10,"y":20,"name":"Ana"}');
  assert.deepEqual(outgoingFor(message, sender), {
    type: 'presence',
    clientId: 'client-a',
    color: '#e6194b',
    x: 10,
    y: 20,
    name: 'Ana',
  });
});

test('presence without a name omits the name field', () => {
  const message = parseClientMessage('{"type":"presence","x":10,"y":20}');
  assert.deepEqual(outgoingFor(message, sender), {
    type: 'presence',
    clientId: 'client-a',
    color: '#e6194b',
    x: 10,
    y: 20,
  });
});

test('changes are relayed as-is plus clientId', () => {
  const message = parseClientMessage(
    '{"type":"changes","upserts":[{"id":"a","x":1}],"removes":["old"],"baseRevision":3}',
  );
  assert.deepEqual(outgoingFor(message, sender), {
    type: 'changes',
    clientId: 'client-a',
    upserts: [{ id: 'a', x: 1 }],
    removes: ['old'],
    baseRevision: 3,
  });
});

test('rejects a presence name longer than a device label', () => {
  assert.equal(parseClientMessage(JSON.stringify({ type: 'presence', x: 1, y: 2, name: 'x'.repeat(41) })), null);
  assert.equal(parseClientMessage(JSON.stringify({ type: 'presence', x: 1, y: 2, name: 'iPad' })).name, 'iPad');
});