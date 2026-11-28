import { parseOxideSnapshot } from '../../src/canvas/oxideSnapshot';

/**
 * D1 permits a 2,000,000-byte string or row. Reserve 10 KB for the row's
 * id/owner/revision/timestamps and SQLite record overhead, while retaining
 * support for authenticated boards with embedded raster/PDF-preview data.
 */
export const MAX_OXIDE_SNAPSHOT_BYTES = 1_990_000;
/** PUT adds a small CAS envelope around an otherwise valid snapshot. */
export const MAX_OXIDE_REQUEST_BYTES = MAX_OXIDE_SNAPSHOT_BYTES + 1_024;

export class OxideBoardInputError extends Error {
  constructor(readonly status: 400 | 413, message: string) {
    super(message);
  }
}

async function readBodyWithinLimit(request: Request, limit: number): Promise<string> {
  const declaredLength = request.headers.get('content-length');
  if (declaredLength && (!/^\d+$/.test(declaredLength) || Number(declaredLength) > limit)) {
    throw new OxideBoardInputError(413, 'oxide board request is too large');
  }
  if (!request.body) return '';
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      bytes += chunk.value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        throw new OxideBoardInputError(413, 'oxide board request is too large');
      }
      chunks.push(chunk.value);
    }
  } finally {
    reader.releaseLock();
  }
  const body = new Uint8Array(bytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

export async function readOxideBoardJson(request: Request): Promise<unknown> {
  const text = await readBodyWithinLimit(request, MAX_OXIDE_REQUEST_BYTES);
  try {
    return JSON.parse(text);
  } catch {
    throw new OxideBoardInputError(400, 'body must be JSON');
  }
}

export function parseOxideSnapshotValue(raw: unknown): unknown {
  let snapshot: unknown;
  try {
    snapshot = parseOxideSnapshot(raw);
  } catch (cause) {
    throw new OxideBoardInputError(400, cause instanceof Error ? cause.message : 'invalid oxide snapshot');
  }
  const serialized = JSON.stringify(snapshot);
  if (new TextEncoder().encode(serialized).byteLength > MAX_OXIDE_SNAPSHOT_BYTES) {
    throw new OxideBoardInputError(413, 'oxide board snapshot, including inline attachments, exceeds the D1 storage limit');
  }
  return snapshot;
}

/** Parses an untrusted request body before D1 is touched. */
export async function parseOxideSnapshotBody(request: Request): Promise<unknown> {
  return parseOxideSnapshotValue(await readOxideBoardJson(request));
}

export function sameOxideSnapshot(left: unknown, right: unknown): boolean {
  return JSON.stringify(left) === JSON.stringify(right);
}
