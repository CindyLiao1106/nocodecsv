"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Table = {
  headers: string[];
  rows: Record<string, string | number>[];
  sheetNames?: string[];
  rawSheets?: Record<string, (string | number)[][]>;
};

const PALETTE = ["#1d4ed8", "#b45309", "#0f766e", "#7c3aed", "#be123c", "#0369a1"];

function toNumber(v: unknown): number | null {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v !== "string") return null;
  const cleaned = v.replace(/[$€£¥,\s]/g, "").replace(/%$/, "");
  if (cleaned === "" || cleaned === "-" || cleaned === "—") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function rowsFromMatrix(matrix: (string | number)[][]): Table {
  const clean = matrix.filter((r) => r.some((c) => String(c ?? "").trim() !== ""));
  if (clean.length < 2) return { headers: [], rows: [] };
  const headers = clean[0].map((h, i) => String(h ?? `Column ${i + 1}`).trim() || `Column ${i + 1}`);
  const rows = clean.slice(1).map((r) => {
    const o: Record<string, string | number> = {};
    headers.forEach((h, i) => {
      o[h] = (r[i] ?? "") as string | number;
    });
    return o;
  });
  return { headers, rows };
}

function sniffDelimiter(text: string): string {
  const firstLines = text.split(/\r?\n/).slice(0, 5).join("\n");
  const counts: Record<string, number> = {
    ",": (firstLines.match(/,/g) || []).length,
    ";": (firstLines.match(/;/g) || []).length,
    "\t": (firstLines.match(/\t/g) || []).length,
  };
  const best = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  return best && best[1] > 0 ? best[0] : ",";
}

