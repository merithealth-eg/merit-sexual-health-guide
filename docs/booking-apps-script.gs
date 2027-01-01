/**
 * Merit — Telegram booking confirmation (OTP) backend. Google Apps Script web app.
 *
 *   1. booking page -> doPost({action:'start'})
 *   2. person presses Start in the bot, gets a 6-digit code
 *   3. booking page -> doPost({action:'verify'})
 *
 * After editing: run setup() once, then update the SAME deployment (new version).
 *
 * Privacy: bookings are stored in a private Google Sheet in Merit's account.
 * The person gets code/date/time in their own chat (no service names).
 * The admin chat gets name, contact and services through Telegram.
 *
 * Optional Script properties (empty = feature off):
 *   ALLOWED_SERVICES  exact service names sent by the page, separated by |
 *   SLOT_CAPACITY     max confirmed bookings per date+time
 *   MIN_AGE           minimum age
 *   REQUIRE_CONSENT   "yes" (page must send consent: true)
 *   TURNSTILE_SECRET  (page must send turnstileToken)
 *   RETENTION_DAYS    delete rows this many days after creation (and after the visit)
 */

var SHEET_TAB = 'bookings';
var TZ = 'Africa/Cairo';
// New columns are added at the END only, so old rows stay aligned.
var HEADER = [
  'id', 'created_at', 'status', 'name', 'age', 'contact_method', 'contact',
  'services', 'date', 'time', 'date2', 'time2', 'code', 'code_expires',
  'attempts', 'tg_chat_id', 'tg_username', 'tg_name', 'confirmed_at', 'language',
  'code_sends', 'reminded_at', 'admin_pending',
];
var CODE_TTL_MINUTES = 15;
var MAX_ATTEMPTS = 5;
var MAX_CODE_SENDS = 3;
var MAX_STARTS_PER_HOUR = 40;
var MAX_STARTS_PER_CONTACT = 3;
var MAX_DAYS_AHEAD = 90;

/* ------------------------------------------------------------------ HTTP -- */

function doPost(e) {
  var out;
  try {
    var body = readBody_(e);
    // Telegram webhook: answer as fast as possible and never throw back at Telegram.
    if (body && body.update_id && (body.message || body.edited_message)) {
      if (!webhookAllowed_(e)) return jsonOut_({ ok: true });
      var msg = body.message || body.edited_message;
      try {
        if (msg.date) props_().setProperty('LAST_RT_MS', String(Math.max(0, Date.now() - Number(msg.date) * 1000)));
        props_().setProperty('LAST_UPDATE_AT', String(Math.floor(Date.now() / 1000)));
        handleUpdate_({ message: msg });
      } catch (err) {
        console.error('webhook: ' + (err && err.stack || err));
      }
      return jsonOut_({ ok: true });
    }
    var action = String(body.action || '');
    if (action === 'start') {
      if (!passesTurnstile_(body.turnstileToken)) out = fail_('captcha');
      else out = withLock_(function () { return startBooking_(body); });
    } else if (action === 'verify') {
      out = withLock_(function () { return verifyBooking_(body); });
    } else {
      out = fail_('unknown_action');
    }
  } catch (err) {
    console.error('doPost: ' + (err && err.stack || err));
    out = fail_('server');
  }
  return jsonOut_(out);
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (String(p.action || '') === 'health') {
    return jsonOut_({
      ok: true,
      bot_token: prop_('BOT_TOKEN') ? 'set' : 'missing',
      bot_username: prop_('BOT_USERNAME') || '',
      sheet: prop_('SHEET_ID') ? 'set' : 'missing',
      admin_chat: prop_('ADMIN_CHAT_ID') ? 'set' : 'missing',
      webhook: webhookState_(),
      webhook_dropped_at: prop_('WEBHOOK_DROPPED_AT') || '',
      last_round_trip_ms: prop_('LAST_RT_MS') || '',
    });
  }
  // Repair the webhook without opening the editor. Guarded by WEBHOOK_SECRET.
  if (String(p.action || '') === 'rehook') {
    if (!webhookAllowed_(e)) return jsonOut_({ ok: false, error: 'forbidden' });
    props_().setProperty('REHOOK_AT', '0');
    var hooked = rehookIfPossible_();
    return jsonOut_({ ok: hooked, webhook: webhookState_() });
  }
  return jsonOut_({ ok: true, service: 'merit-booking', post: ['start', 'verify'] });
}

