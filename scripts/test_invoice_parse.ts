// 回归测试：真实 PDF（窄列逐字符换行）→ 必须抽出 3 条明细，且合计 = 小计
// 跑法：cd /opt/data/cad_work/nocodecsv_workspace && node scripts/test_invoice_parse.ts
import fs from "node:fs";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import { toLines, parseInvoice } from "../src/lib/invoice-parse.ts";

const FIXTURE = process.argv[2] ?? "/opt/data/cad_work/_tmp_pdf/_test_invoice.pdf";

const EXPECT_FIELDS: Record<string, string> = {
  vendor: "Northwind Industrial Supplies Ltd",
  invoice_date: "2026-11-28",
  due_date: "2026-12-28",
  currency: "USD",
  subtotal: "2,698.00",
  tax: "350.74",
  total: "3,048.74",
};

const EXPECT_ITEMS = [
  { desc: /aluminium ceiling panel/i, amount: "2,220.00" },
  { desc: /t-?bar/i, amount: "248.00" },
  { desc: /hanger/i, amount: "230.00" },
];

let fails = 0;
const ok = (cond: boolean, label: string, actual: unknown) => {
  if (!cond) fails++;
  console.log(`${cond ? "PASS" : "FAIL"}  ${label}  →  ${JSON.stringify(actual)}`);
};

const data = new Uint8Array(fs.readFileSync(FIXTURE));
const doc = await pdfjs.getDocument({ data, useSystemFonts: true }).promise;
const lines = [];
for (let p = 1; p <= Math.min(doc.numPages, 5); p++) {
  const page = await doc.getPage(p);
  const tc = await page.getTextContent();
  lines.push(...toLines(tc.items as any));
}

console.log(`页数 ${doc.numPages} · 合并后文本行 ${lines.length}`);
console.log("--- 行 ---");
lines.slice(0, 20).forEach((l) => console.log("   ", l.text));

const { fields, items } = parseInvoice(lines);
console.log("--- 字段 ---");
for (const [k, v] of Object.entries(EXPECT_FIELDS)) ok(fields[k] === v, k, fields[k]);
ok(/^(INV-)?2026-0417$/.test(fields.invoice_number), "invoice_number", fields.invoice_number);

console.log("--- 明细 ---");
console.log(JSON.stringify(items, null, 1));
ok(items.length === 3, "item count", items.length);
for (const e of EXPECT_ITEMS) {
  const hit = items.find((i) => e.desc.test(i.description) && i.amount === e.amount);
  ok(Boolean(hit), `item ${e.desc.source} = ${e.amount}`, hit ?? items.map((i) => `${i.description}|${i.amount}`));
}
const sum = items.reduce((a, i) => a + Number(i.amount.replace(/,/g, "")), 0);
ok(Math.abs(sum - 2698) < 0.02, "sum of items = subtotal", sum.toFixed(2));

console.log(fails === 0 ? "\n✅ ALL PASS" : `\n❌ ${fails} FAILED`);
process.exit(fails === 0 ? 0 : 1);
