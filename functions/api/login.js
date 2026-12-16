import { json, fail, verifyPassword, DUMMY_HASH, createSession, sessionHeaders, withHeaders, sameOrigin, readJson, rateLimit, clientIp, clean } from '../_shared/util.js';

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, 'Forbidden');
  const body = await readJson(request);
  if (!body) return fail(400, 'Invalid request');

  const email = clean(body.email, 254).toLowerCase();
  const password = typeof body.password === 'string' ? body.password.slice(0, 128) : '';
  if (!email || !password) return fail(400, 'Enter your email and password.');

  if (!(await rateLimit(env.DB, `loginip:${clientIp(request)}`, 40, 900))) return fail(429, 'Too many attempts. Try again in a few minutes.');
  if (!(await rateLimit(env.DB, `login:${clientIp(request)}:${email}`, 8, 900))) return fail(429, 'Too many attempts. Try again in a few minutes.');

  const user = await env.DB.prepare('SELECT id, email, name, company, segment, is_admin, password_hash FROM users WHERE email = ?').bind(email).first();
  const ok = await verifyPassword(password, user ? user.password_hash : DUMMY_HASH);
  if (!user || !ok) return fail(401, 'Incorrect email or password.');

  await env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(Math.floor(Date.now() / 1000)).run();
  const token = await createSession(env.DB, user.id);
  const { password_hash, ...safe } = user;
  return withHeaders(json({ ok: true, user: safe }), sessionHeaders(token));
}
