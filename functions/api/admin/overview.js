import { json, fail, getUser } from '../../_shared/util.js';

export async function onRequestGet(context) {
  const user = await getUser(context);
  if (!user) return fail(401, 'Not signed in');
  if (!user.is_admin) return fail(403, 'Forbidden');
  const db = context.env.DB;
  const requests = (await db.prepare(
    `SELECT r.id, r.status, r.note, r.created_at, p.name AS plan_name, u.name, u.email, u.phone, u.company, u.segment
       FROM plan_requests r JOIN plans p ON p.id = r.plan_id JOIN users u ON u.id = r.user_id
      ORDER BY r.created_at DESC LIMIT 200`
  ).all()).results;
  const enquiries = (await db.prepare('SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 200').all()).results;
  const resets = (await db.prepare(
    `SELECT r.id, r.created_at, r.expires_at, u.name, u.email, u.company FROM reset_requests r JOIN users u ON u.id = r.user_id WHERE r.used_at IS NULL ORDER BY r.created_at DESC LIMIT 50`
  ).all()).results;
  const counts = await db.prepare('SELECT (SELECT COUNT(*) FROM users) AS users, (SELECT COUNT(*) FROM plan_requests) AS requests, (SELECT COUNT(*) FROM enquiries) AS enquiries').first();
  return json({ counts, requests, enquiries, resets });
}
