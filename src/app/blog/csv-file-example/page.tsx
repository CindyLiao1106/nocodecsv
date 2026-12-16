import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV File Example: Three Sample Files and What Each One Proves",
  description:
    "A CSV file is plain text: one record per line, fields separated by commas, an optional header. Three complete samples you can copy, the exact bytes behind each one, and what the quoted sample proves about commas inside values.",
  keywords: [
    "csv file example",
    "example of csv file",
    "sample csv file",
    "what does a csv file look like",
    "csv file format example",
    "csv example with header",
    "quoted csv example",
    "csv sample data",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-file-example" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "CSV File Example: Three Sample Files and What Each One Proves | NoCodeCSV",
    description:
      "Three copy-ready CSV samples: a plain contact list, one with commas and quotes inside values, and one with dates and decimals, plus the byte count of each.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-file-example",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-21",
    modifiedTime: "2026-10-21",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV File Example: Three Sample Files and What Each One Proves | NoCodeCSV",
    description:
      "What a CSV file actually looks like in a text editor, with three working samples and the bytes each one is made of.",
    images: ["https://nocodecsv.com/og-image.png"],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV File Example: Three Sample Files and What Each One Proves",
  description:
    "A CSV file example in its raw form: three complete samples covering a plain contact list, values containing commas and double quotes, and dates with decimals, with the byte count of each file and the rules from RFC 4180 that each sample demonstrates.",
  datePublished: "2026-10-21",
  dateModified: "2026-10-21",
  author: { "@type": "Organization", name: "NoCodeCSV" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  image: ["https://nocodecsv.com/og-image.png"],
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-file-example",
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
      name: "CSV File Example: Three Sample Files and What Each One Proves",
      item: "https://nocodecsv.com/blog/csv-file-example",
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
        name: "What does a CSV file look like?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It looks like plain text and nothing else. The first line usually names the columns, every following line is one record, and a comma separates the fields inside a record. RFC 4180 section 2 item 1 says each record sits on its own line, terminated by CRLF. Open a real one in Notepad or TextEdit and you see exactly that: three lines of comma-separated words, no formatting, no colours, no hidden sheet.",
        },
      },
      {
        "@type": "Question",
        name: "Does a CSV file need a header row?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No, the header is optional and the format has no flag that marks it as a header. RFC 4180 section 2 item 3 calls it an optional header line appearing as the first line of the file, and adds that the presence or absence of that line should be indicated through a parameter outside the file. In practice almost every export includes one, and every tool we know assumes the first row is a header unless you tell it otherwise. Our samples all include one, because without it a reader has to fall back to column numbers.",
        },
      },
      {
        "@type": "Question",
        name: "How do you put a comma inside a CSV value?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Wrap the whole value in double quotes. RFC 4180 section 2 item 6 says fields containing line breaks, double quotes and commas should be enclosed in double-quotes, and item 7 says a double quote that appears inside such a field is escaped by writing it twice. A note reading He said ok with ok in quotes is therefore stored as quote, He said, space, double quote, double quote, ok, double quote, double quote, quote. A reader removes the outer pair and turns each doubled pair back into a single quote, so the value arrives intact.",
        },
      },
      {
        "@type": "Question",
        name: "Why does the same CSV look different in a spreadsheet and a text editor?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Because the spreadsheet interprets and the editor only displays. In a text editor you see the separator characters, the quote characters and the line endings, which is what you need when something is wrong. In a spreadsheet the file is parsed first, so quotes disappear, commas inside quotes become ordinary characters, and a value of 001 becomes the number 1. Our sample with three columns showed exactly that: read as text the value stayed 001, read with default type inference it arrived as 1.",
        },
      },
      {
        "@type": "Question",
        name: "Is a CSV the same as a TSV?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Both are plain text with one record per line, and the only difference is the separator character: a comma in CSV, a tab in TSV. Pasting tab-separated data into a file named .csv is a common reason a file opens as a single column. If your values contain commas more often than tabs, TSV avoids quoting altogether, which is why log and bioinformatics exports tend to use it.",
        },
      },
      {
        "@type": "Question",
        name: "How many rows or columns can the example files hold?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The format itself sets no limit; RFC 4180 defines records, fields and quoting, and nothing about size. The limits you meet in practice come from the reader. Microsoft's import and export article states that you can import or export up to 1,048,576 rows and 16,384 columns in Excel, and Python's csv module refuses a single field past 131,072 characters unless the limit is raised. A CSV of any size is valid text; whether your tool will open it is a separate question.",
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
        CSV File Example: Three Sample Files and What Each One Proves
      </h1>
      <p className="text-lg text-zinc-700 leading-relaxed">
        A CSV file example is three lines of plain text: a header naming the columns, then one line per record with commas
        between the fields. That is the whole format. The interesting part starts when a value contains a comma, a quote
        or a line break, because then the file must use quoting rules that a text editor shows and a spreadsheet hides.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Quick answer</h2>
      <p className="text-zinc-700 leading-relaxed">
        Copy any of the three blocks below into a file, save it with a .csv extension, and you have a working CSV. The
        first is the plain case with no special characters. The second contains a comma and a double quote inside values,
        so it shows the escaping rule. The third holds a date, a decimal and an identifier with leading zeros, which is
        where automatic type detection quietly changes your data. Each block is followed by its exact byte count, measured
        on 2026-10-21, so you can confirm that your copy matches.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Example 1: the plain case</h2>
      <pre>
        <code>{`name,email,phone
Ann Lee,ann@example.com,+1 555 0100
Bob Ray,bob@example.com,+1 555 0111`}</code>
      </pre>
      <p className="text-zinc-700 leading-relaxed">
        Saved with CRLF line endings this file is 92 bytes: three records, three line terminators, no quoting at all.
        RFC 4180 section 2 item 1 describes exactly this form, each record on its own line delimited by CRLF, and item 3
        allows the first line to name the fields. Nothing here needs escaping, which is why it is the right shape to start
        from when you are building a file by hand.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        One thing to notice: the phone numbers contain spaces and a plus sign, and they are not quoted. That is legal,
        because spaces are ordinary characters inside a field. RFC 4180 item 4 says so directly, spaces are considered
        part of a field and should not be ignored, which is also why a stray space before a comma becomes part of the
        previous value rather than disappearing.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Example 2: commas and quotes inside values</h2>
      <pre>
        <code>{`name,note
Ann,"Seattle, WA"
Bob,"He said ""ok"""`}</code>
      </pre>
      <p className="text-zinc-700 leading-relaxed">
        52 bytes with CRLF endings, still three records and three terminators, and the second field of each data row is
        wrapped in quotes. The first row needs them because the value contains a comma. The second row needs them twice
        over: the value contains a comma and a pair of double quotes, and RFC 4180 section 2 item 7 requires an inner
        double quote to be doubled. A reader removes the outer quotes and collapses the doubled pair, so the value arrives
        as <code className="bg-zinc-100 px-1 rounded">He said &quot;ok&quot;</code>.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        This is the sample worth keeping next to you when a file imports with columns shifted one to the right. It shows
        what correct escaping looks like, so a missing or single quote stands out. Our{" "}
        <Link className="text-blue-600 underline" href="/blog/quotes-in-csv-files">
          guide to quotes in CSV files
        </Link>{" "}
        covers the failure modes in detail.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Example 3: dates, decimals and leading zeros</h2>
      <pre>
        <code>{`order_id,date,total
1001,2026-01-05,19.99
1002,2026-01-06,5.00`}</code>
      </pre>
      <p className="text-zinc-700 leading-relaxed">
        66 bytes with CRLF endings. Every value here is text in the file, including the total, and the file itself carries
        no type information: RFC 4180 defines records and fields, and nothing about numbers or dates. The interpretation
        happens in the reader, which is where a date written 2026-01-05 can be displayed as 1/5/2026 and a total of 5.00
        can become 5.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        Identifiers suffer the same treatment and lose more. We tested a row containing <code className="bg-zinc-100 px-1 rounded">001</code>,{" "}
        <code className="bg-zinc-100 px-1 rounded">007</code> and a 16-digit number on 2026-10-21. Read with pandas&apos;
        default type inference the values came back as{" "}
        <code className="bg-zinc-100 px-1 rounded">1</code>, <code className="bg-zinc-100 px-1 rounded">7</code> and{" "}
        <code className="bg-zinc-100 px-1 rounded">1234567890123456</code>; read with{" "}
        <code className="bg-zinc-100 px-1 rounded">dtype=str</code> they stayed{" "}
        <code className="bg-zinc-100 px-1 rounded">001</code>, <code className="bg-zinc-100 px-1 rounded">007</code> and{" "}
        <code className="bg-zinc-100 px-1 rounded">1234567890123456</code>. The file did not change. The reader did. Our{" "}
        <Link className="text-blue-600 underline" href="/blog/keep-leading-zeros-in-csv">
          guide to keeping leading zeros
        </Link>{" "}
        has the fixes for Excel specifically.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">What the bytes behind these samples look like</h2>
      <p className="text-zinc-700 leading-relaxed">
        If you are checking a file rather than writing one, the first few bytes answer most questions. A plain ASCII CSV
        starts with the first character of its header, so <code className="bg-zinc-100 px-1 rounded">name,email</code>{" "}
        begins <code className="bg-zinc-100 px-1 rounded">6e 61 6d 65</code>. Two other openings mean something else is
        going on:
      </p>
      <ul className="space-y-2 text-zinc-700 mt-4">
        <li className="ml-5 list-disc">
          <code className="bg-zinc-100 px-1 rounded">ef bb bf</code> is a UTF-8 byte order mark. Legal text, but some
          readers keep it as part of the first column name, so the header arrives as{" "}
          <code className="bg-zinc-100 px-1 rounded">\ufeffname</code> and any lookup by column name fails.
        </li>
        <li className="ml-5 list-disc">
          <code className="bg-zinc-100 px-1 rounded">50 4b 03 04</code> is a zip archive, which is what a renamed .xlsx
          looks like. It is not a CSV no matter what the extension says.
        </li>
        <li className="ml-5 list-disc">
          <code className="bg-zinc-100 px-1 rounded">3c 21 44 4f 43 54 59 50</code> spells{" "}
          <code className="bg-zinc-100 px-1 rounded">&lt;!DOCTYP</code>, the start of an HTML page saved under a .csv name,
          which is what a download from a login screen usually produces.
        </li>
      </ul>
      <p className="text-zinc-700 leading-relaxed">
        Line endings matter for the same reason. CRLF is <code className="bg-zinc-100 px-1 rounded">0d 0a</code> and RFC
        4180 asks for it, but files written by Unix tools use a single{" "}
        <code className="bg-zinc-100 px-1 rounded">0a</code> and old Mac exports used a single{" "}
        <code className="bg-zinc-100 px-1 rounded">0d</code>. All three parse in a modern reader; only the byte count
        differs, which is why our samples specify theirs. The{" "}
        <Link className="text-blue-600 underline" href="/blog/csv-file-encoding">
          encoding guide
        </Link>{" "}
        covers the code pages behind non-ASCII text.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Building your own example in four rules</h2>
      <ol className="space-y-2 text-zinc-700 mt-4 list-decimal ml-5">
        <li className="ml-5 list-decimal">One record per line, and the same number of fields on every line.</li>
        <li className="ml-5 list-decimal">
          No comma after the last field. A trailing comma adds an empty column that some readers name{" "}
          <code className="bg-zinc-100 px-1 rounded">Unnamed</code>.
        </li>
        <li className="ml-5 list-decimal">
          Quote any value containing a comma, a double quote or a line break, and double the quotes inside it.
        </li>
        <li className="ml-5 list-decimal">
          No blank lines between records. Readers disagree about whether a blank line is a record, so the row numbers in
          your script and in your spreadsheet drift apart.
        </li>
      </ol>
      <p className="text-zinc-700 leading-relaxed">
        Save as UTF-8 without a byte order mark unless you have a specific reason, and test the file by opening it in a
        text editor before you open it in a spreadsheet. The editor shows the truth; the spreadsheet shows an
        interpretation. If you want to see the interpretation side by side with the columns it detected, paste the sample
        into the{" "}
        <Link className="text-blue-600 underline" href="/tools/csv-analyzer">
          CSV analyzer
        </Link>{" "}
        and compare the preview with the three lines you wrote.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Turning an example into another format</h2>
      <p className="text-zinc-700 leading-relaxed">
        The same three records convert cleanly in either direction. The{" "}
        <Link className="text-blue-600 underline" href="/tools/json-csv-converter">
          JSON to CSV converter
        </Link>{" "}
        produces a file with a header built from the object keys, which is the shape example 1 already has. Going the
        other way, a JSON array of objects is the usual target when an API wants the data, and the{" "}
        <Link className="text-blue-600 underline" href="/blog/csv-vs-tsv">
          CSV versus TSV comparison
        </Link>{" "}
        explains when a tab is the safer separator than a comma.
      </p>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Sources</h2>
      <ul className="space-y-2 text-zinc-700 text-sm">
        <li className="ml-5 list-disc">
          IETF, RFC 4180: Common Format and MIME Type for CSV Files, section 2, items 1, 3, 4, 6 and 7 (CRLF-terminated
          records; optional header line whose presence must be signalled outside the file; spaces are part of a field;
          fields containing line breaks, double quotes or commas should be quoted; an inner double quote is escaped by
          doubling it). Section 2 also says nothing about numeric, date or size limits.
        </li>
        <li className="ml-5 list-disc">
          Microsoft Support, &quot;Import or export text (.txt or .csv) files&quot; (up to 1,048,576 rows and 16,384
          columns per import or export).
        </li>
        <li className="ml-5 list-disc">
          Microsoft Support, &quot;Keeping leading zeros and large numbers&quot; (Excel removes leading zeros and converts
          long digit strings to scientific notation when a value is interpreted as a number).
        </li>
        <li className="ml-5 list-disc">
          Our own measurements, 2026-10-21, Python 3.13.5 with pandas 2.3.3, scripts and output kept under{" "}
          <code className="bg-zinc-100 px-1 rounded">seo_geo_ops/nc_measure_20261021/</code>: example 1 is 92 bytes with
          three CRLF terminators, example 2 is 52 bytes and parses to{" "}
          <code className="bg-zinc-100 px-1 rounded">He said &quot;ok&quot;</code>, example 3 is 66 bytes; the values{" "}
          <code className="bg-zinc-100 px-1 rounded">001</code> and <code className="bg-zinc-100 px-1 rounded">007</code>{" "}
          came back as <code className="bg-zinc-100 px-1 rounded">1</code> and{" "}
          <code className="bg-zinc-100 px-1 rounded">7</code> under default type inference and unchanged under{" "}
          <code className="bg-zinc-100 px-1 rounded">dtype=str</code>, and{" "}
          <code className="bg-zinc-100 px-1 rounded">csv.field_size_limit()</code> returned 131,072 characters.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Related reading</h2>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/csv-file-format">
          What Is CSV File Format? (RFC 4180 Explained)
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/quotes-in-csv-files">
          Quotes in CSV Files: When They Break an Import
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/open-csv-file-in-notepad">
          How to Open a CSV File in Notepad
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/csv-vs-tsv">
          CSV vs TSV: Which Separator to Use
        </Link>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Try the samples without installing anything</h2>
      <p className="text-zinc-700 leading-relaxed">
        Paste any of the three blocks into the analyzer to see how it reads them: column count, detected types and the
        first rows as a table. Parsing happens in the browser, and the file is not uploaded for that step.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/tools/csv-analyzer">
          <Button size="lg" variant="secondary" className="text-base">
            Open the CSV Analyzer
          </Button>
        </Link>
        <Link href="/tools/json-csv-converter">
          <Button size="lg" variant="secondary" className="text-base">
            Convert to JSON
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

      <RelatedPosts slug="csv-file-example" />
    </article>
  );
}
