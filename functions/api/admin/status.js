import { json, fail, getUser, sameOrigin, readJson } from '../../_shared/util.js';

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, 'Forbidden');
  const user = await getUser(context);
  if (!user) return fail(401, 'Not signed in');
  if (!user.is_admin) return fail(403, 'Forbidden');
  const b = await readJson(request);
  const id = Number(b && b.id);
  const status = b && b.status;
  if (!Number.isInteger(id) || !['requested', 'contacted', 'active', 'closed', 'declined'].includes(status)) return fail(400, 'Invalid request');
  await env.DB.prepare('UPDATE plan_requests SET status = ?, updated_at = ? WHERE id = ?').bind(status, Math.floor(Date.now() / 1000), id).run();
  return json({ ok: true });
}
