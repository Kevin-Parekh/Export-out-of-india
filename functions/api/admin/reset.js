import { json, fail, getUser, sameOrigin, readJson, newToken, sha256Hex } from '../../_shared/util.js';

// Admin creates a one time reset link (valid 1 hour) for a pending reset request.
export async function onRequestPost(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, 'Forbidden');
  const user = await getUser(context);
  if (!user) return fail(401, 'Not signed in');
  if (!user.is_admin) return fail(403, 'Forbidden');
  const b = await readJson(request);
  const id = Number(b && b.id);
  if (!Number.isInteger(id)) return fail(400, 'Invalid request');
  const now = Math.floor(Date.now() / 1000);
  const r = await env.DB.prepare('SELECT id FROM reset_requests WHERE id = ? AND used_at IS NULL').bind(id).first();
  if (!r) return fail(404, 'Request not found');
  const token = newToken();
  await env.DB.prepare('UPDATE reset_requests SET token_hash = ?, expires_at = ? WHERE id = ?').bind(await sha256Hex(token), now + 3600, id).run();
  const origin = new URL(request.url).origin;
  return json({ ok: true, link: `${origin}/signin.html#reset=${token}`, expires_in_minutes: 60 });
}
