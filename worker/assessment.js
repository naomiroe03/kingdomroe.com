// Spiritual Marketplace Identity Assessment results email.
// POST /api/assessment {name, email, answers[28], resend}
// Scores the answers here (so the email always matches the questions), builds the results email,
// saves the sign-in to KV and hands the email to the Zapier "Assessment Results Email" workflow.
// The workflow address and its key live in D1 al_config (results_hook, results_key), never in this repo.
import { NAMES, Q, R, DIMENSIONS, X, scoreAnswers } from '../public/spiritual-marketplace-assessment/data.mjs';

const SITE = 'https://kingdomroe.com';
const PHOTO = { C: 'strategic-leader.jpg', M: 'creative-entrepreneur.jpg', CG: 'relational-visionary.jpg' };
const BOOK_URL = 'https://kingdomroe.com/discovery-call/';
const SHORT = { CG: 'Church Girl', M: 'Mystic Daughter', C: 'Called Daughter' };

const PINK = '#d64492';
const BROWN = '#280f0a';
const BODY = '#2b2326';
const SERIF = "Georgia,'Cormorant Garamond','Times New Roman',serif";
const SANS = "Helvetica,Arial,sans-serif";

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const p = (t, extra = '') => `<p style="margin:0 0 14px;font-family:${SANS};font-size:16px;line-height:1.65;color:${BODY};${extra}">${t}</p>`;
const label = (t) => `<strong style="color:${BROWN}">${t}</strong>`;
const ul = (items) =>
  `<ul style="margin:0 0 14px;padding-left:22px;font-family:${SANS};font-size:16px;line-height:1.6;color:${BODY}">${items
    .map((i) => `<li style="margin:0 0 8px">${esc(i)}</li>`)
    .join('')}</ul>`;
const card = (inner) =>
  `<div style="background:#fdf2f8;border-left:4px solid ${PINK};border-radius:8px;padding:16px 18px;margin:0 0 14px">${inner}</div>`;
