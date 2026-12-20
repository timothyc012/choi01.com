export type CanvasShortcutTool = 'select' | 'lasso' | 'draw' | 'text' | 'frame' | 'hand' | 'eraser' | 'rect';

export interface CanvasShortcutEvent {
  readonly key: string;
  readonly isComposing?: boolean;
  readonly code: string;
  readonly altKey?: boolean;
  readonly ctrlKey?: boolean;
  readonly metaKey?: boolean;
  readonly shiftKey?: boolean;
}

export type CanvasHistoryShortcut = 'undo' | 'redo';

// Some Android keyboards omit code. Recover the physical letter from
// Latin or two-set Korean input, including shifted consonants.
const koreanKeys = 'ㅁㅠㅊㅇㄷㄹㅎㅗㅑㅓㅏㅣㅡㅜㅐㅔㅂㄱㄴㅅㅕㅍㅈㅌㅛㅋ';
export function canvasKeyCode(event: CanvasShortcutEvent): string {
  if (event.code && event.code !== 'Unidentified') return event.code;
  const key = event.key.toUpperCase();
  if (/^[A-Z]$/.test(key)) return 'Key' + key;
  if (/^[0-9]$/.test(key)) return 'Digit' + key;
  if (key === '[' || key === ']') return key === '[' ? 'BracketLeft' : 'BracketRight';
  if (key === ' ') return 'Space';
  const index = key.length === 1 ? koreanKeys.indexOf(key) : -1;
  if (index >= 0) return 'Key' + String.fromCharCode(65 + index);
  const shifted = 'ㅃㅉㄸㄲㅆㅒㅖ'.indexOf(key);
  return key.length === 1 && shifted >= 0 ? 'Key' + 'QWERTOP'[shifted] : '';
}

/** Resolve history chords from the physical key so non-Latin layouts work. */
export function historyShortcutFromKeyboardEvent(event: CanvasShortcutEvent): CanvasHistoryShortcut | null {
  if (event.isComposing || event.altKey || (!event.ctrlKey && !event.metaKey)) return null;
  const code = canvasKeyCode(event);
  if (code === 'KeyZ') return event.shiftKey ? 'redo' : 'undo';
  if (code === 'KeyY') return 'redo';
  return null;
}

export function toolShortcutFromKeyboardEvent(event: CanvasShortcutEvent): CanvasShortcutTool | null {
  if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return null;
  switch (canvasKeyCode(event)) {
    case 'KeyH': return 'hand';
    case 'KeyE': return 'eraser';
    case 'KeyR': return 'rect';
    case 'KeyV':
      return 'select';
    case 'KeyL':
      return 'lasso';
    case 'KeyP':
      return 'draw';
    case 'KeyT':
      return 'text';
    case 'KeyF':
      return 'frame';
    default:
      return null;
  }
}

export type CanvasPresentationAction = 'next' | 'previous' | 'first' | 'last' | 'end';

/** Presentation keys work unmodified: arrows/Space/PageUp/PageDown step, Home/End jump, Esc ends. */
export function presentationShortcutFromKeyboardEvent(event: CanvasShortcutEvent): CanvasPresentationAction | null {
  if (event.altKey || event.ctrlKey || event.metaKey) return null;

  switch (event.code) {
    case 'Space':
      // Shift+Space goes back, as in slideshow apps.
      return event.shiftKey ? 'previous' : 'next';
    case 'ArrowRight':
    case 'PageDown':
      return 'next';
    case 'ArrowLeft':
    case 'PageUp':
      return 'previous';
    case 'Home':
      return 'first';
    case 'End':
      return 'last';
    case 'Escape':
      return 'end';
    default:
      return null;
  }
}
