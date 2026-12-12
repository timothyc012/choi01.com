import { applyCanvasChanges, diffCanvasShapes, type CanvasShape, type CanvasShapeChanges } from 'chois-canvas/react';

/**
 * Live sync between one owner's open devices on the same board, through the
 * relay at `/api/realtime/<boardId>` (workers/realtime). The relay only
 * forwards; every device still saves through useBoardPersistence.
 *
 * - Local edits: after each change (debounced 150 ms) the shapes are diffed
 *   against the last state sent or received, and the difference goes out as
 *   `{ type: 'changes', upserts, removes }`. While offline nothing is sent;
 *   the diff base catches up on reconnect.
 * - Remote edits: applied with `applyRemoteChanges` (no undo step, no
 *   `onDirty`), and folded into the diff base so they are never echoed.
 * - Saves: after a save, a device sends anything still unsent and then
 *   announces the new revision (`baseRevision`). The others do not trust it
 *   blindly (a device that was offline, or a frame the relay dropped, would
 *   then let a later save erase work): useBoardPersistence.reconcileWithServer
 *   fetches the saved board and continues from that revision only when the
 *   canvas already holds it, or takes it over when nothing here is unsaved.
 *   Otherwise the usual save-conflict choice still decides. This is what keeps
 *   alternating edits between two devices from ending in that choice.
 * - Presence: cursor positions, throttled to one message per 50 ms.
 */

export type RealtimeStatus = 'off' | 'connecting' | 'live';

export interface PeerCursor {
  readonly id: number;
  readonly name: string;
  readonly color: string;
  readonly x: number;
  readonly y: number;
}

export interface RealtimeState {
  readonly status: RealtimeStatus;
  /** Other devices in the room. */
  readonly peers: number;
  readonly cursors: readonly PeerCursor[];
}

export interface RealtimeCanvas {
  getSnapshot(): { readonly shapes: readonly CanvasShape[] };
  applyRemoteChanges(changes: unknown): { applied: number; skipped: string[] };
}

interface SocketLike {
  readyState: number;
  send(data: string): void;
  close(code?: number, reason?: string): void;
  onopen: ((event: unknown) => void) | null;
  onmessage: ((event: { data: unknown }) => void) | null;
  onclose: ((event: { code?: number }) => void) | null;
  onerror: ((event: unknown) => void) | null;
}

export interface BoardRealtimeOptions {
  readonly boardId: string;
  readonly canvas: () => RealtimeCanvas | null;
  /** Shown to the other devices next to this device's cursor. */
  readonly deviceName: string;
  readonly onState: (state: RealtimeState) => void;
  /** Another device announced that it saved this revision (verify before using it). */
  readonly onRevision?: (revision: number) => void;
  /** Remote changes were applied (the host may refresh derived UI such as a frame list). */
  readonly onRemoteApplied?: () => void;
  /** Page origin, e.g. `https://choi01.com`; defaults to `location.origin`. */
  readonly origin?: string;
  readonly createSocket?: (url: string) => SocketLike;
  readonly fetchImpl?: (url: string, init: RequestInit) => Promise<{ status: number }>;
  /** Test seam: timers and the current time. */
  readonly clock?: RealtimeClock;
}

type TimerHandle = unknown;

export interface RealtimeClock {
  setTimeout(callback: () => void, ms: number): TimerHandle;
  clearTimeout(handle: TimerHandle): void;
  now(): number;
}

const systemClock: RealtimeClock = {
  setTimeout: (callback, ms) => globalThis.setTimeout(callback, ms),
  clearTimeout: handle => globalThis.clearTimeout(handle as ReturnType<typeof globalThis.setTimeout>),
  now: () => Date.now(),
};

export interface BoardRealtimeConnection {
  /** Call after every local edit (the canvas `onDirty`). */
  notifyLocalChange(): void;
  /** The local pointer in page coordinates, or null when it leaves the board. */
  sendCursor(point: { x: number; y: number } | null): void;
  /** Call after this device saved `revision`. */
  announceSaved(revision: number): void;
  /**
   * The canvas was replaced without local edits (a reloaded board after a
   * conflict): take it as the new common starting point instead of sending
   * the whole difference.
   */
  resync(): void;
  /**
   * Try again after giving up on failures (the page became visible again or
   * the network came back). Does nothing when realtime is not deployed.
   */
  revive(): void;
  close(): void;
}

