import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV Delimiter in pandas: How to Set sep (and What Happens When You Don't)",
  description:
    "pandas.read_csv defaults to a comma, so a semicolon or tab file loads as one column with no warning at all. Pass sep=';' or sep='\\t', use delimiter= as an alias, let sep=None run csv.Sniffer, and expect a ValueError if you hand the C engine a multi-character separator.",
  keywords: [
    "csv delimiter in pandas",
    "pandas read_csv separator",
    "pandas sep",
    "pandas read_csv tab",
    "pandas read_csv semicolon",
    "pandas delimiter vs sep",
    "read_csv one column",
    "pandas regex separator error",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-delimiter-in-pandas" },
  openGraph: {
    title: "CSV Delimiter in pandas: sep, sep=None and the Regex Error | NoCodeCSV",
    description:
      "Measured on pandas 2.3.3: a semicolon file read with the default comma becomes one column, sep=None sniffs it correctly, and a regex separator raises a ValueError on the C engine.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-delimiter-in-pandas",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-31",
    modifiedTime: "2026-10-31",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "The pandas separator that fails silently",
    description:
      "Default sep is a comma. A semicolon file comes back as one column, no error, wrong shape — here is the argument to pass instead.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV Delimiter in pandas: How to Set sep (and What Happens When You Don't)",
  description:
    "pandas.read_csv treats the comma as the separator unless you say otherwise, and a wrong separator produces a one-column frame rather than an error. sep is the argument that fixes it, delimiter is an alias, sep=None uses csv.Sniffer on the Python engine, and separators longer than one character are read as regex and rejected by the C engine.",
  url: "https://nocodecsv.com/blog/csv-delimiter-in-pandas",
  datePublished: "2026-10-31",
  dateModified: "2026-10-31",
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
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-delimiter-in-pandas",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I set the CSV delimiter in pandas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pass sep to read_csv: sep=';' for semicolons, sep='\\t' for tabs, sep='|' for pipes. The default is ',', and delimiter= is an alias for the same argument, so read_csv('f.csv', delimiter=';') behaves identically. If you do not know the separator, sep=None asks pandas to detect it with Python's csv.Sniffer.",
      },
    },
    {
      "@type": "Question",
      name: "Why does pandas read my CSV as a single column?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because the separator in the file is not the one pandas assumed. The default is a comma, so a semicolon-delimited export becomes one column whose name is the whole header line, and no exception is raised. We measured it on pandas 2.3.3 with a three-row semicolon file: the result was shape (3, 1) with a single column named id;name;city. Passing sep=';' returned shape (3, 3).",
      },
    },
    {
      "@type": "Question",
      name: "What does sep=None do in read_csv?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It detects the separator from the first valid row of the file using Python's built-in csv.Sniffer, and pandas switches to the Python parsing engine automatically because the C engine cannot do it. The documentation notes that sniffing works from that first valid row, so a file with a long preamble of comments can still be sniffed wrong.",
      },
    },
    {
      "@type": "Question",
      name: "Why do I get a ValueError about the C engine not supporting regex separators?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because the separator you passed is longer than one character, or is not the whitespace pattern \\s+. The documentation states that separators longer than 1 character and different from '\\s+' are interpreted as regular expressions and force the Python parsing engine. If you also pin engine='c', pandas refuses: the 'c' engine does not support regex separators. Drop engine='c' or pass a single character.",
      },
    },
    {
      "@type": "Question",
      name: "What replaced delim_whitespace in pandas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "sep='\\s+'. On pandas 2.3.3, delim_whitespace=True still runs but emits a FutureWarning: the keyword is deprecated and will be removed in a future version, and the message tells you to use sep='\\s+' instead. Note that \\s+ collapses runs of whitespace, so a field containing a space is still one field, but two spaces between fields do not create an empty column.",
      },
    },
    {
      "@type": "Question",
      name: "Is it better to fix the delimiter in pandas or in the file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Fix it in pandas when the analysis is the only consumer. Convert the file when anything else will read it — a spreadsheet, an upload form, a colleague. Quoting rules make hand-editing risky: a value like Smith, John inside a semicolon-separated file is a single field, and a find-and-replace on commas turns it into two. The delimiter converter rewrites separators while keeping quoted fields intact.",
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
      name: "CSV Delimiter in pandas",
      item: "https://nocodecsv.com/blog/csv-delimiter-in-pandas",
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
        <p className="text-blue-600 font-medium">🧰 File Operations · 7 min read</p>
        <h1>CSV Delimiter in pandas</h1>
        <p>
          <strong>
            Pass <code>sep</code> to <code>read_csv</code>: <code>sep=&quot;;&quot;</code> for
            semicolons, <code>sep=&quot;\t&quot;</code> for tabs. The default is a comma, and{" "}
            <code>delimiter=</code> is an alias for the same argument. If you leave the default on a
            file that uses something else, pandas does not complain — it returns one column whose
            name is the entire header line.
          </strong>{" "}
          That silent wrong shape is the reason this question keeps coming up: nothing in the output
          says &quot;I could not find a comma&quot;, so the mistake surfaces later as a
          <code>KeyError</code> on a column that should exist.
        </p>

        <h2>The default is a comma, and it fails quietly</h2>
        <p>
          pandas documents <code>sep</code> as a string with a default of{" "}
          <code>&apos;,&apos;</code>. There is no delimiter detection unless you ask for it. So a
          file exported by software that writes semicolons — the common case in locales where the
          comma is the decimal mark — is not rejected. It is parsed as a single column of text.
        </p>
        <p>
          Measured on pandas 2.3.3, on a three-row file whose header is{" "}
          <code>id;name;city</code>:
        </p>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 text-left">
                <th className="py-2 pr-4 font-semibold">Call</th>
                <th className="py-2 pr-4 font-semibold">Shape</th>
                <th className="py-2 font-semibold">Columns</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>read_csv(&quot;semi.csv&quot;)</code></td>
                <td className="py-2 pr-4">(3, 1)</td>
                <td className="py-2"><code>id;name;city</code></td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>read_csv(..., sep=&quot;;&quot;)</code></td>
                <td className="py-2 pr-4">(3, 3)</td>
                <td className="py-2"><code>id</code>, <code>name</code>, <code>city</code></td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>read_csv(..., delimiter=&quot;;&quot;)</code></td>
                <td className="py-2 pr-4">(3, 3)</td>
                <td className="py-2">identical to <code>sep</code></td>
              </tr>
              <tr>
                <td className="py-2 pr-4"><code>read_csv(..., sep=None, engine=&quot;python&quot;)</code></td>
                <td className="py-2 pr-4">(3, 3)</td>
                <td className="py-2">sniffed correctly</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The first row is the failure mode worth memorising. A shape of (3, 1) with a long column
          name is what a wrong separator looks like — not an exception. The general version of this
          symptom, in Excel as well as pandas, is covered in{" "}
          <Link href="/blog/csv-opens-in-one-column">why a CSV opens in one column</Link>.
        </p>

        <h2>sep and delimiter are the same argument</h2>
        <p>
          The documentation calls <code>delimiter</code> an &quot;alias for sep&quot;, so the two
          are interchangeable: <code>read_csv(path, delimiter=&quot;;&quot;)</code> and{" "}
          <code>read_csv(path, sep=&quot;;&quot;)</code> produce the same frame. Use one style in a
          codebase and keep it. <code>sep</code> is the shorter name and the one the rest of the
          documentation uses.
        </p>
        <p>
          The cases where you must pass something: semicolon-delimited European exports, tab-delimited
          files that were saved with a .csv name, pipe-delimited output from older tools, and files
          whose first column is an ID containing no commas so that the mistake is easy to miss.
        </p>

        <h2>Let pandas guess: sep=None</h2>
        <p>
          From the <code>read_csv</code> documentation: &quot;<code>sep=None</code> detects the
          separator from the first valid row of the file with Python&apos;s builtin sniffer tool,
          csv.Sniffer; it is supported only by the Python parsing engine, which will be used
          automatically.&quot;
        </p>
        <p>
          Two details matter in practice. It sniffs the first valid row, so a file with a preamble of
          comment lines or a title row can lead to a wrong guess. And it runs on the Python engine,
          which is slower on large files than the C engine. For a one-off look at an unfamiliar
          export, <code>sep=None, engine=&quot;python&quot;</code> is the right call; for a nightly
          job reading the same file shape every day, hard-code the separator.
        </p>

        <h2>Multi-character separators are regex, and the C engine refuses them</h2>
        <p>
          The same documentation paragraph continues: separators longer than 1 character and
          different from <code>\s+</code> &quot;will be interpreted as regular expressions and will
          force the use of the Python parsing engine. Note that regex delimiters are prone to
          ignoring quoted data.&quot;
        </p>
        <p>
          If you force the C engine anyway, you get an error instead of a quiet engine switch.
          Measured on pandas 2.3.3 with <code>sep=r&quot;;+&quot;, engine=&quot;c&quot;</code>:
        </p>
        <pre>
          <code>
            {`ValueError: the 'c' engine does not support regex separators
(separators > 1 char and different from '\\s+' are interpreted as regex)`}
          </code>
        </pre>
        <p>
          The same regex separator with <code>engine=&quot;python&quot;</code> returned the expected
          shape (3, 3). That is the whole trade: regex separators buy flexibility and cost speed,
          and they can misread quoted fields. If a quoted value legitimately contains the separator
          pattern, the regex path will split it. Run the file through{" "}
          <Link href="/tools/csv-delimiter-converter">the delimiter converter</Link> once and read a
          clean file afterwards.
        </p>

        <h2>Tabs, and the delim_whitespace deprecation</h2>
        <p>
          A tab-separated file loaded with the comma default shows the same failure. Measured: a
          two-line TSV read with defaults returned shape (2, 1) with a single column named{" "}
          <code>id</code> followed by a tab character and <code>name</code>; with{" "}
          <code>sep=&quot;\t&quot;</code> it returned shape (2, 2).
        </p>
        <p>
          Older code often uses <code>delim_whitespace=True</code>. On pandas 2.3.3 it still works
          but warns: &quot;The &apos;delim_whitespace&apos; keyword in pd.read_csv is deprecated and
          will be removed in a future version. Use <code>sep=&apos;\s+&apos;</code> instead.&quot;
          The replacement is not identical in spirit — <code>\s+</code> matches any run of
          whitespace, tabs included, which is usually what people wanted from the keyword in the
          first place.
        </p>

        <h2>When the separator is not the problem</h2>
        <p>
          Two other faults produce frames that look like a separator mistake.
        </p>
        <p>
          <strong>A UTF-8 byte order mark</strong> attaches itself to the first column name, so{" "}
          <code>df[&apos;id&apos;]</code> raises a KeyError while{" "}
          <code>df.columns[0]</code> prints something that looks right. Fix it with{" "}
          <code>encoding=&quot;utf-8-sig&quot;</code>.{" "}
          <Link href="/blog/csv-file-encoding">The encoding guide</Link> covers how to confirm which
          encoding you actually have.
        </p>
        <p>
          <strong>Missing or unbalanced quotes</strong> make a parser merge rows or shift fields
          right. That usually surfaces as a field-count error rather than a one-column frame, which{" "}
          <Link href="/blog/pandas-read-csv-too-many-columns">
            the field-count guide
          </Link>{" "}
          and <Link href="/blog/quotes-in-csv-files">the quoting rules</Link> deal with. And if you
          want the plain-language version of reading a file at all,{" "}
          <Link href="/blog/open-csv-file-in-python">opening a CSV in Python</Link> starts from
          zero.
        </p>

        <h2>Fixing it in the file instead</h2>
        <p>
          Passing <code>sep</code> is the right fix for a one-off analysis. It is the wrong fix when
          anything else will open the file: a spreadsheet, an upload form, a client. In that case
          the file should be a real comma CSV, and{" "}
          <Link href="/blog/change-csv-delimiter">changing the delimiter</Link> explains what has to
          stay intact when you rewrite it — quoting, embedded line breaks, and the decision not to
          use find-and-replace on a file whose values contain commas.
        </p>
        <p>
          A related question is what the extension claims. A tab-separated file called{" "}
          <code>data.csv</code> will be read as CSV by every tool that trusts names;{" "}
          <Link href="/blog/csv-vs-txt">CSV vs TXT</Link> explains why the extension matters even
          though pandas ignores it.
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
            pandas documentation, <em>pandas.read_csv</em>: <code>sep</code> is a string with a
            default of <code>&apos;,&apos;</code>; <code>sep=None</code> detects the separator from
            the first valid row with <code>csv.Sniffer</code> and is supported only by the Python
            engine, which is used automatically; separators longer than one character and different
            from <code>\s+</code> are interpreted as regular expressions and force the Python
            engine; regex delimiters are prone to ignoring quoted data; <code>delimiter</code> is an
            alias for <code>sep</code>. Retrieved 2026-10-31.
          </li>
          <li>
            Local measurement, 2026-10-31, pandas 2.3.3 on Python 3.13.5: semicolon file{" "}
            <code>id;name;city</code> with three data rows gave shape (3, 1) and one column named{" "}
            <code>id;name;city</code> with the default separator, shape (3, 3) with{" "}
            <code>sep=&quot;;&quot;</code>, the same with <code>delimiter=&quot;;&quot;</code>, and
            shape (3, 3) with <code>sep=None, engine=&quot;python&quot;</code>.{" "}
            <code>sep=r&quot;;+&quot;</code> raised{" "}
            <code>
              ValueError: the &apos;c&apos; engine does not support regex separators (separators
              &gt; 1 char and different from &apos;\s+&apos; are interpreted as regex)
            </code>{" "}
            on the C engine and returned shape (3, 3) on the Python engine. A tab-separated file
            gave shape (2, 1) with a column named <code>id\tname</code> by default and (2, 2) with{" "}
            <code>sep=&quot;\t&quot;</code>. <code>delim_whitespace=True</code> emitted the
            deprecation FutureWarning quoted above.
          </li>
        </ul>

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Stop Guessing the Separator</h2>
          <p className="text-blue-100 mb-5">
            Drop the file into the delimiter converter and it tells you what is actually between the
            fields, then rewrites the file as a standard comma CSV with quoting intact — so the
            pandas call works without a special argument.
          </p>
          <Link href="/tools/csv-delimiter-converter">
            <Button size="lg" variant="secondary" className="text-base px-8">
              Convert the Delimiter Free
            </Button>
          </Link>
        </div>
        <RelatedPosts slug="csv-delimiter-in-pandas" />
      </article>
    </>
  );
}
