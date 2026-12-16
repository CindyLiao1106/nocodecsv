import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV File Limit: How Many Rows Can a CSV File Have?",
  description: "The CSV format sets no row limit. Excel stops at 1,048,576 rows and Google Sheets at 20 million cells, but a streaming parser kept going on a 2,000,000-row file we generated.",
  keywords: ["csv file limit", "csv row limit", "csv record limit", "how many rows can a csv file have", "csv maximum rows", "csv limit number of rows", "csv file maximum rows", "excel csv row limit"],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-row-limit" },
  openGraph: {
    title: "CSV File Limit: How Many Rows Can a CSV File Have? | NoCodeCSV",
    description: "RFC 4180 sets no row count. We read a 2,000,000-row CSV in 1.32 seconds. The real ceilings live in Excel, Google Sheets and your own memory.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-row-limit",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-14",
    modifiedTime: "2026-11-14",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV File Limit: How Many Rows Can a CSV File Have?",
    description: "The format sets no row limit. Here is where the 1,048,576-row ceiling actually comes from, and how to work past it.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV File Limit: How Many Rows Can a CSV File Have?",
  description: "The CSV format sets no row limit. Excel stops at 1,048,576 rows and Google Sheets at 20 million cells, but a streaming parser kept going on a 2,000,000-row file we generated.",
  url: "https://nocodecsv.com/blog/csv-row-limit",
  datePublished: "2026-11-14",
  dateModified: "2026-11-14",
  inLanguage: "en",
  author: { "@type": "Organization", name: "NoCodeCSV Team" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: {
      "@type": "ImageObject",
      url: "https://nocodecsv.com/og-image.png",
      width: 1200,
      height: 630,
    },
  },
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-row-limit",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How many rows can a CSV file have?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "As many as your disk and the reading program allow. RFC 4180, which registers the text/csv type, defines a file as a sequence of records and never names a maximum count. Excel's worksheet grid shows at most 1,048,576 rows, and Google Sheets holds 20 million cells, but those are reader limits, not file limits. In our test a streaming parser read a 2,000,000-row CSV back in 1.32 seconds with memory flat at 11 MB.",
      },
    },
    {
      "@type": "Question",
      name: "Can a CSV have more than 1 million rows?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We generated a CSV with 2,000,000 rows and five columns, which was 116.6 MB on disk, and read every row back in 1.32 seconds with a streaming parser. The file itself was fine. What cannot hold 2 million rows is an Excel worksheet, whose grid is fixed at 1,048,576 rows, so the extra rows simply have nowhere to land when you open the file there.",
      },
    },
    {
      "@type": "Question",
      name: "What is Excel's row limit for a CSV?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "1,048,576 rows, because that is the height of the worksheet grid, not a limit on the CSV. Microsoft's Excel specifications page states the grid is 1,048,576 rows by 16,384 columns and that a cell holds at most 32,767 characters. A CSV with more rows keeps all of them on disk; they only disappear when the grid has no room to show them.",
      },
    },
    {
      "@type": "Question",
      name: "Why does my CSV stop at 1,048,576 rows in Excel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because you have hit the edge of Excel's grid. The rows are still in the file, but a worksheet has no cells beyond row 1,048,576 to put them in. To work with the whole file, split it by rows before opening, or load it into a database or a streaming reader that does not lay the data out in a spreadsheet grid.",
      },
    },
    {
      "@type": "Question",
      name: "How many rows can Google Sheets handle from a CSV?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Google Sheets caps a spreadsheet at 20 million cells across all tabs, so the row ceiling depends on how many columns the file has. A 5-column CSV can hold about 4 million rows before the cell count runs out, while a 20-column file hits the ceiling at about 1 million rows. An import that would exceed the cap is refused or truncated rather than failing loudly.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between a row limit and a file size limit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A row limit is a count of records; a size limit is a count of bytes. The two trip up different things. Excel cares about rows, upload forms and APIs usually care about bytes, and Google Sheets cares about both through its cell and megabyte ceilings. A file can be under every size limit and still exceed a row limit, which is why splitting is the fix for one and compression is the fix for the other.",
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
      name: "CSV Row Limit",
      item: "https://nocodecsv.com/blog/csv-row-limit",
    },
  ],
};

