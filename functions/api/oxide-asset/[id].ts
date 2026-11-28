import { authorizationFromRequest, type IdentityEnv } from '../../_lib/identity';
import { error } from '../../_lib/http';
import { expectedOxideOwnerMatches } from '../../_lib/oxideBoardIdentity';
import { oxideOwnerId } from '../../_lib/oxideBoardRepo';
import { chunkDigest, putChunk, readChunk, validChunkId } from '../../_lib/oxideAssets';
import { OxideBoardInputError } from '../../_lib/oxideBoardInput';
type Env = IdentityEnv & { DB: D1Database };
async function authenticate(request: Request, env: Env) {
  const auth = await authorizationFromRequest(request, env);
  if (auth.kind !== 'authenticated') return null;
  if (!expectedOxideOwnerMatches(request, auth.identity)) return null;
  return oxideOwnerId(auth.identity.email);
}
export const onRequestGet: PagesFunction<Env> = async ({ request, env, params }) => {
  const owner = await authenticate(request, env);
  if (!owner) return error(403, 'not allowed or signed-in account changed');
  const id = typeof params.id === 'string' ? params.id : '';
  if (!validChunkId(id)) return error(400, 'invalid attachment id');
  const chunk = await readChunk(env.DB, owner, id);
  if (chunk === null || await chunkDigest(chunk) !== id) return error(404, 'attachment not found');
  return new Response(chunk, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'private, no-store', 'x-content-type-options': 'nosniff' } });
};
export const onRequestPut: PagesFunction<Env> = async ({ request, env, params }) => {
  const owner = await authenticate(request, env);
  if (!owner) return error(403, 'not allowed or signed-in account changed');
  const id = typeof params.id === 'string' ? params.id : '';
  if (!validChunkId(id)) return error(400, 'invalid attachment id');
  const length = request.headers.get('content-length');
  if (length && (!/^\d+$/.test(length) || Number(length) > 500_000)) return error(413, 'attachment chunk too large');
  if (!request.body) return error(400, 'missing attachment chunk');
  const reader = request.body.getReader(); const parts: Uint8Array[] = []; let size = 0;
  try { while (true) { const part = await reader.read(); if (part.done) break; size += part.value.length; if (size > 500_000) { await reader.cancel(); return error(413, 'attachment chunk too large'); } parts.push(part.value); } } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(size); let offset = 0; for (const part of parts) { bytes.set(part, offset); offset += part.length; }
  try { return await putChunk(env.DB, owner, id, new TextDecoder().decode(bytes)) ? new Response(null, { status: 204 }) : error(413, 'attachment storage quota exceeded'); }
  catch (cause) { if (cause instanceof OxideBoardInputError) return error(cause.status, cause.message); throw cause; }
};
