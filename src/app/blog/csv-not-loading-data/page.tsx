import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV File Not Loading or Showing Data? Six Causes and Fixes",
  description:
    "A CSV that opens empty, shows one column, or stops at a certain row has a specific cause. Six failure modes, the one-step fix for each, and how to check the file before blaming the program.",
  keywords: [
    "csv not loading data",
    "csv file not showing data",
    "csv opens empty",
    "csv not displaying data",
    "csv file blank in excel",
    "csv truncated rows",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-not-loading-data" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "CSV File Not Loading or Showing Data? Six Causes and Fixes",
    description:
      "Empty window, single column, missing rows, blank cells: what each symptom means and the fix that matches it.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-not-loading-data",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-04",
    modifiedTime: "2026-11-04",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Your CSV Opens Empty",
    description: "Six causes behind a CSV that will not load, and the fix for each one.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV File Not Loading or Showing Data? Six Causes and Fixes",
  description:
    "Diagnosing a CSV that opens empty, collapses into one column, stops partway, or shows blank cells.",
  url: "https://nocodecsv.com/blog/csv-not-loading-data",
  datePublished: "2026-11-04",
  dateModified: "2026-11-04",
  inLanguage: "en",
  author: { "@type": "Organization", name: "NoCodeCSV Team" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-not-loading-data",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://nocodecsv.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://nocodecsv.com/blog" },
    {
      "@type": "ListItem",
      position: 3,
      name: "CSV File Not Loading",
      item: "https://nocodecsv.com/blog/csv-not-loading-data",
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why does my CSV file open blank in Excel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most blank files are either zero bytes or encoded in UTF-16, which Excel misreads when the file has no byte order mark. Check the size first; if the file has content, open it through Data > From Text/CSV and choose the encoding explicitly instead of double-clicking.",
      },
    },
    {
      "@type": "Question",
      name: "Why is my CSV showing all data in one column?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The delimiter in the file does not match the one the program expects. A semicolon-separated export opened on an English-locale machine stays in column A because the list separator is a comma there. Import with the correct delimiter, or convert the file once.",
      },
    },
    {
      "@type": "Question",
      name: "Why does my CSV stop at row 1,048,576?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "That is the Excel worksheet limit, not a fault in the file. A CSV can hold more rows than a sheet can display, so Excel opens the first 1,048,576 and gives no warning about the rest. Split the file or load it into a database or Power Query instead.",
      },
    },
    {
      "@type": "Question",
      name: "How can I tell whether the file itself is broken?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Open it as plain text. A working CSV shows readable header names separated by commas, one record per line. If the last line ends mid-record, the download was cut short. If the first characters look like boxes or question marks, it is an encoding problem rather than a data problem.",
      },
    },
  ],
};