const table = (heads, rows) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;margin:0 0 14px;font-family:${SANS};font-size:14px;line-height:1.5;color:${BODY}"><tr>${heads
    .map((h) => `<th align="left" style="background:${BROWN};color:#fff;padding:9px 10px;font-weight:600">${esc(h)}</th>`)
    .join('')}</tr>${rows
    .map((r, i) => `<tr>${r.map((c) => `<td valign="top" style="padding:9px 10px;border-bottom:1px solid #f2bad8;background:${i % 2 ? '#fff' : '#fdf2f8'}">${esc(c)}</td>`).join('')}</tr>`)
    .join('')}</table>`;

function area(n, inner) {
  const [title] = DIMENSIONS[n - 1];
  return `<tr><td style="padding:26px 32px 6px;border-top:1px solid #f2bad8">
    <p style="margin:0 0 4px;font-family:${SANS};font-size:12px;font-weight:700;letter-spacing:2px;color:${PINK}">${String(n).padStart(2, '0')}</p>
    <h2 style="margin:0 0 14px;font-family:${SERIF};font-size:26px;line-height:1.2;color:${BROWN}">${esc(title)}</h2>
    ${inner}</td></tr>`;
}

export function buildEmail(key, name) {
  const d = R[key];
  const x = X[key];
  const first = (name || '').trim().split(/\s+/)[0] || 'woman of God';
  const rows = [];
  rows.push(area(1, card(`<p style="margin:0 0 6px;font-family:${SERIF};font-size:24px;font-weight:700;color:${BROWN}">${esc(x.head[0])}</p>
      <p style="margin:0 0 8px;font-family:${SANS};font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${PINK}">${esc(NAMES[key])}</p>
      <p style="margin:0 0 8px;font-family:${SANS};font-size:15px;font-style:italic;color:${BODY}">${esc(x.head[1])}</p>
      <p style="margin:0;font-family:${SANS};font-size:15px;line-height:1.6;color:${BODY}">${esc(x.head[2])}</p>`) +
    d.identity.split('\n\n').map((t) => p(esc(t))).join('')));
  rows.push(area(2, `<ol style="margin:0 0 14px;padding-left:22px;font-family:${SANS};font-size:16px;line-height:1.6;color:${BODY}">${d.cats
    .map((c) => `<li style="margin:0 0 8px">${label(esc(c[0]) + ':')} ${esc(c[1])}</li>`).join('')}</ol>` +
    p(`<em>Your skills and abilities:</em> ${esc(d.skills)}.`)));
  rows.push(area(3, p('<em>How you show up when you’re out of alignment:</em>') + ul(d.crisis)));
  rows.push(area(4, p('<em>The woman you are becoming:</em>') + ul(d.higher)));
  rows.push(area(5, ul(d.strengths)));
  rows.push(area(6, ul(d.growth)));
  rows.push(area(7, p(esc(d.genius))));
  rows.push(area(8, (x.focusIntro ? p(esc(x.focusIntro)) : '') + x.focus.map((f) => card(
    `<p style="margin:0 0 4px;font-family:${SANS};font-size:11px;font-weight:700;letter-spacing:2px;color:${PINK}">${esc(f[0])}</p>
     <p style="margin:0 0 8px;font-family:${SERIF};font-size:21px;font-weight:700;color:${BROWN}">${esc(f[1])}</p>` +
    f[2].map((t) => `<p style="margin:0 0 8px;font-family:${SANS};font-size:15px;line-height:1.6;color:${BODY}">${esc(t)}</p>`).join(''))).join('')));
  rows.push(area(9, x.niches.map(([mk, list]) =>
    p(label(esc(mk)), 'margin-bottom:8px') + table(['Coaching niche', 'Problem you may help solve', 'Suggested offer price to test'], list))
    .join('') + p(`${label('Commercial opportunities to investigate first:')} ${esc(x.investigate)}`)));
  rows.push(area(10, p(esc(x.clientIntro)) + x.clients.map((c) => card(
    `<p style="margin:0 0 8px;font-family:${SERIF};font-size:20px;font-weight:700;color:${BROWN}">If you choose ${esc(c[0])}</p>
     <p style="margin:0 0 8px;font-family:${SANS};font-size:15px;line-height:1.6;color:${BODY}">${label('Her personality:')} ${esc(c[1])}</p>
     <p style="margin:0 0 4px;font-family:${SANS};font-size:15px;color:${BODY}">${label('Her three primary problems:')}</p>${ul(c[2])}
     <p style="margin:0 0 8px;font-family:${SANS};font-size:15px;line-height:1.6;color:${BODY}">${label('Her desired outcome:')} ${esc(c[3])}</p>
     <p style="margin:0;font-family:${SANS};font-size:15px;line-height:1.6;color:${BODY}">${label('What she may invest in:')} ${esc(c[4])}</p>`)).join('')));
  rows.push(area(11, p(`${label('Your communicator type:')} ${esc(x.communicator)}.`) + x.platforms.map((pl) => card(
    `<p style="margin:0 0 6px;font-family:${SERIF};font-size:20px;font-weight:700;color:${BROWN}">${esc(pl[0])}</p>
     <p style="margin:0 0 8px;font-family:${SANS};font-size:15px;line-height:1.6;color:${BODY}">${esc(pl[1])}</p>
     <p style="margin:0;font-family:${SANS};font-size:15px;line-height:1.6;color:${BODY}">${label('Recommended content:')} ${esc(pl[2])}</p>`)).join('')));
  rows.push(area(12, p(esc(x.successIntro)) + table(['Move away from', 'Develop instead'], x.moves) +
    p(`${label('Your marketplace success principle:')} ${esc(x.principle)}`) +
    p(`${label('Your higher-self assignment:')} ${esc(x.assignment)}`)));

  const html = `<!doctype html><html><body style="margin:0;padding:0;background:#f5f3f5">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f3f5"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:14px;overflow:hidden">
  <tr><td align="center" style="background:${BROWN};padding:30px 24px 26px">
    <p style="margin:0 0 6px;font-family:${SERIF};font-size:26px;letter-spacing:3px;color:#ffffff">KINGDOM ROE</p>
    <p style="margin:0;font-family:${SANS};font-size:10px;letter-spacing:4px;color:#f2a9cf">COACHING &amp; CONSULTING</p>
  </td></tr>
  <tr><td align="center" style="background:${PINK};padding:30px 24px">
    <p style="margin:0 0 10px;font-family:${SANS};font-size:12px;font-weight:700;letter-spacing:3px;color:#ffffff">YOUR RESULTS ARE READY</p>
    <p style="margin:0 0 6px;font-family:${SERIF};font-size:30px;line-height:1.2;font-weight:700;color:#ffffff">${esc(name ? name + ', you are' : 'You are')} ${esc(x.head[0])}</p>
    <p style="margin:0;font-family:${SERIF};font-size:19px;font-style:italic;color:#ffffff">${esc(NAMES[key])}</p>
  </td></tr>
  <tr><td style="padding:30px 32px 8px">
    <p style="margin:0 0 14px;font-family:${SERIF};font-size:22px;font-style:italic;color:${BROWN}">Blessings, ${esc(first)}.</p>
    ${p('You’ve completed the Spiritual Marketplace Identity Assessment, and I’m honored to share your results with you. Keep this email, so you can come back to your results anytime.')}
    ${p('As you begin this journey, remember that your identity matters. How you function, and the way you perceive things spiritually, will shape how you show up. So here are your results.')}
  </td></tr>
  <tr><td align="center" style="padding:8px 32px 18px">
    <p style="margin:0 0 12px;font-family:${SANS};font-size:12px;font-weight:700;letter-spacing:3px;color:${PINK}">YOUR MARKETPLACE ARCHETYPE IS</p>
    <img src="${SITE}/spiritual-marketplace-assessment/${PHOTO[key]}" width="240" alt="${esc(x.head[0])}" style="display:block;width:240px;max-width:100%;height:auto;border-radius:10px;margin:0 auto 14px">
    <p style="margin:0 0 6px;font-family:${SERIF};font-size:30px;font-weight:700;color:${BROWN}">${esc(x.head[0])}</p>
    <p style="margin:0 0 8px"><span style="display:inline-block;background:${PINK};color:#ffffff;font-family:${SANS};font-size:12px;font-weight:700;letter-spacing:2px;padding:5px 12px;border-radius:3px">${esc(NAMES[key]).toUpperCase()}</span></p>
    <p style="margin:0;font-family:${SANS};font-size:15px;font-style:italic;color:${BODY}">${esc(x.head[1])}</p>
  </td></tr>
  <tr><td align="center" style="padding:6px 32px 10px"><p style="margin:0;font-family:${SERIF};font-size:18px;font-style:italic;color:${PINK}">The 12 Dimensions of Spiritual Identity &amp; Marketplace Alignment™</p></td></tr>
  ${rows.join('\n')}
  <tr><td style="padding:26px 32px 10px;border-top:1px solid #f2bad8">
    <h2 style="margin:0 0 14px;font-family:${SERIF};font-size:26px;color:${BROWN}">Your Next Steps</h2>
    ${p('Now that you know more about who you are, it’s time to discover what you can offer. Your next step is to get clear in three areas:')}
    <ol style="margin:0 0 14px;padding-left:22px;font-family:${SANS};font-size:16px;line-height:1.6;color:${BODY}"><li>${label('Your Niche')}</li><li>${label('Your Ideal Client')}</li><li>${label('Your Offer')}</li></ol>
  </td></tr>
  <tr><td align="center" style="background:#fdf2f8;padding:30px 28px">
    <p style="margin:0 0 12px;font-family:${SERIF};font-size:24px;line-height:1.25;font-weight:700;color:${BROWN}">Need help turning your assessment into an aligned coaching business?</p>
    ${p('Together, we can explore your results, narrow down your marketplace opportunities and begin developing an offer that aligns with your identity, expertise and calling.', 'text-align:center')}
    <a href="${BOOK_URL}" style="display:inline-block;background:${PINK};color:#ffffff;font-family:${SANS};font-size:16px;font-weight:600;text-decoration:none;padding:14px 30px;border-radius:999px">Book a Call with Naomi</a>
    <p style="margin:18px 0 0;font-family:${SERIF};font-size:17px;font-style:italic;color:${BROWN}">From Spiritual Identity to Marketplace Impact and Income.</p>
  </td></tr>
  <tr><td align="center" style="background:${BROWN};padding:22px 24px">
    <p style="margin:0 0 4px;font-family:${SERIF};font-size:17px;color:#ffffff">With love, Prophet Naomi Shaffer</p>
    <p style="margin:0;font-family:${SANS};font-size:11px;letter-spacing:2px;color:#f2a9cf">KINGDOM ROE COACHING &amp; CONSULTING · <a href="${SITE}" style="color:#f2a9cf">KINGDOMROE.COM</a></p>
  </td></tr>
