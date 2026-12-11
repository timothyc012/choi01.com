import { DurableObject } from 'cloudflare:workers';
import { MAX_MESSAGES_PER_WINDOW, MAX_SOCKETS_PER_ROOM, RATE_WINDOW_MS, outgoingFor, parseClientMessage } from './protocol';

const COLORS = [
  '#e6194b', '#3cb44b', '#ffe119', '#4363d8', '#f58231',
  '#911eb4', '#42d4f4', '#f032e6', '#bfef45', '#469990',
];

/** Header the Pages Function sets: when this socket's authorization runs out (ms since epoch). */
export const EXPIRES_HEADER = 'X-Realtime-Expires';

interface ClientAttachment {
  clientId: string;
  color: string;
  expiresAt: number;
}

function attachmentOf(ws: WebSocket): ClientAttachment {
  return ws.deserializeAttachment() as ClientAttachment;
}

/**
 * A board-scoped room of hibernated WebSockets. It stores nothing durable: D1
 * remains the source of truth. The SQLite backend is required because the
 * key-value backend is unavailable on the Workers Free plan.
 *
 * It is reachable only through the Pages binding, after the Pages Function
 * has authenticated the caller, checked the board's owner and the request's
 * Origin. Each socket still expires (re-checked on every message) and is
 * rate-limited, because a free-plan quota is shared by the whole account.
 */
export class BoardRoom extends DurableObject {
  /** Message timestamps per socket for the rate limit; rebuilt freely after hibernation. */
  private readonly recent = new Map<string, number[]>();

  async fetch(request: Request): Promise<Response> {
    if (request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') {
      return new Response('expected a websocket upgrade', { status: 426 });
    }
    const existing = this.ctx.getWebSockets();
    if (existing.length >= MAX_SOCKETS_PER_ROOM) {
      return new Response('room is full', { status: 429 });
    }
    const expiresAt = Number(request.headers.get(EXPIRES_HEADER));
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];

    const attachment: ClientAttachment = {
      clientId: crypto.randomUUID(),
      color: COLORS[existing.length % COLORS.length],
      expiresAt: Number.isFinite(expiresAt) ? expiresAt : Date.now(),
    };
    const peers = existing.map(ws => {
      const state = attachmentOf(ws);
      return { clientId: state.clientId, color: state.color };
    });

    this.ctx.acceptWebSocket(server);
    server.serializeAttachment(attachment);
    server.send(JSON.stringify({ type: 'welcome', clientId: attachment.clientId, color: attachment.color, peers }));
    this.broadcast(server, JSON.stringify({ type: 'join', clientId: attachment.clientId, color: attachment.color }));

    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    try {
      const sender = attachmentOf(ws);
      if (Date.now() > sender.expiresAt) {
        ws.close(4001, 'authorization expired');
        return;
      }
      if (!this.withinRate(sender.clientId)) {
        ws.close(1008, 'too many messages');
        return;
      }
      if (typeof message !== 'string') return;
      const parsed = parseClientMessage(message);
      if (!parsed) return;
      this.broadcast(ws, JSON.stringify(outgoingFor(parsed, sender)));
    } catch {
      // A frame that cannot be handled (for example one too deeply nested to
      // re-serialise) is dropped; it must not take the room down.
    }
  }

  async webSocketClose(ws: WebSocket, code: number, reason: string): Promise<void> {
    this.leave(ws);
    // Complete the closing handshake; the socket may already be closed.
    try { ws.close(code === 1005 ? 1000 : code, reason); } catch { /* already closed */ }
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    this.leave(ws);
    try { ws.close(1011, 'websocket error'); } catch { /* already closed */ }
  }

  private leave(ws: WebSocket): void {
    try {
      const { clientId } = attachmentOf(ws);
      this.recent.delete(clientId);
      this.broadcast(ws, JSON.stringify({ type: 'leave', clientId }));
    } catch { /* no attachment: never fully joined */ }
  }

  /** Sliding-window limit per socket. */
  private withinRate(clientId: string): boolean {
    const now = Date.now();
    const times = (this.recent.get(clientId) ?? []).filter(time => now - time < RATE_WINDOW_MS);
    times.push(now);
    this.recent.set(clientId, times);
    return times.length <= MAX_MESSAGES_PER_WINDOW;
  }

  /** Send to every socket but `from`. A peer that is closing must not stop the others. */
  private broadcast(from: WebSocket, payload: string): void {
    for (const peer of this.ctx.getWebSockets()) {
      if (peer === from) continue;
      try { peer.send(payload); } catch { /* closing peer: its close handler cleans up */ }
    }
  }
}

export default {
  async fetch(): Promise<Response> {
    return new Response('choi01-realtime worker is only reachable through the Pages binding', { status: 404 });
  },
};
