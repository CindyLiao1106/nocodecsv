// 发票解析核心（纯函数，可被 node 直接跑，不依赖 React / DOM / pdfjs）
//
// 2026-12-07 修：真实 PDF 里窄表格列会把文字逐字符换行，
// pdfjs 于是返回 ("2,",x,596) ("2",x,586) ("2",x,576) ("0.",x,565) … 这种碎片。
// 只按 y 分行 → 每个碎片变成一行 → 明细全废。
// 现在先做「同列纵向碎片合并」，再按 y 带（band）分行。

export type RawItem = { str: string; transform: number[] };
export type Token = { text: string; x: number; y: number; yTop: number; yBottom: number };
export type Line = { y: number; x: number; text: string; tokens: Token[] };
export type Item = { description: string; qty: string; unit: string; amount: string };
export type Fields = {
  vendor: string; invoice_number: string; invoice_date: string; due_date: string;
  currency: string; subtotal: string; tax: string; total: string;
};

export const EMPTY_FIELDS: Fields = {
  vendor: "", invoice_number: "", invoice_date: "", due_date: "",
  currency: "", subtotal: "", tax: "", total: "",
};

// 金额必须带两位小数，这样日期（2026-11-28）和单号（INV-2026-0417）永远不会被当成金额
const AMOUNT_SRC = "-?\\d{1,3}(?:,\\d{3})*\\.\\d{2}|-?\\d+\\.\\d{2}";
const AMOUNT_RE = new RegExp(AMOUNT_SRC, "g");
const DATE_RE =
  /(\d{1,2}[/.\-]\d{1,2}[/.\-]\d{2,4})|(\d{4}-\d{2}-\d{2})|(\d{1,2}\s+[A-Z][a-z]{2,8}\s+\d{4})|([A-Z][a-z]{2,8}\s+\d{1,2},?\s+\d{4})/;
