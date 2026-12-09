/**
 * System-clipboard input for the canvas: screenshots, photos and plain text.
 *
 * Shapes copied inside the canvas travel as marked JSON text. Anything else a
 * user copies -- an iPad screenshot, a photo, a paragraph -- arrives as an
 * image blob or plain text and is turned into an image or text shape here.
 */

/** Largest bitmap side kept from a pasted image; bigger images are scaled down. */
export const PASTED_IMAGE_MAX_PIXELS = 2048;
/** Largest side an inserted image takes on the board, in page units. */
export const PASTED_IMAGE_MAX_SIZE = 480;

export interface PastedImage {
  readonly src: string;
  readonly fileName: string;
  readonly w: number;
  readonly h: number;
}

export interface SystemClipboardContent {
  readonly images: readonly Blob[];
  readonly text: string | null;
}

/** Board size for a bitmap: keeps the aspect ratio and fits PASTED_IMAGE_MAX_SIZE. */
export function pastedImageSize(width: number, height: number): { w: number; h: number } {
  const scale = Math.min(1, PASTED_IMAGE_MAX_SIZE / Math.max(width, height, 1));
  return { w: Math.max(1, Math.round(width * scale)), h: Math.max(1, Math.round(height * scale)) };
}

/** Image files and text from a paste event's DataTransfer. */
export function clipboardDataContent(data: DataTransfer | null): SystemClipboardContent {
  if (!data) return { images: [], text: null };
  const images: Blob[] = [];
  for (const item of Array.from(data.items ?? [])) {
    if (item.kind === 'file' && item.type.startsWith('image/')) {
      const file = item.getAsFile();
      if (file) images.push(file);
    }
  }
  if (images.length === 0) {
    for (const file of Array.from(data.files ?? [])) if (file.type.startsWith('image/')) images.push(file);
  }
  const text = data.getData('text/plain');
  return { images, text: text || null };
}

/**
 * Read the system clipboard through the async Clipboard API. Safari asks the
 * user to confirm with its own "Paste" bubble; a refusal reads as empty.
 */
export async function readSystemClipboard(): Promise<SystemClipboardContent | null> {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return null;
  const clipboard = navigator.clipboard;
  if (typeof clipboard.read === 'function') {
    try {
      const items = await clipboard.read();
      const images: Blob[] = [];
      let text: string | null = null;
      for (const item of items) {
        const imageType = item.types.find(type => type.startsWith('image/'));
        if (imageType) images.push(await item.getType(imageType));
        else if (text === null && item.types.includes('text/plain')) text = await (await item.getType('text/plain')).text();
      }
      return { images, text };
    } catch {
      // Fall through to text-only reading.
    }
  }
  if (typeof clipboard.readText === 'function') {
    try { return { images: [], text: await clipboard.readText() }; } catch { return null; }
  }
  return null;
}

async function decodeBitmap(blob: Blob): Promise<{ source: CanvasImageSource; width: number; height: number; close: () => void }> {
  if (typeof createImageBitmap === 'function') {
    const bitmap = await createImageBitmap(blob);
    return { source: bitmap, width: bitmap.width, height: bitmap.height, close: () => bitmap.close() };
  }
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.decoding = 'async';
    image.src = url;
    await image.decode();
    return { source: image, width: image.naturalWidth, height: image.naturalHeight, close: () => URL.revokeObjectURL(url) };
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
}

/**
 * Re-encode any image the browser can decode (PNG screenshots, JPEG, iPad
 * HEIC photos) as a bounded PNG/JPEG data URL that canvas validation accepts.
 */
export async function blobToPastedImage(blob: Blob, fileName = '붙여넣은 이미지'): Promise<PastedImage> {
  const bitmap = await decodeBitmap(blob);
  try {
    const scale = Math.min(1, PASTED_IMAGE_MAX_PIXELS / Math.max(bitmap.width, bitmap.height, 1));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('이미지를 그릴 수 없습니다.');
    context.drawImage(bitmap.source, 0, 0, width, height);
    // Screenshots stay lossless; photos become JPEG to stay small.
    const src = blob.type === 'image/png' ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.9);
    return { src, fileName, ...pastedImageSize(bitmap.width, bitmap.height) };
  } finally {
    bitmap.close();
  }
}
