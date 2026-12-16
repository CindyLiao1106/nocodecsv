import type { Metadata } from "next";
import Link from "next/link";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV vs CSV UTF-8: What the Two Excel Options Actually Write",
  description:
    "Excel's Save As list has both CSV and CSV UTF-8, and they produce different bytes. What each one writes, why the BOM exists, when it breaks an import, and how to check which one you saved.",
  keywords: [
    "csv vs csv utf-8",
    "csv utf-8 meaning",
    "excel csv utf-8 difference",
    "which csv to save in excel",
    "csv utf-8 bom",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-vs-csv-utf-8" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "CSV vs CSV UTF-8: What the Two Excel Options Actually Write | NoCodeCSV",
    description:
      "Same extension, different bytes. What Excel writes under each option, and how to tell them apart with a hex dump.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-vs-csv-utf-8",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-09",
    modifiedTime: "2026-11-09",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV vs CSV UTF-8: What the Two Excel Options Actually Write | NoCodeCSV",
    description:
      "Same extension, different bytes. What Excel writes under each option, and how to tell them apart with a hex dump.",
    images: ["https://nocodecsv.com/og-image.png"],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV vs CSV UTF-8: What the Two Excel Options Actually Write",
  description:
    "Excel's Save As list has both CSV and CSV UTF-8, and they produce different bytes. What each one writes, why the BOM exists, and when it breaks an import.",
  datePublished: "2026-11-09",
  dateModified: "2026-11-09",
  author: { "@type": "Organization", name: "NoCodeCSV" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  image: ["https://nocodecsv.com/og-image.png"],
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-vs-csv-utf-8",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the difference between CSV and CSV UTF-8 in Excel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Plain CSV saves in the Windows ANSI code page of the machine doing the save, so characters outside that page are lost or replaced with question marks. CSV UTF-8 saves the same data as UTF-8 and starts the file with a byte order mark. The extension is identical, which is why the two are easy to confuse.",
      },
    },
    {
      "@type": "Question",
      name: "Should I always save as CSV UTF-8?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. If every value is plain ASCII, the two files are byte-identical in content apart from the three BOM bytes, and some older importers reject a file that starts with them. Use CSV UTF-8 when the data contains accents, currency symbols, CJK text or emoji, or when a person will open the file in Excel by double-clicking.",
      },
    },
    {
      "@type": "Question",
      name: "Why does my CSV UTF-8 file show ï»¿ in the first cell?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "That is the byte order mark being decoded as text. The file starts with EF BB BF, and a reader that assumes UTF-8 without expecting a BOM renders those three bytes as the characters ï, » and ¿. Read with utf-8-sig in Python, or strip the first three bytes before parsing.",
      },
    },
    {
      "@type": "Question",
      name: "Does Google Sheets and Python read CSV UTF-8 correctly?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Google Sheets detects the BOM and imports the file correctly. Python's csv module does not strip it: opening with encoding=\"utf-8\" leaves the BOM attached to the first header name, so row[\"id\"] fails while row[\"\\ufeffid\"] works. Open with encoding=\"utf-8-sig\" instead.",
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
      name: "CSV vs CSV UTF-8: What the Two Excel Options Actually Write",
      item: "https://nocodecsv.com/blog/csv-vs-csv-utf-8",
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
        CSV vs CSV UTF-8: What the Two Excel Options Actually Write
      </h1>
      <p className="text-lg text-zinc-700 leading-relaxed">
        Both entries in Excel&apos;s Save As list end in .csv. They do not produce the same file, and the one people
        pick by habit is usually the wrong one.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Quick answer</h2>
      <p className="text-zinc-700 leading-relaxed">
        <strong>CSV (Comma delimited)</strong> writes the file in the Windows ANSI code page of the machine doing the
        save. <strong>CSV UTF-8</strong> writes UTF-8 and puts a three-byte order mark at the start. If any value
        contains an accent, a currency symbol, CJK text or an emoji, and anything other than that same Excel will read
        the file, save as CSV UTF-8. If the data is pure ASCII and goes into an old system that chokes on a file
        starting with invisible bytes, plain CSV is safer.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        Neither option is &quot;newer&quot; in a way that makes it a default. Microsoft lists both because the
        encodings solve different problems, and the labels do not mention encoding at all.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">What each option writes, in bytes</h2>
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">Save as type</th>
              <th className="py-2 pr-4 font-semibold">Encoding</th>
              <th className="py-2 pr-4 font-semibold">Leading bytes</th>
              <th className="py-2 font-semibold">What happens to &quot;Café&quot;</th>
            </tr>
          </thead>
          <tbody className="text-zinc-700">
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">CSV (Comma delimited)</td>
              <td className="py-2 pr-4">System ANSI code page (Windows-1252 on a Western install)</td>
              <td className="py-2 pr-4">Starts at the first header letter</td>
              <td className="py-2">Survives as one byte, E9. The same byte is invalid UTF-8.</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">CSV UTF-8 (Comma delimited)</td>
              <td className="py-2 pr-4">UTF-8</td>
              <td className="py-2 pr-4">EF BB BF, the byte order mark</td>
              <td className="py-2">Survives as two bytes, C3 A9. Every character in Unicode can be written.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-zinc-700 leading-relaxed mt-4">
        On a machine set to a Western European locale, the plain option is a single-byte encoding that covers roughly
        250 characters. Any character outside that set is replaced at save time and there is no error message. That is
        the failure people notice weeks later, when a supplier name reads{" "}
        <code className="text-sm bg-zinc-100 px-1 rounded">MÃ¼ller</code> in someone else&apos;s system.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Why the BOM exists at all</h2>
      <p className="text-zinc-700 leading-relaxed">
        Double-click a UTF-8 CSV without a BOM and Excel may open it in the ANSI code page, because a bare .csv carries
        no declaration of its encoding. RFC 4180 defines the record and field structure and registers the{" "}
        <code className="text-sm bg-zinc-100 px-1 rounded">text/csv</code> media type with an optional charset
        parameter, but the file itself has nowhere to put that parameter, and Excel does not read the media type from
        disk anyway.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        The BOM is the workaround. Those three bytes are a Unicode signature that Excel recognises, so it switches to
        UTF-8 before parsing. This is why CSV UTF-8 opens correctly by double-click on the same machine where a
        hand-made UTF-8 file looks like mojibake.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">The BOM&apos;s side effect</h2>
      <p className="text-zinc-700 leading-relaxed">
        The same three bytes break strict readers. A parser told to expect UTF-8 without a signature treats EF BB BF
        as ordinary characters, which renders as <code className="text-sm bg-zinc-100 px-1 rounded">ï»¿</code> glued
        to the first header. The columns look shifted by one and the first lookup fails.
      </p>
      <pre className="bg-zinc-50 border border-zinc-200 rounded p-4 overflow-x-auto text-sm mt-4">
        <code>{`with open("export.csv", newline="", encoding="utf-8-sig") as f:
    rows = list(csv.DictReader(f))   # first header is "id", not "\\ufeffid"`}</code>
      </pre>
      <p className="text-zinc-700 leading-relaxed">
        In Python, <code className="text-sm bg-zinc-100 px-1 rounded">utf-8-sig</code> removes the mark if present and
        behaves like <code className="text-sm bg-zinc-100 px-1 rounded">utf-8</code> if not, so it is safe on both
        versions of the file. Google Sheets, LibreOffice and most modern libraries detect the BOM on their own. Older
        Java and PHP readers and a fair number of ERP importers do not.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Check which one you actually saved</h2>
      <p className="text-zinc-700 leading-relaxed">
        Do not trust the filename. Look at the first three bytes:
      </p>
      <pre className="bg-zinc-50 border border-zinc-200 rounded p-4 overflow-x-auto text-sm mt-4">
        <code>{`# macOS / Linux
head -c 3 export.csv | od -An -tx1
# ef bb bf  -> UTF-8 with BOM
# 69 64 2c  -> starts with "id," so no BOM

# Windows PowerShell
Format-Hex -Path export.csv -Count 3`}</code>
      </pre>
      <p className="text-zinc-700 leading-relaxed">
        If the bytes start with the header text, the file is either ASCII or ANSI, and you cannot tell those apart
        from the first line alone. Load a row containing a known accented value in a text editor set to UTF-8; if it
        shows a replacement character, the file is not UTF-8.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">When plain CSV is still correct</h2>
      <p className="text-zinc-700 leading-relaxed">
        Plenty of importers are older than UTF-8 support. Bank feeds, customs systems and some label printers expect a
        single-byte encoding and reject anything else, BOM included. If the receiving system documents its encoding,
        match it. If it documents nothing and the data is all ASCII, plain CSV produces the file with the fewest
        surprises, because there are no invisible bytes in front of the first header.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        A third case people hit: on a Windows install whose list separator is a comma decimal locale, Excel writes
        semicolons instead of commas. That is a delimiter issue rather than an encoding one, and it is covered in{" "}
        <Link className="text-blue-600 underline" href="/blog/csv-delimiter-options">
          the delimiter options explained
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">A short decision rule</h2>
      <ul className="list-disc pl-6 text-zinc-700 leading-relaxed space-y-2 mt-4">
        <li>Only ASCII in the data, and the consumer is unknown or old: plain CSV.</li>
        <li>Any non-ASCII character, and a human will open it in Excel: CSV UTF-8.</li>
        <li>Any non-ASCII character, and code will parse it: UTF-8 without a BOM, produced by your own script.</li>
        <li>Round-tripping through Excel more than once: CSV UTF-8, or leading zeros and long numbers get rewritten.</li>
      </ul>
      <p className="text-zinc-700 leading-relaxed mt-4">
        If the file already came out garbled, <Link className="text-blue-600 underline" href="/blog/fix-garbled-csv-in-excel">
          the repair steps for garbled text in Excel
        </Link>{" "}
        cover the re-import path, and{" "}
        <Link className="text-blue-600 underline" href="/blog/keep-leading-zeros-in-csv">
          keeping leading zeros
        </Link>{" "}
        covers the other thing Save As quietly changes.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">FAQ</h2>
      <h3 className="text-lg font-semibold mt-6 mb-2">What is the difference between CSV and CSV UTF-8 in Excel?</h3>
      <p className="text-zinc-700 leading-relaxed">
        Plain CSV saves in the Windows ANSI code page of the machine doing the save, so characters outside that page
        are lost or replaced with question marks. CSV UTF-8 saves the same data as UTF-8 and starts the file with a
        byte order mark. The extension is identical, which is why the two are easy to confuse.
      </p>
      <h3 className="text-lg font-semibold mt-6 mb-2">Should I always save as CSV UTF-8?</h3>
      <p className="text-zinc-700 leading-relaxed">
        No. If every value is plain ASCII, the two files are byte-identical in content apart from the three BOM bytes,
        and some older importers reject a file that starts with them. Use CSV UTF-8 when the data contains accents,
        currency symbols, CJK text or emoji, or when a person will open the file in Excel by double-clicking.
      </p>
      <h3 className="text-lg font-semibold mt-6 mb-2">Why does my CSV UTF-8 file show ï»¿ in the first cell?</h3>
      <p className="text-zinc-700 leading-relaxed">
        That is the byte order mark being decoded as text. The file starts with EF BB BF, and a reader that assumes
        UTF-8 without expecting a BOM renders those three bytes as the characters ï, » and ¿. Read with utf-8-sig in
        Python, or strip the first three bytes before parsing.
      </p>
      <h3 className="text-lg font-semibold mt-6 mb-2">Do Google Sheets and Python read CSV UTF-8 correctly?</h3>
      <p className="text-zinc-700 leading-relaxed">
        Google Sheets detects the BOM and imports the file correctly. Python&apos;s csv module does not strip it:
        opening with encoding=&quot;utf-8&quot; leaves the BOM attached to the first header name, so row[&quot;id&quot;]
        fails while the same key with a leading \ufeff works. Open with encoding=&quot;utf-8-sig&quot; instead.
      </p>

      <div className="mt-10 p-6 bg-zinc-50 border border-zinc-200 rounded">
        <h2 className="text-xl font-semibold mb-2">Check a file before it reaches the importer</h2>
        <p className="text-zinc-700 leading-relaxed">
          The <Link className="text-blue-600 underline" href="/blog/check-csv-file-for-errors">seven-point CSV
          check</Link> catches encoding, delimiter and field-count problems in one pass. If the file is too large for a
          spreadsheet, <Link className="text-blue-600 underline" href="/tools/csv-analyzer">the CSV analyzer</Link>{" "}
          reads it without a row ceiling.
        </p>
      </div>

      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/csv-file-encoding">
          CSV File Encoding: UTF-8, ANSI and What Breaks
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/convert-excel-to-csv-free-online">
          Convert Excel to CSV Without Losing the Encoding
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/csv-download-opens-in-browser">
          Why a CSV Download Opens in the Browser Instead of Excel
        </Link>
      </div>

      <RelatedPosts slug="csv-vs-csv-utf-8" />
    </article>
  );
}
