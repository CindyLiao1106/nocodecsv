import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV Delimiter in Python: csv.reader, Sniffer, and Dialect",
  description:
    "The built-in csv module reads a comma by default, so a semicolon or tab file comes back as one column with no error. Pass delimiter=';' to csv.reader, let csv.Sniffer() detect the separator from a sample, and use a Dialect like 'excel-tab' when you want a bundle of settings.",
  keywords: [
    "csv delimiter in python",
    "csv delimiter python",
    "python csv reader delimiter",
    "python csv sniffer",
    "python csv dialect",
    "python read csv semicolon",
    "python csv excel-tab",
    "csv module delimiter",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-delimiter-in-python" },
  openGraph: {
    title: "CSV Delimiter in Python: csv.reader, Sniffer and Dialect | NoCodeCSV",
    description:
      "Measured on Python 3.13.5: a semicolon file read with the default comma becomes one column, delimiter=';' returns three, and csv.Sniffer detects the separator correctly.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-delimiter-in-python",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-16",
    modifiedTime: "2026-11-16",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Python csv separator that defaults to a comma",
    description:
      "A semicolon file read with csv.reader comes back as one column, no error. Here is the delimiter argument, the Sniffer, and the Dialect to fix it.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV Delimiter in Python: csv.reader, Sniffer, and Dialect",
  description:
    "Python's built-in csv module separates fields with a comma unless told otherwise, and a file using a different character becomes a single column rather than raising an error. The delimiter argument changes the character, csv.Sniffer detects it from a sample, and Dialect objects bundle a whole set of parsing rules.",
  url: "https://nocodecsv.com/blog/csv-delimiter-in-python",
  datePublished: "2026-11-16",
  dateModified: "2026-11-16",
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
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-delimiter-in-python",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I set the CSV delimiter in Python?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pass the delimiter argument to csv.reader or csv.DictReader: csv.reader(f, delimiter=';') for semicolons, delimiter='\\t' for tabs, delimiter='|' for pipes. The default is ','. The argument takes a one-character string, so a multi-character separator is not supported by the csv module the way it is in pandas.",
      },
    },
    {
      "@type": "Question",
      name: "Why does csv.reader put my whole file in one column?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because the file uses a separator other than the comma and you did not tell csv.reader about it. We measured it on Python 3.13.5 with a three-row file whose header is id;name;city: the default call returned four single-element rows, and the first row was the string 'id;name;city'. Passing delimiter=';' returned four rows of three fields each.",
      },
    },
    {
      "@type": "Question",
      name: "How does csv.Sniffer detect the delimiter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "csv.Sniffer().sniff(sample, delimiters=',;\\t|') inspects the sample text and returns a Dialect object whose delimiter attribute holds the guess. The delimiters argument lists the candidate characters, so a file using an unusual separator can still be detected as long as the character is in the list. It is a heuristic, so a very short or irregular file can be guessed wrong.",
      },
    },
    {
      "@type": "Question",
      name: "What are Python CSV Dialects like excel and excel-tab?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Dialect is a bundle of parsing settings: the delimiter, quote character, quoting rule, and line terminator. The csv module ships two built-in dialects: 'excel' (comma-delimited, as Excel writes CSV) and 'excel-tab' (tab-delimited). You can pass one by name with dialect='excel-tab', or register your own with csv.register_dialect.",
      },
    },
    {
      "@type": "Question",
      name: "Should I detect the delimiter or just hard-code it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Hard-code it when you control the source and the file shape never changes. Use csv.Sniffer for one-off reads of exports you did not create, where the separator varies. Detection runs a heuristic, so for a nightly job reading the same format every time, a fixed delimiter is more predictable.",
      },
    },
    {
      "@type": "Question",
      name: "How do I write a CSV with a different delimiter in Python?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pass delimiter=';' (or any single character) to csv.writer. Keep the default quoting, QUOTE_MINIMAL, so a field that contains the delimiter gets wrapped in double quotes and survives a round trip. The extra blank-line problem that shows up on Windows comes from opening the output without newline=''; open the file with newline='' and the module writes the correct line endings.",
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
      name: "CSV Delimiter in Python",
      item: "https://nocodecsv.com/blog/csv-delimiter-in-python",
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
        <p className="text-blue-600 font-medium">🧰 File Operations · 6 min read</p>
        <h1>CSV Delimiter in Python</h1>
        <p>
          <strong>
            The built-in <code>csv</code> module splits fields on a comma unless you say otherwise:
            pass <code>delimiter=&quot;;&quot;</code> to <code>csv.reader</code> or{" "}
            <code>csv.DictReader</code>, let <code>csv.Sniffer()</code> guess the separator, or
            pick a <code>Dialect</code> like <code>excel-tab</code> for tab files.
          </strong>{" "}
          If you leave the default on a file that uses something else, the module does not complain
          &mdash; it hands you one column whose single value contains the whole line. That silent
          wrong shape is why the question keeps coming up.
        </p>

        <h2>The default is a comma, and a semicolon file becomes one column</h2>
        <p>
          The <code>csv</code> module documents <code>delimiter</code> as a one-character string
          with a default of <code>&apos;,&apos;</code>. There is no detection unless you ask for
          it. So a file exported by software that writes semicolons &mdash; the common case in
          locales where the comma is the decimal mark &mdash; is not rejected. It is read as a
          single field per line.
        </p>
        <p>Measured on Python 3.13.5 with a three-row file whose header is <code>id;name;city</code>:</p>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 text-left">
                <th className="py-2 pr-4 font-semibold">Call</th>
                <th className="py-2 pr-4 font-semibold">Fields per row</th>
                <th className="py-2 font-semibold">First value</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>csv.reader(f)</code></td>
                <td className="py-2 pr-4">1, 1, 1, 1</td>
                <td className="py-2"><code>id;name;city</code></td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>csv.reader(f, delimiter=&quot;;&quot;)</code></td>
                <td className="py-2 pr-4">3, 3, 3, 3</td>
                <td className="py-2"><code>id</code>, <code>name</code>, <code>city</code></td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>csv.reader(f, dialect=sniffed)</code></td>
                <td className="py-2 pr-4">3, 3, 3, 3</td>
                <td className="py-2">sniffed delimiter <code>&apos;;&apos;</code></td>
              </tr>
              <tr>
                <td className="py-2 pr-4"><code>csv.reader(f, dialect=&quot;excel-tab&quot;)</code></td>
                <td className="py-2 pr-4">3, 3</td>
                <td className="py-2">tab file split correctly</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The first row is the failure mode worth memorising: one field that contains the entire
          header line. The same symptom shows up in Excel, which is covered in{" "}
          <Link href="/blog/csv-opens-in-one-column">why a CSV opens in one column</Link>.
        </p>

        <h2>delimiter and Dialect cover two different needs</h2>
        <p>
          <code>delimiter</code> changes one setting. A <code>Dialect</code> changes a whole bundle
          of them &mdash; the delimiter, the quote character, the quoting rule, and the line
          terminator &mdash; and the module ships two ready-made ones. <code>excel</code> is
          comma-delimited and matches how Excel writes CSV. <code>excel-tab</code> is
          tab-delimited and matches a file pasted out of a spreadsheet. You can register your own
          with <code>csv.register_dialect(&quot;pipe&quot;, delimiter=&quot;|&quot;)</code> if a
          particular vendor format shows up often.
        </p>
        <p>
          The tab case is worth its own note because it looks the same as the semicolon case from
          the outside. A tab-separated file read with the comma default lands in one column, and
          the fix is <code>delimiter=&quot;\t&quot;</code> or <code>dialect=&quot;excel-tab&quot;</code>.
          The general question of which delimiter a file actually uses is covered in{" "}
          <Link href="/blog/csv-delimiter-options">CSV delimiter options</Link>.
        </p>

        <h2>Let Python guess with csv.Sniffer</h2>
        <p>
          <code>csv.Sniffer().sniff(sample, delimiters=&quot;,\t;|&quot;)</code> returns a
          <code>Dialect</code> whose <code>delimiter</code> attribute holds the guess. The second
          argument is a list of candidate characters, so an unusual separator is detectable as long
          as it is on the list. On the semicolon file above, the sniffer returned{" "}
          <code>&apos;;&apos;</code> and the rows came back with three fields.
        </p>
        <p>
          Two details matter in practice. It is a heuristic, so a very short file or a file with a
          preamble of comment lines can be guessed wrong. And it only helps you read, not write.
          For a one-off look at an export you did not create, sniffing is the right call; for a
          script that reads the same file shape every day, hard-code the delimiter.
        </p>

        <h2>Writing with a non-comma delimiter</h2>
        <p>
          The same argument goes on <code>csv.writer</code>:{" "}
          <code>csv.writer(f, delimiter=&quot;;&quot;)</code> emits semicolon-separated output.
          Keep the default quoting mode, <code>QUOTE_MINIMAL</code>, so a field that contains the
          delimiter is wrapped in double quotes and survives the round trip. A value like{" "}
          <code>Smith, John</code> inside a semicolon file stays one field because the writer quotes
          it. The rules that decide when quoting happens are explained in{" "}
          <Link href="/blog/quotes-in-csv-files">quotes in CSV files</Link>.
        </p>
        <p>
          One Windows-specific trap: if your output comes out with a blank line between every
          record, the cause is the file being opened without <code>newline=&quot;&quot;</code>, not
          the delimiter. The writer already ends each record with <code>\r\n</code>, and the text
          layer translating newlines a second time is what doubles them. The full explanation is in{" "}
          <Link href="/blog/csv-writer-extra-blank-lines">why csv.writer adds blank rows</Link>.
        </p>

        <h2>Python csv module vs pandas</h2>
        <p>
          pandas uses a different argument name: <code>sep</code>, with <code>delimiter</code> as
          an alias, and it supports multi-character and regex separators that the <code>csv</code>{" "}
          module does not. The <code>csv</code> module takes a single character and has no regex
          path. If you are already using pandas,{" "}
          <Link href="/blog/csv-delimiter-in-pandas">the pandas separator guide</Link> covers{" "}
          <code>sep</code>, <code>sep=None</code> and the C-engine regex error. If you just need to
          read a file once, the stdlib <code>csv</code> module is enough and needs no install.
        </p>

        <h2>Fixing the file instead of the code</h2>
        <p>
          Setting the delimiter in code is the right fix when your script is the only consumer.
          It is the wrong fix when anything else will open the file &mdash; a spreadsheet, an upload
          form, a colleague. In that case the file should be a real comma CSV, and{" "}
          <Link href="/blog/change-csv-delimiter">changing the delimiter</Link> explains what has
          to stay intact when you rewrite it: quoting, embedded line breaks, and the mistake of
          running find-and-replace on a file whose values contain commas. You can also drop the
          file into{" "}
          <Link href="/tools/csv-delimiter-converter">the delimiter converter</Link> once and read a
          clean file afterwards.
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
            Python standard library documentation, <em>csv &mdash; CSV File Reading and Writing</em>:{" "}
            <code>delimiter</code> is a one-character string with a default of{" "}
            <code>&apos;,&apos;</code>; <code>csv.reader</code> and <code>csv.DictReader</code>{" "}
            take it; <code>csv.Sniffer</code> guesses a <code>Dialect</code> from a sample; the
            module registers two dialects, <code>excel</code> and <code>excel-tab</code>; and the
            default <code>field_size_limit</code> is 131,072. Retrieved 2026-11-16.
          </li>
          <li>
            RFC 4180, sections 2 and 3: records are separated by CRLF, fields by a comma, and
            fields containing commas, quotes or line breaks are enclosed in double quotes. The
            registered media type is <code>text/csv</code>. Retrieved 2026-11-16.
          </li>
          <li>
            Local measurement, 2026-11-16, Python 3.13.5: a three-row semicolon file with header{" "}
            <code>id;name;city</code> read with the default returned four single-element rows and a
            first value of <code>id;name;city</code>; with <code>delimiter=&quot;;&quot;</code> it
            returned four rows of three fields; <code>csv.Sniffer().sniff(sample, delimiters=&quot;,\t;|&quot;)</code>{" "}
            returned delimiter <code>&apos;;&apos;</code> and the same three fields; a tab file read
            with <code>dialect=&quot;excel-tab&quot;</code> returned rows of three fields.
          </li>
        </ul>

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Stop Guessing the Separator</h2>
          <p className="text-blue-100 mb-5">
            Drop the file into the delimiter converter and it detects the actual separator, then
            rewrites the file as a standard comma CSV with quoting intact &mdash; so the Python
            call works with no special argument.
          </p>
          <Link href="/tools/csv-delimiter-converter">
            <Button size="lg" variant="secondary" className="text-base px-8">
              Convert the Delimiter Free
            </Button>
          </Link>
        </div>
        <RelatedPosts slug="csv-delimiter-in-python" />
      </article>
    </>
  );
}
