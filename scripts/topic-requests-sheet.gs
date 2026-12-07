/**
 * トピックリクエストをスプレッドシートに追記する Google Apps Script（ウェブアプリ）。
 * Worker（worker/forms.ts）が {"rows":[{id, created_at, keyword, norm, note, hits}, ...]} を POST する。
 *
 * 使い方: トピックリクエスト用のスプレッドシートで「拡張機能 → Apps Script」を開き、このファイルの中身を貼って保存する。
 * 「デプロイ → 新しいデプロイ → ウェブアプリ」で、次のユーザーとして実行「自分」、アクセスできるユーザー「全員」にしてデプロイし、
 * 出てきた URL を Cloudflare の Worker（baby-safety）の Secret「SHEET_WEBHOOK_URL」に入れる。
 * URL を知っていれば誰でも書き込めるので、URL は Secret 以外に置かない。
 *
 * シートは「リクエスト1」「リクエスト2」…の順に使い、1枚が MAX_ROWS 行になったら次のシートを作る。
 * 「集計」シートは、全シートの「集計用キーワード」ごとの件数を多い順に出す（シートを足すたびに式を作り直す）。
 */

const MAX_ROWS = 1000;
const PREFIX = 'リクエスト';
const HEADER = ['受付日時（JST）', 'キーワード', '希望内容', '検索ヒット件数', '集計用キーワード', '受付ID'];
const SUMMARY = '集計';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const data = JSON.parse(e.postData.contents);
    const rows = Array.isArray(data.rows) ? data.rows : [];
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = currentSheet_(ss);
    const seen = recentIds_(sheet);
    let added = 0;
    for (const r of rows) {
      const id = Number(r.id);
      if (!Number.isInteger(id) || seen.has(id)) continue;
      if (sheet.getLastRow() - 1 >= MAX_ROWS) {
        sheet = newSheet_(ss);
        seen.clear();
      }
      sheet.appendRow([
        text_(r.created_at),
        text_(r.keyword),
        text_(r.note),
        Number(r.hits) || 0,
        text_(r.norm),
        id,
      ]);
      seen.add(id);
      added++;
    }
    return out_({ ok: true, added: added });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** 最初に一度だけ手で実行してもよい（シートと集計を用意する）。POST が来たときも足りなければ作る */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  currentSheet_(ss);
  updateSummary_(ss);
}

function requestSheets_(ss) {
  return ss
    .getSheets()
    .filter((s) => new RegExp('^' + PREFIX + '\\d+$').test(s.getName()))
    .sort((a, b) => Number(a.getName().slice(PREFIX.length)) - Number(b.getName().slice(PREFIX.length)));
}

function currentSheet_(ss) {
  const sheets = requestSheets_(ss);
  return sheets.length ? sheets[sheets.length - 1] : newSheet_(ss);
}

function newSheet_(ss) {
  const sheets = requestSheets_(ss);
  const n = sheets.length ? Number(sheets[sheets.length - 1].getName().slice(PREFIX.length)) + 1 : 1;
  const sheet = ss.insertSheet(PREFIX + n);
  sheet.appendRow(HEADER);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, HEADER.length).setFontWeight('bold');
  updateSummary_(ss);
  return sheet;
}

/** 送り直しで同じ行が二重に入らないよう、直近の受付IDを読む */
function recentIds_(sheet) {
  const last = sheet.getLastRow();
  const ids = new Set();
  if (last < 2) return ids;
  const from = Math.max(2, last - 299);
  sheet
    .getRange(from, HEADER.length, last - from + 1, 1)
    .getValues()
    .forEach((v) => ids.add(Number(v[0])));
  return ids;
}

function updateSummary_(ss) {
  const sheet = ss.getSheetByName(SUMMARY) || ss.insertSheet(SUMMARY, 0);
  const ranges = requestSheets_(ss)
    .map((s) => "'" + s.getName() + "'!A2:F")
    .join(';');
  sheet.clear();
  if (!ranges) return;
  sheet
    .getRange('A1')
    .setFormula(
      '=QUERY({' +
        ranges +
        '},"select Col5, count(Col5), max(Col1) where Col5 is not null group by Col5 order by count(Col5) desc label Col5 \'集計用キーワード\', count(Col5) \'件数\', max(Col1) \'最新の受付\'",0)',
    );
}

/** 数式として解釈されないよう、= + - @ で始まる文字は文字列にする */
function text_(v) {
  const s = v == null ? '' : String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
