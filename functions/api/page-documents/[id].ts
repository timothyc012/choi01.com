import { authorizationFromRequest, type IdentityEnv } from '../../_lib/identity';
import { error, json } from '../../_lib/http';
import { expectedOxideOwnerMatches } from '../../_lib/oxideBoardIdentity';
import { OxideBoardInputError } from '../../_lib/oxideBoardInput';
import { oxideOwnerId } from '../../_lib/oxideBoardRepo';
import { deleteDocument, getDocument, parseDocument, updateDocument } from '../../_lib/pageDocuments';

type Env = IdentityEnv & { DB: D1Database };
async function access(request: Request, env: Env, id: unknown): Promise<{ owner: string; id: string } | Response> {
  const auth = await authorizationFromRequest(request, env);
  if (auth.kind !== 'authenticated') return error(auth.kind === 'forbidden' ? 403 : 401, auth.kind === 'forbidden' ? 'not allowed' : 'not logged in');
  if (!expectedOxideOwnerMatches(request, auth.identity)) return error(403, 'signed-in account changed; reload before accessing documents');
  if (typeof id !== 'string' || !id || id.length > 128) return error(400, 'invalid document id');
  return { owner: await oxideOwnerId(auth.identity.email), id };
}
export const onRequestGet: PagesFunction<Env> = async ({ request, env, params }) => {
  const context = await access(request, env, params.id);
  if (context instanceof Response) return context;
  const document = await getDocument(env.DB, context.owner, context.id);
  return document ? json(document) : error(404, 'document not found');
};
export const onRequestPut: PagesFunction<Env> = async ({ request, env, params }) => {
  const context = await access(request, env, params.id);
  if (context instanceof Response) return context;
  try {
    const data = await parseDocument(request, env.DB, context.owner, true);
    const result = await updateDocument(env.DB, context.owner, context.id, data);
    return result === 'updated' ? json({ id: context.id, revision: data.expectedRevision + 1 }) : result === 'conflict' ? error(409, 'another device saved a newer revision') : error(404, 'document not found');
  } catch (cause) { if (cause instanceof OxideBoardInputError) return error(cause.status, cause.message); throw cause; }
};

export const onRequestDelete: PagesFunction<Env> = async ({ request, env, params }) => {
  const context = await access(request, env, params.id);
  if (context instanceof Response) return context;
  const revision = Number(/^"([1-9]\d*)"$/.exec(request.headers.get('If-Match') ?? '')?.[1]);
  if (!Number.isSafeInteger(revision)) return error(400, 'a valid document revision is required');

  const result = await deleteDocument(env.DB, context.owner, context.id, revision);
  if (result === 'conflict') return error(409, 'another device saved a newer revision');
  if (result === 'missing') return error(404, 'document not found');
  return new Response(null, {status: 204, headers: {'cache-control': 'no-store'}});
};
