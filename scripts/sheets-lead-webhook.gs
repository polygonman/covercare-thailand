/**
 * CoverCare Thailand — website leads into this sheet.
 * Paste this into Extensions > Apps Script of the sheet "ติดตามลูกค้า | ดอท".
 * Every lead from thaicovercare.com becomes a new row in the tab "ลีดจากเว็บ".
 *
 * Change SECRET below to your own secret text, then put the very same text
 * in Vercel as SHEETS_WEBHOOK_SECRET.
 */
const SECRET = 'CHANGE-ME-to-your-own-secret';
const TAB = 'ลีดจากเว็บ';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (!SECRET || SECRET.indexOf('CHANGE-ME') === 0 || data.secret !== SECRET) {
      return reply_({ ok: false, error: 'unauthorized' });
    }
    const sheet = SpreadsheetApp.getActive().getSheetByName(TAB);
    if (!sheet) return reply_({ ok: false, error: 'tab not found' });

    const when = Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd HH:mm');
    sheet.appendRow([
      when,
      safe_(data.name),
      safe_(data.email),
      safe_(data.whatsapp),
      safe_(data.situation),
      safe_(data.needs),
      Number(data.score) || '',
      'ใหม่',
      '',
    ]);
    return reply_({ ok: true });
  } catch (err) {
    return reply_({ ok: false, error: String(err) });
  }
}

// Text that starts with = + - @ would run as a formula, so keep it as plain text.
function safe_(value) {
  const s = String(value == null ? '' : value).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