function readBody_(e) {
  var raw = (e && e.postData && e.postData.contents) || '';
  if (raw) {
    try {
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    } catch (err) { /* fall back to parameters */ }
  }
  return (e && e.parameter) || {};
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function fail_(code) {
  return { ok: false, error: code };
}

/** Telegram calls the webhook with a secret in the query string and, when it
 *  reaches us, in a header. Either one matching is enough. */
function webhookAllowed_(e) {
  var secret = prop_('WEBHOOK_SECRET');
  if (!secret) return true;
  var fromQuery = (e && e.parameter && e.parameter.s) || '';
  var fromHeader = '';
  try {
    var h = (e && e.headers) || {};
    fromHeader = h['X-Telegram-Bot-Api-Secret-Token'] || h['x-telegram-bot-api-secret-token'] || '';
  } catch (err) { /* headers are not always exposed */ }
  return fromQuery === secret || fromHeader === secret;
}

function webhookState_() {
  var info = tg_('getWebhookInfo', {});
  if (!info || !info.ok) return 'unknown';
  var r = info.result || {};
  return (r.url ? 'on' : 'off') + (r.pending_update_count ? ':pending=' + r.pending_update_count : '');
}

/**
 * Re-registers the webhook when WEBAPP_URL and WEBHOOK_SECRET are known.
 * Rate limited to once every 10 minutes so a broken endpoint is not hammered.
 */
function rehookIfPossible_() {
  var url = prop_('WEBAPP_URL');
  var secret = prop_('WEBHOOK_SECRET');
  if (!url || !secret) return false;
  var now = Math.floor(Date.now() / 1000);
  if (now - Number(prop_('REHOOK_AT') || 0) < 600) return false;
  props_().setProperty('REHOOK_AT', String(now));
  var hook = tg_('setWebhook', {
    url: url + '?s=' + secret,
    secret_token: secret,
    allowed_updates: ['message'],
    drop_pending_updates: false,
  });
  if (hook && hook.ok) {
    props_().deleteProperty('WEBHOOK_DROPPED_AT');
    return true;
  }
  console.error('rehook: ' + (hook && hook.description));
  return false;
}

/**
 * Polling is only the fallback. While Telegram has a working webhook, getUpdates
 * is refused by Telegram anyway. If the webhook went missing or Telegram could
 * not deliver to it (a redeploy makes the old endpoint answer 404 for a minute),
 * the webhook is re-registered first, and only dropped to polling if that fails.
 */
function shouldPoll_() {
  var info = tg_('getWebhookInfo', {});
  if (!info || !info.ok) return true;
  var r = info.result || {};
  if (!r.url) return !rehookIfPossible_();
  var pending = Number(r.pending_update_count || 0);
  var errAge = r.last_error_date ? (Date.now() / 1000 - Number(r.last_error_date)) : null;
  if (pending > 0 && errAge !== null && errAge < 3600) {
    if (rehookIfPossible_()) return false; // webhook restored; Telegram redelivers
    tg_('deleteWebhook', { drop_pending_updates: false });
    props_().setProperty('WEBHOOK_DROPPED_AT', String(Math.floor(Date.now() / 1000)));
    return true;
  }
  return false;
}

/** Writes several columns of one row in a single Sheets call. */
function setRow_(sh, row, changes) {
  var values = sh.getRange(row, 1, 1, HEADER.length).getValues()[0];
  Object.keys(changes).forEach(function (name) {
    var index = HEADER.indexOf(name);
    if (index >= 0) values[index] = safe_(changes[name]);
  });
  sh.getRange(row, 1, 1, HEADER.length).setValues([values]);
}

function withLock_(fn) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return fail_('busy');
  try {
    var result = fn();
    SpreadsheetApp.flush();
    return result;
  } finally {
    lock.releaseLock();
  }
}

function passesTurnstile_(token) {
  var secret = prop_('TURNSTILE_SECRET');
  if (!secret) return true;
  if (!token) return false;
  var res = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'post',
    payload: { secret: secret, response: String(token) },
    muteHttpExceptions: true,
  });
  return JSON.parse(res.getContentText()).success === true;
}

/* -------------------------------------------------------------- bookings -- */

