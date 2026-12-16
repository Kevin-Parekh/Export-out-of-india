import { json, fail, hashPassword, createSession, sessionHeaders, withHeaders, sameOrigin, readJson, rateLimit, clientIp, clean, validEmail } from '../_shared/util.js';

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, 'Forbidden');
  const body = await readJson(request);
  if (!body) return fail(400, 'Invalid request');
  if (body.website) return json({ ok: true }); // honeypot

  if (!(await rateLimit(env.DB, `signup:${clientIp(request)}`, 10, 3600))) return fail(429, 'Too many attempts. Try again later.');

  const name = clean(body.name, 80);
  const email = clean(body.email, 254).toLowerCase();
  const password = typeof body.password === 'string' ? body.password : '';
  const phone = clean(body.phone, 30);
  const company = clean(body.company, 120);
  const segment = ['d2c', 'small_exporter', 'other'].includes(body.segment) ? body.segment : 'other';

  if (name.length < 2) return fail(400, 'Please enter your name.');
  if (!validEmail(email)) return fail(400, 'Please enter a valid email address.');
  if (password.length < 10 || password.length > 128) return fail(400, 'Password must be 10 to 128 characters.');

  const exists = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
  if (exists) return fail(409, 'An account with this email already exists. Please sign in.');

  const now = Math.floor(Date.now() / 1000);
  const hash = await hashPassword(password);
  const res = await env.DB.prepare(
    'INSERT INTO users (email, name, phone, company, segment, password_hash, created_at) VALUES (?,?,?,?,?,?,?)'
  ).bind(email, name, phone || null, company || null, segment, hash, now).run();
  const userId = res.meta.last_row_id;
  const token = await createSession(env.DB, userId);
  return withHeaders(json({ ok: true, user: { id: userId, name, email, company, segment, is_admin: 0 } }, 201), sessionHeaders(token));
}
