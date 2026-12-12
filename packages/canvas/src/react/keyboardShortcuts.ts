export type CanvasShortcutTool = 'select' | 'lasso' | 'draw' | 'text' | 'frame';

export interface CanvasShortcutEvent {
  readonly key: string;
  readonly code: string;
  readonly altKey?: boolean;
  readonly ctrlKey?: boolean;
  readonly metaKey?: boolean;
  readonly shiftKey?: boolean;
}

export type CanvasHistoryShortcut = 'undo' | 'redo';

/** Resolve history chords from the physical key so non-Latin layouts work. */
export function historyShortcutFromKeyboardEvent(event: CanvasShortcutEvent): CanvasHistoryShortcut | null {
  if (event.altKey || (!event.ctrlKey && !event.metaKey)) return null;
  if (event.code === 'KeyZ') return event.shiftKey ? 'redo' : 'undo';
  if (event.code === 'KeyY') return 'redo';
  return null;
}

export function toolShortcutFromKeyboardEvent(event: CanvasShortcutEvent): CanvasShortcutTool | null {
  if (event.altKey || event.ctrlKey || event.metaKey) return null;

  switch (event.code) {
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
