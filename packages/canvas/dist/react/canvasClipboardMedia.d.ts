/**
 * System-clipboard input for the canvas: screenshots, photos and plain text.
 *
 * Shapes copied inside the canvas travel as marked JSON text. Anything else a
 * user copies -- an iPad screenshot, a photo, a paragraph -- arrives as an
 * image blob or plain text and is turned into an image or text shape here.
 */
/** Largest bitmap side kept from a pasted image; bigger images are scaled down. */
export declare const PASTED_IMAGE_MAX_PIXELS = 2048;
/** Largest side an inserted image takes on the board, in page units. */
export declare const PASTED_IMAGE_MAX_SIZE = 480;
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
export declare function pastedImageSize(width: number, height: number): {
    w: number;
    h: number;
};
/** Image files and text from a paste event's DataTransfer. */
export declare function clipboardDataContent(data: DataTransfer | null): SystemClipboardContent;
/**
 * Read the system clipboard through the async Clipboard API. Safari asks the
 * user to confirm with its own "Paste" bubble; a refusal reads as empty.
 */
export declare function readSystemClipboard(): Promise<SystemClipboardContent | null>;
/**
 * Re-encode any image the browser can decode (PNG screenshots, JPEG, iPad
 * HEIC photos) as a bounded PNG/JPEG data URL that canvas validation accepts.
 */
export declare function blobToPastedImage(blob: Blob, fileName?: string): Promise<PastedImage>;
//# sourceMappingURL=canvasClipboardMedia.d.ts.map