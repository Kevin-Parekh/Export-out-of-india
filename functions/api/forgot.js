import { json, fail, sameOrigin, readJson, rateLimit, clientIp, clean, validEmail } from '../_shared/util.js';

// Records a reset request. No email is sent; an admin creates a one time link and shares it.
export async function onRequestPost(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, 'Forbidden');
  const body = await readJson(request);
  if (!body) return fail(400, 'Invalid request');
  const generic = json({ ok: true });
  if (body.website) return generic;
  if (!(await rateLimit(env.DB, `forgot:${clientIp(request)}`, 5, 3600))) return fail(429, 'Too many attempts. Try again later.');
  const email = clean(body.email, 254).toLowerCase();
  if (!validEmail(email)) return fail(400, 'Please enter a valid email address.');
  const user = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
  if (user) {
    const now = Math.floor(Date.now() / 1000);
    const open = await env.DB.prepare('SELECT id FROM reset_requests WHERE user_id = ? AND used_at IS NULL AND created_at > ?').bind(user.id, now - 3600).first();
    if (!open) await env.DB.prepare('INSERT INTO reset_requests (user_id, created_at) VALUES (?,?)').bind(user.id, now).run();
  }
  return generic;
}
