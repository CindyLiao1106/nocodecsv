"use client";

import { useCallback, useMemo, useState } from "react";
import Papa from "papaparse";
import { Upload, AlertCircle, CheckCircle2, Download, RefreshCw, FileSpreadsheet } from "lucide-react";
import { Button } from "@/components/ui/button";

const LARGE_FILE_BYTES = 20 * 1024 * 1024; // 20MB 以上只提示,不阻断
const EXCEL_MAX_ROWS = 1048575; // xlsx 单表上限 1,048,576 行(含表头)
const PREVIEW_ROWS = 8;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function looksNumeric(v: string): boolean {
  // 只认真正的数字;前导零、+ 号、长数字串一律当文本(邮编/电话/订单号)
  if (v.trim() === "") return false;
  if (/^0\d/.test(v.trim())) return false;
  if (/^\+/.test(v.trim())) return false;
  return /^-?\d+(\.\d+)?$/.test(v.trim()) && v.trim().length <= 12;
}

type Result = { rows: number; cols: number; filename: string; url: string };

export function CsvToExcelTool() {
  const [rawFile, setRawFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);
  const [dragging, setDragging] = useState(false);

  const [delimiter, setDelimiter] = useState<string>("");
  const [sheetName, setSheetName] = useState("Sheet1");
  const [firstRowIsHeader, setFirstRowIsHeader] = useState(true);
  const [numbersAsNumbers, setNumbersAsNumbers] = useState(true);

  const [previewRows, setPreviewRows] = useState<string[][]>([]);
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const isLargeFile = fileSize > LARGE_FILE_BYTES;

  const handleFile = useCallback((file: File) => {
    setError("");
    setResult(null);
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (!ext || !["csv", "tsv", "txt"].includes(ext)) {
      setError("Please upload a .csv, .tsv or .txt file. (An .xlsx file is already an Excel file.)");
      return;
    }
    setRawFile(file);
    setFileName(file.name);
    setFileSize(file.size);

    Papa.parse<string[]>(file, {
      delimiter: "", // 自动识别(含欧洲分号 CSV)
      preview: PREVIEW_ROWS + 1,
      skipEmptyLines: "greedy",
      complete: (results) => {
        setDelimiter(results.meta.delimiter || ",");
        setPreviewRows(results.data.slice(0, PREVIEW_ROWS));
      },
      error: () => setError("Could not read this file. It may not be plain-text CSV — check the encoding."),
    });
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const f = e.dataTransfer.files?.[0];
      if (f) handleFile(f);
    },
    [handleFile]
  );

  const previewTable = useMemo(() => {
    if (previewRows.length === 0) return null;
    const width = Math.max(...previewRows.map((r) => r.length));
    return previewRows.map((r) => [...r, ...Array(width - r.length).fill("")]);
  }, [previewRows]);

  const handleConvert = useCallback(async () => {
    if (!rawFile) return;
    setProcessing(true);
    setError("");
    setResult(null);

    const rows: string[][] = [];
    Papa.parse<string[]>(rawFile, {
      delimiter: delimiter || "",
      skipEmptyLines: "greedy",
      worker: rawFile.size > 2 * 1024 * 1024,
      chunk: (results) => rows.push(...results.data),
      complete: async () => {
        try {
          if (rows.length > EXCEL_MAX_ROWS) {
            setError(
              `This file has ${rows.length.toLocaleString()} rows — beyond Excel's 1,048,576-row limit. Split it first with our CSV splitter.`
            );
            setProcessing(false);
            return;
          }
          const XLSX = await import("xlsx");
          const data = numbersAsNumbers
            ? rows.map((r) => r.map((c) => (looksNumeric(c) ? Number(c) : c)))
            : rows;

          const ws = XLSX.utils.aoa_to_sheet(data, { cellDates: false });
          const width = Math.max(...rows.map((r) => r.length), 1);
          ws["!cols"] = Array.from({ length: width }, (_, i) => {
            const longest = Math.max(
              ...rows.slice(0, 500).map((r) => (r[i] ? String(r[i]).length : 0)),
              6
            );
            return { wch: Math.min(Math.max(longest + 2, 8), 48) };
          });
          const wb = XLSX.utils.book_new();
          const safeName = (sheetName || "Sheet1").replace(/[\\/?*[\]:]/g, "").slice(0, 31) || "Sheet1";
          XLSX.utils.book_append_sheet(wb, ws, safeName);

          const base = fileName.replace(/\.(csv|tsv|txt)$/i, "");
          const outName = `${base}.xlsx`;
          const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
          const blob = new Blob([wbout], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          });
          const url = URL.createObjectURL(blob);

          const a = document.createElement("a");
          a.href = url;
          a.download = outName;
          document.body.appendChild(a);
          a.click();
          a.remove();

          setResult({ rows: rows.length, cols: width, filename: outName, url });
        } catch (e) {
          setError(
            "Conversion failed in the browser. If the file is very large, split it first — or check that it is valid CSV."
          );
        } finally {
          setProcessing(false);
        }
      },
      error: () => {
        setError("Could not parse this file. Check the encoding (UTF-8, GBK, Windows-1252) and try again.");
        setProcessing(false);
      },
    });
  }, [rawFile, delimiter, numbersAsNumbers, sheetName, firstRowIsHeader, fileName]);

  const reset = () => {
    setRawFile(null);
    setFileName("");
    setFileSize(0);
    setPreviewRows([]);
    setResult(null);
    setError("");
    setDelimiter("");
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-6 shadow-sm">
      {!rawFile && (
        <label
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-12 text-center transition ${
            dragging ? "border-blue-500 bg-blue-50" : "border-zinc-300 hover:border-blue-400 hover:bg-zinc-50"
          }`}
        >
          <Upload className="mb-3 h-8 w-8 text-zinc-400" />
          <span className="text-base font-medium text-zinc-800">Drop a CSV file here, or click to choose</span>
          <span className="mt-1 text-sm text-zinc-500">.csv · .tsv · .txt — processed in your browser, never uploaded</span>
          <input
            type="file"
            accept=".csv,.tsv,.txt,text/csv"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
        </label>
      )}

      {rawFile && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-zinc-50 px-4 py-3">
            <div className="flex items-center gap-2 text-sm">
              <FileSpreadsheet className="h-4 w-4 text-blue-600" />
              <span className="font-medium text-zinc-800">{fileName}</span>
              <span className="text-zinc-500">· {formatBytes(fileSize)}</span>
            </div>
            <button onClick={reset} className="flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-800">
              <RefreshCw className="h-3.5 w-3.5" /> Choose another file
            </button>
          </div>

          {isLargeFile && (
            <p className="flex items-start gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              Large file ({formatBytes(fileSize)}). Conversion happens on your device and may take a while — keep this tab open.
            </p>
          )}

          {previewTable && (
            <div>
              <p className="mb-2 text-sm font-medium text-zinc-700">
                Preview — first {Math.min(PREVIEW_ROWS, previewTable.length)} rows (delimiter detected:{" "}
                <code className="rounded bg-zinc-100 px-1">{delimiter === "\t" ? "Tab" : delimiter === ";" ? ";" : delimiter === "," ? "," : delimiter}</code>)
              </p>
              <div className="overflow-x-auto rounded-lg border border-zinc-200">
                <table className="min-w-full text-xs">
                  <tbody>
                    {previewTable.map((row, i) => (
                      <tr key={i} className={i === 0 && firstRowIsHeader ? "bg-zinc-50 font-medium" : ""}>
                        {row.map((cell, j) => (
                          <td key={j} className="whitespace-nowrap border-b border-zinc-100 px-2 py-1.5 text-zinc-700">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm">
              <span className="mb-1 block font-medium text-zinc-700">Sheet name</span>
              <input
                value={sheetName}
                onChange={(e) => setSheetName(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                placeholder="Sheet1"
              />
            </label>
            <label className="text-sm">
              <span className="mb-1 block font-medium text-zinc-700">Delimiter</span>
              <select
                value={delimiter}
                onChange={(e) => setDelimiter(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              >
                <option value=",">Comma ( , )</option>
                <option value=";">Semicolon ( ; )</option>
                <option value={"\t"}>Tab</option>
                <option value="|">Pipe ( | )</option>
              </select>
            </label>
          </div>

          <div className="space-y-2 text-sm">
            <label className="flex items-center gap-2 text-zinc-700">
              <input type="checkbox" checked={firstRowIsHeader} onChange={(e) => setFirstRowIsHeader(e.target.checked)} />
              First row is a header row
            </label>
            <label className="flex items-center gap-2 text-zinc-700">
              <input type="checkbox" checked={numbersAsNumbers} onChange={(e) => setNumbersAsNumbers(e.target.checked)} />
              Convert plain numbers to numeric cells (leading zeros are always kept as text)
            </label>
          </div>

          {error && (
            <p className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </p>
          )}

          {result && (
            <div className="rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="flex items-center gap-2 text-sm font-medium text-green-800">
                <CheckCircle2 className="h-4 w-4" /> Converted: {result.rows.toLocaleString()} rows × {result.cols} columns
              </p>
              <a
                href={result.url}
                download={result.filename}
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-green-900 underline"
              >
                <Download className="h-4 w-4" /> {result.filename}
              </a>
            </div>
          )}

          <Button onClick={handleConvert} disabled={processing} className="w-full sm:w-auto">
            {processing ? "Converting…" : "Convert to Excel (.xlsx)"}
          </Button>
        </div>
      )}
    </div>
  );
}
