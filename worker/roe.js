// The Rules of Engagement prayer portal (kingdomroe.com/rules-of-engagement/).
//   POST /api/roe/signin    saves a portal sign-in (name + email) to the Rules of Engagement email list
//   POST /api/roe/message   saves a testimony, question or concern from the portal
//   /back-office-83a89f18/prayer-list/*   the list and messages for the back office page (behind its Cloudflare Access lock)
// Data lives in the D1 database "kingdomroe-prayer" (binding DB). Tables: migrations/0001_rules_of_engagement.sql.
// New sign-ins not yet on the Google Sheet list are posted to the Zapier workflow (type "roe-signup"), which adds a row.

const OFFICE = '/back-office-83a89f18/prayer-list';

const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Returns a Response for prayer portal routes, or null for everything else.
export async function handleRoe(request, env, url, ctx) {
  const path = url.pathname;
  if (path !== '/api/roe/signin' && path !== '/api/roe/message' && path !== OFFICE && !path.startsWith(OFFICE + '/')) return null;
  try {
    if (path === '/api/roe/signin') return await signIn(request, env, ctx);
    if (path === '/api/roe/message') return await saveMessage(request, env);
    return await backOffice(request, env, url);
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'Something went wrong.' }, 500);
  }
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

function now() {
  return new Date().toISOString();
}

function clean(value, max) {
  return String(value ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
}

async function readJson(request) {
  if (request.method !== 'POST') return null;
  const type = request.headers.get('content-type') || '';
  if (!type.includes('application/json')) return null;
  const text = await request.text();
  if (text.length > 20000) return null;
  try { return JSON.parse(text); } catch { return null; }
}

// ---------- Portal ----------

async function signIn(request, env, ctx) {
  const body = await readJson(request);
  if (!body) return json({ ok: false, error: 'Bad request.' }, 400);
  const name = clean(body.name, 120);
  const email = clean(body.email, 200).toLowerCase();
  if (!name || !EMAIL_RE.test(email)) return json({ ok: false, error: 'Please enter your name and a valid email.' }, 400);
  const t = now();
  // Someone not already on Naomi's Google Sheet list gets added to it (through the Zapier workflow).
  const known = await env.DB.prepare(
    'SELECT 1 FROM roe_subscribers WHERE email = ?1 UNION ALL SELECT 1 FROM roe_sheet_emails WHERE email = ?1 LIMIT 1'
  ).bind(email).first();
  if (!known) {
    await env.DB.prepare('INSERT OR IGNORE INTO roe_sheet_emails (email, added_at) VALUES (?1, ?2)').bind(email, t).run();
    if (env.ZAPIER_WEBHOOK) {
      const post = fetch(env.ZAPIER_WEBHOOK, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ type: 'roe-signup', name, email, submitted_at: t }),
      }).catch((err) => console.error('roe-signup webhook', err));
      if (ctx && ctx.waitUntil) ctx.waitUntil(post); else await post;
    }
  }
  // A new email joins the list. A returning email gets its visit counted and its name updated.
  // Someone who unsubscribed stays unsubscribed unless she signs in again with the form (not a returning visit).
  await env.DB.prepare(
    `INSERT INTO roe_subscribers (email, name, source, subscribed, first_seen, last_seen, visits)
     VALUES (?1, ?2, 'portal', 1, ?3, ?3, 1)
     ON CONFLICT(email) DO UPDATE SET
       name = excluded.name,
       last_seen = excluded.last_seen,
       visits = roe_subscribers.visits + 1,
       subscribed = CASE WHEN ?4 = 1 THEN roe_subscribers.subscribed ELSE 1 END`
  ).bind(email, name, t, body.returning ? 1 : 0).run();
  return json({ ok: true });
}

