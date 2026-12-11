import { DurableObject } from 'cloudflare:workers';
import { outgoingFor, parseClientMessage } from './protocol';

const COLORS = [
  '#e6194b', '#3cb44b', '#ffe119', '#4363d8', '#f58231',
  '#911eb4', '#42d4f4', '#f032e6', '#bfef45', '#469990',
];

interface ClientAttachment {
  clientId: string;
  color: string;
}

function attachmentOf(ws: WebSocket): ClientAttachment {
  return ws.deserializeAttachment() as ClientAttachment;
}

/**
 * A board-scoped room of hibernated WebSockets. It stores nothing durable: D1
 * remains the source of truth. The SQLite backend is required because the
 * key-value backend is unavailable on the Workers Free plan.
 */
export class BoardRoom extends DurableObject {
  async fetch(request: Request): Promise<Response> {
    if (request.headers.get('Upgrade') !== 'websocket') {
      return new Response('expected a websocket upgrade', { status: 426 });
    }
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];

    const attachment: ClientAttachment = {
      clientId: crypto.randomUUID(),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    };
    server.serializeAttachment(attachment);

    const peers = this.ctx
      .getWebSockets()
      .filter((ws) => ws !== server)
      .map((ws) => {
        const state = attachmentOf(ws);
        return { clientId: state.clientId, color: state.color };
      });

    this.ctx.acceptWebSocket(server);
    server.send(JSON.stringify({
      type: 'welcome',
      clientId: attachment.clientId,
      color: attachment.color,
      peers,
    }));

    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    if (typeof message !== 'string') return;
    const parsed = parseClientMessage(message);
    if (!parsed) return;
    const sender = attachmentOf(ws);
    const payload = JSON.stringify(outgoingFor(parsed, sender));
    for (const peer of this.ctx.getWebSockets()) {
      if (peer === ws) continue;
      peer.send(payload);
    }
  }

  async webSocketClose(ws: WebSocket): Promise<void> {
    this.broadcastLeave(ws);
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    this.broadcastLeave(ws);
    ws.close(1011, 'websocket error');
  }

  private broadcastLeave(ws: WebSocket): void {
    const payload = JSON.stringify({ type: 'leave', clientId: attachmentOf(ws).clientId });
    for (const peer of this.ctx.getWebSockets()) {
      if (peer === ws) continue;
      peer.send(payload);
    }
  }
}

export default {
  async fetch(): Promise<Response> {
    return new Response('choi01-realtime worker is only reachable through the Pages binding', { status: 404 });
  },
};
