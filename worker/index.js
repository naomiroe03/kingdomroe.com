// Handles the 8-Day Shift Homework Portal form on kingdomroe.com (replaces FormSubmit).
// POST /api/homework   saves uploaded files in KV, then sends the homework to Naomi's Gmail through Zapier.
// GET  /api/hw-file/:k serves an uploaded file so the Zapier email can attach it.
// POST /api/discovery  saves Discovery Call answers the same way.
// POST /api/portal-signin saves a 90-Day portal sign-in (name and email) in KV.
// POST /api/agreement  saves a signed enrollment agreement and emails Naomi a copy through Zapier.
// The Rules of Engagement prayer portal routes live in ./roe.js.
// The 90-Day enrollments, client agreement and private portal live in ./al.js.
// Everything else is the normal static site.

import { handleRoe } from './roe.js';
import { handleAccelerated } from './al.js';
import { handleAssessment } from './assessment.js';

const PORTAL = '/8-day-shift-portal-fok2mhs2/';
const MAX_FILE = 10 * 1024 * 1024;
const KEEP_SECONDS = 60 * 60 * 24 * 120; // keep uploads about 4 months

// The Zapier address. ZAPIER_WEBHOOK is the secret set in the Cloudflare dashboard.
function hook(env) {
  const w = env.ZAPIER_WEBHOOK || env.HOMEWORK_WEBHOOK || '';
  return typeof w === 'string' ? w.trim() : '';
}

function clean(v, max = 2000) {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

function fixLink(v) {
  const s = clean(v, 1000);
  if (!s) return '';
  return /^https?:\/\//i.test(s) ? s : 'https://' + s;
}

function randomKey() {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  return [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function go(url, path) {
  return Response.redirect(new URL(path, url).toString(), 303);
}

async function handleHomework(request, env) {
  const url = new URL(request.url);
  let form;
  try {
    form = await request.formData();
  } catch {
    return go(url, PORTAL + '?hw=error#homework');
  }

  // Spam trap: real people never fill this hidden box.
  if (clean(form.get('_honey'))) return go(url, PORTAL + 'homework-sent/');

  const name = clean(form.get('Name'), 200);
  const email = clean(form.get('email'), 200);
  const day = clean(form.get('Day'), 200);
  const notes = clean(form.get('Notes'), 5000);
  const links = ['Link', 'Link_2', 'Link_3'].map((k) => fixLink(form.get(k))).filter(Boolean);

  const files = [];
  for (const field of ['attachment', 'attachment2']) {
    const f = form.get(field);
    if (!f || typeof f === 'string' || !f.size) continue;
    if (f.size > MAX_FILE) return go(url, PORTAL + '?hw=toobig#homework');
    const safeName = (f.name || 'homework').replace(/[^\w.\- ]+/g, '_').slice(0, 80);
    const key = randomKey() + '/' + safeName;
    await env.HOMEWORK.put('file:' + key, await f.arrayBuffer(), {
      expirationTtl: KEEP_SECONDS,
      metadata: { type: f.type || 'application/octet-stream', name: safeName },
    });
    files.push(url.origin + '/api/hw-file/' + key);
  }

  if (!links.length && !files.length) return go(url, PORTAL + '?hw=empty#homework');

  const submitted_at = new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' }) + ' Central';
  const payload = { name, email, day, links: links.join('\n'), notes, files, submitted_at };

  // Keep a copy so nothing is lost even if the email step has a problem.
  await env.HOMEWORK.put('sub:' + Date.now() + ':' + randomKey(), JSON.stringify(payload), {
    expirationTtl: KEEP_SECONDS,
  });

  let ok = false;
  for (let i = 0; i < 2 && !ok; i++) {
    try {
      const r = await fetch(hook(env), {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      ok = r.ok;
    } catch {
      ok = false;
    }
  }

  return go(url, ok ? PORTAL + 'homework-sent/' : PORTAL + '?hw=error#homework');
}

// Saves a signed enrollment agreement and sends Naomi a copy through Zapier.
async function handleAgreement(request, env, type = 'agreement') {
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response('Bad request', { status: 400 });
  }
  const rec = {
    type,
    program: clean(body.program, 200),
    name: clean(body.name, 200),
    email: clean(body.email, 200),
    plan: clean(body.plan, 300),
    terms_version: clean(body.terms_version, 100),
    agreed: clean(body.agreed, 3000),
    submitted_at: new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' }) + ' Central',
  };
  if (!rec.name || !rec.email) return new Response('Missing name or email', { status: 400 });
  await env.HOMEWORK.put((type === 'agreement' ? 'agree:' : 'call:') + Date.now() + ':' + randomKey(), JSON.stringify(rec));
  let ok = false;
  try {
    const r = await fetch(hook(env), {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(rec),
    });
    ok = r.ok;
  } catch {
    ok = false;
  }
  return new Response(JSON.stringify({ saved: true, emailed: ok }), { headers: { 'content-type': 'application/json' } });
}

// Saves a member portal sign-in (name and email) so Naomi has the list. No email is sent.
async function handleSignin(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response('Bad request', { status: 400 });
  }
  const rec = {
    type: 'portal-signin',
    program: clean(body.program, 200),
    name: clean(body.name, 200),
    email: clean(body.email, 200).toLowerCase(),
    signed_in_at: new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' }) + ' Central',
  };
  if (!rec.name || !rec.email) return new Response('Missing name or email', { status: 400 });
  await env.HOMEWORK.put('signin:' + rec.email + ':' + Date.now(), JSON.stringify(rec));
  return new Response(JSON.stringify({ saved: true }), { headers: { 'content-type': 'application/json' } });
}

async function serveFile(path, env) {
  const key = decodeURIComponent(path.slice('/api/hw-file/'.length));
  if (!/^[0-9a-f]{32}\//.test(key)) return new Response('Not found', { status: 404 });
  const { value, metadata } = await env.HOMEWORK.getWithMetadata('file:' + key, { type: 'arrayBuffer' });
  if (!value) return new Response('Not found', { status: 404 });
  return new Response(value, {
    headers: {
      'content-type': (metadata && metadata.type) || 'application/octet-stream',
      'content-disposition': 'inline; filename="' + ((metadata && metadata.name) || 'homework') + '"',
      'x-robots-tag': 'noindex',
      'cache-control': 'private, max-age=3600',
    },
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const roe = await handleRoe(request, env, url, ctx);
    if (roe) return roe;
    const al = await handleAccelerated(request, env, url, hook(env), ctx);
    if (al) return al;
    if (url.pathname === '/api/homework') {
      if (request.method !== 'POST') return go(url, PORTAL + '#homework');
      return handleHomework(request, env);
    }
    if (url.pathname === '/api/agreement' && request.method === 'POST') {
      return handleAgreement(request, env);
    }
    if (url.pathname === '/api/assessment' && request.method === 'POST') {
      return handleAssessment(request, env);
    }
    if (url.pathname === '/api/discovery' && request.method === 'POST') {
      return handleAgreement(request, env, 'discovery');
    }
    if (url.pathname === '/api/portal-signin' && request.method === 'POST') {
      return handleSignin(request, env);
    }
    if (url.pathname.startsWith('/api/hw-file/') && request.method === 'GET') {
      return serveFile(url.pathname, env);
    }
    return env.ASSETS.fetch(request);
  },
};
