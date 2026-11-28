import { authorizationFromRequest, logoutUrl, type IdentityEnv } from '../_lib/identity';

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]!);
}

function outcome(message: string, recoveryUrl?: string): Response {
  const recovery = recoveryUrl
    ? `<p><a href="${escapeHtml(recoveryUrl)}">로그아웃하고 다른 Google 계정으로 다시 시도</a></p>`
    : '';
  return new Response(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>캔버스 로그인 안내</title></head><body><main><h1>캔버스 로그인 안내</h1><p>${message}</p>${recovery}<p><a href="/canvas/">게스트 캔버스로 돌아가기</a></p></main></body></html>`, {
    status: 403,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' },
  });
}

/** Access protects this path; verify its assertion before returning to the canvas. */
export const onRequestGet: PagesFunction<IdentityEnv> = async ({ request, env }) => {
  const returnToNotes = new URL(request.url).searchParams.get('next') === 'notes';
  const canvasUrl = new URL(returnToNotes ? '/canvas-notes/' : '/canvas/', request.url).toString();
  // Never use a development identity to make a production login appear successful.
  if (!env.ACCESS_TEAM_DOMAIN?.trim() || !env.ACCESS_AUD?.trim() || !env.ALLOWED_EMAILS?.trim()) {
    return outcome('로그인 서비스 설정이 완료되지 않았습니다. 게스트로 계속하거나 사이트 관리자에게 문의해 주세요.');
  }
  const authorization = await authorizationFromRequest(request, env);
  if (authorization.kind === 'authenticated') {
    return new Response(null, { status: 302, headers: { location: canvasUrl, 'cache-control': 'no-store' } });
  }
  const retryUrl = logoutUrl(env, new URL(returnToNotes ? '/api/login?next=notes' : '/api/login', request.url).toString()) ?? undefined;
  if (authorization.kind === 'forbidden') {
    return outcome('이 Google 계정은 이 캔버스에 접근할 권한이 없습니다. 허용된 계정으로 다시 로그인하거나 관리자에게 문의해 주세요.', retryUrl);
  }
  return outcome('인증된 로그인 세션을 확인하지 못했습니다. 다시 시도해도 계속되면 사이트 관리자에게 로그인 보호 설정을 확인해 달라고 요청해 주세요.', retryUrl);
};
