/* ============================================================
   SK FASHIONS: ENQUIRY STORE (Google Apps Script)
   Paste this into Extensions > Apps Script of a private Google
   Sheet, run "setup" once, then deploy as a web app.
   Full steps are in README.md, part 4.
   ============================================================ */

var NOTIFY_EMAIL = '';   // optional: gets "new request SK-XXXXXX", without customer details

var COLS = ['Reference', 'Received', 'Status', 'Message to customer', 'Quote shown to customer', 'Estimated dispatch', 'Courier and tracking no.',
  'Name', 'Phone', 'Email', 'Delivery', 'Garment', 'Pieces', 'Occasion', 'Needed by', 'Fabric', 'Design', 'Notes', 'Fit method', 'Fit problems',
  'Sample garment', 'Measurements', 'Measured from', 'Reference photo', 'Started from style', 'Consent given', 'Staff notes', 'Private token', 'Request key'];
var STATUSES = ['New enquiry', 'Reviewing', 'Needs info', 'Quote sent', 'Design approved', 'Paid', 'In tailoring', 'Quality check', 'Dispatched', 'Delivered', 'Cancelled', 'Declined'];
/* Which status may follow which. Tailoring cannot start before approval and payment. */
var NEXT = {
  'New enquiry': ['Reviewing', 'Needs info', 'Cancelled', 'Declined'],
  'Reviewing': ['Needs info', 'Quote sent', 'Cancelled', 'Declined'],
  'Needs info': ['Reviewing', 'Cancelled', 'Declined'],
  'Quote sent': ['Reviewing', 'Design approved', 'Cancelled', 'Declined'],
  'Design approved': ['Reviewing', 'Paid', 'Cancelled'],
  'Paid': ['Reviewing', 'In tailoring', 'Cancelled'],
  'In tailoring': ['Quality check', 'Cancelled'],
  'Quality check': ['In tailoring', 'Dispatched'],
  'Dispatched': ['Delivered'], 'Delivered': [], 'Cancelled': ['Reviewing'], 'Declined': ['Reviewing']
};
var MAX_PHOTO = 5 * 1024 * 1024;

/* ---------- run this once ---------- */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName('Requests') || ss.insertSheet('Requests');
  sh.getRange(1, 1, 1, COLS.length).setValues([COLS]).setFontWeight('bold').setBackground('#702C3D').setFontColor('#FFFFFF');
  sh.setFrozenRows(1); sh.setFrozenColumns(3);
  sh.getRange(2, 3, 2000, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build());
  sh.hideColumns(col('Private token'), 2);
  var h = ss.getSheetByName('History') || ss.insertSheet('History');
  h.getRange(1, 1, 1, 5).setValues([['Reference', 'When', 'From', 'To', 'Changed by']]).setFontWeight('bold');
  h.setFrozenRows(1);
  var props = PropertiesService.getScriptProperties();
  props.setProperty('SHEET', ss.getId());
  if (!props.getProperty('FOLDER')) props.setProperty('FOLDER', DriveApp.createFolder('SK Fashions reference photos (private)').getId());
}

function col(name) { return COLS.indexOf(name) + 1; }
function sheet(name) { return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET')).getSheetByName(name); }
function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function no(message) { return reply({ ok: false, message: message }); }

function doGet() { return reply({ ok: true, service: 'SK Fashions requests' }); }

function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return no('We could not read that request.'); }
  if (!d || typeof d !== 'object') return no('We could not read that request.');
  try {
    if (d.action === 'request') return saveRequest(d);
    if (d.action === 'status') return readStatus(d);
    return no('Unknown request.');
  } catch (err) {
    console.error(err && err.message);
    return no('Something went wrong on our side and your request was not saved. Please try again.');
  }
}

