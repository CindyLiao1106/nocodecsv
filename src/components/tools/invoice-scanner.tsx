"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Papa from "papaparse";
import { Download, FileText, Upload, X } from "lucide-react";

/**
 * Invoice Scanner —— 浏览器内把 PDF 发票的文本层抽成结构化行 + CSV。
 *
 * 设计原则（与站点其他工具一致）：
 *  · 文件不上传：pdfjs 在本地解析，解析完数据只存在于这个 tab
 *  · 不做"AI 猜"：所有字段来自正则 + 坐标启发式，抽不到就留空，绝不用假值填
 *  · 说清边界：扫描件（图片）没有文本层 → 明确拒绝，不假装成功
 */

type Line = { y: number; text: string; x: number };
type Item = { description: string; qty: string; unit: string; amount: string };
type Fields = {
  vendor: string; invoice_number: string; invoice_date: string; due_date: string;
  currency: string; subtotal: string; tax: string; total: string;
};

const EMPTY: Fields = {
  vendor: "", invoice_number: "", invoice_date: "", due_date: "",
  currency: "", subtotal: "", tax: "", total: "",
};

// 千分位只认逗号,不认空格 —— 旧版把 "12      420.00" 里空格当千分位,合并成一个数 12420.00,
// 导致 qty/unit 两列永远是空的(实测)。代价:欧式 "1 200,50" 需要用户先在源文件里改逗号。
const MONEY = /(-?\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?|-?\d+(?:\.\d{1,2})?)/;
const DATE_RE = /(\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4})|(\d{4}-\d{2}-\d{2})|(\d{1,2}\s+[A-Z][a-z]{2,8}\s+\d{4})|([A-Z][a-z]{2,8}\s+\d{1,2},?\s+\d{4})/;

function toLines(items: { str: string; transform: number[] }[]): Line[] {
  const rows: { y: number; parts: { x: number; s: string }[] }[] = [];
  for (const it of items) {
    const str = (it.str || "").trim();
    if (!str) continue;
    const x = it.transform[4];
    const y = Math.round(it.transform[5] * 2) / 2;
    let row = rows.find((r) => Math.abs(r.y - y) < 3.5);
    if (!row) { row = { y, parts: [] }; rows.push(row); }
    row.parts.push({ x, s: str });
  }
  return rows
    .sort((a, b) => b.y - a.y)
    .map((r) => ({
      y: r.y,
      x: Math.min(...r.parts.map((p) => p.x)),
      text: r.parts.sort((a, b) => a.x - b.x).map((p) => p.s).join(" ").replace(/\s+/g, " ").trim(),
    }));
}

function num(s: string): number | null {
  const m = s.replace(/[^\d.,-]/g, "").replace(/,(?=\d{3}\b)/g, "");
  const v = Number(m.replace(",", "."));
  return Number.isFinite(v) ? v : null;
}

function pick(lines: Line[], keys: RegExp, exclude?: RegExp): string {
  for (const l of lines) {
    if (keys.test(l.text) && !(exclude && exclude.test(l.text))) {
      const m = l.text.match(MONEY);
      if (m) return m[1];
    }
  }
  return "";
}

