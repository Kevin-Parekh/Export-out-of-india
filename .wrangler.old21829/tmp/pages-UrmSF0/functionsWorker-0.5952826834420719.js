var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// _shared/util.js
var enc = new TextEncoder();
var json = /* @__PURE__ */ __name((data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
}), "json");
var fail = /* @__PURE__ */ __name((status, message) => json({ error: message }, status), "fail");
var toB64 = /* @__PURE__ */ __name((buf) => {
  let s = "";
  new Uint8Array(buf).forEach((b) => s += String.fromCharCode(b));
  return btoa(s);
}, "toB64");
var fromB64 = /* @__PURE__ */ __name((s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), "fromB64");
var toB64Url = /* @__PURE__ */ __name((buf) => toB64(buf).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), "toB64Url");
var ITER = 1e5;
async function derive(password, salt, iter) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  return crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: iter, hash: "SHA-256" }, key, 256);
}
__name(derive, "derive");
async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const bits = await derive(password, salt, ITER);
  return `pbkdf2$${ITER}$${toB64(salt)}$${toB64(bits)}`;
}
__name(hashPassword, "hashPassword");
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}
__name(safeEqual, "safeEqual");
async function verifyPassword(password, stored) {
  try {
    const [scheme, iter, salt, hash] = stored.split("$");
    if (scheme !== "pbkdf2") return false;
    const bits = new Uint8Array(await derive(password, fromB64(salt), parseInt(iter, 10)));
    return safeEqual(bits, fromB64(hash));
  } catch {
    return false;
  }
}
__name(verifyPassword, "verifyPassword");
var DUMMY_HASH = "pbkdf2$100000$AAAAAAAAAAAAAAAAAAAAAA==$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";
async function sha256Hex(s) {
  const d = await crypto.subtle.digest("SHA-256", enc.encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(sha256Hex, "sha256Hex");
var newToken = /* @__PURE__ */ __name(() => toB64Url(crypto.getRandomValues(new Uint8Array(32))), "newToken");
function getCookie(request, name) {
  const h = request.headers.get("cookie") || "";
  for (const part of h.split(";")) {
    const i = part.indexOf("=");
    if (i > -1 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return null;
}
__name(getCookie, "getCookie");
var SESSION_DAYS = 30;
function sessionHeaders(token) {
  const age = SESSION_DAYS * 86400;
  const h = new Headers();
  h.append("set-cookie", `eoi_session=${token}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=Lax`);
  h.append("set-cookie", `eoi_in=1; Path=/; Max-Age=${age}; Secure; SameSite=Lax`);
  return h;
}
__name(sessionHeaders, "sessionHeaders");
function clearHeaders() {
  const h = new Headers();
  h.append("set-cookie", "eoi_session=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax");
  h.append("set-cookie", "eoi_in=; Path=/; Max-Age=0; Secure; SameSite=Lax");
  return h;
}
__name(clearHeaders, "clearHeaders");
function withHeaders(res, extra) {
  const h = new Headers(res.headers);
  for (const [k, v] of extra.entries()) h.append(k, v);
  return new Response(res.body, { status: res.status, headers: h });
}
__name(withHeaders, "withHeaders");
async function createSession(db, userId) {
  const token = newToken();
  const now = Math.floor(Date.now() / 1e3);
  await db.prepare("INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?,?,?,?)").bind(await sha256Hex(token), userId, now + SESSION_DAYS * 86400, now).run();
  return token;
}
__name(createSession, "createSession");
async function getUser(context) {
  const token = getCookie(context.request, "eoi_session");
  if (!token) return null;
  const now = Math.floor(Date.now() / 1e3);
  const row = await context.env.DB.prepare(
    `SELECT u.id, u.email, u.name, u.phone, u.company, u.segment, u.is_admin
       FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ? AND s.expires_at > ?`
  ).bind(await sha256Hex(token), now).first();
  return row || null;
}
__name(getUser, "getUser");
function sameOrigin(request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      return new URL(origin).host === new URL(request.url).host;
    } catch {
      return false;
    }
  }
  const sfs = request.headers.get("sec-fetch-site");
  return sfs === "same-origin" || sfs === "none";
}
__name(sameOrigin, "sameOrigin");
async function readJson(request) {
  const ct = request.headers.get("content-type") || "";
  if (!ct.includes("application/json")) return null;
  const len = parseInt(request.headers.get("content-length") || "0", 10);
  if (len > 2e4) return null;
  try {
    const text = await request.text();
    if (text.length > 2e4) return null;
    const v = JSON.parse(text);
    return v && typeof v === "object" && !Array.isArray(v) ? v : null;
  } catch {
    return null;
  }
}
__name(readJson, "readJson");
async function rateLimit(db, key, limit, windowSec) {
  const now = Math.floor(Date.now() / 1e3);
  const row = await db.prepare("SELECT window_start, count FROM rate_limits WHERE key = ?").bind(key).first();
  if (!row || now - row.window_start >= windowSec) {
    await db.prepare(
      "INSERT INTO rate_limits (key, window_start, count) VALUES (?,?,1) ON CONFLICT(key) DO UPDATE SET window_start = excluded.window_start, count = 1"
    ).bind(key, now).run();
    return true;
  }
  if (row.count >= limit) return false;
  await db.prepare("UPDATE rate_limits SET count = count + 1 WHERE key = ?").bind(key).run();
  return true;
}
__name(rateLimit, "rateLimit");
var clientIp = /* @__PURE__ */ __name((request) => request.headers.get("cf-connecting-ip") || "local", "clientIp");
var clean = /* @__PURE__ */ __name((v, max) => typeof v === "string" ? v.trim().slice(0, max) : "", "clean");
var validEmail = /* @__PURE__ */ __name((e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) && e.length <= 254, "validEmail");

// api/admin/overview.js
async function onRequestGet(context) {
  const user = await getUser(context);
  if (!user) return fail(401, "Not signed in");
  if (!user.is_admin) return fail(403, "Forbidden");
  const db = context.env.DB;
  const requests = (await db.prepare(
    `SELECT r.id, r.status, r.note, r.created_at, p.name AS plan_name, u.name, u.email, u.phone, u.company, u.segment
       FROM plan_requests r JOIN plans p ON p.id = r.plan_id JOIN users u ON u.id = r.user_id
      ORDER BY r.created_at DESC LIMIT 200`
  ).all()).results;
  const enquiries = (await db.prepare("SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 200").all()).results;
  const counts = await db.prepare("SELECT (SELECT COUNT(*) FROM users) AS users, (SELECT COUNT(*) FROM plan_requests) AS requests, (SELECT COUNT(*) FROM enquiries) AS enquiries").first();
  return json({ counts, requests, enquiries });
}
__name(onRequestGet, "onRequestGet");

// api/admin/status.js
async function onRequestPost(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, "Forbidden");
  const user = await getUser(context);
  if (!user) return fail(401, "Not signed in");
  if (!user.is_admin) return fail(403, "Forbidden");
  const b = await readJson(request);
  const id = Number(b && b.id);
  const status = b && b.status;
  if (!Number.isInteger(id) || !["requested", "contacted", "active", "closed", "declined"].includes(status)) return fail(400, "Invalid request");
  await env.DB.prepare("UPDATE plan_requests SET status = ?, updated_at = ? WHERE id = ?").bind(status, Math.floor(Date.now() / 1e3), id).run();
  return json({ ok: true });
}
__name(onRequestPost, "onRequestPost");

// api/enquiry.js
async function onRequestPost2(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, "Forbidden");
  const b = await readJson(request);
  if (!b) return fail(400, "Invalid request");
  if (b.website) return json({ ok: true });
  if (!await rateLimit(env.DB, `enq:${clientIp(request)}`, 5, 3600)) return fail(429, "Too many messages. Try again later.");
  const name = clean(b.name, 80), email = clean(b.email, 254).toLowerCase();
  if (name.length < 2) return fail(400, "Please enter your name.");
  if (!validEmail(email)) return fail(400, "Please enter a valid email address.");
  await env.DB.prepare(
    "INSERT INTO enquiries (name, email, phone, company, product, markets, stage, message, created_at) VALUES (?,?,?,?,?,?,?,?,?)"
  ).bind(name, email, clean(b.phone, 30), clean(b.company, 120), clean(b.product, 200), clean(b.markets, 300), clean(b.stage, 80), clean(b.message, 3e3), Math.floor(Date.now() / 1e3)).run();
  return json({ ok: true }, 201);
}
__name(onRequestPost2, "onRequestPost");

