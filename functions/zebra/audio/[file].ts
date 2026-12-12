import {
  AudioSizeLimitError,
  createByteRangeStream,
  isSingleByteRange,
  MAX_BUFFERED_AUDIO_BYTES,
  parseByteRange,
  readBoundedBytes,
} from '../../_lib/audioByteRange';

const AUDIO_NAME = /^(?:w|s|sent|letter)_[a-z0-9]+(?:_[a-z0-9]+)*\.mp3$/;

function notFound(): Response {
  return new Response(null, { status: 404, headers: { 'Content-Length': '0' } });
}

function badGateway(message: string): Response {
  return new Response(message, { status: 502, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

function audioHeaders(source: Response): Headers {
  const headers = new Headers(source.headers);
  headers.set('Content-Type', 'audio/mpeg');
  headers.set('Accept-Ranges', 'bytes');
  return headers;
}

function ifRangeMatches(value: string, etag: string | null, lastModified: string | null): boolean {
  const validator = value.trim();
  if (validator.startsWith('"') || validator.startsWith('W/')) {
    return !validator.startsWith('W/') && etag !== null && validator === etag.trim();
  }
  const requestedDate = Date.parse(validator);
  const modifiedDate = lastModified ? Date.parse(lastModified) : Number.NaN;
  return Number.isFinite(requestedDate) && Number.isFinite(modifiedDate) && requestedDate === modifiedDate;
}

export const onRequest: PagesFunction = async (context) => {
  const { request } = context;
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD', 'Content-Length': '0' } });
  }

  const file = context.params.file;
  if (typeof file !== 'string' || !AUDIO_NAME.test(file)) return notFound();

  const assetUrl = new URL(request.url);
  assetUrl.pathname = `/zebra/audio/${file}`;
  const assetHeaders = new Headers();
  for (const name of ['If-None-Match', 'If-Modified-Since', 'If-Match', 'If-Unmodified-Since']) {
    const value = request.headers.get(name);
    if (value) assetHeaders.set(name, value);
  }
  const assetRequest = new Request(assetUrl, { method: 'GET', headers: assetHeaders });
  const asset = await context.env.ASSETS.fetch(assetRequest);

  if (asset.status === 304) {
    return new Response(null, { status: 304, headers: audioHeaders(asset) });
  }
  if (asset.status === 404) {
    await asset.body?.cancel();
    return notFound();
  }
  if (asset.status !== 200 || asset.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase() !== 'audio/mpeg') {
    if (asset.status === 200) {
      await asset.body?.cancel();
      return notFound();
    }
    return new Response(asset.body, { status: asset.status, statusText: asset.statusText, headers: asset.headers });
  }

  const headers = audioHeaders(asset);
  const sizeHeader = headers.get('Content-Length');
  const parsedSize = sizeHeader && /^\d+$/.test(sizeHeader) ? Number(sizeHeader) : Number.NaN;
  const hasSize = Number.isSafeInteger(parsedSize) && parsedSize >= 0;
  const rangeHeader = request.method === 'GET' ? request.headers.get('Range') : null;
  const ifRangeHeader = request.method === 'GET' ? request.headers.get('If-Range') : null;
  const useRange = Boolean(rangeHeader && isSingleByteRange(rangeHeader))
    && !(ifRangeHeader && !ifRangeMatches(ifRangeHeader, headers.get('ETag'), headers.get('Last-Modified')));

  if (request.method === 'GET' && !useRange) {
    if (!asset.body && (!hasSize || parsedSize > 0)) return badGateway('Audio asset body is unavailable');
    return new Response(asset.body, { status: 200, statusText: asset.statusText, headers });
  }

  let bytes: Uint8Array | undefined;
  let size = hasSize ? parsedSize : Number.NaN;
  if (request.method === 'HEAD' || !hasSize) {
    if (!asset.body) {
      if (hasSize && parsedSize === 0) bytes = new Uint8Array();
      else return badGateway('Audio asset body is unavailable');
    } else {
      try {
        bytes = await readBoundedBytes(asset.body, MAX_BUFFERED_AUDIO_BYTES);
      } catch (error) {
        if (error instanceof AudioSizeLimitError) return badGateway(`Audio asset exceeds ${MAX_BUFFERED_AUDIO_BYTES} byte fallback limit`);
        throw error;
      }
    }
    size = bytes.byteLength;
    headers.set('Content-Length', String(size));
    if (request.method === 'HEAD') return new Response(bytes, { status: 200, headers });
  }

  const range = parseByteRange(rangeHeader, size);
  if (range === null) {
    if (bytes) return new Response(bytes, { status: 200, statusText: asset.statusText, headers });
    if (!asset.body && size > 0) return badGateway('Audio asset body is unavailable');
    return new Response(asset.body, { status: 200, statusText: asset.statusText, headers });
  }
  if ('unsatisfiable' in range) {
    await asset.body?.cancel();
    headers.set('Content-Range', `bytes */${size}`);
    headers.set('Content-Length', '0');
    return new Response(null, { status: 416, headers });
  }

  const length = range.end - range.start + 1;
  headers.set('Content-Range', `bytes ${range.start}-${range.end}/${size}`);
  headers.set('Content-Length', String(length));
  if (bytes) return new Response(bytes.subarray(range.start, range.end + 1), { status: 206, headers });
  if (!asset.body) return badGateway('Audio asset body is unavailable');

  const fixed = new FixedLengthStream(length);
  const pump = createByteRangeStream(asset.body, range.start, range.end).pipeTo(fixed.writable);
  context.waitUntil(pump);
  return new Response(fixed.readable, { status: 206, headers });
};
