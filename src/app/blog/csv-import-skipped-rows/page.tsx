import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV Import Skipped Rows? Where They Went and How to Get Them Back",
  description: "Rows do not vanish on their own. They hit a row or cell ceiling, get swallowed by an unclosed quote, or sit above the row the importer started from. Here is how to tell which one happened.",
  keywords: ["csv import skipped rows", "csv missing rows", "csv rows disappeared", "csv only imported some rows", "csv row limit excel", "google sheets csv rows missing"],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-import-skipped-rows" },
  openGraph: {
    title: "CSV Import Skipped Rows? Four Causes, Four Checks | NoCodeCSV",
    description: "Row ceiling, cell ceiling, unclosed quote, or a start-row setting. Each one leaves a different trace in the file.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-import-skipped-rows",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-06",
    modifiedTime: "2026-11-06",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV Import Skipped Rows? Where They Went",
    description: "Sixty thousand rows in, four hundred out. The count tells you which of the four causes you are looking at.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV Import Skipped Rows? Where They Went and How to Get Them Back",
  description: "Rows are lost to a row ceiling, a cell ceiling, an unclosed quote, or a start-row setting. How to identify which one before re-importing.",
  url: "https://nocodecsv.com/blog/csv-import-skipped-rows",
  datePublished: "2026-11-06",
  dateModified: "2026-11-06",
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
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-import-skipped-rows",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why did only some of my CSV rows import into Excel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The most common cause is the row ceiling. Microsoft's published Excel specifications put a worksheet at 1,048,576 rows, and a CSV with more than that is truncated on open with no error dialog. The second most common cause is an unclosed double quote earlier in the file, which makes the parser read several real rows as one long field.",
      },
    },
    {
      "@type": "Question",
      name: "How do I count the rows in a CSV without opening it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "wc -l file.csv counts newline characters, which is close but not exact: a field containing a quoted line break adds one, and a file with no trailing newline loses one. For a definitive count use a CSV parser, read the file with Python's csv module and report reader.line_num, which counts physical lines while respecting quoting.",
      },
    },
    {
      "@type": "Question",
      name: "Why are my CSV rows missing in Google Sheets but fine in Excel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Google Sheets caps a spreadsheet at 10,000,000 cells, according to Google's published editor limits, and the cap counts cells rather than rows. A 40-column file therefore runs out at 250,000 rows. Past the limit the import stops rather than failing loudly, so the file looks short rather than broken.",
      },
    },
    {
      "@type": "Question",
      name: "Can a blank line in a CSV make rows disappear?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A blank line on its own is usually skipped silently. The problem is a line that used to be blank and now contains a single delimiter or a stray space: some parsers count it as a one-field record, others as an error, and the field count for everything after it can shift. Strip whitespace-only lines before importing.",
      },
    },
    {
      "@type": "Question",
      name: "What does an unclosed quote do to the rest of the file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It flips the parser into quoted mode, so commas and line breaks stop being separators until another double quote appears. Hundreds of rows can collapse into one cell. If the total row count is much lower than expected and one cell contains a wall of text, count the double quotes in the file: an odd number means one is unclosed.",
      },
    },
  ],
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://nocodecsv.com"
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: "https://nocodecsv.com/blog"
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "CSV Import Skipped Rows",
      item: "https://nocodecsv.com/blog/csv-import-skipped-rows"
    }
  ]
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
      <p className="text-blue-600 font-medium">🧹 Data Cleaning · 8 min read</p>
      <h1>CSV Import Skipped Rows? Where They Went and How to Get Them Back</h1>
      <p><strong>Nothing deletes rows silently except a ceiling or a broken quote, and the count tells you which.</strong> If the imported row count is a round limit such as 1,048,575 or a suspiciously clean fraction of the original, you hit a ceiling. If it is wildly short and one cell contains a wall of text, an unclosed double quote ate the rows. If it is short by a small fixed number, an import setting started reading below the top of the file.</p>
      <p>Count first, diagnose second. Re-importing before you know the number just produces the same short file with more of your afternoon gone.</p>

      <h2>Step One: Get Three Numbers</h2>
      <p>You need the row count in the source file, the row count after import, and the width in columns. The gap between the first two narrows the cause to one of four.</p>
      <pre><code>{`wc -l shipments.csv        # physical lines, fast, ignores quoting
head -1 shipments.csv      # header, to count columns
tail -2 shipments.csv      # confirm the file is not truncated`}</code></pre>
      <p><code>wc -l</code> counts newline characters, so a field containing a quoted line break inflates it by one and a file without a final newline deflates it by one. For a number you can defend, let a real parser count:</p>
      <pre><code>{`import csv
with open("shipments.csv", newline="", encoding="utf-8") as f:
    rows = sum(1 for _ in csv.reader(f))
print(rows - 1, "data rows")`}</code></pre>

      <h2>Cause 1: The Row Ceiling</h2>
      <p>Excel stops at 1,048,576 rows per worksheet, per Microsoft's published Excel specifications. Open a longer CSV in Excel and the extra rows are gone, with no dialog and no marker at the bottom. If your import ended on exactly 1,048,575 data rows plus a header, you are looking at the ceiling, not at data corruption.</p>
      <p>The fix is not to reshape the file; it is to stop handing a 3 million row CSV to Excel. Split it into chunks that each fit, one file per region or per month, and keep the whole file for a tool that can hold it. The <Link href="/tools/csv-splitter">CSV splitter</Link> does this by row count and leaves every part with the header row intact. The <Link href="/blog/excel-row-limit">row limit page</Link> covers the neighbouring symptom, where the file opens but the total is wrong.</p>

      <h2>Cause 2: The Cell Ceiling in Google Sheets</h2>
      <p>Sheets applies a different limit, and it is cells rather than rows: 10,000,000 cells per spreadsheet, per Google's published editor limits. Divide that by your column count and you get the real row ceiling. Ten columns buys a million rows; forty columns buys 250,000. A wide export that imports "partially" into Sheets and completely into a database is usually a cell ceiling, not a parsing failure.</p>

      <h2>Cause 3: An Unclosed Double Quote</h2>
      <p>This is the one that produces bizarre symptoms. RFC 4180 says a field containing a comma, a line break or a double quote must be wrapped in double quotes, and a literal double quote inside such a field is written twice. Miss the closing quote and the parser stays in quoted mode. Commas stop separating fields. Line breaks stop ending records. The next few hundred rows become one enormous cell, and the row count collapses.</p>
      <p>Two checks catch it. Count the double quotes in the file; an odd total means one is unclosed. And look at the largest cell in the imported sheet: if a single cell holds text from several rows, that cell starts at the damage. Repair it by closing the quote at the right place and doubling any quote characters inside the text, not by deleting the row. If the row counts are off in the other direction, too many columns rather than too few rows, start with <Link href="/blog/csv-wrong-number-of-columns">the column mismatch walkthrough</Link> instead.</p>

      <h2>Cause 4: The Importer Started Below the Top</h2>
      <p>Import dialogs carry settings that quietly drop the beginning of a file. Excel's text import has a "start import at row" box. Power Query asks which row holds the headers, and if you accept the detected value on a file with three title lines above the header, those three lines become your column names and the real header becomes a data row. A shortfall of exactly the number of preamble lines is the fingerprint.</p>
      <p>Also check the boring explanation before the exotic one: an auto-filter left switched on hides rows without removing them, and a table range that stopped at row 5,000 makes the rest of the data invisible while it sits in the file. Click the filter off and look at the last populated row number in the sheet.</p>

      <h2>The Small Stuff That Adds Up</h2>
      <p>Whitespace-only lines and lines containing a single trailing comma are handled differently by different parsers. Some skip them, some read them as one-field records, and a one-field record in a forty-field file can make a strict loader abort at that line and keep nothing after it. Strip whitespace-only lines and blank trailing lines before importing. A stray delimiter at the end of every row is a different problem: it creates an unnamed extra column rather than losing rows, and it is worth cleaning anyway so the schema matches the header.</p>
      <p>Duplicate header rows are the other frequent surprise. A file assembled from several exports often repeats the header mid-file; the importer reads the second one as data, and any numeric column becomes text from that point on. Find them with a quick scan for the header's first cell value, then remove the repeats.</p>

      <h2>Recovering Without Re-Exporting</h2>
      <p>If the source file itself is complete, you never need to ask anyone for a re-export. Split it, strip the whitespace lines, fix the quotes, and import again with the header row set explicitly. If the source file is short, the loss happened upstream, and no amount of import fiddling will bring rows back that were never written; compare the file against the system that produced it, using a row count and a checksum on a couple of columns rather than eyeballing the tail.</p>
      <p>A file that opens with no data at all is a different fault. The <Link href="/blog/csv-not-loading-data">empty import checklist</Link> covers the six reasons a CSV arrives blank, and <Link href="/blog/count-rows-in-csv-file">counting rows properly</Link> explains why the number your editor shows and the number your database reports rarely match.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Why did only some of my CSV rows import into Excel?</h3>
      <p>Usually the 1,048,576 row ceiling from Microsoft's Excel specifications, which truncates on open with no error dialog. Second most common is an unclosed double quote earlier in the file, which makes the parser read several real rows as one long field.</p>
      <h3>How do I count rows in a CSV without opening it?</h3>
      <p><code>wc -l</code> counts newlines, which is close but not exact. For a number you can defend, read the file with Python's <code>csv</code> module and count records; it respects quoting, so a field with a line break inside does not inflate the total.</p>
      <h3>Why do rows go missing in Google Sheets but not in Excel?</h3>
      <p>Sheets caps a spreadsheet at 10,000,000 cells, per Google's editor limits, and cells are not rows. A forty-column file runs out around 250,000 rows, and the import stops quietly rather than reporting a failure.</p>
      <h3>Can a blank line make rows disappear?</h3>
      <p>A truly empty line usually gets skipped. A line with a single stray delimiter or a space is read inconsistently across parsers, and in a strict loader it can terminate the import. Strip whitespace-only lines before you try again.</p>
      <h3>What does an unclosed quote do to the rest of the file?</h3>
      <p>It keeps the parser in quoted mode, so commas and newlines stop separating anything until the next double quote. Hundreds of rows can merge into one cell. An odd number of double quotes in the file is the giveaway.</p>

      <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">Count Before You Re-Import</h2>
        <p className="text-blue-100 mb-5">The analyzer reports real row and column counts, plus any row whose width disagrees with the header, all in the browser.</p>
        <Link href="/tools/csv-analyzer"><Button size="lg" variant="secondary" className="text-base px-8">Analyze Your CSV Free</Button></Link>
      </div>
      <RelatedPosts slug="csv-import-skipped-rows" />
    </article>
    </>
  );
}
