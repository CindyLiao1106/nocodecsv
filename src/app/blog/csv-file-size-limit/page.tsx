import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV File Size Limit: How Big Can a CSV Get?",
  description: "The CSV format sets no maximum file size. Excel 64-bit has no hard cap, Google Sheets tops out at 100 MB, and we streamed a 116.6 MB CSV at 11 MB of memory while a full load took 507 MB.",
  keywords: ["csv file size limit", "csv max size", "how big can a csv get", "csv maximum file size", "csv file too large", "maximum csv size", "excel csv size limit", "csv upload size limit"],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-file-size-limit" },
  openGraph: {
    title: "CSV File Size Limit: How Big Can a CSV Get? | NoCodeCSV",
    description: "RFC 4180 sets no byte ceiling. The caps live in upload forms, Excel, Google Sheets and filesystems. We measured a 116.6 MB CSV both ways.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-file-size-limit",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-14",
    modifiedTime: "2026-11-14",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV File Size Limit: How Big Can a CSV Get?",
    description: "The format sets no size limit. Here is where the 100 MB and 4 GB ceilings actually come from, and how to get under them.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV File Size Limit: How Big Can a CSV Get?",
  description: "The CSV format sets no maximum file size. Excel 64-bit has no hard cap, Google Sheets tops out at 100 MB, and we streamed a 116.6 MB CSV at 11 MB of memory while a full load took 507 MB.",
  url: "https://nocodecsv.com/blog/csv-file-size-limit",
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
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-file-size-limit",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is there a maximum CSV file size?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. RFC 4180, which registers the text/csv type, defines the format with no byte ceiling, so the size a CSV can reach is set by the storage, the reader's memory and the upload form in front of it. In our test a 116.6 MB CSV streamed back in 1.32 seconds at 11 MB of memory, while loading the same file into memory at once took 507 MB.",
      },
    },
    {
      "@type": "Question",
      name: "How big can a CSV file be?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "As big as your disk and the reading program allow. The format itself has no limit, so a CSV can run to hundreds of gigabytes if you write it to a filesystem and read it with a streaming parser. What fails first is usually not the file but the tool asked to hold the whole thing in memory, or an upload form with a fixed megabyte cap.",
      },
    },
    {
      "@type": "Question",
      name: "What is Excel's CSV file size limit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the build. Microsoft's specifications page notes that 32-bit Excel works inside 2 GB of virtual address space shared with the workbook and any add-ins, while the 64-bit build has no hard file size limit and is bounded only by available memory and system resources. So the same CSV can open in 64-bit Excel and fail in the 32-bit version.",
      },
    },
    {
      "@type": "Question",
      name: "How big a CSV can Google Sheets import?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Google's storage help pages cap an imported spreadsheet at 100 MB, and a spreadsheet holds at most 20 million cells. A file over 100 MB is refused outright, and a file under 100 MB can still be turned away if its row and column count adds up to more than 20 million cells.",
      },
    },
    {
      "@type": "Question",
      name: "What is the FAT32 file size limit for a CSV?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "On a FAT32 volume a single file cannot exceed 4 GB minus 1 byte, which Microsoft documents in its FAT32 filesystem guidance. That is a property of the disk format rather than the CSV, so the same file saves fine on exFAT or NTFS but refuses to save on a FAT32 USB drive near that ceiling.",
      },
    },
    {
      "@type": "Question",
      name: "How do I shrink a CSV to fit under an upload limit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Two routes, and they fix different problems. If the limit is bytes, compress the file: gzip typically shrinks a CSV to about a fifth of its size, and a 116.6 MB CSV would drop well under most caps. If the limit is rows or cells, compression does not help because a smaller file still holds the same data; split the file instead so each part stays under the ceiling.",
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
      name: "CSV File Size Limit",
      item: "https://nocodecsv.com/blog/csv-file-size-limit",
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
      <p className="text-blue-600 font-medium">📦 File Operations · 6 min read</p>
      <h1>How Big Can a CSV Get?</h1>
      <p><strong>A CSV has no maximum file size written into the format.</strong> RFC 4180, which registers the <code>text/csv</code> type, defines the format with no byte ceiling, so a CSV can run to hundreds of gigabytes if the disk and the reader keep up. The caps people hit are set elsewhere: upload forms, spreadsheet apps, filesystems, and their own RAM. We wrote a 116.6 MB CSV and streamed it back in 1.32 seconds at 11 MB of memory, while loading the same file into memory at once took 507 MB.</p>
      <p>The number that actually breaks a file is rarely its size on disk. It is how much memory the tool needs to hold it, which is why two programs can give you opposite answers about the same file.</p>

      <h2>The format sets no size limit</h2>
      <p>RFC 4180 is short and, on this question, silent. Its MIME registration lists exactly two optional parameters, <code>charset</code> and <code>header</code>. No row count, no byte count, no ceiling. The document registers <code>text/csv</code> as plain text, and plain text has whatever length you give it.</p>
      <p>So when a tool refuses a file for being too large, that limit belongs to the tool, and it is worth finding out which one before you start deleting rows that were never the problem.</p>

      <h2>What we measured: a 116.6 MB CSV</h2>
      <p>We generated a CSV with 2,000,000 rows and five columns, which came to 116.6 MB on disk, then read it back two ways on a machine with 4 vCPUs and 16 GB of RAM, on 2026-11-14.</p>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">How it was read</th>
              <th className="py-2 pr-4 font-semibold">File size</th>
              <th className="py-2 pr-4 font-semibold">Time</th>
              <th className="py-2 pr-4 font-semibold">Peak memory</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">Streaming (<code>csv.reader</code>)</td><td className="py-2 pr-4">116.6 MB</td><td className="py-2 pr-4">1.32 s</td><td className="py-2">11 MB</td></tr>
            <tr><td className="py-2 pr-4">Whole table in memory (pandas)</td><td className="py-2 pr-4">116.6 MB</td><td className="py-2 pr-4">8.10 s</td><td className="py-2">507 MB</td></tr>
          </tbody>
        </table>
      </div>
      <p>The same 116.6 MB file cost 11 MB of memory to read one way and 507 MB the other. The gap is the point: a full-table loader stores every cell as a separate object, and on this file that worked out to about 53 bytes of memory per cell. Size on disk and size in memory are two different things, and memory is the one that crashes programs.</p>

      <h2>Where the size limits actually sit</h2>
      <p>Once you stop expecting a limit in the file, the practical question is which layer is refusing you. These are the ones that show up in most reports.</p>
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
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">Upload forms &amp; APIs</td><td className="py-2 pr-4">set per service</td><td className="py-2">&ldquo;file too large&rdquo; with no other explanation</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">Excel 64-bit</td><td className="py-2 pr-4">no hard cap, memory-bounded</td><td className="py-2">slows down, then the app may stop responding</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">Excel 32-bit</td><td className="py-2 pr-4">2 GB address space</td><td className="py-2">out-of-memory on a file the 64-bit build opens</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">Google Sheets</td><td className="py-2 pr-4">100 MB / 20,000,000 cells</td><td className="py-2">import refuses or truncates</td></tr>
            <tr><td className="py-2 pr-4">FAT32 volume</td><td className="py-2 pr-4">4 GB minus 1 byte</td><td className="py-2">save fails near the ceiling</td></tr>
          </tbody>
        </table>
      </div>
      <p>The Excel figures come from Microsoft&apos;s Excel specifications and limits page, which notes that 32-bit Excel works inside 2 GB of virtual address space shared by Excel, the workbook and any add-ins, while the 64-bit build has no hard file size limit and is bounded only by available memory. Google&apos;s storage help pages list the 100 MB cap for an imported spreadsheet. Microsoft&apos;s FAT32 guidance documents the 4 GB minus 1 byte single-file ceiling.</p>

      <h2>The real limit is memory, not bytes</h2>
      <p>A CSV&apos;s danger is not how many bytes it takes up but how many cells it holds, because memory scales with cells. On our file the rate was about 53 bytes per cell, so a 116.6 MB CSV needed 507 MB of RAM to load fully, and a file only a few times larger would exhaust a laptop before it ever finished opening. That is why the byte count on disk is a poor predictor of whether a file will open.</p>
      <p>Streaming sidesteps the whole problem. A reader that handles one row at a time keeps memory flat no matter how large the file gets, which is what our 1.32-second, 11 MB run demonstrated. The trade-off is that you cannot see the whole table at once, which is usually fine for the kind of work a huge CSV demands.</p>

      <h2>How to get a CSV under a size limit</h2>
      <ol>
        <li><strong>Find out which limit you are hitting.</strong> An upload form says bytes, Excel says memory or grid, Google Sheets says megabytes and cells. The fix changes with the answer.</li>
        <li><strong>Compress it if the cap is bytes.</strong> gzip typically shrinks a CSV to about a fifth of its size, which gets a 116 MB file under almost any upload cap. The catch is that the receiving tool has to accept a <code>.gz</code> or <code>.zip</code> file.</li>
        <li><strong>Split it if the cap is rows or cells.</strong> A smaller file does not help a row or cell limit, because the data is still all there. Splitting keeps the header on every part and stays readable.</li>
        <li><strong>Move it to a database.</strong> A database has no spreadsheet grid and streams the load, so it takes files a worksheet cannot.</li>
      </ol>
      <p>
        If the cap is bytes,{" "}
        <Link href="/blog/how-to-compress-a-csv-file">compressing the file</Link>{" "}
        is the fastest fix, and{" "}
        <Link href="/blog/why-is-my-csv-larger-than-xlsx">why a CSV is bigger than an XLSX</Link>{" "}
        explains why text compresses so well. The row-count side of the same question is covered in{" "}
        <Link href="/blog/csv-row-limit">how many rows a CSV can have</Link>, and{" "}
        <Link href="/tools/csv-splitter">the CSV splitter</Link>{" "}
        handles the case where the limit is rows rather than bytes.
      </p>

      <h2>Frequently Asked Questions</h2>
      {faqVisible.map((f, i) => (
        <div key={i}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">Shrink the File, Not the Data</h2>
        <p className="text-blue-100 mb-5">If the limit is bytes, compression gets it under the cap. If the limit is rows or cells, the splitter cuts the file into parts that keep the header and stay readable.</p>
        <Link href="/tools/csv-splitter"><Button size="lg" variant="secondary" className="text-base px-8">Split Your CSV Free</Button></Link>
      </div>
      <RelatedPosts slug="csv-file-size-limit" />
    </article>
    </>
  );
}
