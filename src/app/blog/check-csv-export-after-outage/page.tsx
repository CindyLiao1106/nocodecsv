import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "Check a CSV Export After an Outage: 5 Tests Before You Trust the File",
  description:
    "Interrupted exports rarely fail loudly. They truncate, re-encode, or drop the header. Five checks that take two minutes and tell you whether the file is usable before anything is built on it.",
  keywords: [
    "csv export truncated",
    "check csv integrity",
    "csv row count mismatch",
    "csv encoding check",
    "microsoft outage csv",
    "corrupted csv export",
    "validate csv file",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/check-csv-export-after-outage" },
  openGraph: {
    title: "Check a CSV Export After an Outage: 5 Tests Before You Trust the File | NoCodeCSV",
    description:
      "Row count, last line, encoding, delimiter, empty columns — the five checks that catch a partial export.",
    type: "article",
    url: "https://nocodecsv.com/blog/check-csv-export-after-outage",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-13",
    modifiedTime: "2026-11-13",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Five checks that catch a truncated CSV export",
    description: "A partial export opens fine and is missing the tail. Here is how to tell.",
  },
};

const URL_ = "https://nocodecsv.com/blog/check-csv-export-after-outage";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Check a CSV Export After an Outage: 5 Tests Before You Trust the File",
  description:
    "Five deterministic checks — row count, last line, encoding, delimiter consistency, empty columns — that reveal whether a CSV export is complete.",
  url: URL_,
  datePublished: "2026-11-13",
  dateModified: "2026-11-13",
  inLanguage: "en",
  author: { "@type": "Organization", name: "NoCodeCSV Team" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630 },
  },
  mainEntityOfPage: URL_,
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://nocodecsv.com/" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://nocodecsv.com/blog" },
    { "@type": "ListItem", position: 3, name: "Checking a CSV export after an outage", item: URL_ },
  ],
};