const META_RE =
  /\b(invoice|inv\b|receipt|date|due|page\s*\d|bill to|ship to|p\.?o\.?\s*(no|num|#)|terms|bank|iban|swift)\b/i;

const X_TOL = 2.5;      // 同一列：x 差 ≤ 2.5px
const V_GAP = 14;       // 同列纵向碎片：y 间隔 ≤ 14px 视为同一个词的折行
const ROW_BAND = 12;    // 同一行：竖直中心差 ≤ 12px

function isShort(t: string) {
  return t.replace(/\s/g, "").length <= 14;
}

/** 把 pdfjs 的 text item 先按列聚成"完整词"，再按行带聚成行 */
export function toLines(items: RawItem[]): Line[] {
  // 1) 基础 token
  const raw: Token[] = [];
  for (const it of items) {
    const text = (it.str ?? "");
    if (!text.trim()) continue;
    const x = it.transform[4];
    const y = it.transform[5];
    raw.push({ text, x, y, yTop: y, yBottom: y });
  }
  if (!raw.length) return [];

  // 2) 同列纵向合并（核心修复）
  const byX = [...raw].sort((a, b) => a.x - b.x || b.y - a.y);
  const merged: Token[] = [];
  let col: Token[] = [];

  const flush = () => {
    if (!col.length) return;
    // col 已按 x 升序；同 x 的按 y 降序（上到下）拼接
    col.sort((a, b) => a.x - b.x || b.y - a.y);
    let cur = col[0];
    for (let i = 1; i < col.length; i++) {
      const nxt = col[i];
      const sameCol = Math.abs(nxt.x - cur.x) <= X_TOL;
      const gap = cur.yBottom - nxt.yTop;      // 上一块的底部 到 下一块的顶部
      if (sameCol && gap <= V_GAP) {
        cur = {
          text: cur.text + nxt.text,
          x: cur.x,
          y: cur.y,
          yTop: cur.yTop,
          yBottom: nxt.yBottom,
        };
      } else {
        merged.push(cur);
        cur = nxt;
      }
    }
    merged.push(cur);
    col = [];
  };

  for (const t of byX) {
    if (!col.length) { col.push(t); continue; }
    const prevX = col[col.length - 1].x;
    if (Math.abs(t.x - prevX) <= X_TOL) col.push(t);
    else { flush(); col.push(t); }
  }
  flush();

  // 3) 按行带聚行
  const sorted = merged.sort((a, b) => (b.yTop + b.yBottom) / 2 - (a.yTop + a.yBottom) / 2);
  const rows: { center: number; tokens: Token[] }[] = [];
  for (const t of sorted) {
    const c = (t.yTop + t.yBottom) / 2;
    let row = rows.find((r) => Math.abs(r.center - c) <= ROW_BAND);
    if (!row) { row = { center: c, tokens: [] }; rows.push(row); }
    row.tokens.push(t);
    row.center = row.tokens.reduce((a, x) => a + (x.yTop + x.yBottom) / 2, 0) / row.tokens.length;
  }

  return rows
    .sort((a, b) => b.center - a.center)
    .map((r) => {
      const tokens = r.tokens.sort((a, b) => a.x - b.x);
      return {
        y: r.center,
        x: tokens[0]?.x ?? 0,
        text: tokens.map((t) => t.text).join(" ").replace(/\s+/g, " ").trim(),
        tokens,
      };
    })
    .filter((l) => l.text);
}

function amountsIn(text: string): string[] {
  return text.match(AMOUNT_RE) ?? [];
}

function num(s: string): number | null {
  const v = Number(String(s).replace(/[,\s]/g, ""));
  return Number.isFinite(v) ? v : null;
}

function pickLabel(lines: Line[], key: RegExp, exclude?: RegExp): string {
  for (const l of lines) {
    if (key.test(l.text) && !(exclude && exclude.test(l.text))) {
      const a = amountsIn(l.text);
      if (a.length) return a[a.length - 1];
    }
  }
  return "";
}

/** 汇总标签（小计/合计/税）如果和明细文字粘在一行，从标签处切开 */
const SUMMARY_SPLIT_RE =
  /(\bsub\s*-?total\b[^A-Za-z]{0,10}|\btotal\b[^A-Za-z]{0,10}|\bvat\b[^A-Za-z]{0,6}|\b(gst|sales\s+tax|tax)\b[^A-Za-z]{0,6})/i;

export function splitSummaryLines(lines: Line[]): Line[] {
  const out: Line[] = [];
  for (const l of lines) {
    const m = l.text.match(SUMMARY_SPLIT_RE);
    if (!m || m.index === undefined) { out.push(l); continue; }
    // 标签之后的第一个金额算汇总；其余文字算另一行
    const afterLabel = l.text.slice(m.index);
    const amt = afterLabel.match(new RegExp(AMOUNT_SRC));
    if (!amt || amt.index === undefined) { out.push(l); continue; }
    const cut = m.index + amt.index + amt[0].length;
    const head = l.text.slice(0, cut).trim();
    const tail = l.text.slice(cut).trim();
    if (tail.length >= 6) {
      out.push({ ...l, text: head });
      out.push({ y: l.y - 0.01, x: l.x, text: tail, tokens: l.tokens });
    } else {
      out.push(l);
    }
  }
  return out;
}

export function parseInvoice(inputLines: Line[]): { fields: Fields; items: Item[] } {
  const lines = splitSummaryLines(inputLines);
  const all = lines.map((l) => l.text);
  const joined = all.join("\n");
  const f: Fields = { ...EMPTY_FIELDS };

  const cur = joined.match(/\b(USD|EUR|GBP|CNY|RMB|AUD|CAD|AED|SAR|INR|JPY|SGD)\b/);
  if (cur) f.currency = cur[1];
  else if (/\$/.test(joined)) f.currency = "USD";
  else if (/€/.test(joined)) f.currency = "EUR";
  else if (/£/.test(joined)) f.currency = "GBP";

  for (const t of all.slice(0, 20)) {
    const m = t.match(/\b(?:invoice|inv)\b[^A-Z0-9]{0,12}([A-Z0-9][A-Z0-9\/-]{3,})/i);
    if (m && !DATE_RE.test(m[1])) {
      f.invoice_number = m[1].replace(/[.,;:]$/, "");
      break;
    }
  }

  for (const t of all.slice(0, 20)) {
    if (/due/i.test(t)) continue;
    const m = t.match(DATE_RE);
    if (m) { f.invoice_date = (m[0] ?? "").trim(); break; }
  }
  const dueLine = all.find((t) => /due\s*(date)?/i.test(t));
  if (dueLine) {
    const m = dueLine.match(DATE_RE);
    if (m) f.due_date = (m[0] ?? "").trim();
  }

  f.total = pickLabel(lines, /\btotal\b/i, /sub\s*-?total/i);
  f.subtotal = pickLabel(lines, /sub\s*-?total/i);
  f.tax = pickLabel(lines, /\b(vat|gst|sales tax|tax)\b/i);

  // 供应商：取最靠上且不含数字的一行（地址含门牌号，会被排除）
  const headNoDigit = all
    .slice(0, 6)
    .filter((t) => t.length > 2 && !/\d/.test(t) && !/invoice|receipt|bill to|ship to|date|page|total/i.test(t));
  if (headNoDigit.length) f.vendor = headNoDigit[0].slice(0, 90);
  else {
    const head = all.slice(0, 6).filter((t) => t.length > 2 && !/invoice|receipt|bill to|ship to|date|page/i.test(t));
    if (head.length) f.vendor = head.sort((a, b) => b.length - a.length)[0].slice(0, 90);
  }

  // 明细：必须含两位小数金额；元信息行与汇总行永不作为明细
  const items: Item[] = [];
  for (const l of lines) {
    if (META_RE.test(l.text)) continue;
    if (/sub\s*-?total|\btotal\b|vat|gst|tax|amount due|balance/i.test(l.text)) continue;
    const amts = amountsIn(l.text);
    if (!amts.length) continue;
    const textPart = l.text
      .replace(AMOUNT_RE, " ")
      .replace(/\b\d+(?:\.\d+)?\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (textPart.length < 3) continue;
    const amount = amts[amts.length - 1];
    const unit = amts.length >= 2 ? amts[amts.length - 2] : "";
    const ints = (l.text.match(/\b\d{1,6}\b/g) ?? []).filter((n) => !amts.includes(n));
    const qty = ints.length ? ints[0] : "";
    items.push({ description: textPart.slice(0, 120), qty, unit, amount });
  }

  const sum = items.reduce((a, it) => a + (num(it.amount) ?? 0), 0);
  const totalNum = num(f.total);
  if (totalNum !== null && items.length && Math.abs(sum - totalNum) > 0.02) {
    f.subtotal = f.subtotal || sum.toFixed(2);
  }

  return { fields: f, items: items.slice(0, 200) };
}

export { num as _num, amountsIn as _amountsIn };
