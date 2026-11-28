import { authorizationFromRequest, type IdentityEnv } from '../_lib/identity';
import { error, json } from '../_lib/http';
import { expectedOxideOwnerMatches } from '../_lib/oxideBoardIdentity';
import { OxideBoardInputError, parseOxideSnapshotBody, sameOxideSnapshot } from '../_lib/oxideBoardInput';
import { createOxideBoard, getOwnOxideBoard, oxideOwnerId, type OxideBoardRecord } from '../_lib/oxideBoardRepo';

type Env = IdentityEnv & { DB: D1Database };

function publicBoard(board: OxideBoardRecord) {
  return { id: board.id, revision: board.revision, snapshot: board.snapshot };
}

function authenticationError(kind: 'unauthenticated' | 'forbidden'): Response {
  return error(kind === 'forbidden' ? 403 : 401, kind === 'forbidden' ? 'not allowed' : 'not logged in');
}

function expectedLegacyRevision(request: Request): number | undefined | 'invalid' {
  const raw = request.headers.get('X-Oxide-Legacy-Revision');
  if (raw === null) return undefined;
  if (!/^\d+$/.test(raw)) return 'invalid';
  const revision = Number(raw);
  return Number.isSafeInteger(revision) && revision >= 1 ? revision : 'invalid';
}

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const authorization = await authorizationFromRequest(request, env);
  if (authorization.kind !== 'authenticated') return authenticationError(authorization.kind);
  if (!expectedOxideOwnerMatches(request, authorization.identity)) return error(403, 'signed-in account changed; reload before accessing this board');
  const board = await getOwnOxideBoard(env.DB, await oxideOwnerId(authorization.identity.email));
  return board ? json(publicBoard(board)) : error(404, 'no oxide board yet');
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const authorization = await authorizationFromRequest(request, env);
  if (authorization.kind !== 'authenticated') return authenticationError(authorization.kind);
  if (!expectedOxideOwnerMatches(request, authorization.identity)) return error(403, 'signed-in account changed; reload before accessing this board');
  const legacyRevision = expectedLegacyRevision(request);
  if (legacyRevision === 'invalid') return error(400, 'X-Oxide-Legacy-Revision must be a positive integer');
  let snapshot: unknown;
  try {
    snapshot = await parseOxideSnapshotBody(request);
  } catch (cause) {
    if (cause instanceof OxideBoardInputError) return error(cause.status, cause.message);
    throw cause;
  }
  const result = await createOxideBoard(env.DB, await oxideOwnerId(authorization.identity.email), snapshot, {
    expectedLegacyRevision: legacyRevision,
    legacyOwnerId: authorization.identity.email,
  });
  if (result.kind === 'created') return json(publicBoard(result.board), 201);
  if (result.kind === 'legacy-conflict') return error(409, 'the legacy board changed before migration; reload it before saving');
  // Retried POSTs are safe, but a racing device with a different first
  // snapshot must learn that its save did not win.
  if (sameOxideSnapshot(result.board.snapshot, snapshot)) return json(publicBoard(result.board));
  return error(409, 'another device already saved the first oxide board');
};