function startBooking_(body) {
  var name = clean_(body.name, 40);
  var method = clean_(body.contactMethod, 12) || 'whatsapp';
  var contact = digits_(clean_(body.contact, 40));
  if (['whatsapp', 'phone', 'telegram', 'signal', 'email'].indexOf(method) < 0) {
    return fail_('invalid_contact_method');
  }
  var phone = contact.replace(/[\s\-()]/g, '');
  var isPhone = /^\+?\d{8,15}$/.test(phone);
  if (method === 'email') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) return fail_('invalid_contact');
  } else if (isPhone) {
    contact = phone;
  } else if (['telegram', 'signal'].indexOf(method) < 0 || !/^@?[A-Za-z]\w{4,31}$/.test(contact)) {
    return fail_('invalid_contact');
  }
  var services = Array.isArray(body.services)
    ? body.services.slice(0, 12).map(function (s) { return clean_(s, 60); }).filter(String)
    : [];
  var allowed = prop_('ALLOWED_SERVICES').split('|').map(function (s) { return s.trim(); }).filter(String);
  if (allowed.length && services.some(function (s) { return allowed.indexOf(s) < 0; })) {
    return fail_('invalid');
  }
  if (name.length < 2 || contact.length < 5 || !services.length) return fail_('invalid');

  var age = digits_(clean_(body.age, 3));
  if (age && !/^\d{1,3}$/.test(age)) return fail_('invalid');
  var minAge = Number(prop_('MIN_AGE') || 0);
  if (minAge && !(Number(age) >= minAge)) return fail_('age');

  if (prop_('REQUIRE_CONSENT') === 'yes' && String(body.consent) !== 'true') return fail_('consent');

  var date = digits_(clean_(body.date, 10));
  var time = digits_(clean_(body.time, 5));
  var date2 = digits_(clean_(body.date2, 10));
  var time2 = digits_(clean_(body.time2, 5));
  if (!validSlot_(date, time)) return fail_('invalid_date');
  if ((date2 || time2) && !validSlot_(date2, time2)) return fail_('invalid_date');

  var username = prop_('BOT_USERNAME');
  if (!username || !prop_('BOT_TOKEN')) return fail_('not_configured');

  var sh = sheet_();
  var rows = rows_(sh);
  var since = Date.now() - 3600000;
  var recent = rows.filter(function (r) {
    var created = r.values[HEADER.indexOf('created_at')];
    return created instanceof Date && created.getTime() > since;
  });
  if (recent.length >= MAX_STARTS_PER_HOUR) return fail_('busy');
  if (recent.filter(function (r) { return cell_(r.values, 'contact') === contact; }).length >= MAX_STARTS_PER_CONTACT) {
    return fail_('too_many');
  }
  if (slotFull_(rows, date, time)) return fail_('slot_full');

  var id = newId_();
  var record = {
    id: id, created_at: new Date(), status: 'pending', name: name, age: age,
    contact_method: method, contact: contact, services: services.join(' | '),
    date: date, time: time, date2: date2, time2: time2, attempts: 0, code_sends: 0,
    language: clean_(body.language, 5),
  };
  sh.appendRow(HEADER.map(function (key) {
    return safe_(record[key] === undefined ? '' : record[key]);
  }));
  return {
    ok: true,
    id: id,
    deep_link: 'https://t.me/' + username + '?start=' + id,
    code_ttl_minutes: CODE_TTL_MINUTES,
  };
}

function verifyBooking_(body) {
  var id = clean_(body.id, 24);
  var code = digits_(clean_(body.code, 8));
  if (!id || !/^\d{6}$/.test(code)) return fail_('invalid');

  var sh = sheet_();
  var found = findRow_(sh, id);
  if (!found) return fail_('not_found');

  var status = cell_(found.values, 'status');
  if (status === 'confirmed') return { ok: true, already: true, reference: id };
  if (status !== 'pending') return fail_('not_found');

  var stored = cell_(found.values, 'code');
  if (!stored) return fail_('no_code');

  var attempts = Number(cell_(found.values, 'attempts') || 0);
  if (attempts >= MAX_ATTEMPTS) return fail_('locked');

  var expires = found.values[HEADER.indexOf('code_expires')];
  if (!expires || new Date(expires).getTime() < Date.now()) return fail_('expired');

  if (stored !== code) {
    setCell_(sh, found.row, 'attempts', attempts + 1);
    return { ok: false, error: 'bad_code', attempts_left: MAX_ATTEMPTS - attempts - 1 };
  }

  var date = cell_(found.values, 'date');
  var time = cell_(found.values, 'time');
  if (!validSlot_(date, time)) return fail_('invalid_date');
  if (slotFull_(rows_(sh), date, time)) return fail_('slot_full');

  setRow_(sh, found.row, {
    status: 'confirmed',
    confirmed_at: new Date(),
    code: '',
    admin_pending: 'confirmed', // sent by pollBot
  });
  return { ok: true, reference: id };
}