const OPEN = 1;
export const CHANGE_DEBOUNCE_MS = 150;
export const PRESENCE_INTERVAL_MS = 50;
export const RECONNECT_DELAYS_MS = [1000, 2000, 5000, 10000, 30000] as const;
/** A connection must hold this long before a drop resets the backoff. */
export const STABLE_CONNECTION_MS = 10_000;
/** Peer cursors without presence for this long are hidden. */
export const CURSOR_STALE_MS = 30_000;
/** Below the relay's 256 KB frame limit, with room for the envelope. */
export const MAX_FRAME_BYTES = 240 * 1024;
/** The relay drops frames listing more than 2000 upserts or removes. */
export const MAX_FRAME_ITEMS = 2000;

const byteLength = (text: string) => new TextEncoder().encode(text).length;

/**
 * Split changes into frames under the relay's size limit. A shape too large
 * for any frame (a big embedded image) is left out of live sync; it still
 * reaches the other devices through the saved board.
 */
export function changeFrames(changes: CanvasShapeChanges): string[] {
  const whole = JSON.stringify({ type: 'changes', upserts: changes.upserts, removes: changes.removes });
  if (byteLength(whole) <= MAX_FRAME_BYTES && changes.upserts.length <= MAX_FRAME_ITEMS && changes.removes.length <= MAX_FRAME_ITEMS) {
    return [whole];
  }
  const frames: string[] = [];
  let batch: CanvasShape[] = [];
  let batchBytes = 0;
  const flush = () => {
    if (batch.length > 0) frames.push(JSON.stringify({ type: 'changes', upserts: batch, removes: [] }));
    batch = [];
    batchBytes = 0;
  };
  for (const shape of changes.upserts) {
    const size = byteLength(JSON.stringify(shape)) + 1;
    if (size > MAX_FRAME_BYTES - 64) continue;
    if (batchBytes + size > MAX_FRAME_BYTES - 64 || batch.length >= MAX_FRAME_ITEMS) flush();
    batch.push(shape);
    batchBytes += size;
  }
  flush();
  for (let start = 0; start < changes.removes.length; start += MAX_FRAME_ITEMS) {
    frames.push(JSON.stringify({ type: 'changes', upserts: [], removes: changes.removes.slice(start, start + MAX_FRAME_ITEMS) }));
  }
  return frames;
}

/** A short label for this device: iPad, Mac, Windows or 기기. */
export function deviceLabel(userAgent: string, maxTouchPoints = 0): string {
  if (/iPad/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1)) return 'iPad';
  if (/Macintosh|Mac OS X/.test(userAgent)) return 'Mac';
  if (/Windows/.test(userAgent)) return 'Windows';
  return '기기';
}

