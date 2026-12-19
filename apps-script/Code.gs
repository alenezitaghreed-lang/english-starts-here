/**
 * English Starts Here — الإنجليزية تبدأ من هنا
 * خادم حفظ النتائج في جدول Google (Google Apps Script)
 *
 * يُلصق هذا الملف داخل جدول Google من: الإضافات ← Apps Script
 * ثم: قائمة «English Starts Here» ← تجهيز الجداول، ثم تعيين كلمة سر المعلمة،
 * ثم: نشر ← نشر جديد ← تطبيق ويب (التنفيذ باسم: أنا، الوصول: أي شخص).
 *
 * الخصوصية:
 * - الطالبة تستطيع "إضافة" نتائجها فقط، ولا تستطيع قراءة أي بيانات.
 * - القراءة والاستيراد وقائمة الرموز تتطلب كلمة سر المعلمة، وهي محفوظة هنا
 *   (مُشفّرة بـ SHA-256 في خصائص السكربت) وليست في كود الموقع.
 * - لا تُحفظ أي تسجيلات صوتية أو أسماء أو بيانات شخصية.
 */

var SHEET_ATTEMPTS = 'English Learning Progress';
var SHEET_FEEDBACK = 'Student Feedback';
var SHEET_ROSTER = 'Roster';

var COLS = ['Attempt_ID', 'Student_Name', 'Grade', 'Class', 'Date', 'Time', 'Assessment_Type',
  'Current_Level', 'Lesson_ID', 'Lesson_Name', 'Skill', 'Score', 'Maximum_Score', 'Percentage',
  'Correct_Answers', 'Incorrect_Answers', 'Attempt_Number', 'Completion_Status', 'Mastery_Status',
  'Learning_Duration', 'XP_Points', 'Skill_Breakdown', 'Wrong_Items', 'Saved_At', 'Source'];
var NUM_COLS = ['Current_Level', 'Score', 'Maximum_Score', 'Percentage', 'Correct_Answers',
  'Incorrect_Answers', 'Attempt_Number', 'Learning_Duration', 'XP_Points'];
var FB_COLS = ['Feedback_ID', 'Student_Name', 'Grade', 'Class', 'Date', 'Time',
  'Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9', 'Q10', 'Most_Liked', 'Suggestions', 'Saved_At', 'Source'];

var MAX_ROWS_PER_CALL = 40;

/* ---------------- menu inside the Google Sheet ---------------- */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('English Starts Here')
    .addItem('1) تجهيز الجداول', 'setupSheets')
    .addItem('2) تعيين كلمة سر المعلمة', 'setTeacherKey')
    .addItem('فحص الإعداد', 'checkSetup')
    .addToUi();
}

function setupSheets() {
  var ss = SpreadsheetApp.getActive();
  prepSheet_(ss, SHEET_ATTEMPTS, COLS, ['Attempt_ID', 'Student_Name', 'Grade', 'Class', 'Date', 'Time', 'Lesson_ID']);
  prepSheet_(ss, SHEET_FEEDBACK, FB_COLS, ['Feedback_ID', 'Student_Name', 'Grade', 'Class', 'Date', 'Time']);
  prepSheet_(ss, SHEET_ROSTER, ['Student_Name'], ['Student_Name']);
  try { SpreadsheetApp.getUi().alert('تم تجهيز الجداول ✓\nالخطوة التالية: تعيين كلمة سر المعلمة.'); } catch (e) {}
}

function prepSheet_(ss, name, cols, textCols) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold')
    .setBackground('#172B4D').setFontColor('#FFFFFF');
  sh.setFrozenRows(1);
  textCols.forEach(function (c) {
    var i = cols.indexOf(c);
    if (i >= 0) sh.getRange(2, i + 1, sh.getMaxRows() - 1, 1).setNumberFormat('@');
  });
  return sh;
}

function setTeacherKey() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt('كلمة سر المعلمة', 'اكتبي كلمة سر قوية (8 أحرف على الأقل). ستحتاجينها لفتح لوحة المعلمة في الموقع.\nلا تشاركيها مع الطالبات.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var k = String(r.getResponseText() || '');
  if (k.length < 8) { ui.alert('كلمة السر قصيرة. استخدمي 8 أحرف على الأقل.'); return; }
  PropertiesService.getScriptProperties().setProperty('TEACHER_KEY_SHA256', sha_(k));
  ui.alert('تم حفظ كلمة السر ✓');
}

function checkSetup() {
  var ss = SpreadsheetApp.getActive();
  var ok = [SHEET_ATTEMPTS, SHEET_FEEDBACK, SHEET_ROSTER].every(function (n) { return !!ss.getSheetByName(n); });
  var key = !!PropertiesService.getScriptProperties().getProperty('TEACHER_KEY_SHA256');
  SpreadsheetApp.getUi().alert('الجداول: ' + (ok ? 'جاهزة ✓' : 'غير مكتملة ✗ (شغّلي «تجهيز الجداول»)') +
    '\nكلمة سر المعلمة: ' + (key ? 'معيّنة ✓' : 'غير معيّنة ✗') +
    '\n\nبعد ذلك: نشر ← نشر جديد ← تطبيق ويب.');
}