function validSlot_(date, time) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return false;
  var d = new Date(date + 'T00:00:00Z');
  if (isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== date) return false;
  var now = format_(new Date(), 'yyyy-MM-dd HH:mm');
  var last = format_(new Date(Date.now() + MAX_DAYS_AHEAD * 86400000), 'yyyy-MM-dd');
  return date + ' ' + time > now && date <= last;
}

function slotFull_(rows, date, time) {
  var capacity = Number(prop_('SLOT_CAPACITY') || 0);
  if (!capacity) return false;
  return rows.filter(function (r) {
    return cell_(r.values, 'status') === 'confirmed' &&
      cell_(r.values, 'date') === date && cell_(r.values, 'time') === time;
  }).length >= capacity;
}

function summary_(title, row) {
  return [
    title,
    'الاسم: ' + cell_(row, 'name'),
    'السن: ' + (cell_(row, 'age') || '—'),
    'التواصل: ' + cell_(row, 'contact_method') + ' — ' + cell_(row, 'contact'),
    'الخدمة: ' + cell_(row, 'services'),
    'المعاد: ' + cell_(row, 'date') + ' ' + cell_(row, 'time'),
    'معاد بديل: ' + ((cell_(row, 'date2') + ' ' + cell_(row, 'time2')).trim() || '—'),
    'تليجرام: ' + (cell_(row, 'tg_username') ? '@' + cell_(row, 'tg_username') : cell_(row, 'tg_name') || '—'),
    'رقم الحجز: ' + cell_(row, 'id'),
  ].join('\n');
}

/** Sends queued admin messages; a failed one stays queued for the next run. */
function flushAdmin_() {
  var admin = prop_('ADMIN_CHAT_ID');
  if (!admin) return;
  var sh = sheet_();
  rows_(sh).filter(function (r) { return cell_(r.values, 'admin_pending'); })
    .slice(0, 10)
    .forEach(function (r) {
      var kind = cell_(r.values, 'admin_pending');
      var title = kind === 'cancelled' ? 'حجز اتلغى ❌' : 'حجز متأكد ✅';
      var res = sendTelegram_(admin, summary_(title, r.values));
      if (res && res.ok) mark_(cell_(r.values, 'id'), 'admin_pending', '', kind);
    });
}

/** Locked update by id; skips if the value changed in the meantime. */
function mark_(id, name, value, expected) {
  withLock_(function () {
    var sh = sheet_();
    var found = findRow_(sh, id);
    if (found && cell_(found.values, name) === expected) setCell_(sh, found.row, name, value);
    return { ok: true };
  });
}

/* ------------------------------------------------------------------- bot -- */

function pollBot() {
  if (!prop_('BOT_TOKEN')) return;
  if (!shouldPoll_()) return flushAdmin_(); // the webhook is live: nothing to poll
  var poller = LockService.getUserLock(); // prevents two overlapping polls
  if (!poller.tryLock(0)) return;
  try {
    var res = tg_('getUpdates', {
      offset: Number(prop_('TG_OFFSET') || 0), timeout: 0, allowed_updates: ['message'],
    });
    if (!res || !res.ok) return flushAdmin_();
    for (var i = 0; i < res.result.length; i++) {
      var update = res.result[i];
      var lock = LockService.getScriptLock();
      if (!lock.tryLock(20000)) return; // retried on the next run
      try {
        handleUpdate_(update);
        SpreadsheetApp.flush();
      } catch (err) {
        console.error('update ' + update.update_id + ': ' + (err && err.stack || err));
        if (countFailure_(update.update_id) < 3) break; // retry next run
      } finally {
        lock.releaseLock();
      }
      props_().setProperty('TG_OFFSET', String(update.update_id + 1));
    }
    flushAdmin_();
  } finally {
    poller.releaseLock();
  }
}