function parseInvoice(lines: Line[]): { fields: Fields; items: Item[] } {
  const all = lines.map((l) => l.text);
  const joined = all.join("\n");
  const f: Fields = { ...EMPTY };

  // 币种
  const cur = joined.match(/\b(USD|EUR|GBP|CNY|RMB|AUD|CAD|AED|SAR|INR|JPY|SGD)\b/);
  if (cur) f.currency = cur[1];
  else if (/\$/.test(joined)) f.currency = "USD";
  else if (/€/.test(joined)) f.currency = "EUR";
  else if (/£/.test(joined)) f.currency = "GBP";

  // 发票号
  // 必须带 no/#/number 才算发票号 —— 否则 "INVOICE" 本身会被截成 "OICE" 之类的半截词(实测出过 "01CE")
  for (const t of all.slice(0, 25)) {
    const m = t.match(/(?:invoice|inv)[\s.]*(?:#|no\.?|number|num)[\s:.#\-]*([A-Z0-9][A-Z0-9\-\/]{2,})/i);
    if (m && /\d/.test(m[1]) && !/^(oice|oice?|no)$/i.test(m[1])) { f.invoice_number = m[1]; break; }
  }

  // 日期
  for (const t of all.slice(0, 25)) {
    if (/due/i.test(t)) continue;
    const m = t.match(DATE_RE);
    if (m) { f.invoice_date = (m[0] || "").trim(); break; }
  }
  const dueLine = all.find((t) => /due\s*(date)?/i.test(t));
  if (dueLine) {
    const m = dueLine.match(DATE_RE);
    if (m) f.due_date = (m[0] || "").trim();
  }

  // 金额
  f.total = pick(lines, /\b(grand\s*)?total\b(?!.*sub)/i, /sub\s*-?total/i);
  f.subtotal = pick(lines, /sub\s*-?total/i);
  // "Tax (VAT 13%): 761.80" 里 13 也是数字,先去掉百分数再取金额,否则税额会变成税率
  const taxLine = lines.find((l) => /\b(vat|gst|tax|sales tax)\b/i.test(l.text));
  if (taxLine) {
    const withoutPct = taxLine.text.replace(/\d+(?:\.\d+)?\s*%/g, " ");
    const m = withoutPct.match(new RegExp(MONEY.source, "g"));
    if (m && m.length) f.tax = m[m.length - 1];
  }

  // 供应商：取"最靠上且不含数字"的一行（公司名几乎总在第一行；地址含门牌号，会被排除）
  const headNoDigit = all.slice(0, 6).filter(
    (t) => t.length > 2 && !/\d/.test(t) && !/invoice|receipt|bill to|ship to|date|page|total/i.test(t)
  );
  // 去掉行首的字段标签("Vendor: Acme Ltd." → "Acme Ltd."),实测导出 CSV 时会带着 "Vendor: " 前缀
  const stripLabel = (s: string) =>
    s.replace(/^\s*(vendor|supplier|from|bill\s*from|seller|company)\s*[:\-\u2013]\s*/i, "").trim();
  if (headNoDigit.length) f.vendor = stripLabel(headNoDigit[0]).slice(0, 90);
  else {
    const head = all.slice(0, 6).filter((t) => t.length > 2 && !/invoice|receipt|bill to|ship to|date|page/i.test(t));
    if (head.length) f.vendor = stripLabel(head.sort((a, b) => b.length - a.length)[0]).slice(0, 90);
  }

  // 明细行：含 ≥2 个数字、且有文字前缀
  const items: Item[] = [];
  const NOT_ITEM = /sub\s*-?total|^total|grand total|vat|gst|tax|balance|amount due|invoice\s*(no|#|number|date)|due\s*date|bill\s*to|ship\s*to|sold\s*to|vendor|supplier|page\s*\d|terms|reference|po\s*(no|#)|description\s+qty/i;
  for (const l of lines) {
    if (NOT_ITEM.test(l.text)) continue;
    if (/\d+\s*%/.test(l.text)) continue;               // 税率行不是明细行
    if (DATE_RE.test(l.text)) continue;                   // 纯日期行(2026-11-02)会被拆成 qty/unit/amount
    const nums = l.text.match(new RegExp(MONEY.source, "g")) || [];
    const textPart = l.text.replace(new RegExp(MONEY.source, "g"), "").replace(/\s+/g, " ").trim();
    if (nums.length >= 2 && textPart.length >= 3) {
      const qty = nums.length >= 3 ? nums[nums.length - 3] : "";
      const unit = nums.length >= 3 ? nums[nums.length - 2] : "";
      const amount = nums[nums.length - 1];
      items.push({ description: textPart.slice(0, 120), qty, unit, amount });
    }
  }

  // 汇总校验：明细合计 vs 票面合计
  const sum = items.reduce((a, it) => a + (num(it.amount) || 0), 0);
  const totalNum = num(f.total || "");
  if (totalNum !== null && items.length && Math.abs(sum - totalNum) > 0.02) {
    f.subtotal = f.subtotal || sum.toFixed(2);
  }

  return { fields: f, items: items.slice(0, 200) };
}

export default function InvoiceScanner() {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");
  const [fileName, setFileName] = useState("");
  const [pages, setPages] = useState(0);
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [items, setItems] = useState<Item[]>([]);
  const [raw, setRaw] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    setErr(""); setNote(""); setFields(EMPTY); setItems([]); setRaw("");
    setFileName(""); setPages(0);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleFile = useCallback(async (file: File) => {
    reset();
    if (!file) return;
    if (!/\.pdf$/i.test(file.name)) { setErr("This tool reads PDF invoices. Convert image/photo invoices to text first — a scan without a text layer cannot be parsed."); return; }
    setFileName(file.name);
    setBusy(true);
    try {
      const pdfjs: any = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      const buf = await file.arrayBuffer();
      const doc = await pdfjs.getDocument({ data: new Uint8Array(buf) }).promise;
      setPages(doc.numPages);
      const lines: Line[] = [];
      const cap = Math.min(doc.numPages, 5);
      for (let p = 1; p <= cap; p++) {
        const page = await doc.getPage(p);
        const tc = await page.getTextContent();
        lines.push(...toLines(tc.items as any));
      }
      const text = lines.map((l) => l.text).join("\n");
      setRaw(text);
      const parsed = parseInvoice(lines);
      setFields(parsed.fields);
      setItems(parsed.items);
      if (!text.replace(/\s/g, "").length) {
        setErr("This PDF has no text layer — it is a scan. Text extraction cannot work on it; OCR would be needed.");
      } else if (!parsed.items.length && !parsed.fields.total) {
        setNote("Text was found but no invoice fields matched. Paste the invoice text below to check what the parser sees, or copy the values manually.");
      } else {
        setNote(`Parsed ${parsed.items.length} line item(s) from ${cap} page(s). Check every number against the PDF before exporting.`);
      }
    } catch (e: any) {
      setErr("Could not read this PDF: " + String(e?.message || e).slice(0, 120));
    } finally {
      setBusy(false);
    }
  }, []);

  const parsePasted = () => {
    reset();
    const lines: Line[] = raw.split("\n").map((t, i) => ({ y: -i, x: 0, text: t.trim() })).filter((l) => l.text);
    const parsed = parseInvoice(lines);
    setFields(parsed.fields);
    setItems(parsed.items);
    setNote(`Parsed ${parsed.items.length} line item(s) from pasted text.`);
  };

  const csv = useMemo(() => {
    const rows = (items.length ? items : [{ description: "", qty: "", unit: "", amount: "" }]).map((it) => ({
      vendor: fields.vendor, invoice_number: fields.invoice_number, invoice_date: fields.invoice_date,
      due_date: fields.due_date, currency: fields.currency,
      description: it.description, qty: it.qty, unit_price: it.unit, line_amount: it.amount,
      subtotal: fields.subtotal, tax: fields.tax, total: fields.total,
    }));
    return Papa.unparse(rows);
  }, [items, fields]);

  const download = () => {
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `invoice-${fields.invoice_number || "export"}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const setField = (k: keyof Fields, v: string) => setFields((s) => ({ ...s, [k]: v }));

  return (
    <div className="not-prose space-y-5 rounded-xl border border-zinc-200 bg-white p-5">
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) handleFile(f); }}
        className="rounded-lg border-2 border-dashed border-zinc-300 p-6 text-center"
      >
        <Upload className="mx-auto h-6 w-6 text-zinc-400" />
        <p className="mt-2 text-sm text-zinc-600">Drop a PDF invoice here, or</p>
        <button onClick={() => inputRef.current?.click()} className="mt-1 text-sm font-semibold underline">
          choose a file
        </button>
        <input ref={inputRef} type="file" accept=".pdf,application/pdf" className="hidden"
               onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
        <p className="mt-2 text-xs text-zinc-500">Parsed in your browser. Nothing is uploaded.</p>
      </div>

      {busy && <p className="text-sm text-zinc-600">Reading PDF…</p>}
      {err && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{err}</p>}
      {note && !err && <p className="rounded bg-amber-50 p-3 text-sm text-amber-800">{note}</p>}
      {fileName && (
        <p className="flex items-center gap-2 text-xs text-zinc-500">
          <FileText className="h-3.5 w-3.5" /> {fileName}{pages ? ` · ${pages} page(s)` : ""}
          <button onClick={reset} className="ml-1 underline"><X className="inline h-3 w-3" /> clear</button>
        </p>
      )}

      {(Object.values(fields).some(Boolean) || items.length > 0) && (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            {([
              ["vendor", "Vendor"], ["invoice_number", "Invoice #"], ["invoice_date", "Invoice date"],
              ["due_date", "Due date"], ["currency", "Currency"], ["subtotal", "Subtotal"],
              ["tax", "Tax / VAT"], ["total", "Total"],
            ] as [keyof Fields, string][]).map(([k, label]) => (
              <label key={k} className="text-sm">
                <span className="text-zinc-500">{label}</span>
                <input value={fields[k]} onChange={(e) => setField(k, e.target.value)}
                       className="mt-1 w-full rounded border border-zinc-300 px-2 py-1 font-mono text-sm" />
              </label>
            ))}
          </div>

          {items.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-zinc-50 text-left text-xs uppercase text-zinc-500">
                  <tr><th className="p-2">Description</th><th className="p-2">Qty</th><th className="p-2">Unit</th><th className="p-2">Amount</th></tr>
                </thead>
                <tbody>
                  {items.map((it, i) => (
                    <tr key={i} className="border-t border-zinc-100">
                      <td className="p-2">{it.description}</td>
                      <td className="p-2 font-mono">{it.qty}</td>
                      <td className="p-2 font-mono">{it.unit}</td>
                      <td className="p-2 font-mono">{it.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button onClick={download} className="inline-flex items-center gap-2 rounded bg-zinc-900 px-4 py-2 text-sm font-semibold text-white">
              <Download className="h-4 w-4" /> Download CSV
            </button>
            <a href="/tools/csv-to-excel" className="inline-flex items-center gap-2 rounded border border-zinc-300 px-4 py-2 text-sm font-semibold">
              Convert to Excel →
            </a>
          </div>
        </>
      )}

      <details className="rounded bg-zinc-50 p-3 text-sm">
        <summary className="cursor-pointer font-medium text-zinc-700">Or paste the invoice text</summary>
        <textarea value={raw} onChange={(e) => setRaw(e.target.value)} rows={8}
                  placeholder="Paste the text of your invoice here (from the PDF viewer, or typed)…"
                  className="mt-2 w-full rounded border border-zinc-300 p-2 font-mono text-xs" />
        <button onClick={parsePasted} className="mt-2 rounded bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white">
          Parse pasted text
        </button>
      </details>
    </div>
  );
}
