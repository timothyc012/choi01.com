import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createServer } from 'vite';

let server;
let createByteRangeStream;
let parseByteRange;
let readBoundedBytes;
let onRequest;
before(async () => {
  server = await createServer({ logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
  ({ createByteRangeStream, parseByteRange, readBoundedBytes } = await server.ssrLoadModule('/functions/_lib/audioByteRange.ts'));
  ({ onRequest } = await server.ssrLoadModule('/functions/zebra/audio/[file].ts'));
});
after(async () => { await server?.close(); });

const bytes = Uint8Array.from({ length: 8 }, (_, index) => index);
const asset = (_request, body = bytes, headers = {}) => new Response(body, {
  headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': String(body.length), ETag: '"v1"', 'Last-Modified': 'Wed, 21 Oct 2015 07:28:00 GMT', ...headers },
});
function context(request, fetchAsset = asset, file = 'w_test.mp3') {
  const waited = [];
  return {
    value: { request, params: { file }, env: { ASSETS: { fetch: fetchAsset } }, waitUntil(promise) { waited.push(promise); } },
    waited,
  };
}
async function withFixedLengthStream(callback) {
  const prior = globalThis.FixedLengthStream;
  globalThis.FixedLengthStream = class extends TransformStream {
    constructor(_length) { super(); }
  };
  try { return await callback(); }
  finally {
    if (prior === undefined) delete globalThis.FixedLengthStream;
    else globalThis.FixedLengthStream = prior;
  }
}

 test('parses closed, open-ended, suffix and clamped byte ranges', () => {
  assert.deepEqual(parseByteRange('bytes=0-3', 8), { start: 0, end: 3 });
  assert.deepEqual(parseByteRange('bytes=4-', 8), { start: 4, end: 7 });
  assert.deepEqual(parseByteRange('bytes=-3', 8), { start: 5, end: 7 });
  assert.deepEqual(parseByteRange('bytes=6-99', 8), { start: 6, end: 7 });
  assert.deepEqual(parseByteRange('bytes=-99', 8), { start: 0, end: 7 });
});

test('marks zero suffix, inverted, empty-resource and out-of-bounds ranges unsatisfiable', () => {
  assert.deepEqual(parseByteRange('bytes=-0', 8), { unsatisfiable: true });
  assert.deepEqual(parseByteRange('bytes=5-4', 8), { unsatisfiable: true });
  assert.deepEqual(parseByteRange('bytes=8-', 8), { unsatisfiable: true });
  assert.deepEqual(parseByteRange('bytes=0-0', 0), { unsatisfiable: true });
});

test('ignores malformed, unknown-unit, and multiple-range headers', () => {
  assert.equal(parseByteRange('items=0-1', 8), null);
  assert.equal(parseByteRange('bytes=0-1,4-5', 8), null);
  assert.equal(parseByteRange('bytes=-', 8), null);
  assert.equal(parseByteRange('bytes=3-2x', 8), null);
});

test('streams only the requested bytes and cancels the source after the window', async () => {
  let cancelled = false;
  const source = new ReadableStream({
    start(controller) {
      controller.enqueue(Uint8Array.of(0, 1));
      controller.enqueue(Uint8Array.of(2, 3, 4));
      controller.enqueue(Uint8Array.of(5, 6, 7));
    },
    cancel() { cancelled = true; },
  });
  const actual = new Uint8Array(await new Response(createByteRangeStream(source, 2, 5)).arrayBuffer());
  assert.deepEqual([...actual], [2, 3, 4, 5]);
  assert.equal(cancelled, true);
});

test('GET returns a real 206 byte slice with correct response metadata', async () => {
  await withFixedLengthStream(async () => {
    const call = context(new Request('https://example.test/zebra/audio/w_test.mp3', { headers: { Range: 'bytes=2-5', 'If-None-Match': '"old"' } }));
    const response = await onRequest(call.value);
    const [actual] = await Promise.all([response.arrayBuffer(), ...call.waited]);
    assert.equal(response.status, 206);
    assert.equal(response.headers.get('Content-Range'), 'bytes 2-5/8');
    assert.equal(response.headers.get('Content-Length'), '4');
    assert.equal(response.headers.get('Accept-Ranges'), 'bytes');
    assert.equal(response.headers.get('ETag'), '"v1"');
    assert.deepEqual([...new Uint8Array(actual)], [2, 3, 4, 5]);
  });
});
test('a range remains correct when the Pages asset response omits Content-Length', async () => {
  const missingLengthAsset = async () => new Response(new ReadableStream({
    start(controller) {
      controller.enqueue(Uint8Array.of(0, 1, 2));
      controller.enqueue(Uint8Array.of(3, 4, 5, 6, 7));
      controller.close();
    },
  }), { headers: { 'Content-Type': 'audio/mpeg', ETag: '"v1"' } });
  const call = context(new Request('https://example.test/zebra/audio/w_test.mp3', { headers: { Range: 'bytes=2-5' } }), missingLengthAsset);
  const response = await onRequest(call.value);
  assert.equal(response.status, 206);
  assert.equal(response.headers.get('Content-Range'), 'bytes 2-5/8');
  assert.equal(response.headers.get('Content-Length'), '4');
  assert.deepEqual([...new Uint8Array(await response.arrayBuffer())], [2, 3, 4, 5]);
});

test('bounded fallback rejects oversized asset streams', async () => {
  let cancelled = false;
  const source = new ReadableStream({
    start(controller) { controller.enqueue(new Uint8Array(5)); },
    cancel() { cancelled = true; },
  });
  await assert.rejects(readBoundedBytes(source, 4), /exceeds 4 byte fallback limit/);
  assert.equal(cancelled, true);
});

test('HEAD ignores Range and returns full-file metadata', async () => {
  const call = context(new Request('https://example.test/zebra/audio/w_test.mp3', { method: 'HEAD', headers: { Range: 'bytes=0-1' } }));
  const response = await onRequest(call.value);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('Content-Length'), '8');
  assert.equal(response.headers.get('Accept-Ranges'), 'bytes');
});

test('unsatisfiable ranges return 416 with a zero-length body', async () => {
  const call = context(new Request('https://example.test/zebra/audio/w_test.mp3', { headers: { Range: 'bytes=8-' } }));
  const response = await onRequest(call.value);
  assert.equal(response.status, 416);
  assert.equal(response.headers.get('Content-Range'), 'bytes */8');
  assert.equal(response.headers.get('Content-Length'), '0');
  assert.equal(await response.text(), '');
});

test('If-Range mismatch and malformed ranges return the full representation', async () => {
  const mismatch = context(new Request('https://example.test/zebra/audio/w_test.mp3', { headers: { Range: 'bytes=0-1', 'If-Range': '"old"' } }));
  const mismatchResponse = await onRequest(mismatch.value);
  assert.equal(mismatchResponse.status, 200);
  assert.deepEqual([...new Uint8Array(await mismatchResponse.arrayBuffer())], [...bytes]);

  const malformed = context(new Request('https://example.test/zebra/audio/w_test.mp3', { headers: { Range: 'bytes=0-1,4-5' } }));
  const malformedResponse = await onRequest(malformed.value);
  assert.equal(malformedResponse.status, 200);
  assert.deepEqual([...new Uint8Array(await malformedResponse.arrayBuffer())], [...bytes]);
});

test('matching If-Range ETag selects a range and preserved If-None-Match returns 304', async () => {
  await withFixedLengthStream(async () => {
    const ranged = context(new Request('https://example.test/zebra/audio/w_test.mp3', { headers: { Range: 'bytes=-2', 'If-Range': '"v1"' } }));
    const partial = await onRequest(ranged.value);
    const [actual] = await Promise.all([partial.arrayBuffer(), ...ranged.waited]);
    assert.equal(partial.status, 206);
    assert.deepEqual([...new Uint8Array(actual)], [6, 7]);
  });
  const conditional = context(
    new Request('https://example.test/zebra/audio/w_test.mp3', { headers: { 'If-None-Match': '"v1"' } }),
    async (request) => request.headers.get('If-None-Match') === '"v1"'
      ? new Response(null, { status: 304, headers: { ETag: '"v1"' } })
      : asset(request),
  );
  const notModified = await onRequest(conditional.value);
  assert.equal(notModified.status, 304);
  assert.equal(notModified.headers.get('ETag'), '"v1"');
});

test('If-Range HTTP date requires an exact Last-Modified match', async () => {
  await withFixedLengthStream(async () => {
    const matching = context(new Request('https://example.test/zebra/audio/w_test.mp3', { headers: { Range: 'bytes=0-1', 'If-Range': 'Wed, 21 Oct 2015 07:28:00 GMT' } }));
    const partial = await onRequest(matching.value);
    const [actual] = await Promise.all([partial.arrayBuffer(), ...matching.waited]);
    assert.equal(partial.status, 206);
    assert.deepEqual([...new Uint8Array(actual)], [0, 1]);
  });

  const future = context(new Request('https://example.test/zebra/audio/w_test.mp3', { headers: { Range: 'bytes=0-1', 'If-Range': 'Wed, 21 Oct 2015 07:29:00 GMT' } }));
  const full = await onRequest(future.value);
  assert.equal(full.status, 200);
  assert.deepEqual([...new Uint8Array(await full.arrayBuffer())], [...bytes]);
});

test('unknown names and SPA HTML fallbacks are genuine empty 404s', async () => {
  let calls = 0;
  const unknown = context(new Request('https://example.test/zebra/audio/index.html'), async () => { calls++; return asset(new Request('https://example.test')); }, 'index.html');
  assert.equal((await onRequest(unknown.value)).status, 404);
  assert.equal(calls, 0);
  const fallback = context(new Request('https://example.test/zebra/audio/w_missing.mp3'), async () => new Response('<html>home</html>', { headers: { 'Content-Type': 'text/html' } }));
  const response = await onRequest(fallback.value);
  assert.equal(response.status, 404);
  assert.equal(await response.text(), '');
});

test('unsupported methods return 405 without reaching the asset binding', async () => {
  const call = context(new Request('https://example.test/zebra/audio/w_test.mp3', { method: 'POST' }), async () => { throw new Error('unexpected asset access'); });
  const response = await onRequest(call.value);
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('Allow'), 'GET, HEAD');
});
