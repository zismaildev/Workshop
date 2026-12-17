/**
 * Network Puzzle Simulator - Google Apps Script Backend
 * ใช้แทน server.js (Node.js) และ users.json โดยเก็บข้อมูลใน Google Sheets
 *
 * โครงสร้างชีต "Users":
 * แถวที่ 1 (Header): username | password | role | score
 */

const SHEET_NAME = 'Users';
// หากสร้าง Apps Script แบบแยก (Standalone) ให้ใส่ Spreadsheet ID จาก URL ของ Google Sheet:
// https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit
// หากสร้างจากเมนู ส่วนขยาย -> Apps Script ใน Google Sheet โดยตรง สามารถเว้นว่างไว้ได้
const SPREADSHEET_ID = '';

/**
 * สร้างหรือดึงชีต Users พร้อมข้อมูลตั้งต้น (Header + บัญชี teacher)
 */
function getUsersSheet() {
  const ss = SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();

  if (!ss) {
    throw new Error('ไม่พบไฟล์ Google Sheet กรุณาใส่ SPREADSHEET_ID ในไฟล์ Code.gs หรือสร้างสคริปต์จากเมนู ส่วนขยาย -> Apps Script ใน Google Sheet');
  }

  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['username', 'password', 'role', 'score']);
    sheet.appendRow(['teacher', '1234', 'teacher', 0]);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(['username', 'password', 'role', 'score']);
    sheet.appendRow(['teacher', '1234', 'teacher', 0]);
  }

  return sheet;
}

/**
 * อ่านข้อมูลผู้ใช้ทั้งหมดจากชีต
 */
function readUsers(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];

  const values = sheet.getRange(2, 1, lastRow - 1, 4).getValues();
  return values
    .map((row, idx) => ({
      rowIndex: idx + 2, // หมายเลขแถวจริงในชีต (เริ่มแถว 2)
      username: String(row[0] || '').trim(),
      password: String(row[1] || ''),
      role: String(row[2] || 'student'),
      score: Number(row[3]) || 0
    }))
    .filter(u => u.username !== '');
}

/**
 * ส่งผลลัพธ์กลับเป็น JSON
 */
function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * รองรับ GET Request
 * - ?action=users : ดึงรายชื่อผู้ใช้ทั้งหมด (ซ่อนรหัสผ่าน)
 */
function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'users';

    if (action === 'users') {
      const sheet = getUsersSheet();
      const users = readUsers(sheet).map(u => ({
        username: u.username,
        role: u.role,
        score: u.score
      }));
      return jsonResponse({ ok: true, users: users });
    }

    return jsonResponse({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

/**
 * รองรับ POST Request (ส่งแบบ text/plain เพื่อหลีกเลี่ยง CORS preflight)
 * - action: "login" -> เข้าสู่ระบบ หรือ สมัครสมาชิกอัตโนมัติ
 * - action: "score" -> บวกคะแนนสะสม
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const body = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : '{}');
    const action = body.action;
    const sheet = getUsersSheet();

    if (action === 'login') {
      const username = String(body.username || '').trim();
      const password = String(body.password || '').trim();

      if (!username || !password) {
        return jsonResponse({ ok: false, error: 'Missing credentials' });
      }

      const users = readUsers(sheet);
      const existingUser = users.find(u => u.username === username);

      if (existingUser) {
        if (existingUser.password !== password) {
          return jsonResponse({ ok: false, error: 'รหัสผ่านไม่ถูกต้อง' });
        }
        return jsonResponse({
          ok: true,
          message: 'Login successful',
          user: {
            username: existingUser.username,
            role: existingUser.role,
            score: existingUser.score
          }
        });
      } else {
        if (username.toLowerCase() === 'teacher') {
          return jsonResponse({ ok: false, error: 'ไม่สามารถใช้ชื่อนี้ได้' });
        }

        sheet.appendRow([username, password, 'student', 0]);
        return jsonResponse({
          ok: true,
          message: 'Register successful',
          user: {
            username: username,
            role: 'student',
            score: 0
          }
        });
      }
    }

    if (action === 'score') {
      const username = String(body.username || '').trim();
      const points = Number(body.points);

      if (!username || isNaN(points)) {
        return jsonResponse({ ok: false, error: 'Invalid data' });
      }

      const users = readUsers(sheet);
      const target = users.find(u => u.username === username);

      if (!target) {
        return jsonResponse({ ok: false, error: 'User not found' });
      }

      const newScore = target.score + points;
      sheet.getRange(target.rowIndex, 4).setValue(newScore);

      return jsonResponse({
        ok: true,
        message: 'Score updated',
        score: newScore
      });
    }

    return jsonResponse({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  } finally {
    lock.releaseLock();
  }
}
