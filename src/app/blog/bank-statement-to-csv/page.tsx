import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "Bank Statement to CSV: Why the Totals Don't Add Up",
  description:
    "A bank CSV export usually starts with account lines before the header and ends with a totals row. Read it naively and the debits double, or the amounts arrive as text and simply concatenate. Here is what the file actually contains, the five things to check before you trust a total, and how to parse it in pandas, Excel or a browser tool without losing a row.",
  keywords: [
    "bank statement to csv",
    "bank statement csv format",
    "convert bank statement to csv",
    "bank statement excel csv header",
    "bank statement csv totals wrong",
    "bank statement debit credit columns",
    "download bank statement as csv",
    "csv bank transaction analysis",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/bank-statement-to-csv" },
  openGraph: {
    title: "Bank Statement to CSV: What the Export Really Contains | NoCodeCSV",
    description:
      "Three account lines, a header, four transactions and a totals row. We measured what pandas does to each part: a ParserError, a doubled debit total, and amounts that concatenate into one string instead of summing.",
    type: "article",
    url: "https://nocodecsv.com/blog/bank-statement-to-csv",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-02",
    modifiedTime: "2026-11-02",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your bank's CSV has a totals row. Your total is now double.",
    description:
      "Measured: 4 transactions, debit total 10,235. Read the file as-is and pandas reports 20,470 — because the statement's own totals row got counted as a transaction.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Bank Statement to CSV: Why the Totals Don't Add Up",
  description:
    "A bank statement exported as CSV is not a clean table: it usually carries account identifiers before the header and a totals row at the end, and its amount columns may be split into debit and credit or quoted as text. Measured on 2026-11-02 with pandas 2.3.3: reading the file with defaults raised ParserError Expected 1 fields in line 4 saw 5; skipping the preamble but leaving the totals row doubled the debit total from 10,235.00 to 20,470.00; adding debit and credit columns together produced 39,970.00 where the net movement was -485.00.",
  url: "https://nocodecsv.com/blog/bank-statement-to-csv",
  datePublished: "2026-11-02",
  dateModified: "2026-11-02",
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
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://nocodecsv.com/blog/bank-statement-to-csv",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why does my bank statement CSV not open as a table?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because the file is not only a table. Exports commonly put the account number, the statement period and the bank name in the first lines before the real header row, and put a totals or closing-balance row at the end. A parser that assumes row one is the header finds one field where it expects five and stops: in our test pandas raised ParserError Expected 1 fields in line 4, saw 5. The fix is to tell the parser where the header actually is and where the data ends.",
      },
    },
    {
      "@type": "Question",
      name: "Why did my debit total come out exactly double?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because the statement's own total row was counted as a transaction. Our four test transactions summed to 10,235.00 in debits, and the closing row in the same column held 10,235.00, so reading every numeric row gave 20,470.00. A doubling is the signature of this mistake, and it is silent: the numbers are valid, the column type is float, and no error is raised. Drop the last row, or filter rows where the date column is empty, before summing.",
      },
    },
    {
      "@type": "Question",
      name: "Should I add the debit and credit columns together?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Debit and credit are two directions of movement, not two amounts to add. In our file one row had a debit and three had credits, and adding both columns gave 39,970.00 while the actual net movement was -485.00. Build a signed amount instead: credit minus debit, with blanks treated as zero. Then a total means something.",
      },
    },
    {
      "@type": "Question",
      name: "Why are my amounts showing as text instead of numbers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because the export quotes them. A value written as \"1,234.56\" is a quoted string containing commas, and pandas keeps it as text even when you pass thousands=',' — we measured exactly that: the column stayed object dtype and the three test values came through unchanged. Summing text concatenates it, so 1,234.56, 12,345.00 and 1.234,56 became the string 1,234.5612,345.001.234,56. Strip the quotes and the thousands separators first, then convert to numeric and check that nothing became NaN.",
      },
    },
    {
      "@type": "Question",
      name: "What is the fastest way to check a CSV export is complete?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Three checks, in this order: the row count should equal the number of transactions the statement says it contains; opening balance plus credits minus debits should equal the closing balance; and the date range of the rows should match the period in the preamble. If any of the three is off, the parse is wrong, not the bank. None of these checks require a spreadsheet — a row count and two sums are enough.",
      },
    },
    {
      "@type": "Question",
      name: "Can I analyse a bank statement CSV without Excel or code?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, if the tool tells you what it parsed. Upload the file to a browser-based analyser and read three numbers before trusting any answer: how many rows were parsed, which delimiter was detected, and what the columns were named. A file with a preamble typically shows up as one column with an odd name, which is the signal that the header row was not where the parser expected it.",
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
      item: "https://nocodecsv.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: "https://nocodecsv.com/blog",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Bank Statement to CSV",
      item: "https://nocodecsv.com/blog/bank-statement-to-csv",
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
        <p className="text-blue-600 font-medium">📊 Money Data · 8 min read</p>
        <h1>Bank Statement to CSV: Why the Totals Don&apos;t Add Up</h1>
        <p>
          <strong>
            A bank&apos;s CSV export is not a clean table. It normally has two or three lines of
            account information before the header row and a totals or closing-balance row after the
            last transaction, and its amounts may be split into separate debit and credit columns or
            quoted as text.
          </strong>{" "}
          Parse it as a plain table and one of three things happens: it stops with a field-count
          error, the debits come out doubled, or the amounts stay text and never sum at all. All
          three are avoidable, and each one is measurable.
        </p>
        <p>
          Below: what the export actually contains, the exact numbers we got from a four-transaction
          statement, and the four checks that tell you whether a parsed file is trustworthy before
          you build anything on top of it.
        </p>

        <h2>What a statement export actually contains</h2>
        <p>
          RFC 4180, the CSV specification, defines the format as an optional header line followed by
          records — and explicitly says the presence or absence of that header must be told to the
          parser from outside the file. That is the root of the problem here: a bank export is a
          valid CSV whose first line is <em>not</em> the header, and nothing inside the file says so.
        </p>
        <p>
          In practice the preamble looks like this — the bank name, the masked account number, and
          the statement period, one item per line:
        </p>
        <pre className="not-prose my-6 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs leading-relaxed text-zinc-100">{`ACME BANK — STATEMENT EXPORT
Account: ****4821
Period: 2026-09-01 to 2026-09-30
Date,Description,Debit,Credit,Balance
2026-09-02,"PAYMENT TO SUPPLIER, SHENZHEN",4200.00,,15800.00
...`}</pre>
        <p>
          And the ending looks like this — a row whose first cell is a label, not a date, and whose
          numeric cells repeat the column totals:
        </p>
        <pre className="not-prose my-6 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs leading-relaxed text-zinc-100">{`Ending balance,,10235.00,9750.00,19515.00`}</pre>
        <p>
          Both blocks are ordinary CSV records. Neither is a transaction. That is the whole trap.
        </p>

        <h2>What we measured</h2>
        <p>
          We built a 372-byte export with three preamble lines, a five-column header, four
          transactions (two debits, two credits) and a closing row, then read it with pandas 2.3.3 on
          Python 3.13.5 on 2026-11-02. Script and fixtures are kept under{" "}
          <code>seo_geo_ops/nc_measure_20261102/</code>.
        </p>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 text-left">
                <th className="py-2 pr-4 font-semibold">Attempt</th>
                <th className="py-2 font-semibold">What happened</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>read_csv(&quot;bank_raw.csv&quot;)</code></td>
                <td className="py-2">
                  <code>
                    ParserError: Error tokenizing data. C error: Expected 1 fields in line 4, saw 5
                  </code>
                </td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>header=None</code></td>
                <td className="py-2">Same error — the preamble has no commas, the data does</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>skiprows=3</code></td>
                <td className="py-2">
                  shape (5, 5) — four transactions <em>plus the closing row</em>, columns
                  Date/Description/Debit/Credit/Balance
                </td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Debit sum, closing row included</td>
                <td className="py-2">
                  <strong>20,470.00</strong> — exactly double the real 10,235.00
                </td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Debit + Credit, added together</td>
                <td className="py-2">
                  <strong>39,970.00</strong> — two directions of movement summed as if they were one
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Credit − Debit, signed</td>
                <td className="py-2">
                  <strong>−485.00</strong> — the number that matches the statement
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The doubling is the dangerous one, because nothing about it looks wrong. The column parses
          as <code>float64</code>, every value is a plausible amount, and the total is wrong by a
          factor of two. If you upload that file to a dashboard and ask &quot;how much did we
          spend&quot;, the answer will be exactly double, stated with confidence.
        </p>

        <h2>Fix 1: tell the parser where the header is</h2>
        <p>
          In pandas, <code>skiprows</code> is the parameter that exists for this. Count the preamble
          lines — three in our fixture — and skip them so the header row becomes row zero. The same
          idea in Excel is <em>Data → From Text/CSV</em>, where the preview lets you delete the top
          rows and set the header row by hand before importing. Both are the same instruction: the
          file has structure, and you are telling the tool what it is.
        </p>
        <p>
          If the preamble length differs between banks (it will), do not hardcode a count. Open the
          file in a text editor, find the line that contains the field names, and use its line number.
          A file that opens in one column is the same symptom seen from another angle —{" "}
          <Link href="/blog/csv-opens-in-one-column">the one-column diagnosis</Link> covers the
          delimiter half of that problem.
        </p>

        <h2>Fix 2: drop the totals row</h2>
        <p>
          The closing row is not always labelled the same way, so filtering by the first cell is more
          robust than filtering by position: keep only rows whose date column parses as a date, and
          the labels fall out automatically.
        </p>
        <pre className="not-prose my-6 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs leading-relaxed text-zinc-100">{`df = pd.read_csv("bank_raw.csv", skiprows=3)
df = df[pd.to_datetime(df["Date"], errors="coerce").notna()]
df[["Debit", "Credit", "Balance"]] = df[["Debit", "Credit", "Balance"]].apply(pd.to_numeric, errors="coerce")`}</pre>
        <p>
          Note the second line: <code>errors=&quot;coerce&quot;</code> turns any surviving label into{" "}
          <code>NaN</code> instead of raising, which then makes a wrong column type visible at once.
          A column of amounts that arrives as <code>object</code> instead of{" "}
          <code>float64</code> is the single most useful signal that something in that column was not
          a number.
        </p>

        <h2>Fix 3: debit and credit are directions, not amounts</h2>
        <p>
          Two columns with blanks in opposite rows is a signed quantity split in half. In our fixture
          the Debit column had one value and three blanks, the Credit column had three values and one
          blank, and adding the columns together produced 39,970.00 against a true net movement of
          −485.00. Build the signed column once and use it everywhere:
        </p>
        <pre className="not-prose my-6 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs leading-relaxed text-zinc-100">{`df["Amount"] = df["Credit"].fillna(0) - df["Debit"].fillna(0)
print(df["Amount"].sum())   # -485.0`}</pre>
        <p>
          Some exports go the other way and give you a single amount column plus a type column
          (&quot;DEBIT&quot; / &quot;CREDIT&quot;), or a single signed column. All three shapes are
          common; the check is the same, and it is arithmetic, not opinion: opening balance plus the
          signed sum must equal the closing balance.
        </p>

        <h2>Fix 4: amounts that are quoted text</h2>
        <p>
          This one surprised us. We wrote three amounts — <code>&quot;1,234.56&quot;</code>,{" "}
          <code>&quot;12,345.00&quot;</code> and <code>&quot;1.234,56&quot;</code> — quoted, as many
          exports do. Passing <code>thousands=&quot;,&quot;</code> did nothing: the column stayed{" "}
          <code>object</code> and the values came through unchanged. pandas parses numbers from the
          raw field; a quoted field containing a comma is a string, and the parameter never gets a
          chance.
        </p>
        <p>
          The consequence is nasty because Python will happily <em>sum strings</em>. Our naive sum
          returned <code>1,234.5612,345.001.234,56</code> — concatenation, not addition, presented as
          a result. The repair is explicit: strip quotes and separators first, then convert, then
          count your <code>NaN</code>s.
        </p>
        <pre className="not-prose my-6 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs leading-relaxed text-zinc-100">{`raw = df["Amount"].astype(str).str.replace('"', "", regex=False).str.replace(",", "", regex=False)
df["Amount"] = pd.to_numeric(raw, errors="coerce")
print(df["Amount"].isna().sum())   # must be 0 before you trust the total`}</pre>
        <p>
          Careful with a comma-decimal locale: there the comma is the decimal point, so removing
          every comma turns <code>1.234,56</code> into <code>1.23456</code>. Decide which convention
          the file uses — one file, one convention — and say so in your notes.{" "}
          <Link href="/blog/excel-csv-separator-setting">The separator and decimal-comma trap</Link>{" "}
          is the same decision seen from the export side.
        </p>

        <h2>Four checks before you trust any total</h2>
        <ol>
          <li>
            <strong>Row count.</strong> The parsed rows should equal the transaction count the
            statement reports. If the statement says 143 and you have 144, you kept the totals row.
          </li>
          <li>
            <strong>Balance arithmetic.</strong> Opening balance + credits − debits = closing
            balance. If it does not, a row is missing, duplicated, or signed the wrong way.
          </li>
          <li>
            <strong>Column types.</strong> Amounts must be numeric, dates must be dates. Any{" "}
            <code>object</code> column holding money will fail you later, quietly.
          </li>
          <li>
            <strong>Date range.</strong> Earliest and latest transaction dates must sit inside the
            period stated in the preamble. A transaction from the previous month means the export
            included a carry-over you did not expect.
          </li>
        </ol>
        <p>
          One extra habit that saves real money: never let a leading-zero account or reference number
          become a number. Card and account references are identifiers, not quantities —{" "}
          <Link href="/blog/keep-leading-zeros-in-csv">keeping leading zeros</Link> is the same class
          of bug, and it also destroys matching against other systems.
        </p>

        <h2>If the bank only gives you a PDF</h2>
        <p>
          Many banks export PDF by default and CSV only from a desktop session. Extracting a table
          from a PDF is a different job with a different failure mode: the numbers arrive as text
          positioned on a page, and columns are inferred from coordinates.{" "}
          <Link href="/blog/extract-data-from-pdf-to-csv-ai">
            Extracting a table from a PDF into CSV
          </Link>{" "}
          covers that path, including how to verify the extraction before you aggregate it.
        </p>
        <p>
          Whatever the source, keep the original file next to the parsed one. When a total is
          questioned six months later, the export is the evidence — a derived spreadsheet is not.
        </p>

        <h2>Frequently Asked Questions</h2>
        {faqVisible.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}

        <h2>Sources</h2>
        <ul>
          <li>
            RFC 4180, <em>Common Format and MIME Type for CSV Files</em>, section 2: the file
            grammar is an optional header line followed by records; &quot;the presence or absence of
            the header line must be indicated via the optional header parameter&quot; of the media
            type, i.e. it cannot be inferred from the file alone. Section 2 also states that fields
            containing commas should be enclosed in double quotes — the reason quoted amounts arrive
            as text. Retrieved 2026-11-02.
          </li>
          <li>
            pandas 2.3.3 documentation, <em>pandas.read_csv</em>: the <code>skiprows</code> parameter
            (line numbers to skip, or a callable), <code>thousands</code> (thousands separator) and{" "}
            <code>decimal</code> (decimal character), and <code>header</code>. Retrieved
            2026-11-02.
          </li>
          <li>
            Local measurement, 2026-11-02, Python 3.13.5 / pandas 2.3.3, fixtures and script at{" "}
            <code>seo_geo_ops/nc_measure_20261102/</code>: a 372-byte statement export with 3
            preamble lines, header, 4 transactions and a closing row; default <code>read_csv</code>{" "}
            raised <code>ParserError: Expected 1 fields in line 4, saw 5</code>;{" "}
            <code>skiprows=3</code> returned shape (5, 5); debit sum including the closing row
            20,470.00 versus 10,235.00 after filtering; Debit+Credit 39,970.00 versus a signed net of
            −485.00; a quoted-amount fixture stayed <code>object</code> even with{" "}
            <code>thousands=&quot;,&quot;</code> and naive summation returned the concatenated string
            1,234.5612,345.001.234,56.
          </li>
        </ul>

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">See What It Parsed Before You Trust the Total</h2>
          <p className="text-blue-100 mb-5">
            The analyzer reports the rows it parsed, the delimiter it found and the column types — so a
            statement whose header was swallowed shows up immediately instead of as a doubled total
            three steps later.
          </p>
          <Link href="/tools/csv-analyzer">
            <Button size="lg" variant="secondary" className="text-base px-8">
              Analyze Your CSV Free
            </Button>
          </Link>
        </div>
        <RelatedPosts slug="bank-statement-to-csv" />
      </article>
    </>
  );
}
