export type ByteRange = { start: number; end: number };
export type ByteRangeResult = ByteRange | { unsatisfiable: true } | null;

export const MAX_BUFFERED_AUDIO_BYTES = 1024 * 1024;

export class AudioSizeLimitError extends RangeError {}

/** Collect an asset only when its byte length is unavailable, with a strict memory bound. */
export async function readBoundedBytes(source: ReadableStream<Uint8Array>, limit = MAX_BUFFERED_AUDIO_BYTES): Promise<Uint8Array> {
  const reader = source.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (!value?.byteLength) continue;
      if (value.byteLength > limit - length) {
        await reader.cancel();
        throw new AudioSizeLimitError(`Audio asset exceeds ${limit} byte fallback limit`);
      }
      chunks.push(value);
      length += value.byteLength;
    }
    if (chunks.length === 0) return new Uint8Array();
    if (chunks.length === 1) return chunks[0].subarray(0, length);
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return bytes;
  } finally {
    reader.releaseLock();
  }
}

export function isSingleByteRange(header: string | null): boolean {
  return Boolean(header && /^bytes=(?:\d+-\d*|-\d+)$/i.test(header.trim()));
}

/** Parse a single RFC 9110 byte range. null means ignore the header; unsatisfiable is a 416. */
export function parseByteRange(header: string | null, size: number): ByteRangeResult {
  if (!header || !Number.isSafeInteger(size) || size < 0) return null;
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim());
  if (!match || (!match[1] && !match[2])) return null;

  const total = BigInt(size);
  if (match[1]) {
    const start = BigInt(match[1]);
    const requestedEnd = match[2] ? BigInt(match[2]) : total - 1n;
    if (start >= total || requestedEnd < start) return { unsatisfiable: true };
    return { start: Number(start), end: Number(requestedEnd >= total ? total - 1n : requestedEnd) };
  }

  const suffixLength = BigInt(match[2]);
  if (suffixLength === 0n || total === 0n) return { unsatisfiable: true };
  return { start: Number(suffixLength >= total ? 0n : total - suffixLength), end: Number(total - 1n) };
}

/** Stream only the selected window, retaining source chunk views and cancelling at the end. */
export function createByteRangeStream(source: ReadableStream<Uint8Array>, start: number, end: number): ReadableStream<Uint8Array> {
  const reader = source.getReader();
  let skipped = 0;
  let remaining = end - start + 1;
  let released = false;

  function release() {
    if (!released) {
      released = true;
      reader.releaseLock();
    }
  }

  async function stop() {
    try {
      await reader.cancel();
    } finally {
      release();
    }
  }

  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        while (skipped < start) {
          const { value, done } = await reader.read();
          if (done) throw new RangeError('Asset ended before requested byte range');
          if (!value?.byteLength) continue;
          const available = start - skipped;
          if (value.byteLength <= available) {
            skipped += value.byteLength;
            continue;
          }
          const selected = value.subarray(available, Math.min(value.byteLength, available + remaining));
          skipped += available;
          remaining -= selected.byteLength;
          controller.enqueue(selected);
          if (remaining === 0) {
            await stop();
            controller.close();
          }
          return;
        }

        if (remaining <= 0) {
          await stop();
          controller.close();
          return;
        }
        const { value, done } = await reader.read();
        if (done) throw new RangeError('Asset ended before requested byte range');
        if (!value?.byteLength) return;
        const selected = value.subarray(0, Math.min(value.byteLength, remaining));
        remaining -= selected.byteLength;
        controller.enqueue(selected);
        if (remaining === 0) {
          await stop();
          controller.close();
        }
      } catch (error) {
        try { release(); } catch { /* The stream already owns the lock release. */ }
        controller.error(error);
      }
    },
    async cancel(reason) {
      try {
        await reader.cancel(reason);
      } finally {
        release();
      }
    },
  });
}
