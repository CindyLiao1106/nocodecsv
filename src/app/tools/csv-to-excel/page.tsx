import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Zap } from "lucide-react";
import { CsvToExcelTool } from "./csv-to-excel-tool";
import { WebMcpForm } from "@/components/tools/webmcp-form";

const TITLE = "CSV to Excel Converter — Free, In-Browser (.xlsx)";
const DESC =
  "Convert CSV to Excel (.xlsx) in your browser: no upload, no signup. Handles semicolon CSVs, keeps leading zeros, sets column widths, downloads instantly.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "csv to excel",
    "csv to excel converter",
    "convert csv to xlsx",
    "convert csv to xls",
    "csv to xlsx converter",
    "convert csv file to excel online",
    "csv to excel free",
    "change csv to excel without excel",
  ],
  alternates: { canonical: "https://nocodecsv.com/tools/csv-to-excel" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: TITLE,
    description: "Convert CSV to .xlsx in your browser. Nothing is uploaded.",
    type: "website",
    url: "https://nocodecsv.com/tools/csv-to-excel",
    siteName: "NoCodeCSV",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: "Convert CSV to .xlsx in your browser — no upload." },
};

const faqs = [
  {
    q: "How do I convert a CSV file to Excel?",
    a: "Drop the file into the converter above. It reads the CSV in your browser, builds a real .xlsx workbook, and downloads it. Nothing is uploaded to a server, so it works for files with client names, prices or IDs that you would rather not send anywhere.",
  },
  {
    q: "Will the leading zeros in my ZIP codes survive?",
    a: "Yes — that is the single most common way a CSV gets ruined by Excel. Values that start with 0, with a plus sign, or that are longer than 12 digits are written as text cells, not numbers, so 00123 stays 00123. Excel may show a small green warning triangle; it is only telling you the value is stored as text, which is what you want here.",
  },
  {
    q: "My CSV uses semicolons. Does that work?",
    a: "It does. Excel in most of Europe and South America writes CSV with semicolons and a comma as the decimal mark. The converter auto-detects the separator and you can override it before converting, so 3,50 does not become three thousand five hundred.",
  },
  {
    q: "What is the difference between .csv and .xlsx?",
    a: "CSV is plain text: one table, no formatting, no types, universally readable, tiny. XLSX is a zip of XML: multiple sheets, column widths, formats, formulas, dates as real dates. Convert when you need to hand the file to someone who will filter, format or pivot it — keep CSV when the file is going into a database, a script, or an import.",
  },
  {
    q: "Is there a row limit?",
    a: "Excel caps a sheet at 1,048,576 rows. If your CSV is larger the converter tells you before writing, and you can split the file first with our CSV splitter. Very large files also depend on your device memory, because the conversion runs locally.",
  },
  {
    q: "Does the encoding matter?",
    a: "It does for accents and non-Latin scripts. If a CSV exported from an older system shows garbled characters, the file is probably Windows-1252 or GBK rather than UTF-8 — open it in the cleaner first, convert to UTF-8, then convert to Excel.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "CSV to Excel Converter",
      url: "https://nocodecsv.com/tools/csv-to-excel",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any (browser)",
      description: DESC,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "Converts CSV, TSV and delimited text to .xlsx",
        "Runs entirely in the browser — no upload",
        "Keeps leading zeros as text",
        "Auto-detects comma, semicolon, tab and pipe delimiters",
        "Sets readable column widths",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://nocodecsv.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "CSV to Excel Converter",
          item: "https://nocodecsv.com/tools/csv-to-excel",
        },
      ],
    },
  ],
};

export default function CsvToExcelPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-white pt-10 sm:pt-14 pb-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center mb-6">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 leading-tight">
              CSV to Excel Converter
            </h1>
        <nav aria-label="Tools" className="not-prose mb-6 text-sm">
          <Link href="/tools" className="text-blue-600 hover:underline">← All CSV and spreadsheet tools</Link>
        </nav>
        
            <p className="mt-3 text-lg text-zinc-500 max-w-2xl mx-auto">
              Turn a CSV into a real .xlsx workbook — right in your browser. No upload, no account, and your leading
              zeros stay where they are.
            </p>
            <div className="mt-4 flex items-center justify-center gap-4 text-sm text-zinc-500">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-blue-600" /> No upload
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-blue-600" /> Runs in your browser
              </span>
            </div>
          </div>

          <WebMcpForm
            toolname="convertCsvToExcel"
            tooldescription="Converts a CSV, TSV or other delimited text file into a real Excel .xlsx workbook in the browser. Use this when a user has a CSV and needs to open, filter or format it in Excel, or when a CSV opens as a single column because of a comma/semicolon mismatch."
          >
                    <p className="not-prose mb-4 rounded-lg bg-zinc-50 p-3 text-sm text-zinc-700">
          Converting an <strong>invoice</strong>? The <Link href="/tools/invoice-scanner">invoice scanner</Link> turns a
          PDF invoice into the CSV this page expects — then come back here to get the .xlsx.
        </p>

