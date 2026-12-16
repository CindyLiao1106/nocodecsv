import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV Not Importing Properly? Why Rows Merge and Columns Shift",
  description:
    "A CSV that imports without an error but shows the wrong data is usually a quoting or field-count problem, not a broken file. Six causes, the exact error text each one produces, and a 60-second check before you import again.",
  keywords: [
    "csv not importing properly",
    "csv not importing correctly",
    "why is my csv not importing correctly",
    "csv imports with missing rows",
    "csv extra empty column",
    "error tokenizing data csv",
    "expected 2 fields in line 3 saw 3",
    "csv rows merged into one",
    "csv import columns shifted",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-not-importing-properly" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "CSV Not Importing Properly? Why Rows Merge and Columns Shift | NoCodeCSV",
    description:
      "An unclosed quote merges records, a stray quote adds a field, a trailing comma adds a phantom column, and a row with one field too many either stops the import or gets thrown away silently.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-not-importing-properly",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-21",
    modifiedTime: "2026-10-21",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV Not Importing Properly? Why Rows Merge and Columns Shift | NoCodeCSV",
    description:
      "Six causes of an import that completes but leaves the data wrong, with the error message each one produces and how to confirm it on your own file.",
    images: ["https://nocodecsv.com/og-image.png"],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV Not Importing Properly? Why Rows Merge and Columns Shift",
  description:
    "A CSV that imports without an error but shows the wrong data is almost always ambiguous quoting, a field count that changes mid-file, a trailing comma, blank lines, or a hard cap applied after the parse. Six causes in the order that finds the fault fastest, with the exact error text each one produces.",
  datePublished: "2026-10-21",
  dateModified: "2026-10-21",
  author: { "@type": "Organization", name: "NoCodeCSV" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  image: ["https://nocodecsv.com/og-image.png"],
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-not-importing-properly",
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
      name: "CSV Not Importing Properly? Why Rows Merge and Columns Shift",
      item: "https://nocodecsv.com/blog/csv-not-importing-properly",
    },
  ],
};

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Why did my CSV import with fewer rows than the file has?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Count the lines and count the records separately. If the file contains a quote that is opened and never closed, every line after it becomes part of the same field, so four data rows arrive as one. We reproduced this on 2026-10-21 with Python 3.13.5: a file of four physical lines parsed into two records, and the last field held the text 2, 3,4 and 5,6 including the line breaks. A reader that is stricter than Python's csv module stops instead and reports EOF inside string starting at row 1. The other common cause is a row carrying one field more than the header, which pandas and most server-side importers either refuse or drop.",
        },
      },
      {
        "@type": "Question",
        name: "Why does my CSV import with an extra empty column at the end?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A trailing comma. RFC 4180 section 2.4 states that the last field in the record must not be followed by a comma, and a reader that follows the grammar literally sees one more (empty) field than the header declares. pandas names that column Unnamed: 2 in a three-column example, which is the tell. Remove the trailing commas in the header and in every data row, or let a cleaner strip empty columns before the import runs.",
        },
      },
      {
        "@type": "Question",
        name: "What does Expected 2 fields in line 3, saw 3 mean?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It is pandas reporting a field-count mismatch, and the numbers are literal: the reader decided the table has two columns from the header or the first row, then met a row with three. Our run on 2026-10-21, pandas 2.3.3, produced ParserError: Error tokenizing data. C error: Expected 2 fields in line 3, saw 3. The row usually contains an unquoted comma, a stray double quote that ended a field early, or a value copied in from a spreadsheet with a separator that does not match. Setting on_bad_lines to skip makes the error disappear and the row disappear with it, which is worse: in the same test one of two data rows was silently dropped.",
        },
      },
      {
        "@type": "Question",
        name: "Can a CSV row contain a line break?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, if the whole field is inside double quotes. RFC 4180 section 2.6 says fields containing line breaks, double quotes and commas should be enclosed in double quotes, and its own example spreads one record over two physical lines. That is why the line count of a correct file is often higher than its record count: our three-record sample with one quoted line break occupied four physical lines. Any tool that counts rows by counting newlines will report the wrong row count on such a file.",
        },
      },
      {
        "@type": "Question",
        name: "Why does Excel stop importing at 1,048,576 rows?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Because that is the worksheet grid, not the file. Microsoft's import and export article states that you can import or export up to 1,048,576 rows and 16,384 columns. A CSV larger than that is read up to the cap and the remainder is not shown, with no error. If the row count you see is exactly 1,048,576, the file was truncated by the destination. Split the file or open it in a tool that streams rows instead of laying them on a grid.",
        },
      },
      {
        "@type": "Question",
        name: "How do I fix an import that mangles the data without editing it by hand?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Normalise the bytes first, then import. Re-emitting the file with a real CSV writer fixes quotes, since the writer escapes a double quote as two double quotes and quotes any field that contains a comma or line break, which is exactly what RFC 4180 section 2.7 requires. Then verify that every row has the same field count as the header. Both steps run in a browser on this site, without uploading the file anywhere.",
        },
      },
    ],
  };

  const faqVisible = faqJsonLd.mainEntity.map((item) => ({
    q: item.name,
    a: item.acceptedAnswer.text,
  }));

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <p className="text-sm text-zinc-500">Updated 2026-10-21</p>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
        CSV Not Importing Properly? Why Rows Merge and Columns Shift
      </h1>
      <p className="text-lg text-zinc-700 leading-relaxed">
        When a CSV imports without an error but the data is wrong, the fault is almost always in the file&apos;s quoting
        or in a field count that changes partway down. The importer followed the bytes it was given. An unclosed quote
        makes the next records part of one field, a stray quote splits one field into two, and a row with one field too
        many either stops the import or gets discarded without a message.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Quick answer</h2>
      <p className="text-zinc-700 leading-relaxed">
        Before you change any import setting, count three things in the raw file: the number of fields in the header, the
        number of fields in the longest data row, and the number of double quotes. If the field counts differ, the file is
        malformed and no importer will guess correctly. If the quote count is odd, one quote is unclosed and every record
        after it is being swallowed. Both checks take under a minute in a text editor, and they separate a bad file from a
        bad setting before you spend an hour on settings.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">1. A quote that never closes merges the records after it</h2>
      <p className="text-zinc-700 leading-relaxed">
        A quote opens a field. Until a second quote closes it, commas and line breaks inside it are data, not structure.
        Miss the closing quote and the file keeps one enormous field running to the end of the document, so the rows that
        should have followed become text inside it.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        We built that case on 2026-10-21 and read it with Python 3.13.5. The file had a header and three data rows spread
        over four physical lines; the reader returned two records. The second record was the header plus one row, and the
        last field contained the text <code className="bg-zinc-100 px-1 rounded">2</code>,{" "}
        <code className="bg-zinc-100 px-1 rounded">3,4</code> and <code className="bg-zinc-100 px-1 rounded">5,6</code>{" "}
        joined by CRLF sequences. Four data rows arrived as one. pandas is less forgiving on the same bytes and stops
        with <code className="bg-zinc-100 px-1 rounded">ParserError: Error tokenizing data. C error: EOF inside string
        starting at row 1</code>.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        The fix is one character. Find the field that opens with a quote and does not close on the same logical record,
        then either close it or remove both quotes if the text does not need them. Text editors with CSV highlighting
        colour the quoted region, which makes the missing quote visible immediately.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">2. A quote in the middle of an unquoted field adds a column</h2>
      <p className="text-zinc-700 leading-relaxed">
        RFC 4180 section 2.5 is explicit: if fields are not enclosed with double quotes, then double quotes may not appear
        inside the fields. A value like{" "}
        <code className="bg-zinc-100 px-1 rounded">he said &quot;hi, there&quot;</code> breaks that rule twice over. The
        quote in the middle ends the field as far as a lenient reader is concerned, the comma inside what the writer
        thought was text becomes a separator, and the row gains a field that the header does not have.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        Our test row came back as three fields instead of two:{" "}
        <code className="bg-zinc-100 px-1 rounded">he said &quot;hi</code> and{" "}
        <code className="bg-zinc-100 px-1 rounded"> there&quot;</code>. The record count was still correct, which is what
        makes this failure hard to spot: nothing is missing, the values have simply shifted one cell to the right from
        that row onward. In a spreadsheet you see a column of notes sitting under a numeric heading.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        Proper quoting is the answer, and it has a precise form. RFC 4180 section 2.7 says a double quote inside a quoted
        field is escaped by doubling it, so the value becomes{" "}
        <code className="bg-zinc-100 px-1 rounded">&quot;he said &quot;&quot;hi, there&quot;&quot;&quot;</code>. Writing
        that by hand across a large file is where most people give up; a CSV writer does it automatically, every time.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        3. The field count changes mid-file, and the importer picks a side
      </h2>
      <p className="text-zinc-700 leading-relaxed">
        RFC 4180 section 2.4 asks that each line contain the same number of fields throughout the file, and that the
        header contain the same number of fields as the records. When that is violated, importers differ in how they
        fail, and the difference decides whether you lose rows.
      </p>
      <ul className="space-y-2 text-zinc-700 mt-4">
        <li className="ml-5 list-disc">
          pandas stops with{" "}
          <code className="bg-zinc-100 px-1 rounded">Expected 2 fields in line 3, saw 3</code> in our 2026-10-21 run on
          pandas 2.3.3. A hard error is the good outcome, because nothing is silently altered.
        </li>
        <li className="ml-5 list-disc">
          The same call with <code className="bg-zinc-100 px-1 rounded">on_bad_lines=&quot;skip&quot;</code> returned one
          of the two data rows. The import succeeds, the row is gone, and nobody is told.
        </li>
        <li className="ml-5 list-disc">
          Spreadsheet importers often pad the short row with empty cells and keep going, which preserves the count and
          hides the defect until someone sums a column.
        </li>
      </ul>
      <p className="text-zinc-700 leading-relaxed">
        Fix the row that disagrees, not the setting. Find the line number in the error, open that line, and look for an
        unquoted comma in a value such as an address, a product name, or a number written with a thousands separator.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">4. A trailing comma becomes a phantom column</h2>
      <p className="text-zinc-700 leading-relaxed">
        The same RFC paragraph ends with a sentence worth memorising: the last field in the record must not be followed by
        a comma. A file saved from an export template that ends every line with a separator produces a header with a
        trailing comma and rows to match. Readers that follow the grammar add an empty final field, so a two-column file
        arrives with three columns. pandas labels it{" "}
        <code className="bg-zinc-100 px-1 rounded">Unnamed: 2</code>, which we saw in the same test run.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        If the extra column is empty in every row, strip it before the import rather than after. Removing it afterwards
        works too, but any formula or join you wrote against the wrong column index will have to be redone.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">5. Blank lines are dropped by one reader and kept by another</h2>
      <p className="text-zinc-700 leading-relaxed">
        A blank line in the middle of the file is not a record under the format&apos;s grammar, but the two readers we
        tested disagree about what to do with it. Python&apos;s{" "}
        <code className="bg-zinc-100 px-1 rounded">csv.reader</code> returned three records for a header, one data row, a
        blank line and a second data row, and the middle entry was an empty list. pandas returned a single data row,
        because it skips blank lines by default.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        The same line can therefore mean two different row numbers depending on the tool, and <code className="bg-zinc-100 px-1 rounded">row 3</code>{" "}
        in your spreadsheet may be <code className="bg-zinc-100 px-1 rounded">record 2</code> in the script. Align them
        by removing blank lines once, at the source, instead of translating row numbers in your head during a debugging
        session.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">6. The import worked and the file was cut off at a cap</h2>
      <p className="text-zinc-700 leading-relaxed">
        Some losses have nothing to do with syntax. Microsoft&apos;s import and export article states that you can import
        or export up to 1,048,576 rows and 16,384 columns, which is the worksheet grid rather than a property of CSV.
        When the row count in the destination is exactly 1,048,576, the file was read to the limit and the rest was never
        loaded.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        Python has a separate ceiling inside the parser.{" "}
        <code className="bg-zinc-100 px-1 rounded">csv.field_size_limit()</code> returned 131,072 characters in our
        environment, and a single field of 140,000 characters raised{" "}
        <code className="bg-zinc-100 px-1 rounded">Error: field larger than field limit (131072)</code> until we raised
        the limit. One long text field, such as a scraped description or a JSON blob in a cell, is enough to stop an
        otherwise ordinary import. Our{" "}
        <Link className="text-blue-600 underline" href="/blog/csv-character-limit">
          guide to CSV character limits
        </Link>{" "}
        covers that ceiling in detail.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">The 60-second check before you import again</h2>
      <ol className="space-y-2 text-zinc-700 mt-4 list-decimal ml-5">
        <li className="ml-5 list-decimal">
          Open the file in a plain text editor, not a spreadsheet. A spreadsheet hides the quotes and newlines that cause
          all six failures above.
        </li>
        <li className="ml-5 list-decimal">
          Look at the first line and count the commas outside quotes. Compare it with the widest data row.
        </li>
        <li className="ml-5 list-decimal">
          Count the double quotes. An odd number means one field never closes.
        </li>
        <li className="ml-5 list-decimal">
          Search for <code className="bg-zinc-100 px-1 rounded">,&quot;</code> and{" "}
          <code className="bg-zinc-100 px-1 rounded">&quot;,</code> where a quote is jammed against a separator with no
          escaping. Those are the rows that shift.
        </li>
        <li className="ml-5 list-decimal">
          Re-emit the file with a CSV writer, then compare the row count of the new file with the row count of the old
          one. Equal counts mean the rewrite only normalised bytes.
        </li>
      </ol>
      <p className="text-zinc-700 leading-relaxed">
        If you want to see the structure without writing code, drop the file into the{" "}
        <Link className="text-blue-600 underline" href="/tools/csv-analyzer">
          CSV analyzer
        </Link>{" "}
        and read the detected column count against the preview. For a file whose delimiter is the problem rather than its
        quoting, the{" "}
        <Link className="text-blue-600 underline" href="/tools/csv-delimiter-converter">
          delimiter converter
        </Link>{" "}
        rewrites it with consistent separators.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">When the importer rejects the file instead of mangling it</h2>
      <p className="text-zinc-700 leading-relaxed">
        A refusal is a different problem with a shorter list of causes. If the upload never starts, the file&apos;s
        extension, MIME type or size is the suspect, and our{" "}
        <Link className="text-blue-600 underline" href="/blog/csv-file-not-uploading">
          eight causes of an upload that fails
        </Link>{" "}
        covers those in order. If the data arrives in a single column, the delimiter was misread rather than the quotes
        mismatched, and{" "}
        <Link className="text-blue-600 underline" href="/blog/csv-opens-in-one-column">
          why a CSV opens in one column
        </Link>{" "}
        walks through that case. If the values look like random symbols, the encoding is wrong and{" "}
        <Link className="text-blue-600 underline" href="/blog/csv-file-encoding">
          CSV file encoding
        </Link>{" "}
        explains which byte sequence each code page produces.
      </p>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Sources</h2>
      <ul className="space-y-2 text-zinc-700 text-sm">
        <li className="ml-5 list-disc">
          IETF, RFC 4180: Common Format and MIME Type for CSV Files, section 2, items 1, 3, 4, 5, 6 and 7 (CRLF records;
          header fields should match record fields; each line should contain the same number of fields; quotes may not
          appear inside unquoted fields; fields containing line breaks, double quotes or commas should be quoted; an inner
          double quote is escaped by doubling it).
        </li>
        <li className="ml-5 list-disc">
          Microsoft Support, &quot;Import or export text (.txt or .csv) files&quot; (you can import or export up to
          1,048,576 rows and 16,384 columns; a .csv opens straight into the grid while a .txt forces the Import Text
          Wizard).
        </li>
        <li className="ml-5 list-disc">
          Python 3 documentation, csv module,{" "}
          <code className="bg-zinc-100 px-1 rounded">csv.field_size_limit()</code> (parser field ceiling, default
          131,072 characters).
        </li>
        <li className="ml-5 list-disc">
          Our own measurements, 2026-10-21, Python 3.13.5 with pandas 2.3.3, scripts and output kept under{" "}
          <code className="bg-zinc-100 px-1 rounded">seo_geo_ops/nc_measure_20261021/</code>: an unterminated quote turned
          four physical lines into two records; a mid-field quote turned one field into two; a three-field row against a
          two-field header raised{" "}
          <code className="bg-zinc-100 px-1 rounded">ParserError: Error tokenizing data. C error: Expected 2 fields in
          line 3, saw 3</code> while{" "}
          <code className="bg-zinc-100 px-1 rounded">on_bad_lines=&quot;skip&quot;</code> kept one of two rows; a trailing
          comma produced <code className="bg-zinc-100 px-1 rounded">Unnamed: 2</code>; pandas read one data row where
          <code className="bg-zinc-100 px-1 rounded">csv.reader</code> returned three records because of a blank line;{" "}
          <code className="bg-zinc-100 px-1 rounded">csv.field_size_limit()</code> was 131,072 and a 140,000-character
          field raised <code className="bg-zinc-100 px-1 rounded">Error: field larger than field limit (131072)</code>.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Related reading</h2>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/quotes-in-csv-files">
          Quotes in CSV Files: When They Break an Import
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/csv-file-not-uploading">
          Why Is My CSV File Not Uploading?
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/csv-opens-in-one-column">
          CSV Opens in One Column? How to Split It Back
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/compare-two-csv-files-online">
          Compare Two CSV Files Online
        </Link>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Normalise the file before the next import</h2>
      <p className="text-zinc-700 leading-relaxed">
        A rewrite with a real CSV writer fixes three of the six causes above at once: quotes get escaped, fields that need
        quoting get them, and the separator is applied consistently. The cleaner below runs in your browser, so the file
        never leaves the machine.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/tools/csv-cleaner">
          <Button size="lg" variant="secondary" className="text-base">
            Clean the File
          </Button>
        </Link>
        <Link href="/tools/csv-analyzer">
          <Button size="lg" variant="secondary" className="text-base">
            Open the CSV Analyzer
          </Button>
        </Link>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Frequently asked questions</h2>
      <div className="mt-6 space-y-6">
        {faqVisible.map((item) => (
          <div key={item.q}>
            <h3 className="text-lg font-semibold mb-2">{item.q}</h3>
            <p className="text-zinc-700 leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>

      <RelatedPosts slug="csv-not-importing-properly" />
    </article>
  );
}
