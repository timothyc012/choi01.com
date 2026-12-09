/**
 * On-device handwriting recognition for the canvas "글자로 변환" button.
 *
 * Everything runs in the browser (iPad Safari included): the selected ink
 * never leaves the device. The model and its dictionary are downloaded once
 * from a pinned Hugging Face revision, checked against the SHA-256 values
 * zero1-dedoc pins (src/ocr/models.ts, OCR_HANDWRITING_REC_*), and kept in
 * Cache Storage for later and offline use. ONNX Runtime Web is loaded only
 * when the first conversion starts, so the canvas page does not pay for it.
 */
import { ctcGreedyDecode, inkStrength, lineTensor, parseCharacterDict, REC_HEIGHT, splitInkLines } from './handwritingOcrCore';
import ortWasmUrl from 'onnxruntime-web/ort-wasm-simd-threaded.wasm?url';
import ortGlueUrl from 'onnxruntime-web/ort-wasm-simd-threaded.mjs?url';

const REVISION = 'e28b61b77df91aa024f9bbf5af962289ad0a8fa8';
const MODEL = {
  url: `https://huggingface.co/Rebeccaaaaaaaa/korean-handwriting-rec/resolve/${REVISION}/model/rec_korean_hw.onnx`,
  sha256: '30b50029ba534c22ee34b4a250f7cd79b6a74ff1439e6487835520710fbb314b',
};
const DICT = {
  url: `https://huggingface.co/Rebeccaaaaaaaa/korean-handwriting-rec/resolve/${REVISION}/model/ppocrv5_korean_dict.yml`,
  sha256: '65a89ddc425eecb0e5495e6533edbb5531ba52112db80f423624f3a7c9076bee',
};
const CACHE_NAME = 'choi01-handwriting-ocr-v1.2';

export class HandwritingOcrError extends Error {}

type OrtModule = typeof import('onnxruntime-web/wasm');
type Recognizer = { readonly ort: OrtModule; readonly session: import('onnxruntime-web/wasm').InferenceSession; readonly dict: string[] };

let recognizer: Promise<Recognizer> | null = null;

async function sha256Hex(bytes: ArrayBuffer): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}

/** Cached bytes when their hash still matches, otherwise a fresh verified download. */
async function verifiedBytes(asset: { url: string; sha256: string }): Promise<ArrayBuffer> {
  const cache = typeof caches === 'undefined' ? null : await caches.open(CACHE_NAME).catch(() => null);
  const cached = await cache?.match(asset.url);
  if (cached) {
    const bytes = await cached.arrayBuffer();
    if (await sha256Hex(bytes) === asset.sha256) return bytes;
    await cache?.delete(asset.url);
  }
  let response: Response;
  try {
    response = await fetch(asset.url, { mode: 'cors', credentials: 'omit' });
  } catch {
    throw new HandwritingOcrError('손글씨 인식 모델을 받지 못했습니다. 처음 한 번은 인터넷 연결이 필요합니다.');
  }
  if (!response.ok) throw new HandwritingOcrError(`손글씨 인식 모델을 받지 못했습니다 (HTTP ${response.status}).`);
  const bytes = await response.arrayBuffer();
  if (await sha256Hex(bytes) !== asset.sha256) throw new HandwritingOcrError('받은 손글씨 인식 모델이 예상한 파일과 다릅니다.');
  await cache?.put(asset.url, new Response(bytes.slice(0))).catch(() => {});
  return bytes;
}

async function loadRecognizer(): Promise<Recognizer> {
  const [ort, modelBytes, dictBytes] = await Promise.all([
    import('onnxruntime-web/wasm'),
    verifiedBytes(MODEL),
    verifiedBytes(DICT),
  ]);
  // The site is not cross-origin isolated, so WASM runs single-threaded.
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.wasmPaths = { wasm: ortWasmUrl, mjs: ortGlueUrl };
  const dict = parseCharacterDict(new TextDecoder().decode(dictBytes));
  if (dict.length === 0) throw new HandwritingOcrError('손글씨 인식 사전을 읽지 못했습니다.');
  const session = await ort.InferenceSession.create(new Uint8Array(modelBytes), { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
  return { ort, session, dict };
}

function getRecognizer(): Promise<Recognizer> {
  if (!recognizer) {
    recognizer = loadRecognizer();
    // A failed load (offline, refused) may succeed on the next press.
    recognizer.catch(() => { recognizer = null; });
  }
  return recognizer;
}

async function imagePixels(image: Blob): Promise<{ rgba: Uint8ClampedArray; width: number; height: number }> {
  const bitmap = await createImageBitmap(image);
  try {
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new HandwritingOcrError('손글씨 이미지를 읽지 못했습니다.');
    context.drawImage(bitmap, 0, 0);
    return { rgba: context.getImageData(0, 0, bitmap.width, bitmap.height).data, width: bitmap.width, height: bitmap.height };
  } finally {
    bitmap.close();
  }
}

/** PNG of selected ink → recognized text, one line per written line. */
export async function recognizeHandwriting(image: Blob): Promise<string> {
  const [{ ort, session, dict }, pixels] = await Promise.all([getRecognizer(), imagePixels(image)]);
  const ink = inkStrength(pixels.rgba, pixels.width, pixels.height);
  const lines = splitInkLines(ink, pixels.width, pixels.height);
  const texts: string[] = [];
  for (const line of lines) {
    const input = lineTensor(ink, pixels.width, line);
    const tensor = new ort.Tensor('float32', input.data, [1, 3, REC_HEIGHT, input.width]);
    const output = await session.run({ [session.inputNames[0]]: tensor });
    const logits = output[session.outputNames[0]];
    const [, steps, classes] = logits.dims as readonly number[];
    if (classes !== dict.length + 2) throw new HandwritingOcrError('손글씨 인식 모델과 사전이 맞지 않습니다.');
    const { text } = ctcGreedyDecode(logits.data as Float32Array, steps, classes, dict);
    if (text.trim()) texts.push(text.trim());
  }
  return texts.join('\n');
}