<CsvToExcelTool />
          </WebMcpForm>
        </div>
      </section>

      <section className="py-16 bg-zinc-50 border-t border-zinc-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2>Why CSV-to-Excel usually breaks your data (and how this tool doesn&rsquo;t)</h2>
        <p>
          Three things go wrong in almost every CSV-to-Excel conversion, and none of them are visible until someone
          opens the file and finds the numbers wrong.
        </p>
        <ul>
          <li>
            <strong>Leading zeros disappear.</strong> A product code like <code>007431</code> becomes <code>7431</code>
            because the destination column is typed as a number. This tool writes every column as text unless you
            choose otherwise, so <code>007431</code> stays <code>007431</code>.
          </li>
          <li>
            <strong>Dates get re-interpreted.</strong> <code>03/04/2026</code> is March 4th in the US and April 3rd in
            most of Europe. If the source column is ambiguous, the converter leaves it as the literal text it found
            instead of guessing a locale and silently changing your data.
          </li>
          <li>
            <strong>Semicolon CSVs land in one column.</strong> Files exported from Excel in European locales use
            <code>;</code> as the delimiter. The delimiter is detected from the file itself, so those files split into
            proper columns instead of one long string.
          </li>
        </ul>
        <p>
          The conversion runs in your browser: the file is read locally, written to a real <code>.xlsx</code> workbook
          on your device, and never uploaded. That matters if the CSV contains customer names, payroll figures or
          anything else you would not paste into a random online converter.
        </p>

          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Why converting in the browser matters</h2>
          <p className="text-zinc-600 mb-8 max-w-2xl">
            Most “CSV to Excel” sites upload your file to their server, convert it, and hand back a link. That is fine
            for a public spreadsheet and wrong for a customer list, a payroll export or anything with an ID column.
            This converter does the whole job on your device: the file is read by your browser, the workbook is built
            by your browser, and the download is created from local memory. Nothing is transmitted.
          </p>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <h3 className="font-semibold mb-2">1. This tool</h3>
              <p className="text-sm text-zinc-500">
                Drop the file, check the preview, convert. Works on a phone, keeps text columns as text, sets column
                widths so the sheet is readable the moment it opens.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <h3 className="font-semibold mb-2">2. Excel itself</h3>
              <p className="text-sm text-zinc-500">
                <strong>Data &gt; From Text/CSV</strong>, pick the delimiter in the preview, then Load. Works well —
                but it is slow for repeat files and Excel is not always installed on the machine you are on. See{" "}
                <Link href="/blog/convert-csv-to-excel-without-excel" className="text-blue-600 underline">
                  converting without Excel
                </Link>
                .
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <h3 className="font-semibold mb-2">3. Python</h3>
              <p className="text-sm text-zinc-500">For repeatable pipelines:</p>
              <pre className="mt-2 rounded-lg bg-zinc-100 p-2 text-xs overflow-x-auto">
                {`df = pd.read_csv("in.csv")\ndf.to_excel("out.xlsx", index=False)`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-zinc-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Convert CSV to XLSX — what actually changes</h2>
          <p className="text-zinc-600 mb-4 max-w-2xl">
            XLSX is the format Excel has used since 2007; XLS is the older binary one. When you convert
            CSV to XLSX you are not renaming a file — you are moving from plain text into a zip of XML
            parts that can carry column widths, real dates, number formats, multiple sheets and formulas.
            That is the whole reason a spreadsheet handed to a colleague opens as a table rather than a
            single column of commas.
          </p>
          <p className="text-zinc-600 mb-4 max-w-2xl">
            The reverse path matters too: if you later need to send the data to a database, a script or
            an import wizard, convert it back to CSV and keep the spreadsheet as the human copy. XLSX is
            for people, CSV is for machines — most teams end up keeping both.
          </p>
          <p className="text-zinc-600 max-w-2xl">
            Anything that converts CSV to XLSX has to make a call about cell types, because CSV carries
            none. This converter keeps identifiers as text (leading zeros, plus signs, long digit
            strings) and turns plain numbers into numeric cells, so sums and sorting work in Excel —
            and it never invents a date format from an ambiguous string like{" "}
            <code className="rounded bg-zinc-100 px-1">03/04/2026</code>.
          </p>
        </div>
      </section>

      <section className="py-16 bg-zinc-50 border-t border-zinc-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Four things that go wrong (and how this tool handles them)</h2>
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-zinc-900">Leading zeros disappear</h3>
              <p className="text-sm text-zinc-600 mt-1">
                ZIP codes, phone numbers, SKUs and invoice numbers are not numbers — they are identifiers that happen
                to contain digits. Excel turns <code className="rounded bg-zinc-100 px-1">00123</code> into{" "}
                <code className="rounded bg-zinc-100 px-1">123</code> unless told otherwise. Here, anything starting
                with a zero, with a plus sign, or longer than 12 digits is written as text.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-zinc-900">Everything lands in one column</h3>
              <p className="text-sm text-zinc-600 mt-1">
                That is a delimiter mismatch: the file uses semicolons or tabs and Excel expected commas. The
                converter detects the real separator and shows you a preview before writing, so you see the columns
                line up first. Need to change the separator itself?{" "}
                <Link href="/tools/csv-delimiter-converter" className="text-blue-600 underline">
                  That is a different tool
                </Link>
                .
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-zinc-900">Dates arrive as text or as the wrong date</h3>
              <p className="text-sm text-zinc-600 mt-1">
                CSV carries no types, so <code className="rounded bg-zinc-100 px-1">03/04/2026</code> is ambiguous —
                4 March in the UK, 3 April in the US. This converter does not guess: dates stay as the text you
                exported and you format them in Excel once, with a known locale. Guessing is how a report silently
                shifts by a month.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-zinc-900">The file is bigger than Excel allows</h3>
              <p className="text-sm text-zinc-600 mt-1">
                One sheet holds 1,048,576 rows. Past that, Excel cannot open the result at all — so the converter
                tells you before it writes anything. Split the file with the{" "}
                <Link href="/tools/csv-splitter" className="text-blue-600 underline">
                  CSV splitter
                </Link>{" "}
                or analyse the whole thing directly in the{" "}
                <Link href="/tools/excel-data-analysis" className="text-blue-600 underline">
                  data analysis tool
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-zinc-50 border-t border-zinc-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">CSV or XLSX — which should you keep?</h2>
          <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="min-w-full text-sm">
              <thead className="bg-zinc-50 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold">Use the format when…</th>
                  <th className="px-4 py-3 font-semibold">CSV</th>
                  <th className="px-4 py-3 font-semibold">XLSX</th>
                </tr>
              </thead>
              <tbody className="text-zinc-600">
                <tr className="border-t border-zinc-100">
                  <td className="px-4 py-3">Feeding a database, script or import</td>
                  <td className="px-4 py-3 font-medium text-green-700">Best</td>
                  <td className="px-4 py-3">Overkill</td>
                </tr>
                <tr className="border-t border-zinc-100">
                  <td className="px-4 py-3">A colleague will filter, pivot or format it</td>
                  <td className="px-4 py-3">Painful</td>
                  <td className="px-4 py-3 font-medium text-green-700">Best</td>
                </tr>
                <tr className="border-t border-zinc-100">
                  <td className="px-4 py-3">Several sheets, formulas, real dates</td>
                  <td className="px-4 py-3">Not possible</td>
                  <td className="px-4 py-3 font-medium text-green-700">Required</td>
                </tr>
                <tr className="border-t border-zinc-100">
                  <td className="px-4 py-3">Very large exports</td>
                  <td className="px-4 py-3 font-medium text-green-700">Best</td>
                  <td className="px-4 py-3">1M-row cap</td>
                </tr>
                <tr className="border-t border-zinc-100">
                  <td className="px-4 py-3">Sending to someone whose locale you do not know</td>
                  <td className="px-4 py-3">Ambiguous</td>
                  <td className="px-4 py-3 font-medium text-green-700">Safer</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-zinc-500">
            Most workflows use both: keep the CSV as the source of truth and convert a copy for whoever needs to look
            at it. That way the machine-readable file never picks up formatting.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-zinc-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Questions people ask before converting</h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-zinc-900">{f.q}</h3>
                <p className="mt-1.5 text-sm text-zinc-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-zinc-50 border-t border-zinc-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-xl font-bold mb-4">Related tools and guides</h2>
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            <li>
              <Link href="/tools/csv-cleaner" className="text-blue-600 underline">
                Clean a messy CSV first
              </Link>{" "}
              — trim spaces, drop empty rows
            </li>
            <li>
              <Link href="/tools/csv-delimiter-converter" className="text-blue-600 underline">
                Change the delimiter
              </Link>{" "}
              — comma, semicolon, tab
            </li>
            <li>
              <Link href="/tools/csv-splitter" className="text-blue-600 underline">
                Split a large CSV
              </Link>{" "}
              — stay under Excel&apos;s row cap
            </li>
            <li>
              <Link href="/tools/excel-data-analysis" className="text-blue-600 underline">
                Analyse the data
              </Link>{" "}
              — no pivot tables needed
            </li>
            <li>
              <Link href="/blog/csv-vs-excel" className="text-blue-600 underline">
                CSV vs Excel in detail
              </Link>{" "}
              — when each one wins
            </li>
            <li>
              <Link href="/blog/fix-garbled-csv-in-excel" className="text-blue-600 underline">
                Fix garbled characters
              </Link>{" "}
              — encoding that survives Excel
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
