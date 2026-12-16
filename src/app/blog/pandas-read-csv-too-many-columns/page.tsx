import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "Pandas read_csv and Too Many Columns: Why Columns Vanish or the Read Fails",
  description:
    "Three different problems get reported as \"pandas read csv too many columns\": a truncated printout, a ParserError about field counts, and a genuinely wide file. Measured output for each, with the one-line fix.",
  keywords: [
    "pandas read csv too many columns",
    "pandas too many columns",
    "pandas not showing all columns",
    "display.max_columns",
    "parsererror expected fields in line saw",
    "pandas read_csv usecols",
    "pandas on_bad_lines",
    "wide csv pandas memory",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/pandas-read-csv-too-many-columns" },
  openGraph: {
    title: "Pandas read_csv and Too Many Columns: What Is Actually Happening | NoCodeCSV",
    description:
      "Most \"too many columns\" cases are a truncated printout, not lost data. We ran the three cases on pandas 2.3.3 and recorded the exact output and error text.",
    type: "article",
    url: "https://nocodecsv.com/blog/pandas-read-csv-too-many-columns",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-23",
    modifiedTime: "2026-10-23",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pandas Hides Columns, It Does Not Drop Them",
    description:
      "display.max_columns, the field-count ParserError, and the memory cost of a 3,000-column frame, measured.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Pandas read_csv and Too Many Columns: Why Columns Vanish or the Read Fails",
  description:
    "A pandas printout that stops at c06 and resumes at c53 has not lost columns. Measured behaviour of display.max_columns, the ParserError raised by rows with extra fields, and the memory a 3,000-column frame really needs.",
  url: "https://nocodecsv.com/blog/pandas-read-csv-too-many-columns",
  datePublished: "2026-10-23",
  dateModified: "2026-10-23",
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
  mainEntityOfPage: "https://nocodecsv.com/blog/pandas-read-csv-too-many-columns",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why does pandas show only some of my columns?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The display is truncated, not the DataFrame. pandas switches to a truncated view once the column count passes display.max_columns, so a wide frame prints the first few columns, an ellipsis, and the last few, with the true size in the footer line such as 3 rows x 60 columns. Check len(df.columns) to confirm nothing was dropped, then run pd.set_option(\"display.max_columns\", None) to print every column.",
      },
    },
    {
      "@type": "Question",
      name: "What does the ParserError Expected 3 fields in line 3, saw 5 mean?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It means the header row had three fields and the third data line contained five, usually because a value contains an unquoted delimiter or the file mixes two formats. pandas refuses to guess by default: the read_csv default is on_bad_lines=\"error\". Either fix the file so every record has the same field count, select only the columns you need with usecols, or pass on_bad_lines=\"skip\" to drop the offending rows and on_bad_lines=\"warn\" to keep a warning.",
      },
    },
    {
      "@type": "Question",
      name: "Does usecols stop the ParserError?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It can, because pandas only reads the columns you name by position or label, so a row that carries extra fields beyond your selection no longer has to match the full width. In our test, a file whose third line had five fields instead of three read cleanly with usecols=[0, 1, 2] and returned a 3 by 3 frame. It is not a repair, though: the extra values are discarded, so use it when the surplus columns are junk rather than data you need.",
      },
    },
    {
      "@type": "Question",
      name: "Why did header=None with names give me an extra row?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because header=None tells pandas the file has no header line, so the real header row is parsed as data. Our five-field test file returned 4 rows instead of 3 for exactly that reason. Pass skiprows=1 with names when the file does have a header but you want to impose your own field names.",
      },
    },
    {
      "@type": "Question",
      name: "How much memory does a wide CSV need in pandas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "More than the file size, and not only for the frame. A 6,962,391-byte file of 500 rows by 3,000 columns became a frame of 11.4 MB by memory_usage, while the process peak memory rose by 28.1 MB during the read, measured with resource.getrusage on pandas 2.3.3. The gap is the parse buffer and the intermediate objects, which is why a wide file can exhaust memory long before the DataFrame alone would.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a maximum number of columns pandas can read?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "CSV itself sets no column count, and neither pandas nor the C parser publishes a column ceiling. The real limits are memory and, in some paths, the number of fields the parser tracks per record. If a read fails on a very wide file, reduce the width with usecols, read in chunks with chunksize, or fix the file with a streaming parser before pandas sees it.",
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
      "position": 1,
      "name": "Home",
      "item": "https://nocodecsv.com",
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://nocodecsv.com/blog",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Pandas read_csv and Too Many Columns",
      "item": "https://nocodecsv.com/blog/pandas-read-csv-too-many-columns",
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
        <p className="text-blue-600 font-medium">🐍 File Operations · 8 min read</p>
        <h1>Pandas read_csv and Too Many Columns: Why Columns Vanish or the Read Fails</h1>
        <p>
          <strong>
            If the columns exist in the file but not on screen, pandas is truncating the printout,
            not dropping data: run <code>len(df.columns)</code>, then{" "}
            <code>pd.set_option(&quot;display.max_columns&quot;, None)</code>. If instead you get{" "}
            <code>ParserError: Error tokenizing data. C error: Expected 3 fields in line 3, saw
            5</code>, some rows carry more fields than the header, and the fix belongs at read
            time: <code>usecols</code>, <code>names</code>, or <code>on_bad_lines</code>.
          </strong>{" "}
          Those two symptoms share a search query and nothing else.
        </p>
        <p>
          The third case is the file is genuinely wide and the read works but the process grows.
          All three are below with the output we got on pandas 2.3.3 and Python 3.13.5, so you can
          match your situation to one of them instead of guessing.
        </p>

        <h2>Which of the three problems do you have?</h2>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 text-left">
                <th className="py-2 pr-4 font-semibold">What you see</th>
                <th className="py-2 pr-4 font-semibold">Cause</th>
                <th className="py-2 font-semibold">Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">
                  Printout jumps from <code>c06</code> to <code>c53</code>, footer says 60 columns
                </td>
                <td className="py-2 pr-4">Display truncation</td>
                <td className="py-2">
                  <code>display.max_columns</code>
                </td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">
                  <code>ParserError</code> mentioning <code>Expected N fields</code>
                </td>
                <td className="py-2 pr-4">Ragged rows, extra fields</td>
                <td className="py-2">
                  <code>usecols</code> / <code>on_bad_lines</code>
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Read succeeds, memory climbs into gigabytes</td>
                <td className="py-2 pr-4">Genuinely wide file</td>
                <td className="py-2">
                  <code>usecols</code>, <code>dtype</code>, <code>chunksize</code>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Problem 1: the columns are there, the printout is not</h2>
        <p>
          pandas documentation for <code>display.max_columns</code> says: &quot;If max_cols is
          exceeded, switch to truncate view. Depending on <code>large_repr</code>, objects are
          either centrally truncated or printed as a summary view. &apos;None&apos; value means
          unlimited.&quot; On a default install the option reads <code>0</code>, which means
          pandas works out how many columns fit the display and shows that many.
        </p>
        <p>
          Here is a 60-column CSV read and printed in a script with{" "}
          <code>display.width</code> set to 80:
        </p>
        <pre><code>{`>>> wide = pd.read_csv("nc_wide_60.csv")
>>> wide.shape
(3, 60)
>>> print(wide.head())
   c00  c01  c02  c03  c04  c05  c06  ...  c53  c54  c55  c56  c57  c58  c59
0    0    1    2    3    4    5    6  ...   53   54   55   56   57   58   59
1  100  101  102  103  104  105  106  ...  153  154  155  156  157  158  159
2  200  201  202  203  204  205  206  ...  253  254  255  256  257  258  259

[3 rows x 60 columns]`}</code></pre>
        <p>
          Read the footer before you touch the data: <code>[3 rows x 60 columns]</code> is pandas
          telling you the frame is complete and the middle was elided for the terminal. The same
          frame with the option set to <code>None</code> rendered every column, 1,207 characters
          across four lines:
        </p>
        <pre><code>{`pd.set_option("display.max_columns", None)
print(wide.head())
# c00 c01 c02 ... c59, no ellipsis, 4 lines, 1207 chars`}</code></pre>
        <p>
          The documentation adds a warning worth repeating: printing a large number of columns
          &quot;could cause your rendering environment (the browser, etc.) to crash&quot;, so
          reach for <code>None</code> on a 60-column frame, not on a 3,000-column one. For code
          that has to see every column, <code>df.columns.tolist()</code> or{" "}
          <code>df.head().to_csv()</code> is safer than a printout.
        </p>

        <h2>Problem 2: ParserError, &quot;Expected 3 fields in line 3, saw 5&quot;</h2>
        <p>
          This one is a real failure and the message is precise. Our test file had the header{" "}
          <code>id,name,amount</code>, a clean first row, then a third line with two extra values:
        </p>
        <pre><code>{`id,name,amount
1,ada,10
2,bo,20,extra,more
3,cy,30`}</code></pre>
        <p>And pandas stopped the whole read:</p>
        <pre><code>{`>>> pd.read_csv("nc_extra_fields.csv")
ParserError: Error tokenizing data. C error: Expected 3 fields in line 3, saw 5`}</code></pre>
        <p>
          The default is deliberate. The <code>read_csv</code> documentation for{" "}
          <code>on_bad_lines</code> describes a bad line as &quot;a line with too many
          fields&quot; and lists <code>error</code> as the default, with <code>warn</code> to keep
          a warning and skip the line, and <code>skip</code> to drop it silently. Four remedies,
          in the order we would try them:
        </p>
        <ul>
          <li>
            <strong>Fix the file.</strong> A field that contains the delimiter but is not quoted
            is the most common cause. The rules are in RFC 4180 section 2, and the symptom on the
            other side is the one described in{" "}
            <Link href="/blog/csv-not-importing-properly">CSV not importing properly</Link>.
          </li>
          <li>
            <strong>Select what you need.</strong>{" "}
            <code>pd.read_csv(path, usecols=[0, 1, 2])</code> returned a 3 by 3 frame from the
            same ragged file. The documentation for <code>usecols</code> accepts positional
            indices or labels, and element order is ignored.
          </li>
          <li>
            <strong>Drop the bad rows.</strong>{" "}
            <code>pd.read_csv(path, on_bad_lines=&quot;skip&quot;)</code> returned 2 rows of 3
            columns, which is honest about the loss: the third line is gone. Use{" "}
            <code>warn</code> first so you can see how many rows that costs.
          </li>
          <li>
            <strong>Impose your own shape.</strong>{" "}
            <code>pd.read_csv(path, header=None, names=[...5 names...])</code> parsed cleanly but
            returned 4 rows, not 3: with <code>header=None</code> the real header row becomes
            data. Add <code>skiprows=1</code> if the file does have a header.
          </li>
        </ul>
        <p>
          Do not reach for <code>low_memory=False</code> here. It changes how pandas chunks the
          file while guessing dtypes; it does not reconcile field counts, and it will happily
          read a ragged file into wrong columns.
        </p>

        <h2>Problem 3: the file really is wide</h2>
        <p>
          A wide file reads fine and then costs memory in three places: the frame, the parser
          buffer, and whatever intermediate objects the read creates. We measured a 500-row by
          3,000-column file, 6,962,391 bytes on disk:
        </p>
        <pre><code>{`shape: (500, 3000)
df.memory_usage(deep=True).sum(): 11.4 MB
process peak RSS delta during read: 28.1 MB   (resource.getrusage, pandas 2.3.3)`}</code></pre>
        <p>
          The frame is 11.4 MB and the read cost about 28 MB of peak memory, roughly two and a
          half times the frame. Two habits follow. Load only the columns you will use with{" "}
          <code>usecols</code>, and pin types with <code>dtype</code> so pandas does not build an
          object column full of Python strings. If the file is wider than a few thousand columns,
          the limiting factor is no longer pandas: the{" "}
          <Link href="/blog/csv-column-limit">CSV column limit measured on this machine</Link>{" "}
          covers where stream parsers cope and where memory becomes the wall, and{" "}
          <Link href="/blog/csv-too-large-for-ai">what a large file does to a hosted AI tool</Link>{" "}
          is the same arithmetic with an upload ceiling on top.
        </p>

        <h2>Count the columns before you read them</h2>
        <p>
          Two cheap checks answer &quot;how many columns does this file actually have&quot; before
          a DataFrame exists, which separates a display problem from a data problem in one
          command:
        </p>
        <pre><code>{`import csv, pandas as pd

with open("data.csv", newline="", encoding="utf-8-sig") as f:
    header = next(csv.reader(f))
print(len(header), header[:5])

# or, without reading any rows:
print(pd.read_csv("data.csv", nrows=0).columns.size)`}</code></pre>
        <p>
          If the header has 60 fields and the frame has 60 columns, the printout was the only
          thing hiding them. If the header has 60 and the read fails, the file is ragged. A field
          count per line, done with the same <code>csv.reader</code> loop, shows exactly which
          lines carry extra fields, which is the number the ParserError gives you and the one
          worth fixing at the source. For a first-pass look at types and widths without code, the{" "}
          <Link href="/tools/csv-analyzer">CSV analyzer</Link> reports the parsed column count and
          each column&apos;s inferred type; the code-level basics are in{" "}
          <Link href="/blog/open-csv-file-in-python">opening a CSV in Python</Link>, and the
          leading-zero trap that bites after a successful read is in{" "}
          <Link href="/blog/keep-leading-zeros-in-csv">keeping leading zeros</Link>.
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
            pandas 2.3.3 user guide, <em>Options and settings</em>: the{" "}
            <code>display.max_columns</code> entry, including the truncate-view behaviour and the
            warning about rendering large numbers of columns. Retrieved 2026-10-23.
          </li>
          <li>
            pandas 2.3.3 API reference, <em>pandas.read_csv</em>: the <code>usecols</code>{" "}
            parameter (positional indices or labels, order ignored) and <code>on_bad_lines</code>{" "}
            (&quot;a line with too many fields&quot;; default <code>error</code>;{" "}
            <code>warn</code>, <code>skip</code>). Retrieved 2026-10-23.
          </li>
          <li>
            RFC 4180, <em>Common Format and MIME Type for CSV Files</em>, section 2: quoting
            rules for fields that contain commas, quotes or line breaks. Retrieved 2026-10-23.
          </li>
          <li>
            Local measurement, 2026-10-23, Python 3.13.5 with pandas 2.3.3 on a 4 vCPU Linux host:
            a 60-column file of 894 bytes, a three-line ragged file, and a 500 by 3,000 file of
            6,962,391 bytes. Script and output stored in{" "}
            <code>seo_geo_ops/nc_measure_20261023/</code>.
          </li>
        </ul>

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">See the Column Count Without Pandas</h2>
          <p className="text-blue-100 mb-5">
            Drop the file in and the analyzer reports how many columns and rows it parsed, the
            delimiter it found and each column&apos;s type, before you write a line of code.
          </p>
          <Link href="/tools/csv-analyzer">
            <Button size="lg" variant="secondary" className="text-base px-8">
              Analyze Your CSV Free
            </Button>
          </Link>
        </div>
        <RelatedPosts slug="pandas-read-csv-too-many-columns" />
      </article>
    </>
  );
}
