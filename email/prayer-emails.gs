/**
 * Kingdom Roe Prayer Emails
 * Lives inside the "Flodesk Subscribers" Google Sheet (Extensions > Apps Script).
 * Sends each person their own email from naomi@kingdomroe.com.
 *
 * Menu "Prayer Emails" in the sheet:
 *   1. Send me a test
 *   2. Count who will get it
 *   3. Send to everyone
 *
 * Who gets it: everyone on Sheet1 except status "unsubscribed" and anyone listed on the "Remove Me" tab.
 * A "Sent Log" tab records every email, so nobody gets the same email twice.
 */

// ---------- Settings ----------
var TEST_TO = 'naomi@kingdomroe.com';
var FROM_NAME = 'Prophetess Naomi Roe';
var LIST_TAB = 'Sheet1';
var LOG_TAB = 'Sent Log';
var REMOVE_TAB = 'Remove Me';
var PORTAL = 'https://kingdomroe.com/rules-of-engagement/';
var PRAYER_LINE = 'https://join.freeconferencecall.com/naomi123';

// Which email the menu sends right now. Change this when the next email is ready (for example 'email2').
var CURRENT = 'email1';

// ---------- The emails ----------
var EMAILS = {
  email1: {
    subject: 'Blessings from Prophetess Naomi Roe: December Prayer Begins Monday',
    paragraphs: [
      'I hope this email finds you well and walking in God\'s peace. It has been a while since we connected. These past few months have been full, and December is the month I usually step back to rest and prepare for the new year.',
      'But there is one thing we never pause. As an online prophetic hub of more than 100 women, we are committed to <b>14 days of prayer every month, for 14 months.</b> We call it <b>The Rules of Engagement&trade;</b>, and December is <b>Month 4 of 14.</b>',
      '<span style="font-family:Georgia,serif;font-size:22px;color:#111;"><b>This Month\'s Topic: Healing and Deliverance</b></span><br><i>Engaging in Spiritual Warfare Through Prayer</i>',
      'Deliverance is the children\'s bread, and you are a child of God.',
      '<i>"But he answered and said, It is not meet to take the children\'s bread, and to cast it to dogs&hellip; Then Jesus answered and said unto her, O woman, great is thy faith: be it unto thee even as thou wilt. And her daughter was made whole from that very hour."</i> (Matthew 15:26, 28 KJV)',
      '<b>Why we pray:</b> the Lord revealed to me that our access is being contested. What God has already given us in Christ, our inheritance, our wealth, our healing and our freedom, is being held back. We do not beg for what already belongs to us. We engage. We pray, we stand and we take back what the enemy has withheld.',
      '<b>When we start:</b><br>Monday, December 14, at 5:30 AM Central Time<br>14 days, through Sunday, December 27',
      'BUTTON',
      'Sign in with your name and email to see the countdown, the prayer calendar, the Daily Practices and the prayer guide, along with the link to join prayer daily. You have full access to this portal, and you can return every month to stay on topic with the prayers.',
      'We have already received so many testimonies from our time together, and I am believing God for even more this month.',
      'You are now part of our prayer community, and I am honored to welcome you in.',
      '<b>Share the prayer line link with friends and family:</b><br><a href="' + PRAYER_LINE + '" style="color:#b8337a;">' + PRAYER_LINE + '</a>'
    ]
  }
};

// ---------- Menu ----------
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Prayer Emails')
    .addItem('1. Send me a test', 'sendTest')
    .addItem('2. Count who will get it', 'countRecipients')
    .addItem('3. Send to everyone', 'sendToEveryone')
    .addToUi();
}

function sendTest() {
  var e = EMAILS[CURRENT];
  sendOne_(TEST_TO, 'Naomi', e);
  SpreadsheetApp.getUi().alert('Test sent to ' + TEST_TO + '. Check your inbox.');
}

function countRecipients() {
  var list = recipients_(CURRENT);
  SpreadsheetApp.getUi().alert(list.length + ' people will receive "' + EMAILS[CURRENT].subject + '".\n\n(Unsubscribed people, the Remove Me tab and anyone who already got this email are left out.)');
}

function sendToEveryone() {
  var ui = SpreadsheetApp.getUi();
  var list = recipients_(CURRENT);
  var ok = ui.alert('Send to everyone?', 'This sends "' + EMAILS[CURRENT].subject + '" to ' + list.length + ' people, one at a time. Continue?', ui.ButtonSet.YES_NO);
  if (ok !== ui.Button.YES) return;
  PropertiesService.getScriptProperties().setProperty('SENDING', CURRENT);
  var result = sendBatch_();
  ui.alert(result);
}

// Runs by itself every minute if the list is too long to finish in one go.
function continueSending() {
  sendBatch_();
}