/* ---------- a new request ---------- */
function saveRequest(d) {
  var key = String(d.key || '');
  if (!/^[a-f0-9-]{32,36}$/i.test(key)) return no('Please reload the page and try again.');
  var bad = problem(d); if (bad) return no(bad);
  var photo = null;
  if (d.photo) { photo = checkPhoto(d.photo); if (photo.error) return no(photo.error); }

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(25000)) return no('We are busy right now. Please press send again in a moment.');
  try {
    var sh = sheet('Requests');
    var seen = findRow(sh, 'Request key', key);
    if (seen) return reply({ ok: true, ref: sh.getRange(seen, 1).getValue(), token: sh.getRange(seen, col('Private token')).getValue() });
    var phone = String(d.phone).replace(/[^\d+]/g, '');
    if (tooMany('p' + phone.slice(-10), 5, 3600) || tooMany('all', 30, 600)) return no('We have received several requests in a short time. Please try again later.');

    var ref = newRef(sh), token = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '').toLowerCase(), now = new Date();
    var file = photo ? DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty('FOLDER')).createFile(Utilities.newBlob(photo.bytes, photo.type, ref + photo.ext)).getUrl() : '';
    var row = {
      'Reference': ref, 'Received': now, 'Status': 'New enquiry', 'Message to customer': '', 'Name': text(d.name, 80), 'Phone': text(phone, 20), 'Email': text(d.email, 120),
      'Delivery': text(d.place, 60), 'Garment': { blouse: 'Blouse', trouser: 'Trousers', tshirt: 'Designer T-shirt' }[d.type], 'Pieces': Number(d.qty), 'Occasion': text(d.occasion, 40),
      'Needed by': d.flexible ? 'Flexible' : text(d.date, 10), 'Fabric': text(d.fabric, 60), 'Design': text(lines(d.design), 2000), 'Notes': text(d.notes, 1000), 'Fit method': text(d.method, 60),
      'Fit problems': text(d.issues, 300), 'Sample garment': text(d.sample, 500), 'Measurements': text(sizes(d.measurements), 1500),
      'Measured from': d.measurements && d.measurements.length ? (d.basis === 'garment' ? 'Finished garment' : 'Body') : '', 'Reference photo': file, 'Started from style': text(d.style, 40),
      'Consent given': now, 'Private token': token, 'Request key': key
    };
    sh.appendRow(COLS.map(function (c) { return row[c] === undefined ? '' : row[c]; }));
    sheet('History').appendRow([ref, now, '', 'New enquiry', 'Website']);
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  if (NOTIFY_EMAIL) { try { MailApp.sendEmail(NOTIFY_EMAIL, 'New request ' + ref, 'A new ' + row['Garment'] + ' request is in your sheet.'); } catch (err) { console.warn('Email not sent'); } }
  return reply({ ok: true, ref: ref, token: token });
}

function problem(d) {
  if (['blouse', 'trouser', 'tshirt'].indexOf(d.type) < 0) return 'Please choose a garment.';
  if (String(d.name || '').trim().length < 2) return 'Please enter your name.';
  var p = String(d.phone || '').replace(/[\s()-]/g, '');
  if (!/^(\+?91|0)?[6-9]\d{9}$/.test(p) && !/^\+(?!91)\d{8,15}$/.test(p)) return 'Please check your mobile number.';
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.email))) return 'Please check your email address.';
  if (d.consent !== true) return 'Please tick the box that lets us contact you.';
  var q = Number(d.qty); if (!(q >= 1 && q <= 50 && q === Math.floor(q))) return 'Please enter between 1 and 50 pieces.';
  if (d.date && (!/^\d{4}-\d{2}-\d{2}$/.test(d.date) || new Date(d.date + 'T23:59:59+05:30') < new Date())) return 'Please choose a date from today onwards.';
  var pin = String(d.place || '').replace(/\s/g, ''); if (/^\d+$/.test(pin) && !/^[1-9]\d{5}$/.test(pin)) return 'Please check the PIN code.';
  if (d.design && (!Array.isArray(d.design) || d.design.length > 20)) return 'Please check your design choices.';
  if (d.measurements && (!Array.isArray(d.measurements) || d.measurements.length > 12)) return 'Please check your measurements.';
  return '';
}

/* The file's own first bytes decide what it is, not its name. */
function checkPhoto(p) {
  if (typeof p.data !== 'string' || p.data.length > MAX_PHOTO * 1.4) return { error: 'The photo must be under 5 MB.' };
  var b; try { b = Utilities.base64Decode(p.data); } catch (err) { return { error: 'We could not read the photo. Try another one.' }; }
  if (b.length > MAX_PHOTO) return { error: 'The photo must be under 5 MB.' };
  var u = b.slice(0, 12).map(function (x) { return x & 255; });
  if (u[0] === 255 && u[1] === 216 && u[2] === 255) return { bytes: b, type: 'image/jpeg', ext: '.jpg' };
  if (u[0] === 137 && u[1] === 80 && u[2] === 78 && u[3] === 71) return { bytes: b, type: 'image/png', ext: '.png' };
  if (String.fromCharCode.apply(null, u.slice(0, 4)) === 'RIFF' && String.fromCharCode.apply(null, u.slice(8, 12)) === 'WEBP') return { bytes: b, type: 'image/webp', ext: '.webp' };
  return { error: 'The photo must be a JPG, PNG or WebP picture.' };
}