function countFailure_(updateId) {
  var last = prop_('TG_FAILS').split(':');
  var count = last[0] === String(updateId) ? Number(last[1]) + 1 : 1;
  props_().setProperty('TG_FAILS', updateId + ':' + count);
  return count;
}

function handleUpdate_(update) {
  var msg = update.message;
  if (!msg || !msg.chat) return;
  var chatId = msg.chat.id;
  var from = msg.from || {};
  var parts = String(msg.text || '').trim().split(/\s+/);
  var command = parts[0].toLowerCase().split('@')[0];
  var payload = parts[1] || '';
  var en = /^en/i.test(from.language_code || '');

  if (command === '/id' || command === '/myid') return sendTelegram_(chatId, 'Chat ID: ' + chatId);
  if (msg.chat.type !== 'private') return; // never show booking details in groups

  // A real booking start always wins over the welcome.
  if (command === '/start' && payload) return confirmStart_(payload, chatId, from);
  if (command === '/cancel') return cancel_(payload, chatId, en);
  return sendTelegram_(chatId, welcome_(en));
}

/** What anybody who opens the bot sees: the booking page and what to expect.
 *  No service or health wording, same as every other bot message. */
function welcome_(en) {
  var link = prop_('BOOKING_URL') || 'https://merithealth-eg.github.io/merit-sexual-health-guide/#/booking';
  if (en) {
    return 'Welcome to Merit 👋\nBook here: ' + link +
      '\nAfter you book, a code arrives here in this chat — type it on the booking page to confirm.' +
      '\nTo cancel a booking: /cancel';
  }
  return 'أهلاً بيك في ميريت 👋\nاحجز من هنا: ' + link +
    '\nبعد ما تحجز، هيوصلك كود هنا في الشات — اكتبه في صفحة الحجز عشان يتأكد.' +
    '\nعشان تلغي حجز: /cancel';
}

function confirmStart_(id, chatId, from) {
  var sh = sheet_();
  var found = findRow_(sh, id);
  var en = found ? /^en/i.test(cell_(found.values, 'language')) : /^en/i.test(from.language_code || '');
  var unknown = en
    ? 'This link is not valid. Please book again on the website.'
    : 'اللينك ده مش صالح. ابدأ الحجز من الموقع تاني.';
  if (!found) return sendTelegram_(chatId, unknown);

  var owner = cell_(found.values, 'tg_chat_id');
  if (owner && owner !== String(chatId)) return sendTelegram_(chatId, unknown);

  var status = cell_(found.values, 'status');
  if (status === 'confirmed') {
    return sendTelegram_(chatId, en ? 'Your booking is already confirmed ✅' : 'حجزك متأكد خلاص ✅');
  }
  if (status !== 'pending') return sendTelegram_(chatId, unknown);

  var sends = Number(cell_(found.values, 'code_sends') || 0);
  if (sends >= MAX_CODE_SENDS || Number(cell_(found.values, 'attempts') || 0) >= MAX_ATTEMPTS) {
    return sendTelegram_(chatId, en
      ? 'Too many tries. Please book again on the website.'
      : 'المحاولات خلصت. ابدأ حجز جديد من الموقع.');
  }

  if (slotFull_(rows_(sh), cell_(found.values, 'date'), cell_(found.values, 'time'))) {
    return sendTelegram_(chatId, en
      ? 'This time is now full. Please choose another on the website.'
      : 'المعاد ده اتملى. اختار معاد تاني من الموقع.');
  }

  var code = newCode_();
  setRow_(sh, found.row, {
    code: code,
    code_expires: new Date(Date.now() + CODE_TTL_MINUTES * 60000),
    tg_chat_id: String(chatId),
    tg_username: clean_(from.username, 40),
    tg_name: clean_([from.first_name, from.last_name].filter(Boolean).join(' '), 60),
  });

  var when = cell_(found.values, 'date') + ' — ' + cell_(found.values, 'time');
  var res = sendTelegram_(chatId, (en
    ? ['Merit booking', when, '', 'Code: ' + code, 'Valid for ' + CODE_TTL_MINUTES + ' minutes. Do not share it.']
    : ['حجز ميريت', when, '', 'كود التأكيد: ' + code, 'صالح ' + CODE_TTL_MINUTES + ' دقيقة. متشاركوش مع حد.']
  ).join('\n'));
  if (res && res.ok) setRow_(sh, found.row, { code_sends: sends + 1 });
}

