import { authorizationFromRequest, type IdentityEnv } from '../_lib/identity';
import { error, json } from '../_lib/http';
import { expectedOxideOwnerMatches } from '../_lib/oxideBoardIdentity';
import { OxideBoardInputError } from '../_lib/oxideBoardInput';
import { oxideOwnerId } from '../_lib/oxideBoardRepo';
import { createDocument, listDocuments, parseDocument } from '../_lib/pageDocuments';

type Env = IdentityEnv & { DB: D1Database };
async function ownerFor(request: Request, env: Env): Promise<string | Response> {
  const auth = await authorizationFromRequest(request, env);
  if (auth.kind !== 'authenticated') return error(auth.kind === 'forbidden' ? 403 : 401, auth.kind === 'forbidden' ? 'not allowed' : 'not logged in');
  if (!expectedOxideOwnerMatches(request, auth.identity)) return error(403, 'signed-in account changed; reload before accessing documents');
  return oxideOwnerId(auth.identity.email);
}
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const owner = await ownerFor(request, env);
  return owner instanceof Response ? owner : json({ documents: await listDocuments(env.DB, owner) });
};
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const owner = await ownerFor(request, env);
  if (owner instanceof Response) return owner;
  try {
    const document = await createDocument(env.DB, owner, await parseDocument(request, env.DB, owner, false));
    return document ? json(document, 201) : error(409, 'document limit reached');
  } catch (cause) { if (cause instanceof OxideBoardInputError) return error(cause.status, cause.message); throw cause; }
};