/* Text starting with = + - @ would run as a formula in the sheet, so it is quoted. */
function text(v, max) { var s = String(v === undefined || v === null ? '' : v).trim().slice(0, max); return /^[=+\-@\t\r]/.test(s) ? "'" + s : s; }
function lines(a) { return (a || []).map(function (r) { return String(r[0]).slice(0, 40) + ': ' + String(r[1]).slice(0, 60); }).join('\n'); }
function sizes(a) { return (a || []).map(function (m) { return String(m.name).slice(0, 30) + ': ' + String(m.raw).slice(0, 8) + ' ' + (m.unit === 'cm' ? 'cm' : 'in') + ' (' + Number(m.cm) + ' cm)'; }).join('\n'); }
function findRow(sh, name, value) {
  var n = sh.getLastRow() - 1; if (n < 1) return 0;
  var v = sh.getRange(2, col(name), n, 1).getValues();
  for (var i = 0; i < v.length; i++) if (String(v[i][0]) === value) return i + 2;
  return 0;
}
function newRef(sh) {
  var abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r;
  do { r = 'SK-'; var h = Utilities.getUuid().replace(/-/g, ''); for (var i = 0; i < 6; i++) r += abc[parseInt(h.substr(i * 2, 2), 16) % abc.length]; } while (findRow(sh, 'Reference', r));
  return r;
}
function tooMany(name, max, seconds) { var c = CacheService.getScriptCache(), n = Number(c.get(name) || 0) + 1; c.put(name, String(n), seconds); return n > max; }

/* ---------- status for the customer: needs the private token ---------- */
function readStatus(d) {
  var t = String(d.token || '');
  if (!/^[a-f0-9]{64}$/.test(t)) return no('That tracking link is not complete.');
  var sh = sheet('Requests'), r = findRow(sh, 'Private token', t);
  if (!r) return no('We could not find that request. Please check the link.');
  var v = sh.getRange(r, 1, 1, COLS.length).getDisplayValues()[0], raw = sh.getRange(r, 2).getValue();
  var get = function (n) { return v[col(n) - 1]; };
  return reply({ ok: true, ref: get('Reference'), created: new Date(raw).toISOString(), status: get('Status'), type: get('Garment'), message: get('Message to customer'), quote: get('Quote shown to customer'), dispatch: get('Estimated dispatch'), courier: get('Courier and tracking no.') });
}

/* ---------- when staff change something in the sheet ---------- */
function onEdit(e) {
  var r = e.range, sh = r.getSheet();
  if (sh.getName() !== 'Requests' || r.getRow() < 2) return;
  var ss = e.source || SpreadsheetApp.getActiveSpreadsheet();
  var log = function (row, from, to) { ss.getSheetByName('History').appendRow([sh.getRange(row, 1).getValue(), new Date(), from, to, (e.user && e.user.getEmail && e.user.getEmail()) || 'Staff']); };
  if (r.getNumRows() > 1 || r.getNumColumns() > 1) {
    if (r.getColumn() <= 3 && r.getLastColumn() >= 3) ss.toast('Please change one status at a time. Press Ctrl+Z to undo.', 'SK Fashions', 10);
    return;
  }
  var status = sh.getRange(r.getRow(), 3);
  if (r.getColumn() === 3) {
    var from = e.oldValue || '', to = String(r.getValue());
    if (from === to) return;
    if (!NEXT[from] || NEXT[from].indexOf(to) < 0) {
      r.setValue(from);
      ss.toast('"' + from + '" can move to: ' + ((NEXT[from] || []).join(', ') || 'nothing further') + '.', 'Status not changed', 10);
      return;
    }
    log(r.getRow(), from, to); return;
  }
  /* A changed quote, design or measurement needs the customer's approval again. */
  if (['Quote shown to customer', 'Design', 'Measurements', 'Fabric', 'Pieces'].indexOf(COLS[r.getColumn() - 1]) >= 0 && ['Quote sent', 'Design approved', 'Paid'].indexOf(status.getValue()) >= 0) {
    var was = status.getValue(); status.setValue('Reviewing'); log(r.getRow(), was, 'Reviewing');
    ss.toast('The order details changed, so the status is back to Reviewing. Send the new quote for approval.', 'Approval needed again', 10);
  }
}
