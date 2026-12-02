/**
 * Wedding RSVP: Google Sheets backend
 * ------------------------------------
 * Paste this whole file into Extensions > Apps Script of a new Google Sheet,
 * change ADMIN_KEY below, then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone). See the setup guide for the steps.
 */

// The code you type on the admin page. Choose something only you know.
const ADMIN_KEY = 'CHANGE-ME';

// The Google Sheet that stores the answers (the long id in its address).
// Leave empty when the script is opened from the sheet (Extensions > Apps Script).
const SHEET_ID = '1biwMB2cdbXPioQ-daea_MXLE4VjdWHkZ_kTxeR1x7zM';

const SHEET_NAME = 'RSVP';
const HEADERS = [
  'id', 'updatedAt', 'createdAt', 'name', 'attending', 'adults', 'children',
  'guestNames', 'diet', 'allergies', 'accommodation', 'phone', 'message'
];
const HEADERS_HE = [
  'מזהה', 'עודכן', 'נשלח', 'שם', 'מגיע/ה', 'מבוגרים', 'ילדים',
  'שמות המלווים', 'תזונה', 'אלרגיות', 'עזרה בלינה/הסעה', 'טלפון', 'ברכה לזוג'
];

function sheet_() {
  const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.getRange(1, 1, 1, HEADERS_HE.length).setValues([HEADERS_HE]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.setRightToLeft(true);
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// Stop a cell from being read as a formula (=, +, -, @)
function clean_(v, max) {
  let s = String(v == null ? '' : v).trim().slice(0, max || 500);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function int_(v, lo, hi) {
  const n = parseInt(v, 10);
  if (isNaN(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad_json' }); }
  if (d.website) return json_({ ok: true, id: 'x' });            // spam trap field
  const name = clean_(d.name, 120);
  if (!name) return json_({ ok: false, error: 'name_required' });
  const attending = d.attending === 'yes' ? 'yes' : (d.attending === 'no' ? 'no' : '');
  if (!attending) return json_({ ok: false, error: 'attending_required' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = sheet_();
    const now = new Date();
    const id = /^[a-z0-9]{6,32}$/i.test(d.id || '') ? d.id : Utilities.getUuid().replace(/-/g, '').slice(0, 16);
    const yes = attending === 'yes';
    const row = [
      id, now, now, name, attending,
      yes ? int_(d.adults, 1, 20) : 0,
      yes ? int_(d.children, 0, 20) : 0,
      yes ? clean_(d.guestNames, 400) : '',
      yes ? clean_(d.diet, 60) : '',
      yes ? clean_(d.allergies, 300) : '',
      yes ? clean_(d.accommodation, 10) : '',
      clean_(d.phone, 40),
      clean_(d.message, 1000)
    ];

    // Same id = the guest is changing their answer: update that row.
    const last = sh.getLastRow();
    if (last > 1) {
      const ids = sh.getRange(2, 1, last - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === id) {
          row[2] = sh.getRange(i + 2, 3).getValue();  // keep first-sent date
          sh.getRange(i + 2, 1, 1, row.length).setValues([row]);
          return json_({ ok: true, id: id, updated: true });
        }
      }
    }
    sh.appendRow(row);
    return json_({ ok: true, id: id });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action !== 'list') return json_({ ok: true, service: 'rsvp' });
  if (String(p.key || '') !== ADMIN_KEY || ADMIN_KEY === 'CHANGE-ME') {
    return json_({ ok: false, error: 'bad_key' });
  }
  const sh = sheet_();
  const last = sh.getLastRow();
  const rows = last > 1 ? sh.getRange(2, 1, last - 1, HEADERS.length).getValues() : [];
  const out = rows.filter(r => r[0]).map(r => {
    const o = {};
    HEADERS.forEach((h, i) => {
      let v = r[i];
      if (v instanceof Date) v = v.toISOString();
      if (typeof v === 'string' && v.charAt(0) === "'") v = v.slice(1);
      o[h] = v;
    });
    return o;
  });
  return json_({ ok: true, rows: out });
}