function cancel_(id, chatId, en) {
  var sh = sheet_();
  var today = format_(new Date(), 'yyyy-MM-dd');
  var mine = rows_(sh).filter(function (r) {
    return cell_(r.values, 'tg_chat_id') === String(chatId) &&
      cell_(r.values, 'status') === 'confirmed' && cell_(r.values, 'date') >= today;
  });
  var target = mine.filter(function (r) { return cell_(r.values, 'id') === id; })[0];
  if (!target) {
    if (!mine.length) return sendTelegram_(chatId, en ? 'No upcoming bookings.' : 'مفيش حجوزات جاية.');
    var list = mine.map(function (r) {
      return '/cancel ' + cell_(r.values, 'id') + '\n' + cell_(r.values, 'date') + ' ' + cell_(r.values, 'time');
    });
    return sendTelegram_(chatId, (en ? 'Send the line of the booking to cancel:\n\n' : 'ابعت سطر الحجز اللي عايز تلغيه:\n\n') + list.join('\n\n'));
  }
  setCell_(sh, target.row, 'status', 'cancelled');
  setCell_(sh, target.row, 'admin_pending', 'cancelled');
  return sendTelegram_(chatId, en ? 'Booking cancelled.' : 'تم إلغاء الحجز.');
}

function tg_(method, params) {
  var token = prop_('BOT_TOKEN');
  if (!token) return null;
  try {
    var res = UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/' + method, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(params || {}),
      muteHttpExceptions: true,
    });
    var data = JSON.parse(res.getContentText());
    if (!data.ok) console.error(method + ': ' + data.description);
    return data;
  } catch (err) {
    // Do not log err: it can contain the URL with the bot token.
    console.error(method + ': request failed');
    return null;
  }
}

function sendTelegram_(chatId, text) {
  return tg_('sendMessage', { chat_id: chatId, text: text, disable_web_page_preview: true });
}

/* ------------------------------------------------------------- scheduled -- */

/** Hourly, daytime only: reminds people whose confirmed visit is tomorrow. */
function sendReminders() {
  var hour = Number(format_(new Date(), 'HH'));
  if (hour < 10 || hour > 20) return;
  var tomorrow = format_(new Date(Date.now() + 86400000), 'yyyy-MM-dd');
  rows_(sheet_()).forEach(function (r) {
    if (cell_(r.values, 'status') !== 'confirmed' || cell_(r.values, 'date') !== tomorrow ||
        cell_(r.values, 'reminded_at')) return;
    var en = /^en/i.test(cell_(r.values, 'language'));
    var res = sendTelegram_(cell_(r.values, 'tg_chat_id'), en
      ? 'Reminder: your Merit visit is tomorrow at ' + cell_(r.values, 'time') + '.\nCancel: /cancel'
      : 'تذكير: معادك في ميريت بكرة الساعة ' + cell_(r.values, 'time') + '.\nللإلغاء: /cancel');
    if (res && res.ok) mark_(cell_(r.values, 'id'), 'reminded_at', new Date(), '');
  });
}

/** Daily: applies RETENTION_DAYS. */
function purgeOld() {
  var days = Number(prop_('RETENTION_DAYS') || 0);
  if (!(days > 0)) return;
  withLock_(function () {
    var sh = sheet_();
    var limit = new Date(Date.now() - days * 86400000);
    var limitDay = format_(limit, 'yyyy-MM-dd');
    rows_(sh).reverse().forEach(function (r) { // bottom-up keeps row numbers valid
      var created = r.values[HEADER.indexOf('created_at')];
      if (created instanceof Date && created < limit && cell_(r.values, 'date') < limitDay) {
        sh.deleteRow(r.row);
      }
    });
    return { ok: true };
  });
}

/* ----------------------------------------------------------------- sheet -- */

