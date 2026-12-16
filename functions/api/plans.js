import { json, fail, getUser } from '../_shared/util.js';

// Pricing is only returned to signed in users.
export async function onRequestGet(context) {
  const user = await getUser(context);
  if (!user) return fail(401, 'Sign in to view plans and pricing');
  const { results } = await context.env.DB.prepare(
    'SELECT id, name, tagline, price_inr, billing, price_note, features, fine_print FROM plans WHERE active = 1 ORDER BY sort_order'
  ).all();
  const plans = results.map((p) => ({ ...p, features: JSON.parse(p.features) }));
  return json({ plans });
}