/* ---------------- web app ---------------- */
function doGet() {
  return out_({ ok: true, service: 'English Starts Here', ready: isReady_() });
}

function doPost(e) {
  var req;
  try { req = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'bad_json' }); }
  if (!req || typeof req !== 'object') return out_({ ok: false, error: 'bad_json' });
  if (!isReady_()) return out_({ ok: false, error: 'not_setup' });
  try {
    switch (req.action) {
      case 'save': return out_(saveRows_(req.rows, 'student'));
      case 'feedback': return out_(saveFeedback_([req.row], 'student'));
      case 'read': checkKey_(req.key); return out_(readAll_());
      case 'roster': checkKey_(req.key); return out_(saveRoster_(req.codes));
      case 'import':
        checkKey_(req.key);
        var a = saveRows_(req.rows || [], 'imported'), b = saveFeedback_(req.fbs || [], 'imported');
        return out_({ ok: true, saved: a.saved, dup: a.dup, bad: a.bad, fbSaved: b.saved });
      default: return out_({ ok: false, error: 'bad_action' });
    }
  } catch (err) {
    var code = String(err && err.message || err);
    return out_({ ok: false, error: /^[a-z_]+$/.test(code) ? code : 'server_error' });
  }
}

function isReady_() {
  return !!SpreadsheetApp.getActive().getSheetByName(SHEET_ATTEMPTS) &&
    !!PropertiesService.getScriptProperties().getProperty('TEACHER_KEY_SHA256');
}

function checkKey_(k) {
  var want = PropertiesService.getScriptProperties().getProperty('TEACHER_KEY_SHA256');
  if (!want || typeof k !== 'string' || !k || sha_(k) !== want) { Utilities.sleep(1500); throw new Error('bad_key'); }
}

function sha_(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)
    .map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------------- validation ---------------- */
var RE_NAME = /^[\u0621-\u064A\u0660-\u0669\u06A9\u06AF\u06CC0-9A-Za-z' -]{2,40}$/;
function name_(v) { return String(v == null ? '' : v).replace(/[\u064B-\u0652\u0640]/g, '').replace(/\s+/g, ' ').trim(); }
var RE_ID = /^[A-Za-z0-9]{6,40}$/;
var RE_DATE = /^\d{4}-\d{2}-\d{2}$/;
var RE_TIME = /^\d{2}:\d{2}(:\d{2})?$/;

function txt_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').slice(0, max || 200);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // prevent spreadsheet formulas
  return s;
}
function num_(v, lo, hi) {
  var n = Number(v);
  if (!isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, Math.round(n)));
}

function cleanRow_(r, source) {
  if (!r || typeof r !== 'object') return null;
  var code = name_(r.Student_Name || r.Student_Code);
  var id = String(r.Attempt_ID || '');
  if (!RE_NAME.test(code) || !RE_ID.test(id)) return null;
  var date = String(r.Date || ''), time = String(r.Time || '');
  if (!RE_DATE.test(date) || !RE_TIME.test(time)) return null;
  var max = num_(r.Maximum_Score, 0, 1000), score = num_(r.Score, 0, max);
  var o = {
    Attempt_ID: id, Student_Name: code, Grade: txt_(r.Grade, 20), Class: txt_(r.Class, 4),
    Date: date, Time: time, Assessment_Type: txt_(r.Assessment_Type, 40), Current_Level: num_(r.Current_Level, 0, 5),
    Lesson_ID: txt_(r.Lesson_ID, 20), Lesson_Name: txt_(r.Lesson_Name, 120), Skill: txt_(r.Skill, 30),
    Score: score, Maximum_Score: max, Percentage: max ? Math.round(score / max * 100) : 0,
    Correct_Answers: score, Incorrect_Answers: max - score,
    Attempt_Number: num_(r.Attempt_Number, 1, 999),
    Completion_Status: r.Completion_Status === 'Incomplete' ? 'Incomplete' : 'Completed',
    Mastery_Status: '', Learning_Duration: num_(r.Learning_Duration, 0, 36000), XP_Points: num_(r.XP_Points, 0, 1000000),
    Skill_Breakdown: txt_(r.Skill_Breakdown, 600), Wrong_Items: txt_(r.Wrong_Items, 900),
    Saved_At: new Date().toISOString(), Source: source
  };
  o.Mastery_Status = o.Percentage >= 80 ? 'Mastered' : 'Not yet';
  return o;
}

