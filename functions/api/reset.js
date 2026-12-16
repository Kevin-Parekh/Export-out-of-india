import { json, fail, hashPassword, sha256Hex, sameOrigin, readJson, rateLimit, clientIp } from '../_shared/util.js';

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, 'Forbidden');
  const body = await readJson(request);
  if (!body) return fail(400, 'Invalid request');
  if (!(await rateLimit(env.DB, `reset:${clientIp(request)}`, 10, 3600))) return fail(429, 'Too many attempts. Try again later.');
  const token = typeof body.token === 'string' ? body.token.slice(0, 100) : '';
  const password = typeof body.password === 'string' ? body.password : '';
  if (password.length < 10 || password.length > 128) return fail(400, 'Password must be 10 to 128 characters.');
  if (!token) return fail(400, 'This reset link is not valid.');
  const now = Math.floor(Date.now() / 1000);
  const row = await env.DB.prepare('SELECT id, user_id FROM reset_requests WHERE token_hash = ? AND used_at IS NULL AND expires_at > ?').bind(await sha256Hex(token), now).first();
  if (!row) return fail(400, 'This reset link is invalid or has expired. Please request a new one.');
  const hash = await hashPassword(password);
  await env.DB.batch([
    env.DB.prepare('UPDATE users SET password_hash = ? WHERE id = ?').bind(hash, row.user_id),
    env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(row.user_id),
    env.DB.prepare('UPDATE reset_requests SET used_at = ?, token_hash = NULL WHERE id = ?').bind(now, row.id),
  ]);
  return json({ ok: true });
}
