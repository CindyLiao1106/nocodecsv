// 用真实 PDF 验证 invoice 解析算法（v2：金额必须两位小数；排除单号/日期行；按坐标取金额列）
import fs from "fs";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";

const AMT = /-?\d{1,3}(?:,\d{3})*\.\d{2}|-?\d+\.\d{2}/g;
const DATE_RE = /(\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4})|(\d{4}-\d{2}-\d{2})|(\d{1,2}\s+[A-Z][a-z]{2,8}\s+\d{4})|([A-Z][a-z]{2,8}\s+\d{1,2},?\s+\d{4})/;
const META = /\b(invoice|inv\b|receipt|date|due|page\s*\d|bill to|ship to|p\.?o\.?\s*(no|num|#)|terms|bank|iban|swift)\b/i;

function toLines(items) {
  const rows = [];
  for (const it of items) {
    const str = (it.str || "").trim();
    if (!str) continue;
    const x = it.transform[4];
    const y = Math.round(it.transform[5] * 2) / 2;
    let row = rows.find((r) => Math.abs(r.y - y) < 3.5);
    if (!row) { row = { y, parts: [] }; rows.push(row); }
    row.parts.push({ x, s: str });
  }
  return rows.sort((a, b) => b.y - a.y).map((r) => ({
    y: r.y, x: Math.min(...r.parts.map((p) => p.x)),
    text: r.parts.sort((a, b) => a.x - b.x).map((p) => p.s).join(" ").replace(/\s+/g, " ").trim(),
  }));
}

const num = (s) => { const v = Number(String(s).replace(/[,\s]/g, "")); return Number.isFinite(v) ? v : null; };

function amountsIn(text) {
  return text.match(AMT) || [];
}

function pickLabel(lines, key, exclude) {
  for (const l of lines) {
    if (key.test(l.text) && !(exclude && exclude.test(l.text))) {
      const a = amountsIn(l.text);
      if (a.length) return a[a.length - 1];
    }
  }
  return "";
}

function parseInvoice(lines) {
  const all = lines.map((l) => l.text);
  const joined = all.join("\n");
  const f = { vendor:"", invoice_number:"", invoice_date:"", due_date:"", currency:"", subtotal:"", tax:"", total:"" };

  const cur = joined.match(/\b(USD|EUR|GBP|CNY|RMB|AUD|CAD|AED|SAR|INR|JPY|SGD)\b/);
  if (cur) f.currency = cur[1]; else if (/\$/.test(joined)) f.currency = "USD";
  else if (/€/.test(joined)) f.currency = "EUR"; else if (/£/.test(joined)) f.currency = "GBP";

  for (const t of all.slice(0, 20)) {
    const m = t.match(/\b(?:invoice|inv)\b[^A-Z0-9]{0,12}([A-Z0-9][A-Z0-9\-\/]{3,})/i);
    if (m && !DATE_RE.test(m[1])) { f.invoice_number = m[1].replace(/[.,;:]$/, ""); break; }
  }

  for (const t of all.slice(0, 20)) {
    if (/due/i.test(t)) continue;
    const m = t.match(DATE_RE); if (m) { f.invoice_date = (m[0] || "").trim(); break; }
  }
  const dueLine = all.find((t) => /due\s*(date)?/i.test(t));
  if (dueLine) { const m = dueLine.match(DATE_RE); if (m) f.due_date = (m[0] || "").trim(); }

  f.total = pickLabel(lines, /\btotal\b/i, /sub\s*-?total/i);
  f.subtotal = pickLabel(lines, /sub\s*-?total/i);
  f.tax = pickLabel(lines, /\b(vat|gst|sales tax|tax)\b/i);

  const head = all.slice(0, 6).filter((t) => t.length > 3 && !META.test(t) && !DATE_RE.test(t) && amountsIn(t).length === 0);
  if (head.length) f.vendor = head.sort((a, b) => b.length - a.length)[0].slice(0, 90);

  // 明细：要求至少一个"两位小数"金额；排除元信息行与汇总行
  const items = [];
  for (const l of lines) {
    if (META.test(l.text)) continue;
    if (/sub\s*-?total|\btotal\b|vat|gst|tax|amount due|balance/i.test(l.text)) continue;
    const amts = amountsIn(l.text);
    if (!amts.length) continue;
    const textPart = l.text.replace(AMT, " ").replace(/\b\d+(\.\d+)?\b/g, " ").replace(/\s+/g, " ").trim();
    if (textPart.length < 3) continue;
    const amount = amts[amts.length - 1];
    const unit = amts.length >= 2 ? amts[amts.length - 2] : "";
    const ints = (l.text.match(/\b\d{1,6}\b/g) || []).filter((n) => !amts.includes(n));
    const qty = ints.length ? ints[0] : "";
    items.push({ description: textPart.slice(0, 120), qty, unit, amount });
  }

  const sum = items.reduce((a, it) => a + (num(it.amount) || 0), 0);
  const t = num(f.total);
  if (t !== null && items.length && Math.abs(sum - t) > 0.02) f.subtotal = f.subtotal || sum.toFixed(2);
  return { fields: f, items };
}

const data = new Uint8Array(fs.readFileSync(process.argv[2]));
const doc = await pdfjs.getDocument({ data, useSystemFonts: true }).promise;
const lines = [];
for (let p = 1; p <= Math.min(doc.numPages, 5); p++) {
  const page = await doc.getPage(p);
  const tc = await page.getTextContent();
  lines.push(...toLines(tc.items));
}
console.log(`页数 ${doc.numPages} · 文本行 ${lines.length}`);
console.log("--- 前 12 行 ---");
lines.slice(0, 12).forEach((l) => console.log("  " + l.text));
const { fields, items } = parseInvoice(lines);
console.log("--- 字段 ---");
console.log(JSON.stringify(fields, null, 1));
console.log("--- 明细 ---");
console.log(JSON.stringify(items, null, 1));
const sum = items.reduce((a, i) => a + (num(i.amount) || 0), 0);
console.log(`明细合计 ${sum.toFixed(2)} | 票面 Total ${fields.total} | 差 ${(sum - (num(fields.total) || 0)).toFixed(2)}`);
