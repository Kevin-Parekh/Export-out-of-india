// Shared helpers for Pages Functions. Not a route (no onRequest export).
const enc = new TextEncoder();

export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });
export const fail = (status, message) => json({ error: message }, status);

const toB64 = (buf) => { let s = ''; new Uint8Array(buf).forEach((b) => (s += String.fromCharCode(b))); return btoa(s); };
const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const toB64Url = (buf) => toB64(buf).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

const ITER = 100000; // Workers WebCrypto PBKDF2 maximum
async function derive(password, salt, iter) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  return crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' }, key, 256);
}
export async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const bits = await derive(password, salt, ITER);
  return `pbkdf2$${ITER}$${toB64(salt)}$${toB64(bits)}`;
}
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}
export async function verifyPassword(password, stored) {
  try {
    const [scheme, iter, salt, hash] = stored.split('$');
    if (scheme !== 'pbkdf2') return false;
    const bits = new Uint8Array(await derive(password, fromB64(salt), parseInt(iter, 10)));
    return safeEqual(bits, fromB64(hash));
  } catch { return false; }
}
// Used to keep login timing similar when the email does not exist.
export const DUMMY_HASH = 'pbkdf2$100000$AAAAAAAAAAAAAAAAAAAAAA==$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=';

export async function sha256Hex(s) {
  const d = await crypto.subtle.digest('SHA-256', enc.encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
export const newToken = () => toB64Url(crypto.getRandomValues(new Uint8Array(32)));

export function getCookie(request, name) {
  const h = request.headers.get('cookie') || '';
  for (const part of h.split(';')) {
    const i = part.indexOf('=');
    if (i > -1 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return null;
}
const SESSION_DAYS = 30;
export function sessionHeaders(token) {
  const age = SESSION_DAYS * 86400;
  const h = new Headers();
  h.append('set-cookie', `eoi_session=${token}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=Lax`);
  h.append('set-cookie', `eoi_in=1; Path=/; Max-Age=${age}; Secure; SameSite=Lax`);
  return h;
}
export function clearHeaders() {
  const h = new Headers();
  h.append('set-cookie', 'eoi_session=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax');
  h.append('set-cookie', 'eoi_in=; Path=/; Max-Age=0; Secure; SameSite=Lax');
  return h;
}
export function withHeaders(res, extra) {
  const h = new Headers(res.headers);
  for (const [k, v] of extra.entries()) h.append(k, v);
  return new Response(res.body, { status: res.status, headers: h });
}

export async function createSession(db, userId) {
  const token = newToken();
  const now = Math.floor(Date.now() / 1000);
  await db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?,?,?,?)')
    .bind(await sha256Hex(token), userId, now + SESSION_DAYS * 86400, now).run();
  return token;
}
export async function getUser(context) {
  const token = getCookie(context.request, 'eoi_session');
  if (!token) return null;
  const now = Math.floor(Date.now() / 1000);
  const row = await context.env.DB.prepare(
    `SELECT u.id, u.email, u.name, u.phone, u.company, u.segment, u.is_admin
       FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ? AND s.expires_at > ?`
  ).bind(await sha256Hex(token), now).first();
  return row || null;
}

// Reject cross site POSTs: require a same-origin Origin header, or a browser same-origin signal.
export function sameOrigin(request) {
  const origin = request.headers.get('origin');
  if (origin) {
    try { return new URL(origin).host === new URL(request.url).host; } catch { return false; }
  }
  const sfs = request.headers.get('sec-fetch-site');
  return sfs === 'same-origin' || sfs === 'none';
}
export async function readJson(request) {
  const ct = request.headers.get('content-type') || '';
  if (!ct.includes('application/json')) return null;
  const len = parseInt(request.headers.get('content-length') || '0', 10);
  if (len > 20000) return null;
  try {
    const text = await request.text();
    if (text.length > 20000) return null;
    const v = JSON.parse(text);
    return v && typeof v === 'object' && !Array.isArray(v) ? v : null;
  } catch { return null; }
}
export async function rateLimit(db, key, limit, windowSec) {
  const now = Math.floor(Date.now() / 1000);
  const row = await db.prepare('SELECT window_start, count FROM rate_limits WHERE key = ?').bind(key).first();
  if (!row || now - row.window_start >= windowSec) {
    await db.prepare(
      'INSERT INTO rate_limits (key, window_start, count) VALUES (?,?,1) ON CONFLICT(key) DO UPDATE SET window_start = excluded.window_start, count = 1'
    ).bind(key, now).run();
    return true;
  }
  if (row.count >= limit) return false;
  await db.prepare('UPDATE rate_limits SET count = count + 1 WHERE key = ?').bind(key).run();
  return true;
}
export const clientIp = (request) => request.headers.get('cf-connecting-ip') || 'local';
export const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
export const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) && e.length <= 254;
