/**
 * Pure parts of on-device handwriting recognition, kept free of browser and
 * ONNX APIs so Node tests can exercise them.
 *
 * The recognizer is the Korean handwriting model zero1-dedoc uses for
 * `ocrRec: "handwriting"` (PP-OCRv5 korean rec fine-tuned on handwriting,
 * Apache-2.0). Pre- and post-processing follow zero1-dedoc's
 * src/ocr/engine.ts and crop.ts: height-48 line crops, BGR CHW input scaled
 * to (x/255-0.5)/0.5 with zero padding to a 320 px minimum width, and greedy
 * CTC decoding with class 0 = blank, 1..N = dictionary, N+1 = space.
 */

export const REC_HEIGHT = 48;
export const REC_MIN_WIDTH = 320;
export const REC_MAX_WIDTH = 3200;

/** `PostProcess.character_dict` list from a PaddleOCR inference.yml. */
export function parseCharacterDict(yml: string): string[] {
  const chars: string[] = [];
  let inDict = false;
  let dictIndent = -1;
  for (const line of yml.split(/\r?\n/)) {
    if (!inDict) {
      const key = /^(\s*)character_dict:\s*$/.exec(line);
      if (key) { inDict = true; dictIndent = key[1].length; }
      continue;
    }
    const item = /^(\s*)- (.*)$/.exec(line);
    if (item && item[1].length >= dictIndent) {
      let value = item[2];
      if (value.length >= 2 && ((value.startsWith("'") && value.endsWith("'")) || (value.startsWith('"') && value.endsWith('"')))) {
        value = value.slice(1, -1).replace(/''/g, "'");
      }
      chars.push(value);
      continue;
    }
    if (line.trim() !== '') break;
  }
  return chars;
}

/** Greedy CTC: best class per step, collapse repeats, drop blanks. */
export function ctcGreedyDecode(data: ArrayLike<number>, steps: number, classes: number, dict: readonly string[]): { text: string; confidence: number } {
  let text = '';
  let previous = -1;
  let confidenceSum = 0;
  let count = 0;
  for (let t = 0; t < steps; t++) {
    const offset = t * classes;
    let best = 0;
    let bestValue = data[offset];
    for (let c = 1; c < classes; c++) {
      const value = data[offset + c];
      if (value > bestValue) { bestValue = value; best = c; }
    }
    const repeat = best === previous;
    previous = best;
    if (repeat || best === 0) continue;
    let probability = bestValue;
    if (probability > 1.0001 || probability < 0) {
      // Logits rather than softmax output: normalise this step only.
      let denominator = 0;
      for (let c = 0; c < classes; c++) denominator += Math.exp(data[offset + c] - bestValue);
      probability = 1 / denominator;
    }
    confidenceSum += probability;
    count++;
    text += best <= dict.length ? dict[best - 1] : best === dict.length + 1 ? ' ' : '';
  }
  return { text, confidence: count ? confidenceSum / count : 0 };
}

/**
 * Ink strength per pixel (0 = paper, 255 = darkest ink) from RGBA composited
 * on white and stretched so the strongest ink is 255. Light pens (yellow,
 * highlighter) therefore read as clearly as black ones.
 */
export function inkStrength(rgba: ArrayLike<number>, width: number, height: number): Uint8Array {
  const raw = new Float32Array(width * height);
  let max = 0;
  for (let i = 0; i < raw.length; i++) {
    const alpha = rgba[i * 4 + 3] / 255;
    const luminance = 0.299 * rgba[i * 4] + 0.587 * rgba[i * 4 + 1] + 0.114 * rgba[i * 4 + 2];
    const darkness = alpha * (255 - luminance);
    raw[i] = darkness;
    if (darkness > max) max = darkness;
  }
  const out = new Uint8Array(raw.length);
  if (max < 8) return out;
  for (let i = 0; i < raw.length; i++) out[i] = Math.min(255, Math.round((raw[i] / max) * 255));
  return out;
}

export interface InkLine { readonly x0: number; readonly y0: number; readonly x1: number; readonly y1: number }

/**
 * Split an ink image into text lines by its row profile. Gaps shorter than a
 * third of the typical line height (a Korean vowel stroke, a dot) stay inside
 * a line; the result is ordered top to bottom with each line's ink box.
 */
