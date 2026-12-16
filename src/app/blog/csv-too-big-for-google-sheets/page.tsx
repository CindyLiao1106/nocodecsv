import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

const SLUG = "csv-too-big-for-google-sheets";
const URL_ = `https://nocodecsv.com/blog/${SLUG}`;
const TITLE = "CSV Too Big for Google Sheets? The 20 Million Cell Limit";
const DESC =
  "Google Sheets caps a spreadsheet at 20 million cells or 100 MB. What that means in rows for your column count, why the import truncates, and four working fixes.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "csv too big for google sheets",
    "google sheets cell limit",
    "google sheets 20 million cells",
    "csv file too large to import",
    "open large csv in google sheets",
  ],
  alternates: { canonical: URL_ },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: `${TITLE} | NoCodeCSV`,
    description: DESC,
    type: "article",
    url: URL_,
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-08",
    modifiedTime: "2026-11-08",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | NoCodeCSV`,
    description: DESC,
    images: ["https://nocodecsv.com/og-image.png"],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  datePublished: "2026-11-08",
  dateModified: "2026-11-08",
  author: { "@type": "Organization", name: "NoCodeCSV" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  image: ["https://nocodecsv.com/og-image.png"],
  mainEntityOfPage: URL_,
};

const faqs = [
  {
    q: "How many rows can Google Sheets hold from a CSV?",
    a: "It depends on the column count, because the limit is counted in cells: 20 million cells or 100 MB per spreadsheet, whichever comes first. Divide 20,000,000 by the number of columns in your file. A 10-column CSV tops out near 2 million rows, a 20-column CSV near 1 million, and a 50-column CSV near 400,000.",
  },
  {
    q: "Why does the import stop partway through?",
    a: "Google Drive uploads the file, then converts it to the Sheets format when you open it. The conversion is where the ceiling applies. A file above 20 million cells or 100 MB either fails or arrives truncated, and any single cell longer than 50,000 characters is dropped during the Excel-to-Sheets conversion.",
  },
  {
    q: "Is the limit per sheet or per file?",
    a: "Per spreadsheet file. Additional tabs do not reset the counter: the 20 million cells are shared across all sheets in the workbook, so splitting a 30 million cell file into three tabs does not help.",
  },
  {
    q: "Does Excel have the same limit?",
    a: "No, and the difference matters when you choose where to open the file. Microsoft documents a worksheet limit of 1,048,576 rows by 16,384 columns. That is 17.2 billion cells in theory, far above Sheets, but the row cap bites much earlier than the cell cap for tall files.",
  },
  {
    q: "What is the fastest fix for a 3 GB CSV?",
    a: "Split it into files that stay under the cell ceiling for their column count, then upload the part you actually need to analyse. Splitting keeps every row; opening it in a spreadsheet viewer or a database is the other option if you need to query across the whole file at once.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://nocodecsv.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://nocodecsv.com/blog" },
    { "@type": "ListItem", position: 3, name: TITLE, item: URL_ },
  ],
};

const rowsByColumns = [
  { cols: 5, rows: "4,000,000" },
  { cols: 10, rows: "2,000,000" },
  { cols: 15, rows: "1,333,333" },
  { cols: 20, rows: "1,000,000" },
  { cols: 30, rows: "666,666" },
  { cols: 50, rows: "400,000" },
];

export default function Page() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <p className="text-sm text-zinc-500">Updated 2026-11-08</p>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
        CSV too big for Google Sheets? The 20 million cell limit
      </h1>
      <p className="text-lg text-zinc-700 leading-relaxed">
        Google Sheets holds up to 20 million cells or 100 MB per spreadsheet file, and that cell count is
        divided across every tab in the workbook. Take the number of columns in your CSV, divide 20,000,000 by
        it, and you get the row count the import will survive. A 10-column export of 5 million rows is 50
        million cells, so it cannot land in Sheets as it is. Splitting the file, cutting columns, or keeping the
        CSV in Drive and querying it elsewhere are the three routes that actually work.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">The limit in rows, per column count</h2>
      <p className="text-zinc-700 leading-relaxed">
        The 20 million cell ceiling comes from{" "}
        <a
          href="https://support.google.com/drive/answer/37603"
          className="underline hover:text-zinc-900"
          rel="noopener"
        >
          Google&rsquo;s own Drive help page
        </a>
        , which lists it alongside a
        100 MB size cap for spreadsheets created in or converted to Google Sheets. Cells are the unit that runs
        out first for wide files, and rows for narrow ones. Leave a margin below the ceiling; the conversion
        needs working room and a file that sits exactly on the boundary tends to fail rather than succeed.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-zinc-100 text-left">
              <th className="border px-3 py-2">Columns in the CSV</th>
              <th className="border px-3 py-2">Rows that fit in one file</th>
              <th className="border px-3 py-2">Cells</th>
            </tr>
          </thead>
          <tbody>
            {rowsByColumns.map((r) => (
              <tr key={r.cols}>
                <td className="border px-3 py-2">{r.cols}</td>
                <td className="border px-3 py-2">{r.rows}</td>
                <td className="border px-3 py-2">20,000,000</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-zinc-500 mt-3">
        Arithmetic from Google&rsquo;s published limit of 20 million cells per spreadsheet. A header row counts
        as a row.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Where the import actually breaks</h2>
      <p className="text-zinc-700 leading-relaxed">
        Dropping a CSV into Drive does not convert it. The conversion happens when you open the file with
        Google Sheets, and that is the step that meets the ceiling. Two other thresholds sit close by: a cell
        holding more than 50,000 characters is removed when a file is converted from Excel to Sheets, and
        Connected Sheets, the add-on that reads BigQuery data, caps pivot tables at 200,000 rows and extracts at
        500,000 rows or 5 million cells. If you were planning to route around the limit that way, the route has
        its own limits.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        A failed import is rarely loud. Sometimes Sheets returns an error, sometimes it opens a file that ends
        early, and sometimes the last rows are simply missing. Compare the row count in the sheet against the
        line count of the original file before you trust any analysis built on it.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Fix 1: split the file under the ceiling</h2>
      <p className="text-zinc-700 leading-relaxed">
        Splitting keeps every row and is the least destructive option. Work out the cut first: for a 12-column
        file the ceiling is about 1.6 million rows per part, so a 9 million row export becomes six parts with
        room to spare. Split by row count rather than by file size, because size depends on how much text each
        row carries and a single wide text column can move the byte count far more than the row count.
      </p>
      <div className="mt-6 rounded-xl border p-6 bg-zinc-50">
        <p className="font-semibold mb-3">Split a CSV by row count</p>
        <p className="text-zinc-700 mb-4">
          The splitter takes a row count or a target size, writes numbered parts, and keeps the header row in
          each one. Nothing is uploaded to a server.
        </p>
        <Link href="/tools/csv-splitter">
          <Button size="lg" variant="secondary" className="text-base px-8">
            Split a CSV free
          </Button>
        </Link>
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Fix 2: cut columns before you upload</h2>
      <p className="text-zinc-700 leading-relaxed">
        Sheets counts cells, not rows, so removing columns buys rows directly. Halving a 40-column export to 20
        columns doubles the row count that fits. Most exports carry columns nobody reads: internal IDs, audit
        timestamps, duplicated address fields. Deleting them in the CSV, before the upload, is faster than
        deleting them in the sheet after a partial import.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Fix 3: aggregate first, then open</h2>
      <p className="text-zinc-700 leading-relaxed">
        If the question is a monthly total by region, the 5 million raw rows are not the answer; a few thousand
        grouped rows are. A pivot in a desktop tool, a short pandas script, or a database query produces a file
        small enough to open anywhere. This is usually the better path for reporting, because the heavy file
        stays out of the browser entirely.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Fix 4: keep the CSV in Drive, query it elsewhere</h2>
      <p className="text-zinc-700 leading-relaxed">
        Google Sheets is a spreadsheet, not a database. Files past the cell ceiling belong in BigQuery, DuckDB,
        or a local SQLite table, all of which read the CSV in place and return only the rows you ask for. The
        cost is setup time; the gain is that a 40 GB export stops being a problem you solve once a week.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Excel&rsquo;s limits, for comparison</h2>
      <p className="text-zinc-700 leading-relaxed">
        Excel documents 1,048,576 rows by 16,384 columns per worksheet, so a tall CSV hits the row cap long
        before it hits anything else. Files that are too wide for Excel and files that are too tall for Sheets
        are different problems, and the fix for both starts with knowing which dimension you are over. Our guide
        to{" "}
        <Link className="text-blue-600 underline" href="/blog/open-csv-file-too-big-for-excel">
          opening a CSV that is too big for Excel
        </Link>{" "}
        covers the row-cap case; the{" "}
        <Link className="text-blue-600 underline" href="/blog/excel-row-limit">
          Excel row limit explained
        </Link>{" "}
        goes through why the cap exists.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Before you upload: a five-point check</h2>
      <ol className="space-y-2 text-zinc-700 mt-4">
        <li className="ml-5 list-decimal">Count the columns in the header row.</li>
        <li className="ml-5 list-decimal">Divide 20,000,000 by that number to get your row ceiling.</li>
        <li className="ml-5 list-decimal">Count the lines in the file (wc -l) and compare.</li>
        <li className="ml-5 list-decimal">Check the largest single cell; anything past 50,000 characters will be dropped on conversion.</li>
        <li className="ml-5 list-decimal">Split or trim until both numbers are inside the limit, then upload.</li>
      </ol>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Frequently asked questions</h2>
      {faqs.map((f) => (
        <div className="mt-6" key={f.q}>
          <h3 className="font-semibold">{f.q}</h3>
          <p className="text-zinc-700 leading-relaxed mt-1">{f.a}</p>
        </div>
      ))}

      <h2 className="text-2xl font-semibold mt-12 mb-4">Related reading</h2>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/import-csv-into-google-sheets">
          How to import a CSV into Google Sheets
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/split-large-csv-file-online">
          How to split a large CSV file online
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/tools/csv-splitter">
          Try the free CSV splitter
        </Link>
      </div>

      <RelatedPosts slug={SLUG} />
    </article>
  );
}