function sheet_() {
  var id = prop_('SHEET_ID');
  var ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create('Merit bookings — Telegram confirmations');
    props_().setProperty('SHEET_ID', ss.getId());
  }
  var sh = ss.getSheetByName(SHEET_TAB) || ss.insertSheet(SHEET_TAB);
  if (sh.getLastRow() === 0 || sh.getLastColumn() < HEADER.length) {
    sh.getRange(1, 1, 1, HEADER.length).setValues([HEADER]);
    sh.setFrozenRows(1);
  }
  return sh;
}

function rows_(sh) {
  return sh.getDataRange().getValues().slice(1).map(function (values, i) {
    return { row: i + 2, values: values };
  });
}

function findRow_(sh, id) {
  return rows_(sh).filter(function (r) { return String(r.values[0]) === String(id); })[0] || null;
}

function cell_(row, name) {
  var value = row[HEADER.indexOf(name)];
  if (value instanceof Date) {
    // Old rows: Sheets already turned date/time text into Date objects.
    var pattern = /^date/.test(name) ? 'yyyy-MM-dd' : /^time/.test(name) ? 'HH:mm' : null;
    if (pattern) {
      var zone = SpreadsheetApp.openById(prop_('SHEET_ID')).getSpreadsheetTimeZone();
      return Utilities.formatDate(value, zone, pattern);
    }
  }
  return value == null ? '' : String(value);
}

/** Stores text as text: keeps leading zeros and blocks formula injection. */
function safe_(value) {
  return typeof value === 'string' && value ? "'" + value : value;
}

function setCell_(sh, row, name, value) {
  sh.getRange(row, HEADER.indexOf(name) + 1).setValue(safe_(value));
}

/* ----------------------------------------------------------------- setup -- */

function setup() {
  if (!prop_('BOT_TOKEN')) throw new Error('Add BOT_TOKEN first: Project Settings → Script properties.');
  var me = tg_('getMe', {});
  if (!me || !me.ok) throw new Error('Telegram rejected the token.');
  props_().setProperty('BOT_USERNAME', me.result.username);
  var webUrl = prop_('WEBAPP_URL');
  if (webUrl) {
    var secret = prop_('WEBHOOK_SECRET');
    if (!secret) {
      secret = Utilities.getUuid().replace(/-/g, '');
      props_().setProperty('WEBHOOK_SECRET', secret);
    }
    var hook = tg_('setWebhook', {
      url: webUrl + '?s=' + secret,
      secret_token: secret,
      allowed_updates: ['message'],
      drop_pending_updates: false,
    });
    Logger.log('Webhook: ' + (hook && hook.ok ? 'set' : 'FAILED ' + (hook && hook.description)));
  } else {
    tg_('deleteWebhook', { drop_pending_updates: false });
    Logger.log('Webhook: not set (no WEBAPP_URL); polling only.');
  }
  sheet_();

  var jobs = ['pollBot', 'sendReminders', 'purgeOld'];
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (jobs.indexOf(t.getHandlerFunction()) >= 0) ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('pollBot').timeBased().everyMinutes(1).create();
  ScriptApp.newTrigger('sendReminders').timeBased().everyHours(1).create();
  ScriptApp.newTrigger('purgeOld').timeBased().everyDays(1).atHour(3).create();
  Logger.log('Bot @' + me.result.username + ' ready.');
  return me.result.username;
}

function sendTest() {
  var admin = prop_('ADMIN_CHAT_ID');
  if (!admin) throw new Error('Set ADMIN_CHAT_ID first (send /id to the bot).');
  sendTelegram_(admin, 'اختبار ✅ رسايل ميريت على تليجرام شغالة.');
}

/* --------------------------------------------------------------- helpers -- */

function props_() {
  return PropertiesService.getScriptProperties();
}

function prop_(key) {
  return props_().getProperty(key) || '';
}

function format_(date, pattern) {
  return Utilities.formatDate(date, TZ, pattern);
}

/** Arabic-Indic and Persian digits -> 0-9. */
function digits_(s) {
  return String(s).replace(/[\u0660-\u0669\u06f0-\u06f9]/g, function (c) {
    return String(c.charCodeAt(0) & 15);
  });
}

function clean_(value, max) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max || 80);
}

function newCode_() {
  var n = parseInt(Utilities.getUuid().slice(0, 8), 16);
  return String(100000 + (n % 900000));
}

function newId_() {
  return Utilities.getUuid().replace(/-/g, '').slice(0, 20);
}