export function splitInkLines(ink: Uint8Array, width: number, height: number, threshold = 64): InkLine[] {
  // A row belongs to writing only with more than a sliver of ink: a vertical
  // bracket, arrow shaft or margin line must not chain separate lines together.
  const minRowInk = Math.max(2, Math.ceil(width * 0.012));
  const rowHasInk = new Array<boolean>(height).fill(false);
  for (let y = 0; y < height; y++) {
    let count = 0;
    for (let x = 0; x < width; x++) if (ink[y * width + x] >= threshold && ++count >= minRowInk) { rowHasInk[y] = true; break; }
  }
  const runs: Array<{ y0: number; y1: number }> = [];
  for (let y = 0; y < height; y++) {
    if (!rowHasInk[y]) continue;
    const start = y;
    while (y + 1 < height && rowHasInk[y + 1]) y++;
    runs.push({ y0: start, y1: y + 1 });
  }
  if (runs.length === 0) return [];
  const heights = runs.map(run => run.y1 - run.y0).sort((a, b) => a - b);
  const typical = Math.max(heights[heights.length - 1] * 0.5, heights[Math.floor(heights.length / 2)]);
  const merged: Array<{ y0: number; y1: number }> = [runs[0]];
  for (const run of runs.slice(1)) {
    const last = merged[merged.length - 1];
    const gap = run.y0 - last.y1;
    const small = run.y1 - run.y0 < typical * 0.4 || last.y1 - last.y0 < typical * 0.4;
    if (gap < typical / 3 || (small && gap < typical * 0.6)) last.y1 = run.y1;
    else merged.push({ ...run });
  }
  return merged.map(({ y0, y1 }) => {
    let x0 = width;
    let x1 = 0;
    for (let y = y0; y < y1; y++) {
      for (let x = 0; x < width; x++) {
        if (ink[y * width + x] < threshold) continue;
        if (x < x0) x0 = x;
        if (x + 1 > x1) x1 = x + 1;
      }
    }
    return { x0, y0, x1, y1 };
  });
}

/**
 * One line as the recognizer's input tensor data [1, 3, 48, W]: black ink on
 * white with a margin, resized to height 48 (bilinear), BGR planes scaled to
 * (x/255-0.5)/0.5, right side zero-padded up to REC_MIN_WIDTH.
 */
export function lineTensor(ink: Uint8Array, width: number, line: InkLine): { data: Float32Array; width: number } {
  const lineHeight = line.y1 - line.y0;
  const margin = Math.max(2, Math.round(lineHeight * 0.15));
  const sx0 = line.x0 - margin;
  const sy0 = line.y0 - margin;
  const sw = line.x1 - line.x0 + margin * 2;
  const sh = lineHeight + margin * 2;
  const rw = Math.min(REC_MAX_WIDTH, Math.max(16, Math.round((sw * REC_HEIGHT) / sh)));
  const bw = Math.max(REC_MIN_WIDTH, rw);
  const plane = REC_HEIGHT * bw;
  const data = new Float32Array(3 * plane);
  const imageHeight = ink.length / width;
  const sample = (x: number, y: number) => {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    if (ix < 0 || iy < 0 || ix >= width || iy >= imageHeight) return 0;
    return ink[iy * width + ix];
  };
  for (let y = 0; y < REC_HEIGHT; y++) {
    const fy = sy0 + ((y + 0.5) * sh) / REC_HEIGHT - 0.5;
    const y0 = Math.floor(fy);
    const wy = fy - y0;
    for (let x = 0; x < rw; x++) {
      const fx = sx0 + ((x + 0.5) * sw) / rw - 0.5;
      const x0 = Math.floor(fx);
      const wx = fx - x0;
      const strength = (1 - wy) * ((1 - wx) * sample(x0, y0) + wx * sample(x0 + 1, y0))
        + wy * ((1 - wx) * sample(x0, y0 + 1) + wx * sample(x0 + 1, y0 + 1));
      const value = (255 - strength) / 127.5 - 1;
      const index = y * bw + x;
      data[index] = value;
      data[index + plane] = value;
      data[index + 2 * plane] = value;
    }
  }
  return { data, width: bw };
}
