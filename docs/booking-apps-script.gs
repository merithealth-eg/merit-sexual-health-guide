// Merit booking endpoint — deploy as Apps Script web app (see booking-setup.md).
// Stores only: reference, status, created, phone, date, time, language.
// No name, no service, no health information. LockService prevents double booking.
var OWNER_EMAIL = 'PUT_ALI_EMAIL_HERE';
var SHEET_ID = 'PUT_BOOKING_SHEET_ID_HERE';
var COLUMNS = 7;

function sheet_() {
  var ss = SHEET_ID.indexOf('PUT_') === 0 ? SpreadsheetApp.getActiveSpreadsheet() : SpreadsheetApp.openById(SHEET_ID);
  var s = ss.getSheets()[0];
  if (s.getLastRow() === 0) {
    s.appendRow(['reference', 'status', 'created', 'phone', 'date', 'time', 'language']);
    // Keep date and time as plain text so the conflict check compares strings, not Date objects.
    s.getRange(1, 5, s.getMaxRows(), 2).setNumberFormat('@');
  }
  return s;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function ref_() { var c = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = ''; for (var i = 0; i < 8; i++) r += c[Math.floor(Math.random() * c.length)]; return 'MRT-' + r; }
function rows_(s) { return s.getLastRow() > 1 ? s.getRange(2, 1, s.getLastRow() - 1, COLUMNS).getValues() : []; }
// A date cell can come back as a Date even in a text column; always compare yyyy-MM-dd / HH:mm strings.
function dstr_(v) { return v instanceof Date ? Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd') : String(v).slice(0, 10); }
function tstr_(v) { return v instanceof Date ? Utilities.formatDate(v, Session.getScriptTimeZone(), 'HH:mm') : String(v).slice(0, 5); }
function conflict_(s, date, time, exceptRef) {
  return rows_(s).some(function (r) {
    return r[1] === 'booked' && dstr_(r[4]) === date && tstr_(r[5]) === time && r[0] !== exceptRef;
  });
}
function notify_(subject, body) { MailApp.sendEmail(OWNER_EMAIL, subject, body); }
function calendar_(phone, date, time, reference) {
  var start = new Date(date + 'T' + time + ':00'), end = new Date(start.getTime() + 30 * 60000);
  CalendarApp.getDefaultCalendar().createEvent('حجز ميريت ' + reference, start, end,
    { description: 'المرجع: ' + reference + '\nالهاتف: ' + phone }).addPopupReminder(60);
}
function valid_(p) {
  return /^\+?\d{10,15}$/.test(p.phone) && /^\d{4}-\d{2}-\d{2}$/.test(p.date) && /^\d{2}:\d{2}$/.test(p.time);
}
function doPost(e) {
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var p = JSON.parse(e.postData.contents || '{}'), s = sheet_(), action = p.action || 'book';
    p.phone = String(p.phone || '').slice(0, 20);
    p.date = String(p.date || '').slice(0, 10);
    p.time = String(p.time || '').slice(0, 5);
    if (action === 'cancel' || action === 'reschedule') {
      var rows = rows_(s), idx = -1;
      for (var i = 0; i < rows.length; i++) if (rows[i][0] === p.reference && String(rows[i][3]) === p.phone && rows[i][1] === 'booked') idx = i;
      if (idx < 0) return out_({ ok: false, error: 'not_found' });
      if (action === 'reschedule') {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date) || !/^\d{2}:\d{2}$/.test(p.time)) return out_({ ok: false, error: 'invalid' });
        if (conflict_(s, p.date, p.time, p.reference)) return out_({ ok: false, error: 'unavailable' });
        s.getRange(idx + 2, 5).setValue(p.date);
        s.getRange(idx + 2, 6).setValue(p.time);
        calendar_(p.phone, p.date, p.time, p.reference);
        notify_('تعديل حجز ميريت ' + p.reference, 'اتعدل المعاد إلى ' + p.date + ' ' + p.time + '\nالهاتف: ' + p.phone);
      } else {
        s.getRange(idx + 2, 2).setValue('cancelled');
        notify_('إلغاء حجز ميريت ' + p.reference, 'اتلغى الحجز.\nالهاتف: ' + p.phone);
      }
      return out_({ ok: true, reference: p.reference });
    }
    if (!valid_(p)) return out_({ ok: false, error: 'invalid' });
    if (conflict_(s, p.date, p.time, '')) return out_({ ok: false, error: 'unavailable' });
    var reference = ref_();
    s.appendRow([reference, 'booked', new Date(), p.phone, p.date, p.time, String(p.language || '').slice(0, 5)]);
    calendar_(p.phone, p.date, p.time, reference);
    notify_('حجز معاد جديد في ميريت ' + reference,
      'حجز جديد:\nالمرجع: ' + reference + '\nالهاتف: ' + p.phone + '\nالتاريخ: ' + p.date + ' ' + p.time);
    return out_({ ok: true, reference: reference });
  } finally { lock.releaseLock(); }
}
