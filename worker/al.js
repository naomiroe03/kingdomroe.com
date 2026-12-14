// The 90-Day Accelerated Launch Cohort: paid members, signed agreements and the private portal.
//
// POST /api/al/enroll   Zapier calls this after a Stripe payment. Needs the X-Enroll-Key header,
//                       which must match al_config.enroll_key in D1. Adds the email to al_enrollments.
// POST /api/al/sign     The client agreement page. Saves the signature in al_agreements and emails
//                       Naomi a copy through Zapier. Signs her in if she has paid.
// POST /api/al/signin   The portal sign-in. Only emails that have paid AND signed can get in.
// GET  /api/al/signout  Signs her out on this device.
// The portal pages themselves (PORTAL below) are only served to signed-in members.
// Everyone else sees the sign-in page.
//
// To let someone in by hand, pause someone or check the list, Naomi can ask Claude to update D1.

export const AL_PORTAL = '/90-day-portal-a7c3e19d/';
const SIGNIN_PAGE = '/90-day-signin-a7c3e19d/';
// Naomi's master login. This address sits inside the back office, behind the Cloudflare Access lock.
// It signs her in as the owner and opens the portal with every month unlocked.
const OWNER_OPEN = '/back-office-83a89f18/open-90-day-portal';
const OWNER = 'owner@kingdomroe.com';
const COOKIE = 'kr90';
const MAX_AGE = 60 * 60 * 24 * 365; // one year

const json = (obj, status = 200, headers = {}) =>
  new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers } });

const clean = (v, max = 300) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const normEmail = (v) => clean(v, 200).toLowerCase();
const okEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const nowCentral = () => new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' }) + ' Central';

async function config(env, key) {
  const row = await env.DB.prepare('SELECT value FROM al_config WHERE key = ?1').bind(key).first();
  return row ? row.value : '';
}

function b64url(bytes) {
  let s = '';
  for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function hmac(secret, text) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(text)));
}

function same(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

async function makeCookie(env, email) {
  const secret = await config(env, 'cookie_secret');
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const body = b64url(new TextEncoder().encode(email)) + '.' + exp;
  const sig = await hmac(secret, body);
  return `${COOKIE}=${body}.${sig}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`;
}

async function readCookie(request, env) {
  const raw = (request.headers.get('cookie') || '').split(/;\s*/).find((c) => c.startsWith(COOKIE + '='));
  if (!raw) return '';
  const [e, exp, sig] = raw.slice(COOKIE.length + 1).split('.');
  if (!e || !exp || !sig || Number(exp) < Date.now() / 1000) return '';
  const secret = await config(env, 'cookie_secret');
  if (!secret || !same(await hmac(secret, e + '.' + exp), sig)) return '';
  try {
    return atob(e.replace(/-/g, '+').replace(/_/g, '/'));
  } catch {
    return '';
  }
}

async function status(env, email) {
  const paid = await env.DB.prepare('SELECT active FROM al_enrollments WHERE email = ?1').bind(email).first();
  const signed = await env.DB.prepare('SELECT id FROM al_agreements WHERE email = ?1 LIMIT 1').bind(email).first();
  return { paid: !!paid && paid.active === 1, paused: !!paid && paid.active !== 1, signed: !!signed };
}

async function enroll(request, env) {
  const key = await config(env, 'enroll_key');
  if (!key || !same(request.headers.get('x-enroll-key') || '', key)) return json({ error: 'not allowed' }, 401);
  let b;
  try { b = await request.json(); } catch { return json({ error: 'bad request' }, 400); }
  const email = normEmail(b.email);
  if (!okEmail(email)) return json({ error: 'missing email' }, 400);
  await env.DB.prepare(
    `INSERT INTO al_enrollments (email, name, plan, amount, session_id, paid_at, active)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, 1)
     ON CONFLICT(email) DO UPDATE SET name = excluded.name, plan = excluded.plan, amount = excluded.amount,
       session_id = excluded.session_id, paid_at = excluded.paid_at, active = 1`
  ).bind(email, clean(b.name, 200), clean(b.plan, 100), clean(b.amount, 50), clean(b.session_id, 200), nowCentral()).run();
  return json({ enrolled: true });
}

async function sign(request, env, hook) {
  let b;
  try { b = await request.json(); } catch { return json({ error: 'bad request' }, 400); }
  const email = normEmail(b.email);
  const name = clean(b.name, 200);
  const signature = clean(b.signature, 200);
  if (!okEmail(email) || name.length < 2 || signature.length < 2 || b.agree !== true) {
    return json({ error: 'Please fill in your full name, email and signature, and check the box.' }, 400);
  }
  const rec = {
    type: 'agreement',
    program: '90-Day Accelerated Launch Cohort',
    name,
    email,
    signature,
    plan: clean(b.plan, 200),
    terms_version: clean(b.terms_version, 100),
    signed_date: clean(b.date, 40),
    agreed: 'Yes: checked the box and typed a signature. I have read and agree to the 90-Day Accelerated Launch Cohort Client Agreement, including the payment terms, refund policy, add-on services and disclaimers.',
    submitted_at: nowCentral(),
  };
  await env.DB.prepare(
    `INSERT INTO al_agreements (email, name, signature, plan, terms_version, signed_date, ip, user_agent, signed_at)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)`
  ).bind(email, name, signature, rec.plan, rec.terms_version, rec.signed_date,
    request.headers.get('cf-connecting-ip') || '', clean(request.headers.get('user-agent') || '', 300), rec.submitted_at).run();

  const s = await status(env, email);

  // Email Naomi a copy, and (once paid) email the member their portal link, through Zapier.
  // A failure here never blocks the signature.
  rec.portal_open = s.paid;
  rec.portal_url = new URL(AL_PORTAL, request.url).toString();
  try {
    if (hook) await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(rec) });
  } catch {}

  const headers = s.paid ? { 'set-cookie': await makeCookie(env, email) } : {};
  return json({ signed: true, paid: s.paid, portal: AL_PORTAL }, 200, headers);
}

