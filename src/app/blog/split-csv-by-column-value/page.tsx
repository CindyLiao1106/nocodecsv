import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "How to Split a CSV by Column Value (One File per Category)",
  description:
    "Splitting by row count gives you sized chunks; splitting by column value gives you one file per category. Three ways to do it, the filename problem nobody warns you about, and how to check the output.",
  keywords: [
    "split csv by column value",
    "split csv into multiple files by column",
    "csv split by category",
    "one csv per region",
    "split csv by department",
    "group csv rows into separate files",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/split-csv-by-column-value" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "How to Split a CSV by Column Value",
    description:
      "One file per region, per client, per month: how to group rows by a column value and what breaks when you do.",
    type: "article",
    url: "https://nocodecsv.com/blog/split-csv-by-column-value",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-05",
    modifiedTime: "2026-11-05",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Split a CSV by Column Value",
    description: "One file per category, three ways, plus the filename trap.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Split a CSV by Column Value (One File per Category)",
  description:
    "Grouping CSV rows into one file per distinct value in a column, by spreadsheet, script or browser tool.",
  url: "https://nocodecsv.com/blog/split-csv-by-column-value",
  datePublished: "2026-11-05",
  dateModified: "2026-11-05",
  inLanguage: "en",
  author: { "@type": "Organization", name: "NoCodeCSV Team" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  mainEntityOfPage: "https://nocodecsv.com/blog/split-csv-by-column-value",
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
      name: "Split a CSV by column value",
      item: "https://nocodecsv.com/blog/split-csv-by-column-value",
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the difference between splitting by rows and splitting by column value?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Splitting by rows cuts the file into equal pieces, so a 200,000-row file becomes four files of 50,000 rows whether or not a client or region is broken across the cut. Splitting by column value sorts first and writes one file per distinct value, so every row for a given region, client or month ends up together in the same file. Use the first when a program has a size limit, the second when a person or system downstream needs one file per category.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to sort the file before splitting by column value?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No, if the tool groups rows by the value it finds. Sorting first is what the manual spreadsheet method requires, because there you have to keep each group contiguous before copying it out. A script or a browser splitter that writes to a dictionary or a map does not care about the original order, and the row order inside each output file follows the input order.",
      },
    },
    {
      "@type": "Question",
      name: "Why did some output files fail to save or open?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Almost always the filename. Column values are copied into file names by most tools, and values containing a slash, a colon, an asterisk, a question mark, a quote, a pipe or angle brackets are illegal in a Windows filename. Values with leading or trailing spaces, or a period at the end, also fail. Sanitise the value before it becomes a name, and decide in advance what to call rows where the column is empty.",
      },
    },
    {
      "@type": "Question",
      name: "How do I check that no rows were lost in the split?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Count the data rows in the source and in the outputs, and compare the totals. The source count is one less than the number of lines only if the file ends with a line break and has no embedded line breaks inside quoted fields, which is why a line count is a poor check on a file with multi-line values. Counting records rather than lines, or counting lines and comparing the sum of the parts to the whole, catches both dropped rows and rows written twice.",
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
        <p className="text-blue-600 font-medium">📂 File Operations · 6 min read</p>

        <h1>How to Split a CSV by Column Value (One File per Category)</h1>

        <p>
          <strong>Pick the column, group the rows by its values, and write one file per group with the
          header repeated in each.</strong> That is the whole operation, and there are three ways to
          do it: filter-and-copy in a spreadsheet, a short Python script, or a browser splitter that
          takes the column name as an input. The method matters less than the two things people get
          wrong: filenames built from data, and no way to prove that every row landed somewhere.
        </p>

        <p>
          If what you actually need is a size cut, because a program refuses anything above a certain
          number of rows, that is a different job and{" "}
          <Link href="/blog/split-large-csv-file-online">splitting a large CSV by size</Link> covers
          it. This page is for the case where the file has to come apart along a category: one file
          per region, per salesperson, per client, per month.
        </p>

        <h2>First, decide what counts as a distinct value</h2>

        <p>
          The number of output files is the number of distinct values in that column, after you decide
          how to treat case and whitespace. A column holding <code>North</code>, <code>north</code>{" "}
          and <code>North </code> looks like three categories to a strict comparison and one to a
          human. Trim the whitespace and normalise the case first, or you will finish with three files
          that should have been one.
        </p>

        <p>
          Two edge cases are worth settling before the split rather than after. Rows where the column
          is empty: they form their own group, and the tool will try to name the file after nothing.
          And columns with a high cardinality, such as an order ID or a timestamp, where the number of
          distinct values runs into the thousands and you get thousands of files.
        </p>

        <h2>Method 1: Excel, for a file you can see the end of</h2>

        <p>
          Workable up to roughly a few thousand rows and a handful of categories, painful beyond that.
        </p>

        <ol>
          <li>Sort the table by the column you are splitting on, so equal values sit together.</li>
          <li>
            Turn on <strong>Data → Filter</strong> and pick one value. Copy the visible rows, paste
            them into a new sheet, and save that sheet as CSV.
          </li>
          <li>Repeat for every value.</li>
        </ol>

        <p>
          The failure mode here is the filter itself: copying a filtered range can bring hidden rows
          with it depending on how you select, and pasting into a new sheet silently drops the header
          unless you copy it too. Both mistakes produce files that look right and are wrong, which is
          worse than an obvious error.
        </p>

        <h2>Method 2: a browser splitter, for a one-off</h2>

        <p>
          Point the tool at the file, name the column, and it writes a zip with one CSV per value.
          Nothing to install and nothing leaves the browser when the tool runs client-side. Ours does
          the grouping and the size cut in the same pass, so a category that is still too large for the
          destination program can be chunked at the same time:{" "}
          <Link href="/tools/csv-splitter">CSV splitter</Link>.
        </p>

        <p>
          Check what the tool does with the header row before you run it, and check whether it quotes
          fields that contain commas. A splitter that writes unquoted output will corrupt any row
          whose address or product name contains a comma, and the damage only shows up when the file is
          read back.
        </p>

        <h2>Method 3: Python, when it has to run again next month</h2>

        <p>
          The <code>csv</code> module in the standard library handles the quoting rules for you, which
          is the reason to use it rather than splitting lines by hand. RFC 4180, the document that
          registers the format, allows a field to contain the delimiter or a line break as long as the
          field is wrapped in double quotes, so a file can have fewer physical lines than records.
        </p>

        <pre>
          <code>{`import csv, os, re
from collections import defaultdict

src = "orders.csv"
col = "region"
out = "split"

rows = defaultdict(list)
with open(src, newline="", encoding="utf-8-sig") as f:
    reader = csv.DictReader(f)
    fieldnames = reader.fieldnames
    for row in reader:
        rows[(row[col] or "blank").strip()].append(row)

os.makedirs(out, exist_ok=True)
for value, group in rows.items():
    safe = re.sub(r'[\\\\/:*?"<>|]', "_", value).strip(". ")
    path = os.path.join(out, f"{safe or 'blank'}.csv")
    with open(path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(group)
    print(f"{value!r} -> {len(group)} rows")`}</code>
        </pre>

        <p>
          Three details in that script are doing real work. <code>newline=&quot;&quot;</code> on both
          the reader and the writer stops the csv module from doubling line breaks on Windows.{" "}
          <code>encoding=&quot;utf-8-sig&quot;</code> on the input swallows the byte order mark that
          Excel writes when it saves CSV, which otherwise ends up glued to the first header name. And
          the <code>re.sub</code> call strips the characters that cannot appear in a Windows filename.
        </p>

        <h2>The filename problem is the real one</h2>

        <p>
          Every tool that writes one file per value is copying data into a filename, and data does not
          respect the filesystem. These characters are refused by Windows and are worth removing
          everywhere so the same output works on any machine: <code>\ / : * ? &quot; &lt; &gt; |</code>.
        </p>

        <p>
          Dates are the usual culprit. A value like <code>2026/11/05</code> creates a path three
          directories deep instead of a file, and macOS turns the colon in <code>2026:11:05</code> into
          something else again. Spaces at the start or end of a name, and a name ending in a period,
          also fail on Windows. Replace the offending characters with an underscore and trim the
          whitespace, then look at the list of output files before trusting them.
        </p>

        <h2>Verify the split before you delete the source</h2>

        <p>
          Count rows in, count rows out, and compare the totals. A simpler check with the same effect:
          concatenate the outputs back into one file and compare the row count with the original. If
          the two numbers differ, something was dropped or duplicated, and the source file is the only
          copy that can tell you which.
        </p>

        <p>
          Also open two or three of the outputs and read the first rows. A file that starts with a
          header and continues with data is a good sign; a file that starts with data means the header
          was not written, and a file whose second column holds a date that belongs in the fourth
          column means the delimiter changed. Both are quick to spot and expensive to discover later.
        </p>

        <p>
          Once the split is clean, the pieces are usually analysed rather than recombined, and{" "}
          <Link href="/tools/csv-analyzer">the CSV analyzer</Link> will summarise any one of them
          without a spreadsheet in the way.
        </p>

        <h2>Frequently asked</h2>

        <h3>What is the difference between splitting by rows and splitting by column value?</h3>
        <p>
          Splitting by rows cuts the file into equal pieces, so a 200,000-row file becomes four files of
          50,000 rows whether or not a client or region is broken across the cut. Splitting by column
          value sorts first and writes one file per distinct value, so every row for a given region,
          client or month ends up together. Use the first when a program has a size limit, the second
          when a person or system downstream needs one file per category.
        </p>

        <h3>Do I need to sort the file before splitting by column value?</h3>
        <p>
          No, if the tool groups rows by the value it finds. Sorting first is what the manual
          spreadsheet method requires, because there you have to keep each group contiguous before
          copying it out. A script or a browser splitter that writes to a dictionary does not care about
          the original order, and the order inside each output file follows the input.
        </p>

        <h3>Why did some output files fail to save or open?</h3>
        <p>
          Almost always the filename. Column values are copied into file names by most tools, and values
          containing a slash, a colon, an asterisk, a question mark, a quote, a pipe or angle brackets
          are illegal in a Windows filename. Values with leading or trailing spaces, or a period at the
          end, also fail. Sanitise the value before it becomes a name, and decide in advance what to
          call rows where the column is empty.
        </p>

        <h3>How do I check that no rows were lost in the split?</h3>
        <p>
          Count the data rows in the source and in the outputs, and compare the totals. A line count is
          a poor check on a file with quoted multi-line values, because such a file has more physical
          lines than records. Counting records, or comparing the sum of the parts to the whole, catches
          both dropped rows and rows written twice.
        </p>

        <p className="text-sm text-slate-500">
          Sources for this article: RFC 4180 for the delimiter, quoting and line-break rules, including
          the requirement that a field containing a separator or line break be wrapped in double
          quotes; Python&apos;s <code>csv</code> module documentation for <code>DictReader</code>,{" "}
          <code>DictWriter</code> and the <code>newline=&quot;&quot;</code> requirement; and Microsoft
          documentation for the characters that are not permitted in Windows file names. No figures on
          this page are estimates.
        </p>

        <RelatedPosts slug="split-csv-by-column-value" />
      </article>
    </>
  );
}