export default function BlogPost() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-12 prose prose-zinc prose-lg">
        <p className="text-blue-600 font-medium">🧹 Data Cleaning · 7 min read</p>

        <h1>CSV File Not Loading or Showing Data? Six Causes and Fixes</h1>

        <p>
          <strong>Almost always one of six things: the file is empty or truncated, the delimiter does
          not match, the encoding is misread, the rows exceed the program&apos;s limit, a filter is
          hiding the data, or the file is not a CSV at all.</strong> The symptom tells you which one.
          An empty window points at size or encoding. One fat column points at the delimiter. A file
          that stops at exactly 1,048,576 rows is Excel&apos;s ceiling, not corruption. Diagnose by
          symptom instead of reinstalling the program.
        </p>

        <h2>First, three checks that take ten seconds</h2>

        <p>
          Before changing any settings, confirm the file is what you think it is. These three answers
          rule out half the causes.
        </p>

        <ul>
          <li>
            <strong>Size.</strong> A 0-byte file is a failed export or a download that never finished.
            Nothing in the file can fix that; download it again.
          </li>
          <li>
            <strong>Extension.</strong> Files named <code>.csv</code> that are really HTML (a saved
            report page) or XLSX (a renamed workbook) will open to a mess or to nothing.
          </li>
          <li>
            <strong>First two lines.</strong> Open in a text editor. You should see header names with
            separators between them, and one record per line. This single look distinguishes content
            problems from display problems.
          </li>
        </ul>

        <h2>Cause 1: the file is empty or cut short</h2>

        <p>
          Downloads over flaky connections stop partway, and some export jobs write a header then fail.
          Both produce a file that opens, looks wrong, and contains less than it should.
        </p>

        <p>
          Open the file as text and check the final line. A complete CSV ends with a full record plus a
          line break; a truncated one ends mid-field, often mid-quote. RFC 4180, the document that
          registers the CSV format, requires CRLF line breaks and specifies that a field containing a
          separator or a line break must be wrapped in double quotes — a rule that matters here,
          because an unclosed quote swallows everything after it.
        </p>

        <p>
          If the file ends inside a quoted field, you have two options: re-export from the source, or
          repair by deleting the partial trailing record. Deleting is safe when the last row is
          incomplete, and risky when the quoting broke earlier in the file.
        </p>

        <h2>Cause 2: the delimiter does not match</h2>

        <p>
          This is the most common cause of the "everything in column A" complaint, and it is a locale
          problem rather than a data problem. Excel uses the system list separator: comma in
          US and UK locales, semicolon in much of Europe and Latin America. A semicolon-separated
          export opened on an English machine has no comma to split on, so each line lands in one cell.
        </p>

        <table>
          <thead>
            <tr>
              <th>Symptom</th>
              <th>Likely delimiter in file</th>
              <th>Fix</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>All values in column A</td>
              <td>Semicolon or tab</td>
              <td>Import with that delimiter, or convert the file once</td>
            </tr>
            <tr>
              <td>Decimal numbers split into two columns</td>
              <td>Comma used as the decimal mark</td>
              <td>Convert with a different separator setting</td>
            </tr>
            <tr>
              <td>Extra blank columns at the end</td>
              <td>Trailing separators on every line</td>
              <td>Trim trailing delimiters before import</td>
            </tr>
          </tbody>
        </table>

        <p>
          The clean fix is a one-pass conversion rather than a settings change, because the next file
          from the same source will arrive with the same delimiter. Our{" "}
          <Link href="/blog/csv-opens-in-one-column">guide to a CSV stuck in one column</Link> walks
          through the import dialog, and the{" "}
          <Link href="/tools/csv-delimiter-converter">delimiter converter</Link> rewrites the file in
          place.
        </p>

        <h2>Cause 3: the encoding is misread</h2>

        <p>
          A file saved as UTF-16 or as UTF-8 with a byte order mark can open as a single column of
          garbled text, or as nothing at all, because the first bytes look like a control character
          rather than a header. Excel reads unmarked files as the system codepage, which on a Western
          Windows machine means Windows-1252 — and that is where accented names become something else
          entirely.
        </p>

        <p>
          Opening through <em>Data → From Text/CSV</em> shows a preview with an encoding selector, and
          the preview is the point: you can see the columns split correctly before committing. If the
          preview is wrong in every encoding you try, the file may not be text at all. The{" "}
          <Link href="/blog/csv-file-encoding">encoding guide</Link> lists the byte markers for UTF-8,
          UTF-16 and Windows-1252, and{" "}
          <Link href="/blog/fix-garbled-csv-in-excel">fixing garbled text</Link> covers the repair path
          once the encoding is identified.
        </p>

        <h2>Cause 4: the row count passes the program&apos;s limit</h2>

        <p>
          Excel holds 1,048,576 rows and 16,384 columns per worksheet, and 32,767 characters per cell,
          per Microsoft&apos;s published limits. A CSV is not bound by any of that. So a 3-million-row
          export opens, shows its first 1,048,576 rows, and stops without an error message. People
          discover this when a total is short by two thirds.
        </p>

        <p>
          The row count check is simple: the status bar shows the last row number, and a text editor
          shows the total line count. If those disagree by a factor of two or three, you have hit the
          ceiling. Split the file into parts, or load it through Power Query, which streams rather than
          pasting into cells. For the full set of workarounds, see{" "}
          <Link href="/blog/open-csv-file-too-big-for-excel">opening a CSV that is too big for Excel</Link>.
        </p>

        <h2>Cause 5: the data is there but hidden</h2>

        <p>
          A file can load perfectly and still look empty. Three settings do this: an autofilter left
          active on a value that matches nothing, rows or columns collapsed by a group outline, and a
          frozen pane scrolled to a blank region. Each takes one click to undo, and each has fooled
          someone into re-exporting a file that was never broken.
        </p>

        <p>
          Check the filter icons in the header row, then the row numbers down the left edge for a gap
          in the sequence. A jump from 12 to 400 means rows 13 through 399 are hidden, not missing.
        </p>

        <h2>Cause 6: it is not a CSV</h2>

        <p>
          Two impostors cause most of the remaining cases. The first is an HTML table saved with a{" "}
          <code>.csv</code> extension, which happens when a web report is saved rather than exported;
          it opens as markup in a text editor. The second is a zipped XLSX renamed to{" "}
          <code>.csv</code>, which produces binary garbage from the first byte.
        </p>

        <p>
          The text-editor look answers this in seconds: readable headers and commas mean a real CSV,
          angle brackets mean HTML, and an unreadable first line means a binary format. Renaming the
          extension back to <code>.xlsx</code> usually recovers the workbook.
        </p>

        <h2>If the browser is the one refusing</h2>

        <p>
          Sometimes the file is fine and the upload is the failure. A 200 MB CSV posted to a form with a
          2 MB limit returns an error that reads like a data problem, and a browser that downloads
          instead of displaying is obeying a content-type header rather than reporting damage. The{" "}
          <Link href="/blog/csv-download-opens-in-browser">download-instead-of-open</Link> case and the{" "}
          <Link href="/blog/csv-file-not-uploading">failed upload</Link> case are both covered
          separately, because neither needs a repaired file.
        </p>

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">See What Is Actually Inside the File</h2>
          <p className="text-blue-100 mb-5">
            Load the CSV in the analyzer and check the delimiter, the encoding and the row count it
            reads — before you spend another hour on settings.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/tools/csv-analyzer">
              <Button size="lg" variant="secondary" className="text-base px-8">
                Open the CSV Analyzer
              </Button>
            </Link>
            <Link href="/tools/csv-cleaner">
              <Button size="lg" variant="secondary" className="text-base px-8">
                Clean the File
              </Button>
            </Link>
          </div>
        </div>

        <h2>Frequently asked</h2>

        <h3>My CSV opens fine in Google Sheets but not in Excel. Which one is wrong?</h3>
        <p>
          Neither. Sheets guesses the delimiter and encoding for you, Excel defers to the system
          locale. The file is ambiguous, and both programs resolved the ambiguity differently. Import
          explicitly in Excel and the behaviour matches.
        </p>

        <h3>Does a CSV support multiple sheets?</h3>
        <p>
          No. The format holds a single table with no sheet structure. If you need more than one table
          in one file, that file is a workbook, not a CSV, and splitting it into separate files is the
          usual fix.
        </p>

        <h3>Why are some cells blank that were filled in the source system?</h3>
        <p>
          Often a quoting problem: a value containing a comma, quote or line break was written without
          wrapping quotes, so the parser split it and shifted the rest of the row. Checking a known
          blank cell against the raw text tells you whether the value is missing or merely misplaced.
        </p>

        <p className="text-sm text-slate-500">
          Sources for this article: RFC 4180 for the CSV delimiter, quoting and CRLF line rules;
          Microsoft Support&apos;s Excel specifications and limits for the 1,048,576 row, 16,384 column
          and 32,767 character figures; and Microsoft&apos;s documentation for the Text/CSV import
          dialog and its encoding selector. The locale behaviour of the list separator follows the
          Windows regional setting. All figures checked on the day this page was published.
        </p>

        <RelatedPosts slug="csv-not-loading-data" />
      </article>
    </>
  );
}