export default function ChartMaker() {
  const [table, setTable] = useState<Table | null>(null);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [xKey, setXKey] = useState("");
  const [yKeys, setYKeys] = useState<string[]>([]);
  const [chartType, setChartType] = useState<"bar" | "line" | "pie" | "donut">("bar");
  const [scale, setScale] = useState<1 | 2>(2);
  const [dragging, setDragging] = useState(false);
  const [pasteOpen, setPasteOpen] = useState(false);
  const [pasteText, setPasteText] = useState("");
  const [activeSheet, setActiveSheet] = useState("");
  const [exported, setExported] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const numericColumns = useMemo(() => {
    if (!table) return [];
    return table.headers.filter((h) => {
      const sample = table.rows.slice(0, 60).map((r) => r[h]);
      const nums = sample.filter((v) => toNumber(v) !== null).length;
      return sample.length > 0 && nums / sample.length >= 0.6;
    });
  }, [table]);

  const applyTable = useCallback((t: Table, name: string) => {
    if (!t.headers.length) {
      setError("That file has no readable header row. Keep one header row at the top, then data below it.");
      return;
    }
    setTable(t);
    setFileName(name);
    setError("");
    const numeric = t.headers.filter((h) => {
      const sample = t.rows.slice(0, 60).map((r) => r[h]);
      const nums = sample.filter((v) => toNumber(v) !== null).length;
      return sample.length > 0 && nums / sample.length >= 0.6;
    });
    const labelCol = t.headers.find((h) => !numeric.includes(h)) || t.headers[0];
    setXKey(labelCol);
    setYKeys(numeric.slice(0, 1));
  }, []);

  const loadSheet = useCallback(
    (book: Record<string, (string | number)[][]>, name: string) => {
      const first = Object.keys(book)[0];
      const t = rowsFromMatrix(book[first]);
      t.sheetNames = Object.keys(book);
      t.rawSheets = book;
      setActiveSheet(first);
      applyTable(t, name);
    },
    [applyTable]
  );

  const handleFile = useCallback(
    (file: File) => {
      setError("");
      const isExcel = /\.(xlsx|xls|csv)$/i.test(file.name);
      if (!isExcel && !/\.(tsv|txt)$/i.test(file.name)) {
        setError("Use a CSV, .xlsx or .xls file, or paste your data instead.");
        return;
      }
      if (/\.(xlsx|xls)$/i.test(file.name)) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const wb = XLSX.read(e.target?.result, { type: "array" });
            const book: Record<string, (string | number)[][]> = {};
            wb.SheetNames.forEach((sn) => {
              book[sn] = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: true, defval: "" }) as (string | number)[][];
            });
            loadSheet(book, file.name);
          } catch {
            setError("Could not read that workbook. Try exporting the sheet as CSV first.");
          }
        };
        reader.readAsArrayBuffer(file);
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = String(e.target?.result || "");
        parseDelimited(text, file.name);
      };
      reader.readAsText(file);
    },
    [loadSheet]
  );

  const parseDelimited = (text: string, name: string) => {
    const res = Papa.parse<string[]>(text.trim(), {
      delimiter: sniffDelimiter(text),
      skipEmptyLines: true,
    });
    const matrix = (res.data as unknown as (string | number)[][]).filter((r) => Array.isArray(r));
    const t = rowsFromMatrix(matrix);
    applyTable(t, name || "Pasted data");
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  };

  const chartData = useMemo(() => {
    if (!table || !xKey || yKeys.length === 0) return [];
    let rows = table.rows
      .map((r) => {
        const o: Record<string, string | number> = { __label: String(r[xKey] ?? "") };
        yKeys.forEach((k) => {
          o[k] = toNumber(r[k]) ?? 0;
        });
        return o;
      })
      .filter((r) => r.__label !== "");

    // 行太多时等距抽样,图才不会糊成一团(页面文案承诺过这点)
    if (rows.length > 2000) {
      const step = Math.ceil(rows.length / 2000);
      rows = rows.filter((_, i) => i % step === 0);
    }
    // 类目太多时合并成 Other(页面文案承诺过这点)
    if (rows.length > 40) {
      const sorted = [...rows].sort(
        (a, b) => Math.abs(Number(b[yKeys[0]])) - Math.abs(Number(a[yKeys[0]]))
      );
      const keep = sorted.slice(0, 29);
      const rest = sorted.slice(29);
      const other: Record<string, string | number> = { __label: "Other" };
      yKeys.forEach((k) => {
        other[k] = rest.reduce((s, r) => s + (Number(r[k]) || 0), 0);
      });
      rows = [...keep, other].sort(
        (a, b) => Math.abs(Number(b[yKeys[0]])) - Math.abs(Number(a[yKeys[0]]))
      );
    }
    return rows;
  }, [table, xKey, yKeys]);

  const pieRows = useMemo(() => {
    // 饼图只保留正值(文案里写了饼图不能表达负数/零)
    return chartData.filter((r) => Number(r[yKeys[0]]) > 0);
  }, [chartData, yKeys]);

  const pieWarn =
    chartType === "pie" || chartType === "donut"
      ? chartData.length - pieRows.length
      : 0;

  // 直接画到 canvas 再导出 —— 不依赖把 recharts 的 SVG 转成位图(那条路在
  // 带外部字体/CSP 的页面里经常静默失败),图里的每个像素都由这里决定。
  const exportPng = () => {
    if (!chartData.length || yKeys.length === 0) return;
    const W = 760, H = 420;
    const cv = document.createElement("canvas");
    cv.width = W * scale;
    cv.height = H * scale;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    ctx.scale(scale, scale);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    const padL = 64, padR = 24, padT = 24, padB = 64;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const font = (px: number, weight = "400") => `${weight} ${px}px -apple-system, system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;

    ctx.font = font(10);
    ctx.fillStyle = "#52525b";
    ctx.textAlign = "center";

    if (chartType === "pie" || chartType === "donut") {
      const rows = pieRows;
      const total = rows.reduce((s, r) => s + Number(r[yKeys[0]]), 0) || 1;
      const cx = W / 2, cy = H / 2 - 8, R = Math.min(W, H) / 2 - 56;
      const inner = chartType === "donut" ? R * 0.55 : 0;
      let a0 = -Math.PI / 2;
      rows.forEach((r, i) => {
        const frac = Number(r[yKeys[0]]) / total;
        const a1 = a0 + frac * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a0) * inner, cy + Math.sin(a0) * inner);
        ctx.arc(cx, cy, R, a0, a1);
        if (inner) ctx.arc(cx, cy, inner, a1, a0, true);
        else ctx.lineTo(cx, cy);
        ctx.closePath();
        ctx.fillStyle = PALETTE[i % PALETTE.length];
        ctx.fill();
        if (frac > 0.04) {
          const mid = (a0 + a1) / 2;
          const lx = cx + Math.cos(mid) * (inner ? (R + inner) / 2 : R * 0.67);
          const ly = cy + Math.sin(mid) * (inner ? (R + inner) / 2 : R * 0.67);
          ctx.fillStyle = "#ffffff";
          ctx.font = font(11, "600");
          ctx.textAlign = "center";
          ctx.fillText(`${Math.round(frac * 100)}%`, lx, ly + 4);
        }
        a0 = a1;
      });
      // 图例
      ctx.textAlign = "left";
      ctx.font = font(11);
      const legendY = H - 26;
      let lx2 = padL;
      rows.slice(0, 6).forEach((r, i) => {
        ctx.fillStyle = PALETTE[i % PALETTE.length];
        ctx.fillRect(lx2, legendY - 8, 9, 9);
        ctx.fillStyle = "#3f3f46";
        const label = String(r.__label).slice(0, 16);
        ctx.fillText(label, lx2 + 13, legendY);
        lx2 += ctx.measureText(label).width + 34;
      });
    } else {
      const values = chartData.flatMap((r) => yKeys.map((k) => Number(r[k]) || 0));
      const maxV = Math.max(...values, 0);
      const minV = Math.min(...values, 0);
      const span = maxV - minV || 1;
      const yOf = (v: number) => padT + plotH - ((v - minV) / span) * plotH;
      const xOf = (i: number) =>
        chartType === "bar"
          ? padL + (plotW / chartData.length) * (i + 0.5)
          : padL + (plotW / Math.max(chartData.length - 1, 1)) * i;

      // 网格 + y 轴刻度
      ctx.strokeStyle = "#e4e4e7";
      ctx.lineWidth = 1;
      for (let t = 0; t <= 4; t++) {
        const v = minV + (span / 4) * t;
        const y = yOf(v);
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(padL + plotW, y);
        ctx.stroke();
        ctx.fillStyle = "#71717a";
        ctx.font = font(10);
        ctx.textAlign = "right";
        const label =
          Math.abs(v) >= 100000 ? `${Math.round(v / 1000)}k` : Math.round(v).toLocaleString("en-US");
        ctx.fillText(label, padL - 8, y + 3);
      }

      if (chartType === "bar") {
        const groupW = plotW / chartData.length;
        const barW = Math.max(2, (groupW * 0.7) / yKeys.length);
        chartData.forEach((r, i) => {
          yKeys.forEach((k, si) => {
            const v = Number(r[k]) || 0;
            const x = padL + groupW * i + groupW * 0.15 + si * barW;
            const y = yOf(Math.max(v, 0));
            const h = Math.abs(yOf(v) - yOf(0));
            ctx.fillStyle = PALETTE[si % PALETTE.length];
            ctx.fillRect(x, y, barW - 1, Math.max(h, 1));
          });
        });
      } else {
        yKeys.forEach((k, si) => {
          ctx.strokeStyle = PALETTE[si % PALETTE.length];
          ctx.lineWidth = 2;
          ctx.beginPath();
          chartData.forEach((r, i) => {
            const x = xOf(i), y = yOf(Number(r[k]) || 0);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          });
          ctx.stroke();
          ctx.fillStyle = PALETTE[si % PALETTE.length];
          chartData.forEach((r, i) => {
            ctx.beginPath();
            ctx.arc(xOf(i), yOf(Number(r[k]) || 0), 2.5, 0, Math.PI * 2);
            ctx.fill();
          });
        });
      }

      // x 轴标签
      ctx.fillStyle = "#52525b";
      ctx.font = font(10);
      const step = Math.ceil(chartData.length / 12);
      chartData.forEach((r, i) => {
        if (i % step !== 0) return;
        const label = String(r.__label).slice(0, 14);
        const x = xOf(i);
        ctx.save();
        ctx.translate(x, padT + plotH + 14);
        if (chartData.length > 8) {
          ctx.rotate(-Math.PI / 7);
          ctx.textAlign = "right";
        } else {
          ctx.textAlign = "center";
        }
        ctx.fillText(label, 0, 0);
        ctx.restore();
      });

      // 多系列图例
      if (yKeys.length > 1) {
        ctx.textAlign = "left";
        ctx.font = font(11);
        let lx2 = padL;
        yKeys.forEach((k, i) => {
          ctx.fillStyle = PALETTE[i % PALETTE.length];
          ctx.fillRect(lx2, padT - 14, 9, 9);
          ctx.fillStyle = "#3f3f46";
          ctx.fillText(k.slice(0, 18), lx2 + 13, padT - 6);
          lx2 += ctx.measureText(k.slice(0, 18)).width + 34;
        });
      }
    }

    const url = cv.toDataURL("image/png");
    const a = document.createElement("a");
    a.download = `chart-${chartType}-${scale}x.png`;
    a.href = url;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 1000);
    setExported(true);
  };

  const stepBadge = (n: number, label: string, done: boolean) => (
    <div className="flex items-center gap-2 text-sm">
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
          done ? "border-blue-600 bg-blue-600 text-white" : "border-zinc-300 text-zinc-500"
        }`}
      >
        {n}
      </span>
      <span className={done ? "text-zinc-900" : "text-zinc-500"}>{label}</span>
    </div>
  );

  return (
    <div className="not-prose my-8 rounded-xl border border-zinc-200 bg-white p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap gap-x-6 gap-y-2">
        {stepBadge(1, "Upload", !!table)}
        {stepBadge(2, "Pick columns", yKeys.length > 0)}
        {stepBadge(3, "Export PNG", exported)}
      </div>

      {!table && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`rounded-lg border-2 border-dashed p-8 text-center transition ${
            dragging ? "border-blue-500 bg-blue-50" : "border-zinc-300 bg-zinc-50"
          }`}
        >
          <p className="text-base font-medium text-zinc-900">Drop your CSV or Excel file here</p>
          <p className="mt-1 text-sm text-zinc-500">.csv, .xlsx or .xls — nothing is uploaded, it stays in this tab</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => inputRef.current?.click()}
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Choose file
            </button>
            <button
              onClick={() => setPasteOpen((v) => !v)}
              className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-white"
            >
              Paste data
            </button>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,.tsv,.txt,.xlsx,.xls"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
          {pasteOpen && (
            <div className="mt-4 text-left">
              <textarea
                value={pasteText}
                onChange={(e) => setPasteText(e.target.value)}
                placeholder={"Region,Revenue\nNorth,1200\nSouth,980"}
                className="h-28 w-full rounded-md border border-zinc-300 p-2 font-mono text-xs"
              />
              <button
                onClick={() => {
                  if (pasteText.trim()) parseDelimited(pasteText, "Pasted data");
                }}
                className="mt-2 rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white"
              >
                Use this data
              </button>
            </div>
          )}
        </div>
      )}

      {error && <p className="mt-3 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      {table && (
        <>
          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded bg-zinc-100 px-2 py-1 text-zinc-700">
              {fileName} · {table.rows.length.toLocaleString()} rows · {numericColumns.length} numeric columns
            </span>
            {table.sheetNames && table.sheetNames.length > 1 && (
              <select
                value={activeSheet}
                onChange={(e) => {
                  const sn = e.target.value;
                  setActiveSheet(sn);
                  const t = rowsFromMatrix(table.rawSheets![sn]);
                  t.sheetNames = table.sheetNames;
                  t.rawSheets = table.rawSheets;
                  applyTable(t, fileName);
                }}
                className="rounded border border-zinc-300 px-2 py-1"
              >
                {table.sheetNames.map((s) => (
                  <option key={s} value={s}>
                    Sheet: {s}
                  </option>
                ))}
              </select>
            )}
            <button
              onClick={() => {
                setTable(null);
                setFileName("");
                setYKeys([]);
                setXKey("");
              }}
              className="text-blue-600 underline"
            >
              Start over
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              <span className="mb-1 block font-medium text-zinc-700">Label column (X axis)</span>
              <select
                value={xKey}
                onChange={(e) => setXKey(e.target.value)}
                className="w-full rounded-md border border-zinc-300 px-2 py-2"
              >
                {table.headers.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </label>
            <div className="text-sm">
              <span className="mb-1 block font-medium text-zinc-700">
                Value columns (up to 4)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {numericColumns.length === 0 && (
                  <span className="text-zinc-500">
                    No numeric column found — check for stray spaces or units in the cells.
                  </span>
                )}
                {numericColumns.map((h) => {
                  const on = yKeys.includes(h);
                  return (
                    <button
                      key={h}
                      onClick={() =>
                        setYKeys((prev) =>
                          on ? prev.filter((k) => k !== h) : prev.length >= 4 ? prev : [...prev, h]
                        )
                      }
                      className={`rounded-full border px-3 py-1 ${
                        on
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-zinc-300 text-zinc-700 hover:bg-zinc-50"
                      }`}
                    >
                      {h}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {(["bar", "line", "pie", "donut"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setChartType(t)}
                className={`rounded-md border px-3 py-1.5 text-sm capitalize ${
                  chartType === t
                    ? "border-zinc-900 bg-zinc-900 text-white"
                    : "border-zinc-300 text-zinc-700 hover:bg-zinc-50"
                }`}
              >
                {t}
              </button>
            ))}
            <span className="mx-1 h-5 w-px bg-zinc-200" />
            <button
              onClick={() => setScale(1)}
              className={`rounded-md border px-3 py-1.5 text-sm ${
                scale === 1 ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 text-zinc-700"
              }`}
            >
              Screen 1×
            </button>
            <button
              onClick={() => setScale(2)}
              className={`rounded-md border px-3 py-1.5 text-sm ${
                scale === 2 ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 text-zinc-700"
              }`}
            >
              Print 2×
            </button>
            <button
              onClick={exportPng}
              data-testid="export-png"
              className="ml-auto rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Export PNG
            </button>
          </div>

          {pieWarn > 0 && (chartType === "pie" || chartType === "donut") && (
            <p className="mt-3 rounded-md bg-amber-50 p-3 text-sm text-amber-900">
              {pieWarn} row{pieWarn > 1 ? "s" : ""} with a zero or negative value{" "}
              {pieWarn > 1 ? "were" : "was"} left out — a pie chart cannot show them. Use a bar chart if that
              matters.
            </p>
          )}

          {yKeys.length === 0 ? (
            <p className="mt-6 text-sm text-zinc-500">Pick at least one value column to draw the chart.</p>
          ) : chartData.length === 0 ? (
            <p className="mt-6 text-sm text-zinc-500">
              No rows to plot. Check that the label column is not empty.
            </p>
          ) : (
            <div className="mt-6 overflow-x-auto" ref={chartRef}>
              <div style={{ width: 760, height: 420 }}>
                <ResponsiveContainer width="100%" height="100%">
                  {chartType === "bar" ? (
                    <BarChart data={chartData} margin={{ top: 8, right: 16, bottom: 8, left: 8 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                      <XAxis dataKey="__label" tick={{ fontSize: 11 }} interval={0} angle={chartData.length > 8 ? -35 : 0} textAnchor={chartData.length > 8 ? "end" : "middle"} height={chartData.length > 8 ? 70 : 30} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      {yKeys.length > 1 && <Legend />}
                      {yKeys.map((k, i) => (
                        <Bar key={k} dataKey={k} fill={PALETTE[i % PALETTE.length]} radius={[2, 2, 0, 0]} />
                      ))}
                    </BarChart>
                  ) : chartType === "line" ? (
                    <LineChart data={chartData} margin={{ top: 8, right: 16, bottom: 8, left: 8 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                      <XAxis dataKey="__label" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      {yKeys.length > 1 && <Legend />}
                      {yKeys.map((k, i) => (
                        <Line
                          key={k}
                          type="linear"
                          dataKey={k}
                          stroke={PALETTE[i % PALETTE.length]}
                          strokeWidth={2}
                          dot={{ r: 2.5 }}
                        />
                      ))}
                    </LineChart>
                  ) : (
                    <PieChart>
                      <Tooltip />
                      {yKeys.length > 1 && <Legend />}
                      <Pie
                        data={pieRows}
                        dataKey={yKeys[0]}
                        nameKey="__label"
                        outerRadius={chartType === "donut" ? 130 : 150}
                        innerRadius={chartType === "donut" ? 70 : 0}
                        label={(props: { name?: string | number }) => String(props.name ?? "")}
                      >
                        {pieRows.map((_, i) => (
                          <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>
          )}
          <p className="mt-3 text-xs text-zinc-500">
            Parsed in this tab. Nothing is uploaded, stored or shared — close the tab and the data is gone.
          </p>
        </>
      )}
    </div>
  );
}