const faqs = [
  {
    q: "How can I tell if a CSV export was cut off?",
    a: "Compare the row count with the source, then open the end of the file. A truncated export usually has no trailing line break, or its final row stops mid-value. Both are visible in any text editor in a few seconds.",
  },
  {
    q: "Why did my CSV open with question marks or odd characters after a re-save?",
    a: "The file was re-encoded, usually from UTF-8 to a legacy single-byte code page (or the reverse). The bytes are fine; the interpretation changed. Re-export as UTF-8, or open with an explicit encoding instead of letting the application guess.",
  },
  {
    q: "Is a CSV with the wrong number of columns corrupted?",
    a: "Not necessarily corrupted, but not reliably parseable. It usually means the delimiter changed mid-file, or an unquoted value contained the delimiter. Both show up as rows with a different field count, which is easy to count programmatically.",
  },
  {
    q: "Do I need to re-export, or can I repair the file?",
    a: "If rows are missing from the end, only a re-export recovers them — the bytes were never written. If the file is complete but mis-encoded or mis-delimited, it can be repaired by converting, which is cheaper than re-running the export.",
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

const snippet = `import csv, io, sys
from pathlib import Path

p = Path(sys.argv[1])
raw = p.read_bytes()

# 1. does it end with a line break? (a cut-off write usually does not)
print("ends_with_newline:", raw.endswith(b"\\n") or raw.endswith(b"\\r\\n"))

# 2. which encoding survives a strict decode?
for enc in ("utf-8-sig", "utf-8", "cp1252", "latin-1"):
    try:
        text = raw.decode(enc)
        print("decodes_as:", enc)
        break
    except UnicodeDecodeError:
        continue

# 3. rows, and how many fields each one has
rows = list(csv.reader(io.StringIO(text)))
widths = [len(r) for r in rows]
print("rows_including_header:", len(rows))
print("field_counts:", sorted(set(widths)))
print("ragged_rows:", sum(1 for w in widths if w != widths[0]))`;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-12 prose prose-zinc prose-lg">
        <p className="text-blue-600 font-medium">🗂 File Operations · 5 min read</p>
        <h1>Check a CSV Export After an Outage: 5 Tests Before You Trust the File</h1>

        <p>
          <strong>
            An interrupted export almost never announces itself. The download completes, the file opens, the
            header looks right — and the last several thousand rows are simply not there.
          </strong>{" "}
          That is the dangerous shape of failure: everything looks normal, so nobody checks until a number in a
          report is wrong. The five tests below take about two minutes and cost nothing.
        </p>

        <h2>Why outages produce quiet failures</h2>
        <p>
          When a browser download or an application export is cut short, three different things can happen. The
          connection can drop mid-stream and leave a file that is simply shorter than the source. The write can
          be interrupted between two rows, leaving a final line that stops in the middle of a value. Or the data
          can survive intact while the encoding changes, because the re-save used the operating system default
          rather than the original charset.
        </p>
        <p>
          None of those raise an error at the point of use. A CSV has no checksum, no schema and no footer
          telling you how many rows it should contain. Whatever completeness you need, you have to assert
          yourself.
        </p>

        <h2>Test 1 — Row count against the source</h2>
        <p>
          Get the count from where the data came from: the export dialog, the database, the report the file was
          generated from. Then count the file. If the two differ, stop here; nothing else matters until the
          export is complete.
        </p>
        <p>
          Counts are easy to be off by one because of the header row. Decide once whether you are counting data
          rows or all rows, and use the same convention on both sides.
        </p>

        <h2>Test 2 — The last line</h2>
        <p>
          Open the file in a plain text editor and look at the end. A complete CSV ends with a line break. A
          truncated one often stops mid-value, sometimes mid-quote, which is why a parser may report an
          unterminated string at the very end.
        </p>
        <p>
          This single check catches the majority of interrupted downloads, and it needs nothing but a text
          editor.
        </p>

        <h2>Test 3 — Encoding</h2>
        <p>
          Question marks, black diamonds, or accented letters turning into symbols mean the bytes were
          interpreted with the wrong charset. The common pair is UTF-8 versus a legacy Windows code page.
        </p>
        <p>
          The reliable move is to decode explicitly rather than let the application guess: try UTF-8 first, then
          a single-byte fallback. If the file was already damaged by a lossy re-save, the original characters
          are gone and only a re-export recovers them. Background and fixes:{" "}
          <Link href="/blog/fix-garbled-csv-in-excel">garbled CSV in Excel</Link>.
        </p>

        <h2>Test 4 — Delimiter consistency</h2>
        <p>
          A file can use commas, semicolons or tabs; what it cannot do is change halfway. When it does, rows
          suddenly have a different number of fields, and any downstream import either fails or shifts every
          column by one.
        </p>
        <p>
          In practice this appears after an export is produced under a different locale: a decimal comma forces
          the writer to switch the delimiter to a semicolon. If half the file came from one system and half from
          another, the file will look fine to the eye and be wrong to a parser.
        </p>

        <h2>Test 5 — Empty and shifted columns</h2>
        <p>
          Count empty fields per column. A column that was populated before the incident and is empty after it is
          a data problem, not a formatting one — and it is invisible in a spreadsheet until you sort by it.
        </p>
        <p>
          Running the file through the <Link href="/tools/csv-analyzer">CSV analyzer</Link> surfaces rows,
          columns, empty-field counts and type guesses in one pass, which covers tests 1, 4 and 5 at once
          without writing anything.
        </p>

        <h2>The same five checks as a script</h2>
        <p>
          If the file is too large for a spreadsheet, or you want the check to be repeatable, this reads the
          bytes and reports the three deterministic signals. Nothing is uploaded anywhere.
        </p>
        <pre className="text-sm bg-zinc-100 p-4 rounded overflow-x-auto">{snippet}</pre>
        <p>
          Read the output in order: if <code>ends_with_newline</code> is <code>False</code>, treat the file as
          truncated and re-export. If <code>ragged_rows</code> is greater than zero, look at the delimiter before
          blaming the data. If it decodes as <code>cp1252</code> rather than UTF-8, expect character problems in
          any system that assumes UTF-8.
        </p>

        <h2>What to do with a failed check</h2>
        <div className="not-prose overflow-x-auto my-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 text-left">
                <th className="py-2 pr-4 font-semibold">Symptom</th>
                <th className="py-2 pr-4 font-semibold">Cause</th>
                <th className="py-2 font-semibold">Fix</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Fewer rows than source</td>
                <td className="py-2 pr-4">Write interrupted</td>
                <td className="py-2">Re-export; the missing bytes were never written</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Last row incomplete</td>
                <td className="py-2 pr-4">Cut mid-value</td>
                <td className="py-2">Drop the partial row, then re-export the tail only</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Symbols instead of letters</td>
                <td className="py-2 pr-4">Wrong charset</td>
                <td className="py-2">Re-export as UTF-8; convert if the bytes survived</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Rows shift by one column</td>
                <td className="py-2 pr-4">Delimiter changed mid-file</td>
                <td className="py-2">Normalise to one delimiter before importing</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          One habit makes all of this cheap: keep the export dialogue&rsquo;s row count in the filename or in a
          note next to the file. When a number is already written down, verifying the file takes seconds and the
          decision is not a judgement call.
        </p>

        <h2>Frequently Asked Questions</h2>
        {faqs.map((f, i) => (
          <div key={i}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Run the Checks Without Writing Code</h2>
          <p className="text-blue-100 mb-5">
            Upload the export and see row count, column count, empty fields and type guesses — before anyone
            reads a number from it.
          </p>
          <Link href="/tools/csv-analyzer">
            <Button size="lg" variant="secondary" className="text-base px-8">
              Analyze Your CSV Free
            </Button>
          </Link>
        </div>

        <RelatedPosts slug="check-csv-export-after-outage" />
      </article>
    </>
  );
}