async function signin(request, env, hook) {
  let b;
  try { b = await request.json(); } catch { return json({ error: 'bad request' }, 400); }
  const email = normEmail(b.email);
  if (!okEmail(email)) return json({ reason: 'invalid' }, 400);
  if (email === OWNER_EMAIL) return ownerSignin(env, b, hook);
  const s = await status(env, email);
  if (s.paused) return json({ reason: 'paused' }, 403);
  if (!s.paid) return json({ reason: 'not-enrolled' }, 403);
  if (!s.signed) return json({ reason: 'not-signed' }, 403);
  await env.DB.prepare('UPDATE al_enrollments SET last_signin = ?1 WHERE email = ?2').bind(nowCentral(), email).run();
  return json({ ok: true, portal: AL_PORTAL }, 200, { 'set-cookie': await makeCookie(env, email) });
}

// Naomi's master login with her email: we email her a 6-digit code, and the code lets her in as the owner.
async function sha(text) {
  return b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
}

async function ownerSignin(env, b, hook) {
  const KEY = 'al-owner-code';
  const code = typeof b.code === 'string' ? b.code.replace(/\D/g, '') : '';
  if (!code) {
    const n = crypto.getRandomValues(new Uint32Array(1))[0] % 1000000;
    const fresh = String(n).padStart(6, '0');
    await env.HOMEWORK.put(KEY, JSON.stringify({ h: await sha(fresh), tries: 0 }), { expirationTtl: 600 });
    if (hook) await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ type: 'owner-code', code: fresh }) });
    return json({ reason: 'code-sent' }, 200);
  }
  const saved = JSON.parse((await env.HOMEWORK.get(KEY)) || 'null');
  if (!saved) return json({ reason: 'code-expired' }, 403);
  if (saved.h !== (await sha(code))) {
    saved.tries = (saved.tries || 0) + 1;
    if (saved.tries >= 5) await env.HOMEWORK.delete(KEY);
    else await env.HOMEWORK.put(KEY, JSON.stringify(saved), { expirationTtl: 600 });
    return json({ reason: saved.tries >= 5 ? 'code-expired' : 'code-wrong' }, 403);
  }
  await env.HOMEWORK.delete(KEY);
  return json({ ok: true, portal: AL_PORTAL + '?preview=all' }, 200, { 'set-cookie': await makeCookie(env, OWNER) });
}

// The first time a member opens her portal, tell Naomi once through Zapier.
async function firstEntry(env, email, hook, ctx) {
  const r = await env.DB.prepare('UPDATE al_enrollments SET first_portal_at = ?1 WHERE email = ?2 AND first_portal_at IS NULL')
    .bind(nowCentral(), email).run();
  if (!hook || !r.meta || !r.meta.changes) return;
  const row = await env.DB.prepare('SELECT name, plan, first_portal_at FROM al_enrollments WHERE email = ?1').bind(email).first();
  const send = fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ type: 'portal-first-entry', program: '90-Day Accelerated Launch Cohort', name: (row && row.name) || '', email, plan: (row && row.plan) || '', submitted_at: (row && row.first_portal_at) || nowCentral() }) }).catch(() => {});
  if (ctx && ctx.waitUntil) ctx.waitUntil(send); else await send;
}

