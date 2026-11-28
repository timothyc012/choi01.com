import type { Identity } from './identity';

/**
 * A browser-side freshness assertion only. Access authentication remains the
 * authority for identity and the derived native owner id remains server-only.
 */
export function expectedOxideOwnerMatches(request: Request, identity: Identity): boolean {
  const expected = request.headers.get('X-Oxide-Expected-Owner');
  return expected === null || expected.trim().toLowerCase() === identity.email;
}
