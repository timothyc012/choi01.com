import { authorizationFromRequest, type IdentityEnv } from '../../_lib/identity';
import { ownsBoard } from '../../_lib/boardRepo';
import { error } from '../../_lib/http';

type Env = IdentityEnv & { DB: D1Database; BOARD_ROOM?: DurableObjectNamespace };

export const onRequestGet: PagesFunction<Env> = async ({ request, env, params }) => {
  if (request.headers.get('Upgrade') !== 'websocket') {
    return new Response('expected a websocket upgrade', { status: 426 });
  }
  const authorization = await authorizationFromRequest(request, env);
  if (authorization.kind !== 'authenticated') {
    return error(authorization.kind === 'forbidden' ? 403 : 401, authorization.kind === 'forbidden' ? 'not allowed' : 'not logged in');
  }
  const { identity } = authorization;
  const id = typeof params.id === 'string' ? params.id : '';
  if (!id) return error(400, 'missing board id');

  if (!(await ownsBoard(env.DB, identity.email, id))) return error(404, 'board not found');

  if (!env.BOARD_ROOM) return error(503, 'realtime not available');

  const room = env.BOARD_ROOM.idFromName(id);
  return env.BOARD_ROOM.get(room).fetch(request);
};
