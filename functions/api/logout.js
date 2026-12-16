import { json, fail, getCookie, sha256Hex, clearHeaders, withHeaders, sameOrigin } from '../_shared/util.js';

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, 'Forbidden');
  const token = getCookie(request, 'eoi_session');
  if (token) await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256Hex(token)).run();
  return withHeaders(json({ ok: true }), clearHeaders());
}
