import { authorizationFromRequest, type IdentityEnv } from '../../_lib/identity';
import { error, json } from '../../_lib/http';
import { expectedOxideOwnerMatches } from '../../_lib/oxideBoardIdentity';
import { OxideBoardInputError, readOxideBoardJson } from '../../_lib/oxideBoardInput';
import { parseStoredSnapshot } from '../../_lib/oxideAssets';
import { oxideOwnerId, updateOxideBoard } from '../../_lib/oxideBoardRepo';

type Env = IdentityEnv & { DB: D1Database };

function authenticationError(kind: 'unauthenticated' | 'forbidden'): Response {
  return error(kind === 'forbidden' ? 403 : 401, kind === 'forbidden' ? 'not allowed' : 'not logged in');
}

async function parseUpdate(request: Request, db: D1Database, owner: string): Promise<{ expectedRevision: number; snapshot: unknown }> {
  const raw = await readOxideBoardJson(request);
  const body = raw && typeof raw === 'object' ? raw as { expectedRevision?: unknown; snapshot?: unknown } : null;
  const expectedRevision = body?.expectedRevision;
  if (!body || typeof expectedRevision !== 'number' || !Number.isInteger(expectedRevision) || expectedRevision < 1) {
    throw new OxideBoardInputError(400, 'expectedRevision must be a positive integer');
  }
  // The owner comes only from the verified Access identity; client fields are
  // never sent to D1 or considered for authorization.
  return { expectedRevision, snapshot: await parseStoredSnapshot(db, owner, body.snapshot) };
}

export const onRequestPut: PagesFunction<Env> = async ({ request, env, params }) => {
  const authorization = await authorizationFromRequest(request, env);
  if (authorization.kind !== 'authenticated') return authenticationError(authorization.kind);
  if (!expectedOxideOwnerMatches(request, authorization.identity)) return error(403, 'signed-in account changed; reload before accessing this board');
  const id = typeof params.id === 'string' ? params.id : '';
  if (!id || id.length > 128) return error(400, 'invalid board id');
  let update: { expectedRevision: number; snapshot: unknown };
  try {
    update = await parseUpdate(request, env.DB, await oxideOwnerId(authorization.identity.email));
  } catch (cause) {
    if (cause instanceof OxideBoardInputError) return error(cause.status, cause.message);
    throw cause;
  }
  const result = await updateOxideBoard(env.DB, await oxideOwnerId(authorization.identity.email), id, update.expectedRevision, update.snapshot);
  switch (result.kind) {
    case 'updated': return json({ id: result.id, revision: result.revision });
    case 'conflict': return error(409, 'another device saved a newer revision');
    default: return error(404, 'board not found');
  }
};
