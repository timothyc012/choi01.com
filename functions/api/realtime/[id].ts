import { authorizationFromRequest, type IdentityEnv } from '../../_lib/identity';
import { ownsBoard } from '../../_lib/boardRepo';
import { error } from '../../_lib/http';

type Env = IdentityEnv & { DB: D1Database; BOARD_ROOM?: DurableObjectNamespace };

/** How long one realtime connection stays authorized before the client must reconnect. */
export const REALTIME_SESSION_MS = 12 * 60 * 60 * 1000;

export const onRequestGet: PagesFunction<Env> = async ({ request, env, params }) => {
  // Checked first, so a plain GET tells the client whether realtime exists:
  // 503 means not deployed, 426 means present and asking for an upgrade. A
  // browser cannot read the status of a failed WebSocket handshake.
  if (!env.BOARD_ROOM) return error(503, 'realtime not available');
  if (request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') {
    return new Response('expected a websocket upgrade', { status: 426 });
  }
  // Browsers apply no CORS to WebSocket handshakes, and the Access cookie
  // rides along: only this site's own pages may open the socket.
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return error(403, 'origin not allowed');

  const authorization = await authorizationFromRequest(request, env);
  if (authorization.kind !== 'authenticated') {
    return error(authorization.kind === 'forbidden' ? 403 : 401, authorization.kind === 'forbidden' ? 'not allowed' : 'not logged in');
  }
  const { identity } = authorization;
  const id = typeof params.id === 'string' ? params.id : '';
  if (!id) return error(400, 'missing board id');

  if (!(await ownsBoard(env.DB, identity.email, id))) return error(404, 'board not found');

  // The room is keyed by owner and board, so it never depends on board ids
  // being unique across owners. The room gets only what it needs: no cookies
  // or Access assertion travel past this point.
  const room = env.BOARD_ROOM.idFromName(`${identity.email}\u0000${id}`);
  const forwarded = new Request(request.url, {
    headers: {
      Upgrade: 'websocket',
      'X-Realtime-Expires': String(Date.now() + REALTIME_SESSION_MS),
    },
  });
  return env.BOARD_ROOM.get(room).fetch(forwarded);
};