// api/login.js
async function onRequestPost3(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, "Forbidden");
  const body = await readJson(request);
  if (!body) return fail(400, "Invalid request");
  const email = clean(body.email, 254).toLowerCase();
  const password = typeof body.password === "string" ? body.password.slice(0, 128) : "";
  if (!email || !password) return fail(400, "Enter your email and password.");
  if (!await rateLimit(env.DB, `loginip:${clientIp(request)}`, 40, 900)) return fail(429, "Too many attempts. Try again in a few minutes.");
  if (!await rateLimit(env.DB, `login:${clientIp(request)}:${email}`, 8, 900)) return fail(429, "Too many attempts. Try again in a few minutes.");
  const user = await env.DB.prepare("SELECT id, email, name, company, segment, is_admin, password_hash FROM users WHERE email = ?").bind(email).first();
  const ok = await verifyPassword(password, user ? user.password_hash : DUMMY_HASH);
  if (!user || !ok) return fail(401, "Incorrect email or password.");
  await env.DB.prepare("DELETE FROM sessions WHERE expires_at < ?").bind(Math.floor(Date.now() / 1e3)).run();
  const token = await createSession(env.DB, user.id);
  const { password_hash, ...safe } = user;
  return withHeaders(json({ ok: true, user: safe }), sessionHeaders(token));
}
__name(onRequestPost3, "onRequestPost");