export function connectBoardRealtime(options: BoardRealtimeOptions): BoardRealtimeConnection {
  const origin = options.origin ?? globalThis.location?.origin ?? '';
  const path = `/api/realtime/${encodeURIComponent(options.boardId)}`;
  const httpUrl = origin + path;
  const wsUrl = origin.replace(/^http/, 'ws') + path;
  const createSocket = options.createSocket ?? (url => new WebSocket(url) as unknown as SocketLike);
  const fetchImpl = options.fetchImpl ?? ((url, init) => fetch(url, init));
  const clock = options.clock ?? systemClock;

  let closed = false;
  let socket: SocketLike | null = null;
  let status: RealtimeStatus = 'connecting';
  let failures = 0;
  let base: readonly CanvasShape[] | null = null;
  let changeTimer: TimerHandle | null = null;
  let reconnectTimer: TimerHandle | null = null;
  let lastPresenceAt = 0;
  let presenceTimer: TimerHandle | null = null;
  let pendingCursor: { x: number; y: number } | null | undefined;
  const peers = new Map<string, { color: string; numericId: number; cursor: PeerCursor | null; staleTimer: TimerHandle | null }>();
  let nextNumericId = 1;

  const emit = () => {
    if (closed) return;
    options.onState({
      status,
      peers: peers.size,
      cursors: [...peers.values()].map(peer => peer.cursor).filter((cursor): cursor is PeerCursor => cursor !== null),
    });
  };
  const setStatus = (next: RealtimeStatus) => { status = next; emit(); };
  const isOpen = () => socket !== null && socket.readyState === OPEN;
  const send = (text: string) => { try { socket?.send(text); } catch { /* closing: onclose reconnects */ } };

  const addPeer = (clientId: string, color: string) => {
    if (!peers.has(clientId)) peers.set(clientId, { color, numericId: nextNumericId++, cursor: null, staleTimer: null });
  };
  const dropPeer = (clientId: string) => {
    const peer = peers.get(clientId);
    if (peer?.staleTimer) clock.clearTimeout(peer.staleTimer);
    peers.delete(clientId);
  };
  const clearPeers = () => { for (const id of [...peers.keys()]) dropPeer(id); };

  const flushChanges = () => {
    if (changeTimer) { clock.clearTimeout(changeTimer); changeTimer = null; }
    const canvas = options.canvas();
    if (!canvas || !isOpen() || base === null) return;
    const current = canvas.getSnapshot().shapes;
    const changes = diffCanvasShapes(base, current);
    if (changes.upserts.length === 0 && changes.removes.length === 0) return;
    for (const frame of changeFrames(changes)) send(frame);
    base = current;
  };

  const applyRemote = (message: { upserts?: unknown; removes?: unknown }) => {
    const canvas = options.canvas();
    if (!canvas || base === null) return;
    const upserts = Array.isArray(message.upserts) ? message.upserts : [];
    const removes = Array.isArray(message.removes) ? message.removes.filter((id): id is string => typeof id === 'string') : [];
    if (upserts.length === 0 && removes.length === 0) return;
    const result = canvas.applyRemoteChanges({ upserts, removes });
    // Fold what was applied into the base, as this device now holds it (the
    // validated objects, so the next diff sees no difference). Skipped shapes
    // keep their old base entry, so the local version is sent later.
    const skipped = new Set(result.skipped);
    const now = new Map(canvas.getSnapshot().shapes.map(shape => [shape.id, shape] as const));
    const appliedUpserts = upserts
      .map(shape => (shape && typeof shape === 'object' ? (shape as { id?: unknown }).id : undefined))
      .filter((id): id is string => typeof id === 'string' && !skipped.has(id))
      .map(id => now.get(id))
      .filter((shape): shape is CanvasShape => shape !== undefined);
    base = applyCanvasChanges(base, { upserts: appliedUpserts, removes: removes.filter(id => !skipped.has(id)) });
    if (result.applied > 0) options.onRemoteApplied?.();
  };

  const onMessage = (data: unknown) => {
    if (typeof data !== 'string') return;
    let message: Record<string, unknown>;
    try { message = JSON.parse(data) as Record<string, unknown>; } catch { return; }
    if (!message || typeof message !== 'object') return;
    switch (message.type) {
      case 'welcome':
        clearPeers();
        if (Array.isArray(message.peers)) {
          for (const peer of message.peers as { clientId?: unknown; color?: unknown }[]) {
            if (typeof peer?.clientId === 'string') addPeer(peer.clientId, typeof peer.color === 'string' ? peer.color : '#64748b');
          }
        }
        emit();
        return;
      case 'join':
        if (typeof message.clientId === 'string') addPeer(message.clientId, typeof message.color === 'string' ? message.color : '#64748b');
        emit();
        return;
      case 'leave':
        if (typeof message.clientId === 'string') dropPeer(message.clientId);
        emit();
        return;
      case 'presence': {
        if (typeof message.clientId !== 'string') return;
        addPeer(message.clientId, typeof message.color === 'string' ? message.color : '#64748b');
        const peer = peers.get(message.clientId)!;
        if (peer.staleTimer) clock.clearTimeout(peer.staleTimer);
        peer.staleTimer = null;
        const { x, y } = message;
        if (typeof x === 'number' && typeof y === 'number') {
          peer.cursor = { id: peer.numericId, name: typeof message.name === 'string' ? message.name : '기기', color: peer.color, x, y };
          peer.staleTimer = clock.setTimeout(() => { peer.cursor = null; peer.staleTimer = null; emit(); }, CURSOR_STALE_MS);
        } else {
          peer.cursor = null;
        }
        emit();
        return;
      }
      case 'changes':
        applyRemote(message);
        if (typeof message.baseRevision === 'number' && Number.isInteger(message.baseRevision)) options.onRevision?.(message.baseRevision);
        return;
      default:
    }
  };

  /** Gave up after failures (as opposed to "not deployed"): may be revived. */
  let gaveUp = false;

  const scheduleReconnect = () => {
    if (closed) return;
    if (failures >= RECONNECT_DELAYS_MS.length) { gaveUp = true; setStatus('off'); return; }
    const delay = RECONNECT_DELAYS_MS[failures];
    failures += 1;
    setStatus('connecting');
    reconnectTimer = clock.setTimeout(() => { reconnectTimer = null; attempt(); }, delay);
  };

  const open = () => {
    if (closed) return;
    let openedAt: number | null = null;
    let next: SocketLike;
    try { next = createSocket(wsUrl); } catch { scheduleReconnect(); return; }
    socket = next;
    next.onopen = () => {
      if (closed || socket !== next) return;
      openedAt = clock.now();
      const canvas = options.canvas();
      // First connection: the board on screen is the starting point. A
      // reconnect sends whatever changed locally while offline.
      if (base === null) base = canvas?.getSnapshot().shapes ?? [];
      else flushChanges();
      setStatus('live');
    };
    next.onmessage = event => { if (socket === next) onMessage(event.data); };
    next.onerror = () => { /* onclose follows */ };
    next.onclose = () => {
      if (socket !== next) return;
      socket = null;
      clearPeers();
      // Only a connection that held for a while resets the backoff: a server
      // that accepts and closes at once (an expired session, a rate-limit
      // close) must not cause a reconnect every second.
      if (openedAt !== null && clock.now() - openedAt >= STABLE_CONNECTION_MS) failures = 0;
      scheduleReconnect();
    };
  };

  // Each attempt starts with one plain GET: a browser cannot read the status
  // of a failed WebSocket handshake, but this can. 426 means the relay is
  // there and wants an upgrade. 503 (not deployed), 401, 403 and 404 mean
  // realtime is not for this page: stay off for good. Anything else (a
  // network error, a 5xx during a deploy) is retried with backoff.
  const attempt = () => {
    if (closed) return;
    void fetchImpl(httpUrl, { method: 'GET', credentials: 'same-origin' })
      .then(response => {
        if (closed) return;
        if (response.status === 426) { open(); return; }
        if ([401, 403, 404, 503].includes(response.status)) { setStatus('off'); return; }
        scheduleReconnect();
      })
      .catch(() => { if (!closed) scheduleReconnect(); });
  };
  attempt();
  emit();

  return {
    notifyLocalChange() {
      if (closed) return;
      if (changeTimer) clock.clearTimeout(changeTimer);
      changeTimer = clock.setTimeout(flushChanges, CHANGE_DEBOUNCE_MS);
    },
    sendCursor(point) {
      if (closed || !isOpen()) return;
      pendingCursor = point;
      const sendNow = () => {
        presenceTimer = null;
        lastPresenceAt = clock.now();
        const cursor = pendingCursor;
        pendingCursor = undefined;
        if (cursor === undefined) return;
        send(JSON.stringify({ type: 'presence', x: cursor?.x ?? null, y: cursor?.y ?? null, name: options.deviceName }));
      };
      const wait = PRESENCE_INTERVAL_MS - (clock.now() - lastPresenceAt);
      if (wait <= 0) sendNow();
      else if (!presenceTimer) presenceTimer = clock.setTimeout(sendNow, wait);
    },
    announceSaved(revision) {
      if (closed || !isOpen()) return;
      flushChanges();
      send(JSON.stringify({ type: 'changes', upserts: [], removes: [], baseRevision: revision }));
    },
    revive() {
      if (closed || !gaveUp || reconnectTimer || socket) return;
      gaveUp = false;
      failures = 0;
      setStatus('connecting');
      attempt();
    },
    resync() {
      if (closed) return;
      if (changeTimer) { clock.clearTimeout(changeTimer); changeTimer = null; }
      const canvas = options.canvas();
      if (canvas && base !== null) base = canvas.getSnapshot().shapes;
    },
    close() {
      if (closed) return;
      // Edits still in the debounce window go out before the socket closes.
      flushChanges();
      closed = true;
      for (const timer of [changeTimer, reconnectTimer, presenceTimer]) if (timer) clock.clearTimeout(timer);
      clearPeers();
      const current = socket;
      socket = null;
      try { current?.close(1000, 'closed'); } catch { /* already closed */ }
    },
  };
}
