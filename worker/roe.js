// The Rules of Engagement prayer portal (kingdomroe.com/rules-of-engagement/).
//   POST /api/roe/signin    saves a portal sign-in (name + email) to the Rules of Engagement email list
//   POST /api/roe/message   saves a testimony, question or concern from the portal
//   /back-office-83a89f18/prayer-list/   the list and messages (password: the BACK_OFFICE_PASSWORD secret in Cloudflare)
// Data lives in the D1 database "kingdomroe-prayer" (binding DB). Tables: migrations/0001_rules_of_engagement.sql.

const OFFICE = '/back-office-83a89f18/prayer-list';

const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Returns a Response for prayer portal routes, or null for everything else.
export async function handleRoe(request, env, url) {
  const path = url.pathname;
  if (path !== '/api/roe/signin' && path !== '/api/roe/message' && path !== OFFICE && !path.startsWith(OFFICE + '/')) return null;
  try {
    if (path === '/api/roe/signin') return await signIn(request, env);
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

async function signIn(request, env) {
  const body = await readJson(request);
  if (!body) return json({ ok: false, error: 'Bad request.' }, 400);
  const name = clean(body.name, 120);
  const email = clean(body.email, 200).toLowerCase();
  if (!name || !EMAIL_RE.test(email)) return json({ ok: false, error: 'Please enter your name and a valid email.' }, 400);
  const t = now();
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

function timingSafeEqual(a, b) {
  const enc = new TextEncoder();
  const x = enc.encode(a), y = enc.encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

function authorized(request, env) {
  const header = request.headers.get('authorization') || '';
  if (!header.startsWith('Basic ')) return false;
  let decoded = '';
  try { decoded = atob(header.slice(6)); } catch { return false; }
  const password = decoded.slice(decoded.indexOf(':') + 1);
  return timingSafeEqual(password, env.BACK_OFFICE_PASSWORD);
}

const PRIVATE_HEADERS = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow', 'x-frame-options': 'DENY' };

async function backOffice(request, env, url) {
  if (!env.BACK_OFFICE_PASSWORD) {
    return new Response(page('Rules of Engagement', '<p>The back office is almost ready. Add a <b>BACK_OFFICE_PASSWORD</b> secret to this Worker in Cloudflare (Worker &gt; Settings &gt; Variables and Secrets), then come back.</p>'), {
      status: 503, headers: { 'content-type': 'text/html; charset=utf-8', ...PRIVATE_HEADERS },
    });
  }
  if (!authorized(request, env)) {
    return new Response('Please sign in to the back office.', {
      status: 401, headers: { 'www-authenticate': 'Basic realm="Kingdom Roe Back Office", charset="UTF-8"', ...PRIVATE_HEADERS },
    });
  }

  const path = url.pathname.replace(/\/+$/, '');

  if (request.method === 'POST' && path === OFFICE + '/subscription') {
    // Only accept the back office's own form (not a form on another website).
    const origin = request.headers.get('origin');
    if (origin && origin !== url.origin) return new Response('Forbidden', { status: 403, headers: PRIVATE_HEADERS });
    const form = await request.formData();
    const email = clean(form.get('email'), 200).toLowerCase();
    const subscribed = form.get('subscribed') === '1' ? 1 : 0;
    await env.DB.prepare('UPDATE roe_subscribers SET subscribed = ?1 WHERE email = ?2').bind(subscribed, email).run();
    return Response.redirect(`${url.origin}${OFFICE}/#list`, 303);
  }

  const subs = (await env.DB.prepare('SELECT * FROM roe_subscribers ORDER BY first_seen DESC').all()).results;
  const msgs = (await env.DB.prepare('SELECT * FROM roe_messages ORDER BY created_at DESC').all()).results;

  if (path === OFFICE + '/rules-of-engagement-list.csv') {
    return csv('rules-of-engagement-list.csv',
      ['Name', 'Email', 'Subscribed', 'First sign-in', 'Last visit', 'Visits', 'Source'],
      subs.map((s) => [s.name, s.email, s.subscribed ? 'Yes' : 'No', s.first_seen, s.last_seen, s.visits, s.source]));
  }
  if (path === OFFICE + '/rules-of-engagement-messages.csv') {
    return csv('rules-of-engagement-messages.csv',
      ['Date', 'Type', 'Name', 'Email', 'Message'],
      msgs.map((m) => [m.created_at, m.kind, m.name, m.email, m.message]));
  }
  if (path === OFFICE + '/rules-of-engagement-list.json') {
    // For the email sender: only people who are still subscribed.
    return new Response(JSON.stringify(subs.filter((s) => s.subscribed).map((s) => ({ name: s.name, email: s.email }))), {
      headers: { 'content-type': 'application/json; charset=utf-8', ...PRIVATE_HEADERS },
    });
  }
  if (path !== OFFICE) return new Response('Not found', { status: 404, headers: PRIVATE_HEADERS });

  const active = subs.filter((s) => s.subscribed).length;
  const body = `
    <p class="lead">Everyone who signs in to the <a href="/rules-of-engagement/" target="_blank">Rules of Engagement prayer portal</a> is saved here.</p>
    <div class="stats">
      <div><b>${active}</b><span>Subscribed</span></div>
      <div><b>${subs.length - active}</b><span>Unsubscribed</span></div>
      <div><b>${msgs.length}</b><span>Messages</span></div>
    </div>

    <h2 id="messages">Testimonies, Questions and Concerns</h2>
    <p class="actions"><a class="btn" href="${OFFICE}/rules-of-engagement-messages.csv">Download messages (CSV)</a></p>
    ${msgs.length ? msgs.map((m) => `
      <article class="msg">
        <p class="meta"><b>${esc(m.kind)}</b> · ${esc(m.name)} · <a href="mailto:${esc(m.email)}">${esc(m.email)}</a> · ${esc(fmtDate(m.created_at))}</p>
        <p>${esc(m.message).replace(/\n/g, '<br>')}</p>
      </article>`).join('') : '<p class="empty">No messages yet.</p>'}

    <h2 id="list">Rules of Engagement Email List</h2>
    <p class="actions"><a class="btn" href="${OFFICE}/rules-of-engagement-list.csv">Download the list (CSV)</a></p>
    <p class="note">When someone replies "Remove me," click <b>Unsubscribe</b> next to her name. Unsubscribed people stay on the list but don't receive prayer emails.</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Name</th><th>Email</th><th>First sign-in</th><th>Last visit</th><th>Visits</th><th>Status</th></tr></thead>
      <tbody>${subs.length ? subs.map((s) => `
        <tr class="${s.subscribed ? '' : 'off'}">
          <td>${esc(s.name)}</td><td>${esc(s.email)}</td><td>${esc(fmtDate(s.first_seen))}</td><td>${esc(fmtDate(s.last_seen))}</td><td>${s.visits}</td>
          <td><form method="post" action="${OFFICE}/subscription"><input type="hidden" name="email" value="${esc(s.email)}"><input type="hidden" name="subscribed" value="${s.subscribed ? 0 : 1}"><button>${s.subscribed ? 'Unsubscribe' : 'Resubscribe'}</button></form></td>
        </tr>`).join('') : '<tr><td colspan="6" class="empty">No sign-ins yet.</td></tr>'}</tbody>
    </table></div>`;
  return new Response(page('Rules of Engagement', body), { headers: { 'content-type': 'text/html; charset=utf-8', ...PRIVATE_HEADERS } });
}

function fmtDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleString('en-US', { timeZone: 'America/Chicago', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' CT';
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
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

function page(title, body) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow">
<title>${title} | Kingdom Roe Back Office</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:wght@400;500;600&display=swap">
<style>
  :root { --pink:#d64492; --pink-deep:#b8337a; --brown:#280f0a; --canvas:#f5f3f5; --line:#e7e1e3; --muted:#6b5a55; --tan:#f3decd; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--canvas); color:#2b2326; font-family:Montserrat, Arial, sans-serif; font-size:15px; line-height:1.6; }
  header { background:#fff; border-bottom:2px solid #f2bad8; padding:18px 24px; }
  header b { font-family:"Cormorant Garamond", serif; font-size:24px; letter-spacing:.06em; color:#111; display:block; line-height:1; }
  header span { font-size:9px; letter-spacing:.42em; }
  main { max-width:1100px; margin:0 auto; padding:32px 20px 64px; }
  h1, h2 { font-family:"Cormorant Garamond", serif; color:#111; font-weight:700; line-height:1.15; }
  h1 { font-size:40px; margin:0 0 8px; }
  h2 { font-size:30px; margin:44px 0 8px; }
  a { color:var(--pink-deep); }
  .lead { margin:0 0 20px; }
  .stats { display:flex; flex-wrap:wrap; gap:12px; }
  .stats div { background:#fff; border:1px solid var(--line); border-radius:12px; padding:14px 22px; display:grid; }
  .stats b { font-family:"Cormorant Garamond", serif; font-size:36px; color:#111; line-height:1; }
  .stats span { font-size:12px; text-transform:uppercase; letter-spacing:.1em; color:var(--muted); }
  .btn { display:inline-block; background:var(--pink); color:#fff; text-decoration:none; border-radius:999px; padding:10px 20px; font-weight:500; }
  .btn:hover { background:var(--pink-deep); }
  .actions { margin:8px 0 14px; }
  .note { background:var(--tan); border-radius:10px; padding:10px 14px; font-size:14px; }
  .msg { background:#fff; border:1px solid var(--line); border-radius:12px; padding:14px 18px; margin-bottom:10px; }
  .msg p { margin:0; } .msg .meta { font-size:13px; color:var(--muted); margin-bottom:6px; }
  .table-wrap { overflow-x:auto; background:#fff; border:1px solid var(--line); border-radius:12px; }
  table { width:100%; border-collapse:collapse; font-size:14px; }
  th, td { text-align:left; padding:10px 12px; border-bottom:1px solid var(--line); white-space:nowrap; }
  th { font-size:12px; text-transform:uppercase; letter-spacing:.08em; color:var(--muted); }
  tr.off td { color:#a39a9c; }
  td form { margin:0; } td button { font:inherit; font-size:13px; border:1px solid var(--line); background:#fff; border-radius:999px; padding:5px 12px; cursor:pointer; }
  .empty { color:var(--muted); }
</style></head><body>
<header><b>KINGDOM ROE</b><span>PROPHETIC BUSINESS HUB</span></header>
<main><p><a href="/back-office-83a89f18/">&larr; Back office</a></p><h1>${title}</h1>${body}</main></body></html>`;
}
