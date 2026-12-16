import { json, fail, getUser, sameOrigin, readJson, rateLimit, clean } from '../_shared/util.js';

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, 'Forbidden');
  const user = await getUser(context);
  if (!user) return fail(401, 'Not signed in');
  const body = await readJson(request);
  if (!body) return fail(400, 'Invalid request');

  if (!(await rateLimit(env.DB, `req:${user.id}`, 10, 3600))) return fail(429, 'Too many requests. Try again later.');

  const planId = clean(body.plan_id, 40);
  const note = clean(body.note, 1000);
  const plan = await env.DB.prepare('SELECT id FROM plans WHERE id = ? AND active = 1').bind(planId).first();
  if (!plan) return fail(400, 'Unknown plan.');

  const open = await env.DB.prepare(
    "SELECT id FROM plan_requests WHERE user_id = ? AND plan_id = ? AND status IN ('requested','contacted','active')"
  ).bind(user.id, planId).first();
  if (open) return fail(409, 'You already have an open request for this plan.');

  const now = Math.floor(Date.now() / 1000);
  await env.DB.prepare('INSERT INTO plan_requests (user_id, plan_id, note, created_at, updated_at) VALUES (?,?,?,?,?)')
    .bind(user.id, planId, note || null, now, now).run();
  return json({ ok: true }, 201);
}