</table></td></tr></table></body></html>`;
  return {
    subject: `Your Spiritual Marketplace Identity Assessment Results: ${x.head[0]}`,
    html,
  };
}

function noticeText(rec, key, t, answers) {
  const lines = [
    `${rec.name} (${rec.email}) finished the Spiritual Marketplace Identity Assessment.`,
    '',
    `Result: ${X[key].head[0]} (${NAMES[key]})`,
    `Scores: Church Girl ${t.CG}, Mystic Daughter ${t.M}, Called Daughter ${t.C}`,
    `Finished: ${rec.finished_at}`,
    '',
    'Her results email was sent to her, and a copy was sent to you.',
    '',
    'Her answers (for you only):',
  ];
  Q.forEach((q, i) => {
    const a = answers[i];
    lines.push(`Q${i + 1}${q[3] ? ' (spiritual)' : ''}: ${a === null ? 'no answer' : `${'ABC'[a]} (${SHORT[q[2][a]]})`}`);
  });
  return lines.join('\n');
}

async function config(env, k) {
  const row = await env.DB.prepare('SELECT value FROM al_config WHERE key = ?1').bind(k).first();
  return row ? row.value : '';
}

const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });

export async function handleAssessment(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'bad request' }, 400);
  }
  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 200) : '';
  if (!name || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return json({ error: 'name and email required' }, 400);
  const raw = Array.isArray(body.answers) ? body.answers : [];
  if (raw.length !== Q.length) return json({ error: 'incomplete' }, 400);
  const answers = raw.map((a) => (a === 0 || a === 1 || a === 2 ? a : null));
  if (answers.some((a) => a === null)) return json({ error: 'incomplete' }, 400);

  // Up to 5 emails a day per address, so the form can't be used to flood someone's inbox.
  const day = new Date().toISOString().slice(0, 10);
  const capKey = `assess-cap:${day}:${email}`;
  const sentToday = parseInt((await env.HOMEWORK.get(capKey)) || '0', 10);
  if (sentToday >= 5) return json({ saved: true, emailed: false, reason: 'limit' }, 429);

  const { t, win } = scoreAnswers(answers);
  const rec = {
    type: 'assessment',
    name,
    email,
    result: `${X[win].head[0]} (${NAMES[win]})`,
    scores: t,
    answers,
    finished_at: new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' }) + ' Central',
  };
  if (!body.resend) await env.HOMEWORK.put(`assess:${Date.now()}:${email}`, JSON.stringify(rec));

  const hook = (await config(env, 'results_hook')).trim();
  const key = (await config(env, 'results_key')).trim();
  if (!hook || !key) return json({ saved: true, emailed: false });

  const mail = buildEmail(win, name);
  let ok = false;
  try {
    const r = await fetch(hook, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        key,
        to: email,
        name,
        subject: mail.subject,
        html: mail.html,
        ...(body.resend ? {} : { notice_subject: `Assessment completed: ${name}, ${X[win].head[0]}`, notice_text: noticeText(rec, win, t, answers) }),
      }),
    });
    ok = r.ok;
  } catch {
    ok = false;
  }
  if (ok) await env.HOMEWORK.put(capKey, String(sentToday + 1), { expirationTtl: 60 * 60 * 26 });
  return json({ saved: true, emailed: ok });
}