async function gate(request, env, url, hook, ctx) {
  const email = await readCookie(request, env);
  if (email === OWNER) {
    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    out.headers.set('cache-control', 'private, no-store');
    out.headers.set('x-robots-tag', 'noindex');
    return out;
  }
  if (email) {
    const s = await status(env, email);
    if (s.paid && s.signed) {
      try { await firstEntry(env, email, hook, ctx); } catch {}
      const res = await env.ASSETS.fetch(request);
      const out = new Response(res.body, res);
      out.headers.set('cache-control', 'private, no-store');
      out.headers.set('x-robots-tag', 'noindex');
      return out;
    }
  }
  const page = await env.ASSETS.fetch(new Request(new URL(SIGNIN_PAGE, url).toString(), { headers: request.headers }));
  const out = new Response(page.body, { status: 200, headers: page.headers });
  out.headers.set('cache-control', 'private, no-store');
  out.headers.set('x-robots-tag', 'noindex');
  return out;
}

// ---------- Naomi's master login ----------
// Her back office login (Cloudflare Access, one-time code to her email) gives her browser a signed pass.
// We check that pass is real, unexpired and hers, then let her into the portal as the owner.
const OWNER_EMAIL = 'naomi@kingdomroe.com';

function unb64url(s) {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
}

async function accessEmail(request, env) {
  let token = request.headers.get('cf-access-jwt-assertion') || '';
  if (!token) {
    const c = (request.headers.get('cookie') || '').split(/;\s*/).find((x) => x.startsWith('CF_Authorization='));
    if (c) token = c.slice('CF_Authorization='.length);
  }
  const parts = token.split('.');
  if (parts.length !== 3) return '';
  let head, claims;
  try {
    head = JSON.parse(new TextDecoder().decode(unb64url(parts[0])));
    claims = JSON.parse(new TextDecoder().decode(unb64url(parts[1])));
  } catch { return ''; }
  const iss = String(claims.iss || '');
  if (!/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(iss)) return '';
  if (!claims.exp || claims.exp < Date.now() / 1000) return '';
  // Only Naomi's own Access team. The first good login saves her team, and every later one must match it.
  const pinned = await config(env, 'access_iss');
  if (pinned && pinned !== iss) return '';
  const certs = await fetch(iss + '/cdn-cgi/access/certs').then((r) => r.json()).catch(() => null);
  const jwk = certs && (certs.keys || []).find((k) => k.kid === head.kid);
  if (!jwk) return '';
  const key = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true },
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, unb64url(parts[2]), new TextEncoder().encode(parts[0] + '.' + parts[1]));
  if (!ok) return '';
  const email = String(claims.email || '').toLowerCase();
  if (email !== OWNER_EMAIL) return '';
  if (!pinned) await env.DB.prepare('INSERT OR IGNORE INTO al_config (key, value) VALUES (?1, ?2)').bind('access_iss', iss).run();
  return email;
}

async function ownerOpen(request, env, url) {
  const email = await accessEmail(request, env);
  if (!email) {
    // Not logged in to the back office yet: send her there to log in, then she clicks the link again.
    return new Response(null, { status: 303, headers: { location: '/back-office-83a89f18/?master=login', 'cache-control': 'no-store' } });
  }
  return new Response(null, { status: 303, headers: { location: AL_PORTAL + '?preview=all', 'cache-control': 'no-store', 'set-cookie': await makeCookie(env, OWNER) } });
}

// Returns a Response for 90-Day routes, or null for everything else.
export async function handleAccelerated(request, env, url, hook, ctx) {
  const p = url.pathname;
  if (p === '/api/al/enroll' && request.method === 'POST') return enroll(request, env);
  if (p === '/api/al/sign' && request.method === 'POST') return sign(request, env, hook);
  if (p === '/api/al/signin' && request.method === 'POST') return signin(request, env, hook);
  if (p === '/api/al/signout') {
    return new Response(null, { status: 303, headers: { location: AL_PORTAL, 'set-cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax` } });
  }
  if (p === OWNER_OPEN || p === OWNER_OPEN + '/') return ownerOpen(request, env, url);
  if (p === AL_PORTAL.slice(0, -1) || p.startsWith(AL_PORTAL)) return gate(request, env, url, hook, ctx);
  return null;
}
