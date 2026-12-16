import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "Free CSV and Spreadsheet Tools — Convert, Clean, Analyse";
const DESC =
  "Eight browser-based tools for CSV and spreadsheet data: convert formats, split large files, remove duplicates, analyse and chart. Files never leave your device.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: ["free csv tools", "csv tools online", "csv converter tools", "spreadsheet tools free", "browser csv tools"],
  alternates: { canonical: "https://nocodecsv.com/tools" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: `${TITLE} | NoCodeCSV`,
    description: DESC,
    type: "website",
    url: "https://nocodecsv.com/tools",
    siteName: "NoCodeCSV",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://nocodecsv.com" },
    { "@type": "ListItem", position: 2, name: "Tools", item: "https://nocodecsv.com/tools" },
  ],
};

const GROUPS = [
  {
    name: "Convert a format",
    blurb: "The file works, the format is wrong. These read one shape and write another without touching the numbers.",
    tools: [
      {
        href: "/tools/csv-to-excel",
        name: "CSV to Excel",
        when: "A .csv opens with everything in one column, or your postcodes and order numbers lost their leading zeros.",
      },
      {
        href: "/tools/invoice-scanner",
        title: "Invoice Scanner",
        desc: "Turn a PDF invoice into CSV rows — vendor, dates, totals and line items. Parsed in your browser.",
      },
      {
        href: "/tools/json-csv-converter",
        name: "JSON ↔ CSV",
        when: "An API returned JSON and you need a spreadsheet, or a spreadsheet needs to become JSON for an import.",
      },
      {
        href: "/tools/csv-delimiter-converter",
        name: "Delimiter converter",
        when: "The file uses semicolons or tabs and your tool expects commas — the classic European export.",
      },
    ],
  },
  {
    name: "Clean up the data",
    blurb: "The format is fine, the contents are not. Duplicates, blank rows, stray whitespace.",
    tools: [
      {
        href: "/tools/csv-cleaner",
        name: "CSV cleaner",
        when: "Duplicate rows, trailing spaces, empty lines or mixed casing before an import.",
      },
      {
        href: "/tools/csv-splitter",
        name: "CSV splitter",
        when: "The file is too big for Excel, for an upload limit, or for the tool you are pasting into.",
      },
    ],
  },
  {
    name: "Understand it",
    blurb: "You have the data, you need the answer. Ask a question in plain English or run a full analysis.",
    tools: [
      {
        href: "/tools/csv-analyzer",
        name: "CSV analyzer",
        when: "You want totals, trends or answers without writing a formula or a pivot table.",
      },
      {
        href: "/tools/excel-data-analysis",
        name: "Excel data analysis",
        when: "The file is already .xlsx and you would rather not convert it first.",
      },
    ],
  },
  {
    name: "Show it",
    blurb: "A table of numbers that needs to become a chart someone can read in a meeting.",
    tools: [
      {
        href: "/tools/spreadsheet-charts",
        name: "Chart Maker",
        when: "You need a line, bar or pie chart from spreadsheet data without opening Excel.",
      },
    ],
  },
  {
    name: "Choose the right tool",
    blurb: "Comparisons and reviews, written after using each one — what it does with your data, and where it quietly gets it wrong.",
    tools: [
      {
        href: "/blog/ai-data-analysis-tools",
        name: "AI data analysis tools compared",
        when: "You are about to pay for one and want to know which of the three product types actually fits your files.",
      },
      {
        href: "/blog/pangram-ai-detector-review",
        name: "Pangram AI detector review",
        when: "You need to know how an AI-writing detector behaves before trusting a score it gives you.",
      },
    ],
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-12 prose prose-zinc prose-lg">
        <p className="text-blue-600 font-medium">🧰 Tools</p>
        <h1>Free CSV and Spreadsheet Tools — All in the Browser</h1>
        <p>
          <strong>Eight tools, one rule: the file never leaves your device.</strong> Parsing and conversion happen
          in the browser tab, so nothing is uploaded and nothing is stored. That is not a marketing line — it is
          why the tools stay free.
        </p>
        <p>
          Below, each tool comes with the sentence that tells you whether you need it. If none of those sentences
          matches your problem, the tool you want probably does not exist yet.
        </p>

        {GROUPS.map((group) => (
          <section key={group.name} className="not-prose mt-10">
            <h2 className="text-xl font-semibold text-zinc-900">{group.name}</h2>
            <p className="mt-1 text-sm text-zinc-600">{group.blurb}</p>
            <div className="mt-4 space-y-3">
              {group.tools.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className="block rounded-xl border border-zinc-200 p-4 transition hover:border-blue-400 hover:bg-blue-50/40"
                >
                  <p className="font-semibold text-zinc-900">{t.name}</p>
                  <p className="mt-1 text-sm text-zinc-600">{t.when}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className="not-prose mt-10">
          <h2 className="text-xl font-semibold text-zinc-900">Templates</h2>
          <p className="mt-1 text-sm text-zinc-600">
            A different problem: the data is fine, you need a structure to put it in.
          </p>
          <Link
            href="/templates"
            className="mt-4 block rounded-xl border border-zinc-200 p-4 transition hover:border-blue-400 hover:bg-blue-50/40"
          >
            <p className="font-semibold text-zinc-900">Free Excel templates</p>
            <p className="mt-1 text-sm text-zinc-600">
              Workbooks with real formulas — starting with a Gantt chart whose bars move when you change a date.
            </p>
          </Link>
        </section>

        <h2>Why browser-side matters</h2>
        <p>
          Every tool here reads the file with JavaScript in the page, which has two consequences worth knowing.
          First, nothing is uploaded, so a payroll file or a customer list never leaves your machine. Second,
          there is no server doing work per file, which is why there is no daily limit and no paid tier for
          basic use.
        </p>
        <p>
          The trade-off is file size. A browser tab has less memory than a server, so very large files — roughly
          beyond 100 MB depending on the machine — are better handled by splitting first with the{" "}
          <Link href="/tools/csv-splitter">CSV splitter</Link>.
        </p>

        <h2>Which one do I start with?</h2>
        <p>
          If a .csv looks broken when you open it in Excel, start with{" "}
          <Link href="/tools/csv-to-excel">CSV to Excel</Link>. If it looks fine but contains duplicates or stray
          rows, start with the <Link href="/tools/csv-cleaner">CSV cleaner</Link>. If you simply need to know
          what is in the file, the <Link href="/tools/csv-analyzer">CSV analyzer</Link> answers questions in plain
          English without a formula.
        </p>
      </article>
    </>
  );
}