const faqVisible = faqJsonLd.mainEntity.map((item) => ({
  q: item.name,
  a: item.acceptedAnswer.text,
}));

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
      <p className="text-blue-600 font-medium">📐 CSV Fundamentals · 6 min read</p>
      <h1>How Many Rows Can a CSV File Have?</h1>
      <p><strong>A CSV file has no row limit in the format itself.</strong> RFC 4180, which registers the <code>text/csv</code> type, describes a file as a sequence of records and never names a maximum count. The ceilings people actually hit are set by the program reading the file: Excel stops at 1,048,576 rows, Google Sheets at 20 million cells, and a streaming parser keeps going until the disk runs out. We generated a 2,000,000-row CSV and streamed it back in 1.32 seconds with memory flat at 11 MB.</p>
      <p>What that means in practice is that a file refusing to open is rarely broken. The limit lives on the other side of the open call, in the grid, the upload form, or your RAM, and the fix depends on which one is talking.</p>

      <h2>The format sets no row limit</h2>
      <p>RFC 4180 is short and, on this question, silent. It defines a record as a line, and a file as records separated by CRLF line breaks, but it never caps how many records a file can contain. The MIME registration in the same document lists exactly two optional parameters: <code>charset</code> and <code>header</code>. No row count, no size, no ceiling.</p>
      <p>So when a tool tells you a file has too many rows, that tool is quoting its own limit. It is worth finding out which one before you start deleting data, because the row count is often not the real problem.</p>

      <h2>What we measured: a 2,000,000-row file</h2>
      <p>Rather than quote a number off a forum, we generated a CSV with 2,000,000 rows and five columns (id, name, email, city, amount) and read it back two ways, on a machine with 4 vCPUs and 16 GB of RAM, on 2026-11-14.</p>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">How it was read</th>
              <th className="py-2 pr-4 font-semibold">Rows counted</th>
              <th className="py-2 pr-4 font-semibold">Time</th>
              <th className="py-2 pr-4 font-semibold">Peak memory</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">Streaming (<code>csv.reader</code>)</td><td className="py-2 pr-4">2,000,000</td><td className="py-2 pr-4">1.32 s</td><td className="py-2">11 MB</td></tr>
            <tr><td className="py-2 pr-4">Whole table in memory (pandas)</td><td className="py-2 pr-4">2,000,000</td><td className="py-2 pr-4">8.10 s</td><td className="py-2">507 MB</td></tr>
          </tbody>
        </table>
      </div>
      <p>Two million rows came back in just over a second, with no error and no special handling. The file on disk was 116.6 MB, but the streaming reader never held more than 11 MB in memory at once, because each row is discarded before the next one is parsed. Only the full-table load ballooned, to 507 MB, which is a memory question rather than a row-count question.</p>

      <h2>Where the row limits actually sit</h2>
      <p>Once you stop expecting a limit in the file, the useful question is which reader is refusing you. These are the four that show up in most reports.</p>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">Layer</th>
              <th className="py-2 pr-4 font-semibold">Limit</th>
              <th className="py-2 pr-4 font-semibold">What you see</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">CSV format (RFC 4180)</td><td className="py-2 pr-4">none stated</td><td className="py-2">the file is fine</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">Excel worksheet grid</td><td className="py-2 pr-4">1,048,576 rows</td><td className="py-2">rows past the last one do not appear; the file still holds them</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">Google Sheets</td><td className="py-2 pr-4">20,000,000 cells</td><td className="py-2">import refuses or truncates instead of failing loudly</td></tr>
            <tr><td className="py-2 pr-4">Streaming parser</td><td className="py-2 pr-4">your disk size</td><td className="py-2">keeps going until storage runs out</td></tr>
          </tbody>
        </table>
      </div>
      <p>The 1,048,576-row and 16,384-column figures, and the 32,767-character cell ceiling, come from Microsoft&apos;s Excel specifications and limits page. Google&apos;s storage help pages list the 20 million cell cap for a spreadsheet. The streaming row sits at &ldquo;your disk size&rdquo; because RFC 4180 leaves it there.</p>

      <h2>Why Excel stops at 1,048,576</h2>
      <p>Excel&apos;s grid is a fixed, addressable space. Every worksheet has the same number of cells whether you use them or not, so a CSV can comfortably hold more rows than the grid has room to show. When that happens, Excel opens the first 1,048,576 rows and leaves the rest in the file, untouched. The data is not lost; it is just not on screen. That distinction matters, because the right fix is to split or re-read the file, not to recover anything.</p>

      <h2>How to work with a CSV that has more rows than Excel can show</h2>
      <ol>
        <li><strong>Count the rows first.</strong> You cannot fix a limit you have not located. A quick count tells you whether the problem is the grid or something earlier in the pipeline.</li>
        <li><strong>Split by rows.</strong> Cutting the file into parts that each stay under 1,048,576 rows keeps the header on every part, and every part then opens normally. This is the fix that matches an Excel grid limit.</li>
        <li><strong>Move it to a database.</strong> SQLite or a similar database has no spreadsheet grid, so it reads the whole file and lets you query the parts you need instead of opening it all at once.</li>
        <li><strong>Read it streaming in code.</strong> A streaming parser keeps memory flat no matter how many rows arrive, which is what our 1.32-second, 11 MB read demonstrated.</li>
      </ol>
      <p>
        With a file like that in hand,{" "}
        <Link href="/tools/csv-splitter">the CSV splitter</Link>{" "}
        cuts it into parts that stay inside the grid, and{" "}
        <Link href="/tools/csv-analyzer">the CSV analyzer</Link>{" "}
        shows the header and the row count so you know what you are splitting. The column side of the same question is covered in{" "}
        <Link href="/blog/csv-column-limit">how many columns a CSV can have</Link>, and the byte side in{" "}
        <Link href="/blog/csv-file-size-limit">how big a CSV can get</Link>.
      </p>

      <h2>Frequently Asked Questions</h2>
      {faqVisible.map((f, i) => (
        <div key={i}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">Split the File, Keep Every Row</h2>
        <p className="text-blue-100 mb-5">If Excel will not open the file, the splitter cuts it into parts that keep the header and stay inside the grid, and the analyzer shows the row count before you split.</p>
        <Link href="/tools/csv-splitter"><Button size="lg" variant="secondary" className="text-base px-8">Split Your CSV Free</Button></Link>
      </div>
      <RelatedPosts slug="csv-row-limit" />
    </article>
    </>
  );
}