async function saveMessage(request, env) {
  const body = await readJson(request);
  if (!body) return json({ ok: false, error: 'Bad request.' }, 400);
  if (clean(body.website, 200)) return json({ ok: true }); // a bot filled the hidden field
  const name = clean(body.name, 120);
  const email = clean(body.email, 200).toLowerCase();
  const kind = ['Testimony', 'Question', 'Concern'].includes(body.kind) ? body.kind : 'Message';
  const message = String(body.message ?? '').replace(/\r\n/g, '\n').trim().slice(0, 4000);
  if (!name || !EMAIL_RE.test(email) || !message) return json({ ok: false, error: 'Please fill in every field.' }, 400);
  await env.DB.prepare(
    'INSERT INTO roe_messages (name, email, kind, message, created_at) VALUES (?1, ?2, ?3, ?4, ?5)'
  ).bind(name, email, kind, message, now()).run();
  return json({ ok: true });
}

// ---------- Back office ----------
// The list shows inside Naomi's back office page (/back-office-83a89f18/). That page and these routes sit under
// the same Cloudflare Access lock, so no extra password is needed.

const PRIVATE_HEADERS = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' };

async function backOffice(request, env, url) {
  const path = url.pathname.replace(/\/+$/, '');

  if (request.method === 'POST' && path === OFFICE + '/subscription') {
    // Only the back office page itself may change a subscription.
    if (request.headers.get('origin') !== url.origin) return new Response('Forbidden', { status: 403, headers: PRIVATE_HEADERS });
    const body = await readJson(request);
    if (!body) return json({ ok: false }, 400);
    const email = clean(body.email, 200).toLowerCase();
    await env.DB.prepare('UPDATE roe_subscribers SET subscribed = ?1 WHERE email = ?2').bind(body.subscribed ? 1 : 0, email).run();
    return json({ ok: true });
  }

  const subs = (await env.DB.prepare('SELECT * FROM roe_subscribers ORDER BY first_seen DESC').all()).results;
  const msgs = (await env.DB.prepare('SELECT * FROM roe_messages ORDER BY created_at DESC').all()).results;

  if (path === OFFICE + '/data.json') {
    return new Response(JSON.stringify({ subscribers: subs, messages: msgs }), { headers: { ...JSON_HEADERS, ...PRIVATE_HEADERS } });
  }
  if (path === OFFICE + '/rules-of-engagement-list.csv') {
    return csv('rules-of-engagement-list.csv',
      ['Name', 'Email', 'Subscribed', 'First sign-in', 'Last visit', 'Visits', 'Source'],
      subs.map((s) => [s.name, s.email, s.subscribed ? 'Yes' : 'No', fmtDate(s.first_seen), fmtDate(s.last_seen), s.visits, s.source]));
  }
  if (path === OFFICE + '/rules-of-engagement-messages.csv') {
    return csv('rules-of-engagement-messages.csv',
      ['Date', 'Type', 'Name', 'Email', 'Message'],
      msgs.map((m) => [fmtDate(m.created_at), m.kind, m.name, m.email, m.message]));
  }
  if (path === OFFICE + '/rules-of-engagement-list.json') {
    // For the email sender: only people who are still subscribed.
    return new Response(JSON.stringify(subs.filter((s) => s.subscribed).map((s) => ({ name: s.name, email: s.email }))), {
      headers: { ...JSON_HEADERS, ...PRIVATE_HEADERS },
    });
  }
  // Anything else here goes to the list on the back office page.
  return Response.redirect(`${url.origin}/back-office-83a89f18/#prayer-list`, 302);
}

function fmtDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleString('en-US', { timeZone: 'America/Chicago', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' CT';
}

function csv(filename, header, rows) {
  const cell = (v) => {
    let s = String(v ?? '');
    if (/^[=+\-@\t]/.test(s)) s = "'" + s; // keep spreadsheets from running it as a formula
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const text = '﻿' + [header, ...rows].map((r) => r.map(cell).join(',')).join('\r\n');
  return new Response(text, {
    headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="${filename}"`, ...PRIVATE_HEADERS },
  });
}
