import type { Metadata } from "next";
import Link from "next/link";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "Excel: \"File Format and Extension Don't Match\" on a CSV — Fixes",
  description:
    "That warning usually means the file is not a CSV at all: an HTML error page, an XML spreadsheet, or an XLS renamed. How to check in ten seconds and import the data anyway.",
  keywords: [
    "csv file format not valid",
    "excel file format and extension don't match csv",
    "csv won't open in excel",
    "csv file corrupted or unsafe",
    "open csv in excel",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-file-format-not-valid" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "Excel: \"File Format and Extension Don't Match\" on a CSV — Fixes | NoCodeCSV",
    description:
      "The warning is about content, not the name. How to see what is really inside a .csv and get the rows into Excel.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-file-format-not-valid",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-09",
    modifiedTime: "2026-11-09",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Excel: \"File Format and Extension Don't Match\" on a CSV — Fixes | NoCodeCSV",
    description:
      "The warning is about content, not the name. How to see what is really inside a .csv and get the rows into Excel.",
    images: ["https://nocodecsv.com/og-image.png"],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Excel: \"File Format and Extension Don't Match\" on a CSV — Fixes",
  description:
    "That warning usually means the file is not a CSV at all: an HTML error page, an XML spreadsheet, or an XLS renamed. How to check in ten seconds.",
  datePublished: "2026-11-09",
  dateModified: "2026-11-09",
  author: { "@type": "Organization", name: "NoCodeCSV" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  image: ["https://nocodecsv.com/og-image.png"],
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-file-format-not-valid",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does \u201cthe file format and extension of X don't match\u201d mean?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Excel has looked inside the file and decided the content is not what a .csv extension promises. The message is about the bytes, not the filename. Clicking Yes usually opens the file, and it is safe to do when you know where the file came from.",
      },
    },
    {
      "@type": "Question",
      name: "Why does my .csv file contain HTML?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most often an export link returned a web page instead of the file: an expired session, a login redirect, or an error page saved under the .csv name. Open the file in Notepad. If the first line starts with <!DOCTYPE html or <html, no converter will help and the export needs to be run again from a signed-in session.",
      },
    },
    {
      "@type": "Question",
      name: "Is it safe to click Yes and open the file anyway?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If you produced or requested the file yourself, yes. Excel is warning that the content will be interpreted differently from the extension. If the file arrived unsolicited by email, do not open it: an HTML file that arrives named .csv can carry a script, and there is no reason to accept that risk for an unexpected attachment.",
      },
    },
    {
      "@type": "Question",
      name: "How do I open a CSV in Excel without the warning?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use Data then From Text/CSV. The import wizard reads the file as data and lets you choose the delimiter and the encoding, so the extension check never runs. This is also the only reliable way to open a CSV that uses semicolons or tabs instead of commas.",
      },
    },
  ],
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
      name: "Excel: \"File Format and Extension Don't Match\" on a CSV — Fixes",
      item: "https://nocodecsv.com/blog/csv-file-format-not-valid",
    },
  ],
};

