import { json, fail, sameOrigin, readJson, rateLimit, clientIp, clean, validEmail } from '../_shared/util.js';

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, 'Forbidden');
  const b = await readJson(request);
  if (!b) return fail(400, 'Invalid request');
  if (b.website) return json({ ok: true }); // honeypot

  if (!(await rateLimit(env.DB, `enq:${clientIp(request)}`, 5, 3600))) return fail(429, 'Too many messages. Try again later.');

  const name = clean(b.name, 80), email = clean(b.email, 254).toLowerCase();
  if (name.length < 2) return fail(400, 'Please enter your name.');
  if (!validEmail(email)) return fail(400, 'Please enter a valid email address.');

  await env.DB.prepare(
    'INSERT INTO enquiries (name, email, phone, company, product, markets, stage, message, created_at) VALUES (?,?,?,?,?,?,?,?,?)'
  ).bind(name, email, clean(b.phone, 30), clean(b.company, 120), clean(b.product, 200), clean(b.markets, 300), clean(b.stage, 80), clean(b.message, 3000), Math.floor(Date.now() / 1000)).run();
  return json({ ok: true }, 201);
}
