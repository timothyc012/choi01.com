import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createServer } from 'vite';
import { exportJWK, generateKeyPair, SignJWT } from 'jose';

let server;
let onRequestGet;
before(async () => {
  server = await createServer({ logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true } });
  ({ onRequestGet } = await server.ssrLoadModule('/functions/api/login.ts'));
});
after(async () => { await server?.close(); });

const request = new Request('https://choi01.com/api/login');
const configured = { ACCESS_TEAM_DOMAIN: 'team.cloudflareaccess.com', ACCESS_AUD: 'aud', ALLOWED_EMAILS: 'owner@example.com' };

test('missing Access configuration reports recovery and never accepts a production dev identity', async () => {
  const res = await onRequestGet({ request, env: { DEV_USER_EMAIL: 'owner@example.com' } });
  assert.equal(res.status, 403);
  assert.equal(res.headers.get('cache-control'), 'no-store');
  assert.match(await res.text(), /설정이 완료되지 않았습니다.*게스트/s);
});

test('configured login without a verified session does not silently return to guest mode', async () => {
  const res = await onRequestGet({ request, env: configured });
  assert.equal(res.status, 403);
  assert.equal(res.headers.get('cache-control'), 'no-store');
  const body = await res.text();
  assert.match(body, /인증된 로그인 세션을 확인하지 못했습니다/);
  assert.match(body, /게스트 캔버스로 돌아가기/);
  assert.match(body, /cdn-cgi\/access\/logout/);
});

test('an unverified assertion cannot authorize a redirect', async () => {
  const res = await onRequestGet({ request: new Request(request, { headers: { 'Cf-Access-Jwt-Assertion': 'invalid' } }), env: configured });
  assert.equal(res.status, 403);
  assert.equal(res.headers.get('location'), null);
});


test('a correctly signed allowed Access identity redirects to the canvas', async () => {
  const { publicKey, privateKey } = await generateKeyPair('RS256');
  const jwk = await exportJWK(publicKey);
  Object.assign(jwk, { kid: 'test-key', alg: 'RS256', use: 'sig' });
  const token = await new SignJWT({ email: 'owner@example.com' })
    .setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
    .setIssuer('https://signed-test.cloudflareaccess.com')
    .setAudience('aud').setExpirationTime('5m').sign(privateKey);
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async url => {
    assert.equal(String(url), 'https://signed-test.cloudflareaccess.com/cdn-cgi/access/certs');
    return Response.json({ keys: [jwk] });
  };
  try {
    const res = await onRequestGet({ request: new Request(request, { headers: { 'Cf-Access-Jwt-Assertion': token } }), env: { ...configured, ACCESS_TEAM_DOMAIN: 'signed-test.cloudflareaccess.com' } });
    assert.equal(res.status, 302);
    assert.equal(res.headers.get('location'), 'https://choi01.com/canvas/');
    assert.equal(res.headers.get('cache-control'), 'no-store');
    for (const [next, destination] of [['notes', '/canvas-notes/'], ['https://example.net/', '/canvas/']]) {
      const target = new URL(request.url);
      target.searchParams.set('next', next);
      const response = await onRequestGet({ request: new Request(target, { headers: { 'Cf-Access-Jwt-Assertion': token } }), env: { ...configured, ACCESS_TEAM_DOMAIN: 'signed-test.cloudflareaccess.com' } });
      assert.equal(response.status, 302);
      assert.equal(response.headers.get('location'), new URL(destination, request.url).href);
    }
    const forbidden = await onRequestGet({ request: new Request(request, { headers: { 'Cf-Access-Jwt-Assertion': token } }), env: { ...configured, ACCESS_TEAM_DOMAIN: 'signed-test.cloudflareaccess.com', ALLOWED_EMAILS: 'other@example.com' } });
    assert.equal(forbidden.status, 403);
    assert.match(await forbidden.text(), /접근할 권한이 없습니다/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