export default function Page() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <p className="text-sm text-zinc-500">Updated 2026-11-09</p>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
        Excel Says the File Format and Extension Don&apos;t Match. What Now?
      </h1>
      <p className="text-lg text-zinc-700 leading-relaxed">
        The warning is not about the name of the file. It means Excel opened the first few hundred bytes, compared them
        with what a .csv should look like, and found something else.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Quick answer</h2>
      <p className="text-zinc-700 leading-relaxed">
        In most cases the file is not a CSV. It is an HTML page, an XML spreadsheet, or a workbook saved with the wrong
        extension, usually because an export link returned a login page or an error page that the browser saved as
        <code className="text-sm bg-zinc-100 px-1 rounded">.csv</code>. Open the file in Notepad and look at the first
        line. That single step tells you which of the four causes you have, and only one of them needs anything other
        than a re-export.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Read the first line before anything else</h2>
      <p className="text-zinc-700 leading-relaxed">
        Notepad, TextEdit, or <code className="text-sm bg-zinc-100 px-1 rounded">head -c 200 file.csv</code> in a
        terminal. The first characters point to the cause:
      </p>
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">First line starts with</th>
              <th className="py-2 pr-4 font-semibold">What the file really is</th>
              <th className="py-2 font-semibold">Fix</th>
            </tr>
          </thead>
          <tbody className="text-zinc-700">
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4"><code className="text-sm bg-zinc-100 px-1 rounded">&lt;!DOCTYPE html</code> or <code className="text-sm bg-zinc-100 px-1 rounded">&lt;html</code></td>
              <td className="py-2 pr-4">A web page: expired session, login redirect, or an error message</td>
              <td className="py-2">Sign in again and re-run the export. No converter can recover rows that were never sent.</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4"><code className="text-sm bg-zinc-100 px-1 rounded">&lt;?xml</code> with <code className="text-sm bg-zinc-100 px-1 rounded">&lt;Workbook</code></td>
              <td className="py-2 pr-4">Excel 2003 XML Spreadsheet</td>
              <td className="py-2">Open it, then Save As CSV. Excel reads this format natively.</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4"><code className="text-sm bg-zinc-100 px-1 rounded">PK</code> then unreadable bytes</td>
              <td className="py-2 pr-4">A zipped Office file: .xlsx or .ods renamed to .csv</td>
              <td className="py-2">Rename it back to .xlsx and open it as a workbook.</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Readable text with commas, semicolons or tabs</td>
              <td className="py-2 pr-4">A real delimited file, but the delimiter or encoding tripped the check</td>
              <td className="py-2">Import through Data, then From Text/CSV and choose the delimiter yourself.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-zinc-700 leading-relaxed mt-4">
        The HTML case is the one that catches people, because the file has the right name, a plausible size, and no
        obvious damage. It also survives renaming, which is why &quot;I already tried saving it again&quot; does not
        help.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Import instead of double-click</h2>
      <p className="text-zinc-700 leading-relaxed">
        Double-clicking asks Excel to guess. Going through <strong>Data</strong> then <strong>From Text/CSV</strong>{" "}
        asks you. The wizard shows the first rows as it reads them, lets you set the file origin, the delimiter and the
        data type per column, and it does not care what the file is called.
      </p>
      <ul className="list-disc pl-6 text-zinc-700 leading-relaxed space-y-2 mt-4">
        <li>Set <strong>File Origin</strong> to the encoding the export used. 65001 is UTF-8; 1252 is Western ANSI.</li>
        <li>Pick the delimiter from the preview, not from the extension. Semicolon and tab exports are common from European and database systems.</li>
        <li>Set ID-like columns to <strong>Text</strong> before loading, so account numbers keep their leading zeros.</li>
        <li>Use <strong>Transform Data</strong> rather than <strong>Load</strong> if the header row is not row 1.</li>
      </ul>
      <p className="text-zinc-700 leading-relaxed mt-4">
        For a one-off look at the data, <Link className="text-blue-600 underline" href="/tools/csv-cleaner">the CSV cleaner</Link>{" "}
        opens the file in the browser and shows the parsed table with the delimiter it detected, which is often enough
        to confirm the file is fine and Excel was the problem.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">The four causes, in order of frequency</h2>
      <p className="text-zinc-700 leading-relaxed">
        <strong>1. Export returned a web page.</strong> Session timeouts, single sign-on redirects and rate limits all
        produce HTML with a 200 status, so the browser happily saves it. Check the file size: a few kilobytes is
        suspicious for a data export.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        <strong>2. Wrong extension on a workbook.</strong> Someone exported .xlsx and renamed it. The{" "}
        <code className="text-sm bg-zinc-100 px-1 rounded">PK</code> signature in the first two bytes is the giveaway.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        <strong>3. Excel 2003 XML.</strong> Still produced by a number of ERP and accounting systems that offer &quot;Excel&quot;
        export. It opens fine once you accept the warning.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        <strong>4. A genuine CSV with an unusual dialect.</strong> A file whose fields start with <code className="text-sm bg-zinc-100 px-1 rounded">ID</code>{" "}
        in the first two characters can be mistaken for SYLK, an old spreadsheet interchange format. Renaming the
        column or adding a header comment is enough to get past it.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">When the file came from the internet</h2>
      <p className="text-zinc-700 leading-relaxed">
        Windows marks files downloaded from the web, and Office opens those in Protected View. If the warning appears
        together with a yellow bar, the two are separate issues. Right-click the file, open Properties, and tick{" "}
        <strong>Unblock</strong> if you trust the source. That removes the mark, not the format check.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        There is one case where you should stop rather than click through: a file you did not ask for, arriving by
        email with a .csv name. Because Excel will render HTML content, an attachment of that shape can carry a script.
        Delete it and ask the sender for a real export.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">If Excel opens it but the rows look wrong</h2>
      <p className="text-zinc-700 leading-relaxed">
        A different problem with a similar symptom: everything lands in column A. That is a delimiter mismatch, covered
        in <Link className="text-blue-600 underline" href="/blog/csv-opens-in-one-column">CSV opens in one column</Link>.
        If the characters are garbled instead, it is encoding, covered in{" "}
        <Link className="text-blue-600 underline" href="/blog/fix-garbled-csv-in-excel">garbled CSV in Excel</Link>.
        And if Excel opens the file but stops partway down, the row limit is the cause: 1,048,576 rows per sheet, which
        <Link className="text-blue-600 underline" href="/blog/excel-row-limit"> the Excel row limit page</Link> explains
        with the workarounds.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">FAQ</h2>
      <h3 className="text-lg font-semibold mt-6 mb-2">What does &quot;the file format and extension of X don&apos;t match&quot; mean?</h3>
      <p className="text-zinc-700 leading-relaxed">
        Excel has looked inside the file and decided the content is not what a .csv extension promises. The message is
        about the bytes, not the filename. Clicking Yes usually opens the file, and it is safe to do when you know where
        the file came from.
      </p>
      <h3 className="text-lg font-semibold mt-6 mb-2">Why does my .csv file contain HTML?</h3>
      <p className="text-zinc-700 leading-relaxed">
        Most often an export link returned a web page instead of the file: an expired session, a login redirect, or an
        error page saved under the .csv name. Open the file in Notepad. If the first line starts with &lt;!DOCTYPE html
        or &lt;html, no converter will help and the export needs to be run again from a signed-in session.
      </p>
      <h3 className="text-lg font-semibold mt-6 mb-2">Is it safe to click Yes and open the file anyway?</h3>
      <p className="text-zinc-700 leading-relaxed">
        If you produced or requested the file yourself, yes. Excel is warning that the content will be interpreted
        differently from the extension. If the file arrived unsolicited by email, do not open it: an HTML file that
        arrives named .csv can carry a script, and there is no reason to accept that risk for an unexpected attachment.
      </p>
      <h3 className="text-lg font-semibold mt-6 mb-2">How do I open a CSV in Excel without the warning?</h3>
      <p className="text-zinc-700 leading-relaxed">
        Use Data then From Text/CSV. The import wizard reads the file as data and lets you choose the delimiter and the
        encoding, so the extension check never runs. This is also the only reliable way to open a CSV that uses
        semicolons or tabs instead of commas.
      </p>

      <div className="mt-10 p-6 bg-zinc-50 border border-zinc-200 rounded">
        <h2 className="text-xl font-semibold mb-2">Find the broken row before the import does</h2>
        <p className="text-zinc-700 leading-relaxed">
          <Link className="text-blue-600 underline" href="/blog/check-csv-file-for-errors">
            Seven checks for a CSV that will fail on import
          </Link>{" "}
          covers truncation, field counts and encoding in one pass. If the file is clean and the importer still fails,
          the problem is the receiving system, not the bytes.
        </p>
      </div>

      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/csv-not-loading-data">
          CSV Not Loading Data? Four Causes and How to Tell Them Apart
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/why-is-my-csv-a-text-file">
          Why Is My CSV a Text File?
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/how-to-open-a-csv-file">
          How to Open a CSV File, on Any System
        </Link>
      </div>

      <RelatedPosts slug="csv-file-format-not-valid" />
    </article>
  );
}
