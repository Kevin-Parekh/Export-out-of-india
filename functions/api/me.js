import { json, fail, getUser } from '../_shared/util.js';

export async function onRequestGet(context) {
  const user = await getUser(context);
  if (!user) return fail(401, 'Not signed in');
  const { results } = await context.env.DB.prepare(
    `SELECT r.id, r.plan_id, p.name AS plan_name, r.status, r.note, r.created_at
       FROM plan_requests r JOIN plans p ON p.id = r.plan_id
      WHERE r.user_id = ? ORDER BY r.created_at DESC LIMIT 50`
  ).bind(user.id).all();
  return json({ user, requests: results });
}