// ---------- Sending ----------
function sendBatch_() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return 'Already sending. Please wait a few minutes.';
  try {
    var key = PropertiesService.getScriptProperties().getProperty('SENDING');
    if (!key || !EMAILS[key]) { clearTriggers_(); return 'Nothing to send.'; }
    var e = EMAILS[key];
    var list = recipients_(key);
    var log = sheet_(LOG_TAB, ['Email', 'Name', 'Which email', 'Sent at', 'Result']);
    var start = Date.now(), sent = 0, failed = 0;
    for (var i = 0; i < list.length; i++) {
      if (Date.now() - start > 4.5 * 60 * 1000) break; // stay inside Google's 6 minute limit
      if (MailApp.getRemainingDailyQuota() < 1) break;
      var r = list[i];
      var result = 'Sent';
      try { sendOne_(r.email, r.first, e); sent++; }
      catch (err) { result = 'Failed: ' + err.message; failed++; }
      log.appendRow([r.email, r.first, key, new Date(), result]);
      Utilities.sleep(400);
    }
    var left = recipients_(key).length;
    if (left > 0 && MailApp.getRemainingDailyQuota() > 0) {
      scheduleContinue_();
      return 'Sent ' + sent + ' so far. The other ' + left + ' will keep sending by themselves over the next few minutes. You can close the sheet.';
    }
    clearTriggers_();
    PropertiesService.getScriptProperties().deleteProperty('SENDING');
    if (left > 0) return 'Sent ' + sent + '. Google\'s daily limit was reached. Run "Send to everyone" again tomorrow to finish the last ' + left + '.';
    return 'Done! Sent ' + sent + (failed ? ' (' + failed + ' failed, see the Sent Log tab).' : '.');
  } finally {
    lock.releaseLock();
  }
}

function sendOne_(to, first, e) {
  var greet = first ? 'Blessings, ' + first + '!' : 'Blessings!';
  var button = '<p style="margin:26px 0;"><a href="' + PORTAL + '" style="background:#d64492;color:#ffffff;text-decoration:none;padding:14px 28px;border-radius:999px;font-weight:bold;display:inline-block;">Join the Prayer Portal</a><br><span style="font-size:14px;color:#6b5a55;">for all information concerning the prayer</span></p>';
  var body = e.paragraphs.map(function (p) {
    return p === 'BUTTON' ? button : '<p style="margin:0 0 16px;">' + p + '</p>';
  }).join('');
  var html =
    '<div style="background:#f5f3f5;padding:24px 12px;">' +
    '<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:14px;padding:32px 28px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#2b2326;">' +
    '<p style="margin:0 0 4px;font-family:Georgia,serif;font-size:20px;letter-spacing:2px;color:#111;">KINGDOM ROE</p>' +
    '<p style="margin:0 0 24px;font-size:10px;letter-spacing:4px;color:#6b5a55;">PROPHETIC BUSINESS HUB</p>' +
    '<p style="margin:0 0 16px;font-size:18px;"><b>' + greet + '</b></p>' + body +
    '<p style="margin:24px 0 0;">Blessings,<br><b>Prophetess Naomi Roe</b><br>Kingdom Roe Prophetic Business Hub</p>' +
    '<p style="margin:28px 0 0;padding-top:16px;border-top:1px solid #eee;font-size:12px;color:#8a7d80;">You are receiving this email because you connected with Kingdom Roe. If you would rather not receive these emails, simply reply "Remove me," and I will take you off the list.</p>' +
    '</div></div>';
  var text = greet + '\n\n' + e.paragraphs.map(function (p) {
    if (p === 'BUTTON') return 'Join the Prayer Portal for all information concerning the prayer:\n' + PORTAL;
    return p.replace(/<br>/g, '\n').replace(/<[^>]+>/g, '').replace(/&hellip;/g, '...').replace(/&trade;/g, '(TM)');
  }).join('\n\n') + '\n\nBlessings,\nProphetess Naomi Roe\nKingdom Roe Prophetic Business Hub\n\nYou are receiving this email because you connected with Kingdom Roe. If you would rather not receive these emails, simply reply "Remove me," and I will take you off the list.';
  GmailApp.sendEmail(to, e.subject, text, { htmlBody: html, name: FROM_NAME, replyTo: TEST_TO });
}

// ---------- Who gets it ----------
function recipients_(key) {
  var ss = SpreadsheetApp.getActive();
  var rows = ss.getSheetByName(LIST_TAB).getDataRange().getValues();
  var head = rows.shift().map(function (h) { return String(h).trim(); });
  var cEmail = head.indexOf('email'), cFirst = head.indexOf('firstName'), cStatus = head.indexOf('status');
  if (cEmail < 0) throw new Error('Could not find the "email" column on ' + LIST_TAB + '.');

  var skip = {};
  sheet_(REMOVE_TAB, ['Email (people who asked to be removed)']).getDataRange().getValues().forEach(function (r) {
    var em = String(r[0]).trim().toLowerCase(); if (em) skip[em] = true;
  });
  sheet_(LOG_TAB, ['Email', 'Name', 'Which email', 'Sent at', 'Result']).getDataRange().getValues().forEach(function (r) {
    if (r[2] === key && r[4] === 'Sent') skip[String(r[0]).trim().toLowerCase()] = true;
  });

  var seen = {}, out = [];
  rows.forEach(function (r) {
    var email = String(r[cEmail]).trim().toLowerCase();
    if (!email || email.indexOf('@') < 1) return;
    if (cStatus >= 0 && String(r[cStatus]).trim().toLowerCase() === 'unsubscribed') return;
    if (skip[email] || seen[email]) return;
    seen[email] = true;
    out.push({ email: email, first: firstName_(cFirst >= 0 ? r[cFirst] : '') });
  });
  return out;
}

// "kanika jones" -> "Kanika"; "CaSandra" stays "CaSandra"
function firstName_(v) {
  var w = String(v || '').trim().split(/\s+/)[0] || '';
  if (!w) return '';
  return w === w.toLowerCase() ? w.charAt(0).toUpperCase() + w.slice(1) : w;
}

function sheet_(name, header) {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(header); sh.setFrozenRows(1); }
  return sh;
}

function scheduleContinue_() {
  clearTriggers_();
  ScriptApp.newTrigger('continueSending').timeBased().after(60 * 1000).create();
}

function clearTriggers_() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'continueSending') ScriptApp.deleteTrigger(t);
  });
}