// api/logout.js
async function onRequestPost4(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, "Forbidden");
  const token = getCookie(request, "eoi_session");
  if (token) await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256Hex(token)).run();
  return withHeaders(json({ ok: true }), clearHeaders());
}
__name(onRequestPost4, "onRequestPost");

// api/me.js
async function onRequestGet2(context) {
  const user = await getUser(context);
  if (!user) return fail(401, "Not signed in");
  const { results } = await context.env.DB.prepare(
    `SELECT r.id, r.plan_id, p.name AS plan_name, r.status, r.note, r.created_at
       FROM plan_requests r JOIN plans p ON p.id = r.plan_id
      WHERE r.user_id = ? ORDER BY r.created_at DESC LIMIT 50`
  ).bind(user.id).all();
  return json({ user, requests: results });
}
__name(onRequestGet2, "onRequestGet");

// api/plans.js
async function onRequestGet3(context) {
  const user = await getUser(context);
  if (!user) return fail(401, "Sign in to view plans and pricing");
  const { results } = await context.env.DB.prepare(
    "SELECT id, name, tagline, price_inr, billing, price_note, features, fine_print FROM plans WHERE active = 1 ORDER BY sort_order"
  ).all();
  const plans = results.map((p) => ({ ...p, features: JSON.parse(p.features) }));
  return json({ plans });
}
__name(onRequestGet3, "onRequestGet");

// api/request.js
async function onRequestPost5(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, "Forbidden");
  const user = await getUser(context);
  if (!user) return fail(401, "Not signed in");
  const body = await readJson(request);
  if (!body) return fail(400, "Invalid request");
  if (!await rateLimit(env.DB, `req:${user.id}`, 10, 3600)) return fail(429, "Too many requests. Try again later.");
  const planId = clean(body.plan_id, 40);
  const note = clean(body.note, 1e3);
  const plan = await env.DB.prepare("SELECT id FROM plans WHERE id = ? AND active = 1").bind(planId).first();
  if (!plan) return fail(400, "Unknown plan.");
  const open = await env.DB.prepare(
    "SELECT id FROM plan_requests WHERE user_id = ? AND plan_id = ? AND status IN ('requested','contacted','active')"
  ).bind(user.id, planId).first();
  if (open) return fail(409, "You already have an open request for this plan.");
  const now = Math.floor(Date.now() / 1e3);
  await env.DB.prepare("INSERT INTO plan_requests (user_id, plan_id, note, created_at, updated_at) VALUES (?,?,?,?,?)").bind(user.id, planId, note || null, now, now).run();
  return json({ ok: true }, 201);
}
__name(onRequestPost5, "onRequestPost");

