import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Pause, Play, Square, Timer } from 'lucide-react';

/**
 * A countdown for timeboxed work on the board, like Miro's facilitation
 * timer. It is local to this browser: nothing is saved or shared, and a
 * reload clears it. When time is up it chimes, vibrates where supported and
 * calls `onFinished`, which the page turns into a visible, announced notice.
 */
export const TIMER_PRESETS_MINUTES = [1, 3, 5, 10, 15] as const;

export function formatRemaining(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

type TimerState =
  | { kind: 'idle' }
  | { kind: 'running'; endsAt: number }
  | { kind: 'paused'; remaining: number };

type AudioCtor = typeof AudioContext;

/**
 * Browsers start an AudioContext suspended unless it is created inside a
 * user gesture. The context is therefore opened when the timer is started
 * (a tap) and reused for the chime when time is up.
 */
function openAudio(): AudioContext | null {
  try {
    const Ctor: AudioCtor | undefined = window.AudioContext
      ?? (window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext;
    if (!Ctor) return null;
    const context = new Ctor();
    void context.resume?.();
    return context;
  } catch {
    return null;
  }
}

/** A short two-tone chime; silent where Web Audio is unavailable. */
function chime(context: AudioContext | null): void {
  if (!context) return;
  try {
    void context.resume?.();
    const start = context.currentTime;
    [880, 660].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const at = start + index * 0.25;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.25, at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.22);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(at);
      oscillator.stop(at + 0.25);
    });
  } catch { /* a chime is a nicety */ }
}

export function CanvasTimer({ onFinished }: { readonly onFinished?: () => void }) {
  const [state, setState] = useState<TimerState>({ kind: 'idle' });
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const onFinishedRef = useRef(onFinished);
  useLayoutEffect(() => { onFinishedRef.current = onFinished; }, [onFinished]);
  const audioRef = useRef<AudioContext | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const firstPresetRef = useRef<HTMLButtonElement | null>(null);
  const primaryRef = useRef<HTMLButtonElement | null>(null);
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const focusAfter = useRef<'primary' | 'toggle' | null>(null);

  const finish = useCallback(() => {
    focusAfter.current = 'toggle';
    setState({ kind: 'idle' });
    chime(audioRef.current);
    try { navigator.vibrate?.([200, 100, 200]); } catch { /* optional */ }
    onFinishedRef.current?.();
  }, []);

  // Display ticks 4×/s; the finish has its own timeout to the deadline, so a
  // throttled background tab still finishes on time, and returning to the tab
  // re-checks immediately.
  useEffect(() => {
    if (state.kind !== 'running') return;
    const tick = () => {
      const current = Date.now();
      setNow(current);
      if (current >= state.endsAt) finish();
    };
    tick();
    const interval = window.setInterval(tick, 250);
    const deadline = window.setTimeout(tick, Math.max(0, state.endsAt - Date.now()) + 5);
    const onVisible = () => { if (document.visibilityState === 'visible') tick(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(deadline);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [state, finish]);

  // Keep keyboard focus on something sensible when the layout swaps.
  useEffect(() => {
    const target = focusAfter.current;
    focusAfter.current = null;
    if (target === 'primary') primaryRef.current?.focus();
    if (target === 'toggle') toggleRef.current?.focus();
  }, [state.kind]);
  useEffect(() => { if (open) firstPresetRef.current?.focus(); }, [open]);

  // The preset list closes on Escape or a tap elsewhere.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); }
    };
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !anchorRef.current?.contains(event.target)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer, true);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer, true);
    };
  }, [open]);

  const start = (minutes: number) => {
    audioRef.current ??= openAudio();
    setOpen(false);
    const current = Date.now();
    setNow(current);
    focusAfter.current = 'primary';
    setState({ kind: 'running', endsAt: current + minutes * 60_000 });
  };

  if (state.kind === 'idle') {
    return (
      <div className="gc-popover-anchor" ref={anchorRef}>
        <button
          ref={toggleRef}
          type="button"
          className="gc-button gc-button-quiet"
          aria-expanded={open}
          aria-controls="gc-timer-presets"
          aria-label="타이머"
          title="타이머 — 시간을 정해 집중하기"
          onClick={() => setOpen(value => !value)}
        >
          <Timer className="gc-icon" aria-hidden="true" />
        </button>
        {open && (
          <div className="gc-menu" id="gc-timer-presets" role="group" aria-label="타이머 시간">
            {TIMER_PRESETS_MINUTES.map((minutes, index) => (
              <button
                key={minutes}
                ref={index === 0 ? firstPresetRef : undefined}
                type="button"
                className="gc-menu-item"
                onClick={() => start(minutes)}
              >
                {minutes}분
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  const paused = state.kind === 'paused';
  const remaining = state.kind === 'running' ? state.endsAt - now : state.remaining;
  const label = `${paused ? '일시정지됨, ' : ''}남은 시간 ${formatRemaining(remaining)}`;
  return (
    <div className={`gc-timer${paused ? ' is-paused' : ''}`} role="timer" aria-live="off" aria-label={label}>
      <Timer className="gc-icon" aria-hidden="true" />
      <span className="gc-timer-time">{formatRemaining(remaining)}</span>
      {state.kind === 'running' ? (
        <button
          ref={primaryRef}
          type="button"
          className="gc-timer-button"
          aria-label="일시정지"
          title="일시정지"
          onClick={() => {
            const left = state.endsAt - Date.now();
            // Paused after the deadline but before the next tick: that is a finish.
            if (left <= 0) { finish(); return; }
            setState({ kind: 'paused', remaining: left });
          }}
        >
          <Pause className="gc-icon" aria-hidden="true" />
        </button>
      ) : (
        <button
          ref={primaryRef}
          type="button"
          className="gc-timer-button"
          aria-label="계속"
          title="계속"
          onClick={() => {
            const current = Date.now();
            setNow(current);
            setState({ kind: 'running', endsAt: current + state.remaining });
          }}
        >
          <Play className="gc-icon" aria-hidden="true" />
        </button>
      )}
      <button
        type="button"
        className="gc-timer-button"
        aria-label="타이머 끄기"
        title="타이머 끄기"
        onClick={() => { focusAfter.current = 'toggle'; setState({ kind: 'idle' }); }}
      >
        <Square className="gc-icon" aria-hidden="true" />
      </button>
    </div>
  );
}