/* ---------------- writes ---------------- */
function withLock_(fn) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) throw new Error('busy');
  try { return fn(); } finally { lock.releaseLock(); }
}

function existingIds_(sh) {
  var n = sh.getLastRow() - 1, set = {};
  if (n > 0) sh.getRange(2, 1, n, 1).getDisplayValues().forEach(function (r) { set[r[0]] = true; });
  return set;
}

function saveRows_(rows, source) {
  if (!Array.isArray(rows)) throw new Error('bad_rows');
  if (rows.length > MAX_ROWS_PER_CALL) throw new Error('too_many');
  var res = { ok: true, saved: [], dup: [], bad: [] };
  var clean = [];
  rows.forEach(function (r) {
    var c = cleanRow_(r, source);
    if (c) clean.push(c); else if (r && r.Attempt_ID) res.bad.push(String(r.Attempt_ID).slice(0, 40));
  });
  if (!clean.length) return res;
  return withLock_(function () {
    var sh = SpreadsheetApp.getActive().getSheetByName(SHEET_ATTEMPTS);
    var seen = existingIds_(sh), values = [];
    clean.forEach(function (c) {
      if (seen[c.Attempt_ID]) { res.dup.push(c.Attempt_ID); return; }
      seen[c.Attempt_ID] = true;
      values.push(COLS.map(function (k) { return c[k]; }));
      res.saved.push(c.Attempt_ID);
    });
    if (values.length) sh.getRange(sh.getLastRow() + 1, 1, values.length, COLS.length).setValues(values);
    return res;
  });
}

function saveFeedback_(list, source) {
  var res = { ok: true, saved: 0 };
  var clean = [];
  (list || []).slice(0, MAX_ROWS_PER_CALL).forEach(function (f) {
    if (!f || typeof f !== 'object') return;
    var code = name_(f.Student_Name || f.Student_Code), id = String(f.Feedback_ID || '');
    if (!RE_NAME.test(code) || !RE_ID.test(id)) return;
    var o = { Feedback_ID: id, Student_Name: code, Grade: txt_(f.Grade, 20), Class: txt_(f.Class, 4),
      Date: RE_DATE.test(f.Date) ? f.Date : '', Time: RE_TIME.test(f.Time) ? f.Time : '',
      Most_Liked: txt_(f.Most_Liked, 500), Suggestions: txt_(f.Suggestions, 500),
      Saved_At: new Date().toISOString(), Source: source };
    for (var i = 1; i <= 10; i++) o['Q' + i] = num_(f['Q' + i], 0, 5);
    clean.push(o);
  });
  if (!clean.length) {
    if (source === 'student') throw new Error('bad_feedback');
    return res;
  }
  return withLock_(function () {
    var sh = SpreadsheetApp.getActive().getSheetByName(SHEET_FEEDBACK);
    var seen = existingIds_(sh), values = [];
    clean.forEach(function (o) {
      if (seen[o.Feedback_ID]) return;
      seen[o.Feedback_ID] = true;
      values.push(FB_COLS.map(function (k) { return o[k]; }));
    });
    if (values.length) sh.getRange(sh.getLastRow() + 1, 1, values.length, FB_COLS.length).setValues(values);
    res.saved = values.length;
    return res;
  });
}

function saveRoster_(codes) {
  if (!Array.isArray(codes)) throw new Error('bad_codes');
  var list = [], seen = {};
  codes.slice(0, 2000).forEach(function (c) {
    c = name_(c);
    if (RE_NAME.test(c) && !seen[c]) { seen[c] = true; list.push([c]); }
  });
  return withLock_(function () {
    var sh = SpreadsheetApp.getActive().getSheetByName(SHEET_ROSTER);
    if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 1).clearContent();
    if (list.length) sh.getRange(2, 1, list.length, 1).setValues(list);
    return { ok: true, count: list.length };
  });
}

/* ---------------- read (teacher only) ---------------- */
function readSheet_(name) {
  var sh = SpreadsheetApp.getActive().getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return [];
  var v = sh.getRange(1, 1, sh.getLastRow(), sh.getLastColumn()).getDisplayValues();
  var head = v[0];
  return v.slice(1).filter(function (r) { return r[0]; }).map(function (r) {
    var o = {};
    head.forEach(function (h, i) { o[h] = NUM_COLS.indexOf(h) >= 0 || /^Q\d+$/.test(h) ? Number(r[i]) || 0 : String(r[i]).replace(/^'/, ''); });
    o.Student_Code = o.Student_Name || o.Student_Code || '';
    return o;
  });
}

function readAll_() {
  return {
    ok: true,
    rows: readSheet_(SHEET_ATTEMPTS),
    fb: readSheet_(SHEET_FEEDBACK),
    roster: readSheet_(SHEET_ROSTER).map(function (r) { return r.Student_Code; })
  };
}