// api/signup.js
async function onRequestPost6(context) {
  const { request, env } = context;
  if (!sameOrigin(request)) return fail(403, "Forbidden");
  const body = await readJson(request);
  if (!body) return fail(400, "Invalid request");
  if (body.website) return json({ ok: true });
  if (!await rateLimit(env.DB, `signup:${clientIp(request)}`, 10, 3600)) return fail(429, "Too many attempts. Try again later.");
  const name = clean(body.name, 80);
  const email = clean(body.email, 254).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";
  const phone = clean(body.phone, 30);
  const company = clean(body.company, 120);
  const segment = ["d2c", "small_exporter", "other"].includes(body.segment) ? body.segment : "other";
  if (name.length < 2) return fail(400, "Please enter your name.");
  if (!validEmail(email)) return fail(400, "Please enter a valid email address.");
  if (password.length < 10 || password.length > 128) return fail(400, "Password must be 10 to 128 characters.");
  const exists = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
  if (exists) return fail(409, "An account with this email already exists. Please sign in.");
  const now = Math.floor(Date.now() / 1e3);
  const hash = await hashPassword(password);
  const res = await env.DB.prepare(
    "INSERT INTO users (email, name, phone, company, segment, password_hash, created_at) VALUES (?,?,?,?,?,?,?)"
  ).bind(email, name, phone || null, company || null, segment, hash, now).run();
  const userId = res.meta.last_row_id;
  const token = await createSession(env.DB, userId);
  return withHeaders(json({ ok: true, user: { id: userId, name, email, company, segment, is_admin: 0 } }, 201), sessionHeaders(token));
}
__name(onRequestPost6, "onRequestPost");

// ../.wrangler/tmp/pages-UrmSF0/functionsRoutes-0.04216484307142532.mjs
var routes = [
  {
    routePath: "/api/admin/overview",
    mountPath: "/api/admin",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet]
  },
  {
    routePath: "/api/admin/status",
    mountPath: "/api/admin",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost]
  },
  {
    routePath: "/api/enquiry",
    mountPath: "/api",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost2]
  },
  {
    routePath: "/api/login",
    mountPath: "/api",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost3]
  },
  {
    routePath: "/api/logout",
    mountPath: "/api",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost4]
  },
  {
    routePath: "/api/me",
    mountPath: "/api",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet2]
  },
  {
    routePath: "/api/plans",
    mountPath: "/api",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet3]
  },
  {
    routePath: "/api/request",
    mountPath: "/api",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost5]
  },
  {
    routePath: "/api/signup",
    mountPath: "/api",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost6]
  }
];

// ../../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/path-to-regexp/dist.es2015/index.js
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count--;
          if (count === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");

// ../../../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/pages-template-worker.ts
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function getOriginalPathPrefix(requestPath, normalizedPrefix) {
  let end = 0;
  for (let index = 0; index < normalizedPrefix.length; index++) {
    end++;
    if (normalizedPrefix[index] === "/") {
      while (requestPath[end] === "/") {
        end++;
      }
    }
  }
  return requestPath.slice(0, end);
}
__name(getOriginalPathPrefix, "getOriginalPathPrefix");
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  const normalizedRequestPath = requestPath.replace(/\/+/g, "/");
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath) || routeMatcher(normalizedRequestPath);
    const originalMountMatch = mountMatcher(requestPath);
    const mountMatchResult = originalMountMatch || mountMatcher(normalizedRequestPath);
    if (matchResult && mountMatchResult) {
      const path = originalMountMatch ? originalMountMatch.path : getOriginalPathPrefix(requestPath, mountMatchResult.path);
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error) {
      if (isFailOpen) {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
export {
  pages_template_worker_default as default
};
