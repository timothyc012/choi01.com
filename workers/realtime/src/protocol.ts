/**
 * Pure message validation and shaping for the realtime relay. This module has
 * no Cloudflare dependencies so it can be unit-tested with plain Node, and the
 * Durable Object only ever forwards what it returns.
 */

/** Maximum accepted text message size, in bytes. Larger frames are dropped. */
export const MAX_TEXT_BYTES = 256 * 1024;

/** Per-message list cap; anything over it is rejected, not truncated. */
export const MAX_LIST_ITEMS = 2000;

/** A device label such as "iPad"; longer names are rejected. */
export const MAX_NAME_LENGTH = 40;

/** One owner's devices: plenty of room, but a runaway client cannot fan out without bound. */
export const MAX_SOCKETS_PER_ROOM = 16;

/**
 * Per-socket rate limit. Presence is throttled client-side to 20/s; this
 * leaves headroom while stopping a loop from draining the account-wide
 * free-plan quota.
 */
export const RATE_WINDOW_MS = 1000;
export const MAX_MESSAGES_PER_WINDOW = 60;

export interface PresenceMessage {
  type: 'presence';
  x: number | null;
  y: number | null;
  name?: string;
}

export interface ChangesMessage {
  type: 'changes';
  upserts: Record<string, unknown>[];
  removes: string[];
  baseRevision?: number;
}

export type ClientMessage = PresenceMessage | ChangesMessage;

export interface Sender {
  clientId: string;
  color: string;
}

export interface PresenceOutgoing {
  type: 'presence';
  clientId: string;
  color: string;
  x: number | null;
  y: number | null;
  name?: string;
}

export interface ChangesOutgoing {
  type: 'changes';
  clientId: string;
  upserts: Record<string, unknown>[];
  removes: string[];
  baseRevision?: number;
}

export type OutgoingMessage = PresenceOutgoing | ChangesOutgoing;

function finiteOrNull(value: unknown): value is number | null {
  return value === null || (typeof value === 'number' && Number.isFinite(value));
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parsePresence(message: Record<string, unknown>): PresenceMessage | null {
  const { x, y } = message;
  if (!finiteOrNull(x) || !finiteOrNull(y)) return null;
  const name = message.name;
  if (name !== undefined && (typeof name !== 'string' || name.length > MAX_NAME_LENGTH)) return null;
  return { type: 'presence', x, y, ...(name !== undefined ? { name } : {}) };
}

function parseChanges(message: Record<string, unknown>): ChangesMessage | null {
  const { upserts, removes } = message;
  if (!Array.isArray(upserts) || !Array.isArray(removes)) return null;
  if (upserts.length > MAX_LIST_ITEMS || removes.length > MAX_LIST_ITEMS) return null;
  if (!upserts.every(isObject)) return null;
  if (!removes.every((value): value is string => typeof value === 'string')) return null;

  let baseRevision: number | undefined;
  const base = message.baseRevision;
  if (base !== undefined) {
    if (typeof base !== 'number' || !Number.isFinite(base)) return null;
    baseRevision = base;
  }

  return { type: 'changes', upserts, removes, ...(baseRevision !== undefined ? { baseRevision } : {}) };
}

/**
 * Parses a client text frame into a valid message, or returns null when the
 * frame is not JSON, is too large, or is the wrong shape. Returning null is a
 * signal to drop the frame silently.
 */
export function parseClientMessage(text: string): ClientMessage | null {
  if (new TextEncoder().encode(text).length > MAX_TEXT_BYTES) return null;
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isObject(value)) return null;
  switch (value.type) {
    case 'presence':
      return parsePresence(value);
    case 'changes':
      return parseChanges(value);
    default:
      return null;
  }
}

/**
 * Shapes a validated client message for broadcast to the *other* sockets,
 * attaching the sending socket's identity. Presence is rewritten to include
 * clientId and colour; changes are forwarded as-is plus clientId.
 */
export function outgoingFor(message: ClientMessage, sender: Sender): OutgoingMessage {
  if (message.type === 'presence') {
    const { x, y, name } = message;
    return {
      type: 'presence',
      clientId: sender.clientId,
      color: sender.color,
      x,
      y,
      ...(name !== undefined ? { name } : {}),
    };
  }
  return { ...message, clientId: sender.clientId };
}
