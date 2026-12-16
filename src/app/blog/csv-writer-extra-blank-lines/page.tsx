import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV Writer Adding Blank Rows: Why csv.writer Puts an Empty Line Between Records",
  description:
    "csv.writer adding blank rows between records is a newline translation bug: on Windows, opening the output file without newline='' turns the writer's \\r\\n into \\r\\r\\n, which parsers read as an extra empty record. The one-line fix, the byte counts we measured, and the pandas and append-mode variants.",
  keywords: [
    "csv writer adding blank rows",
    "csv extra blank line between rows",
    "python csv writer blank line",
    "csv.writer newline",
    "python csv blank rows between records",
    "csv writer \\r\\r\\n",
    "open csv file newline='' python",
    "pandas to_csv blank rows",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-writer-extra-blank-lines" },
  openGraph: {
    title: "csv.writer Adds Blank Rows: The Missing newline='' | NoCodeCSV",
    description:
      "The same four records, written twice: 49 bytes and four rows, or 53 bytes and eight rows. One argument in open() decides which file you get.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-writer-extra-blank-lines",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-01",
    modifiedTime: "2026-11-01",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why csv.writer leaves a blank line between every row",
    description:
      "The writer already writes CRLF. Windows text mode translates it again. Python's own docs say so in a footnote most people never read.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV Writer Adding Blank Rows: Why csv.writer Puts an Empty Line Between Records",
  description:
    "Blank rows between CSV records written by Python's csv.writer come from newline translation in the text layer. The csv module already terminates each record with \\r\\n; opening the output file without newline='' makes the text layer translate every \\n to the platform separator, so on Windows the two bytes \\r\\n become \\r\\r\\n. Parsers read the doubled break as an empty record. Python's documentation states that a csvfile file object should be opened with newline='' and that otherwise an extra \\r is added on platforms using \\r\\n line endings. Measured on 2026-11-01 with Python 3.13.5: four records written with newline='' produced 49 bytes and four parsed rows; the same four records written through a translating stream produced 53 bytes with four \\r\\r\\n sequences and eight parsed rows, four of them empty.",
  url: "https://nocodecsv.com/blog/csv-writer-extra-blank-lines",
  datePublished: "2026-11-01",
  dateModified: "2026-11-01",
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
    "@id": "https://nocodecsv.com/blog/csv-writer-extra-blank-lines",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why does csv.writer add an extra blank line between records?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because two layers both write a line ending. csv.writer terminates every record itself, and its default lineterminator is \\r\\n. If you open the output file without newline='', Python's text layer translates any \\n it receives to the platform line separator, so each \\r\\n becomes \\r\\r\\n on Windows. A parser reads the extra break as the end of an empty record, which is the blank line you see.",
      },
    },
    {
      "@type": "Question",
      name: "What is the correct way to open a file for csv.writer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Open it with newline='' and an explicit encoding: open(path, 'w', newline='', encoding='utf-8'). Python's csv documentation says that if csvfile is a file object it should be opened with newline='', and warns that otherwise newlines inside quoted fields are not interpreted correctly and an extra \\r is added on platforms that use \\r\\n line endings on write. The csv module does its own newline handling, so the text layer must be told to stop translating.",
      },
    },
    {
      "@type": "Question",
      name: "Does the blank-line bug happen on Linux and macOS?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not in the same form. Leaving newline at its default translates \\n to os.linesep, and on Linux and macOS os.linesep is \\n, so \\r\\n stays \\r\\n and the file is correct by accident. The bug appears as soon as the same code writes on Windows, in a Windows container, or in a job you hand to a colleague on Windows. newline='' is still the documented setting on every platform, because it also protects the line breaks inside quoted fields.",
      },
    },
    {
      "@type": "Question",
      name: "Does pandas.to_csv create blank rows too?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It can, through the same mechanism, but only when you hand it a file object you opened yourself. Passing a path lets pandas manage the stream. In our test on 2026-11-01, to_csv(path, index=False) wrote 45 bytes with no doubled breaks, while to_csv() writing \\r\\n into a stream that translates newlines produced 53 bytes, four doubled breaks and eight parsed records for four rows of data.",
      },
    },
    {
      "@type": "Question",
      name: "Does append mode make the blank rows worse?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It compounds them. Append mode adds to a file that already exists, so a mistake made inside the loop is repeated on every run instead of once. In our test, two appends through a translating stream wrote 25 bytes for two data rows and a parser read four records, half of them empty. Opening the file in append mode with newline='' removes the cause at its source; deleting the blank rows afterwards only hides it.",
      },
    },
    {
      "@type": "Question",
      name: "Is a file with \\n instead of \\r\\n a problem?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "RFC 4180 section 2 says each record is located on a separate line, delimited by a line break (CRLF), so a strict reader is entitled to expect \\r\\n. In practice Python's reader is hard-coded to recognise either \\r or \\n as end-of-line and ignores lineterminator, and most modern parsers do the same. The real risk is older Windows software and some importers. If a consumer insists on CRLF, set lineterminator='\\r\\n' on the writer and keep newline='' rather than removing it.",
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
      name: "CSV Writer Adding Blank Rows",
      item: "https://nocodecsv.com/blog/csv-writer-extra-blank-lines",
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
        <p className="text-blue-600 font-medium">📄 CSV Fundamentals · 7 min read</p>
        <h1>CSV Writer Adding Blank Rows: Why csv.writer Puts an Empty Line Between Records</h1>
        <p>
          <strong>
            csv.writer is not adding those blank rows — the text layer is. The writer terminates every
            record with <code>\r\n</code> itself, and if you opened the output file without{" "}
            <code>newline=&apos;&apos;</code>, Python&apos;s text layer translates the{" "}
            <code>\n</code> inside that pair into another <code>\r\n</code>, so the file ends up
            holding <code>\r\r\n</code>. Parsers read the doubled break as an empty record.
          </strong>{" "}
          The fix is one argument:{" "}
          <code>open(path, &quot;w&quot;, newline=&quot;&quot;, encoding=&quot;utf-8&quot;)</code>.
        </p>
        <p>
          This page is the write side of the problem, so it starts before the file exists. If you
          were handed a file that already has empty rows and you just want them gone,{" "}
          <Link href="/blog/remove-blank-rows-from-csv">removing blank rows from a CSV</Link> is the
          cleanup page and it does not care why they are there. If you are on the reading end instead
          — <code>csv.reader</code>, <code>pandas.read_csv</code>, delimiters and encodings —{" "}
          <Link href="/blog/open-csv-file-in-python">opening a CSV in Python</Link> covers that. What
          follows is why the blank lines get written in the first place, and the three other ways the
          same symptom shows up.
        </p>

        <h2>Why does csv.writer add an extra blank line?</h2>
        <p>
          Two independent layers are being polite about line endings at the same time. The first one
          is the csv module. Its writer has a setting called <code>lineterminator</code>, and the
          documentation defines it in one sentence:
        </p>
        <blockquote>
          <p>
            &quot;The string used to terminate lines produced by the writer. It defaults to{" "}
            <code>\r\n</code>.&quot;
          </p>
        </blockquote>
        <p>
          So the writer has already produced a complete CRLF record ending. It does not need any
          help, and that is the whole point of the setting: RFC 4180 asks for CRLF, and Python
          writes CRLF whatever platform you are on. The{" "}
          <Link href="/blog/csv-file-format">RFC 4180 rules</Link> are short and this is one of them.
        </p>
        <p>
          The second layer is <code>open()</code>. When you write text, it decides what to do with
          every <code>\n</code> that passes through:
        </p>
        <blockquote>
          <p>
            &quot;When writing output to the stream, if newline is None, any{" "}
            <code>\n</code> characters written are translated to the system default line separator,{" "}
            <code>os.linesep</code>. If newline is{" "}
            <code>&apos;&apos;</code> or <code>\n</code>, no translation takes place.&quot;
          </p>
        </blockquote>
        <p>
          Leave the argument out and it is <code>None</code>, which means translate. On Windows{" "}
          <code>os.linesep</code> is <code>\r\n</code>, so the <code>\n</code> half of the
          writer&apos;s <code>\r\n</code> becomes <code>\r\n</code> a second time. The two bytes
          become three: <code>\r\r\n</code>.
        </p>
        <p>
          Python&apos;s documentation says this outright, in a footnote attached to the writer, which
          is the part almost nobody reads:
        </p>
        <blockquote>
          <p>
            &quot;If csvfile is a file object, it should be opened with{" "}
            <code>newline=&apos;&apos;</code> ... If{" "}
            <code>newline=&apos;&apos;</code> is not specified, newlines embedded inside quoted
            fields will not be interpreted correctly, and on platforms that use <code>\r\n</code>{" "}
            line endings on write an extra <code>\r</code> will be added.&quot;
          </p>
        </blockquote>
        <p>
          That is not a warning about a rare edge case. It is a description of what happens on every
          Windows machine, every time, and it also names the second failure nobody notices until a
          field contains a line break: a multi-line quoted value gets mangled the same way.
        </p>

        <h2>What the file looks like, byte for byte</h2>
        <p>
          The symptom is easy to recognise once you know to look for a stray{" "}
          <code>\r</code> at the end of each line. In a text editor it looks like nothing at all; in
          a hex view or a <code>repr()</code> it is obvious.
        </p>
        <p>
          Measured on this machine, 2026-11-01, Python 3.13.5 on Linux, four records (header plus
          three data rows of three columns):
        </p>
        <div className="not-prose my-8 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-zinc-300 text-left">
                <th className="py-2 pr-4">How the file was opened</th>
                <th className="py-2 pr-4">Bytes</th>
                <th className="py-2 pr-4">Doubled breaks</th>
                <th className="py-2">Rows a parser sees</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">
                  <code>newline=&apos;&apos;</code>
                </td>
                <td className="py-2 pr-4">49</td>
                <td className="py-2 pr-4">0</td>
                <td className="py-2">4</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">
                  <code>newline</code> left at <code>None</code>, translating stream
                </td>
                <td className="py-2 pr-4">53</td>
                <td className="py-2 pr-4">4</td>
                <td className="py-2">8 (four of them empty)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Four extra bytes, four extra records. The count matches exactly because the damage is one
          byte and one record per line — a 100,000-row export gains 100,000 empty rows and 100,000
          bytes, which is why the file also looks &quot;about the same size&quot; and nobody suspects
          a line-ending problem.
        </p>

        <h2>What is the fix?</h2>
        <p>
          Tell the text layer to stop translating. The csv module already handles newlines, so
          switching that handling off is safe on every platform and is what the documentation
          recommends:
        </p>
        <pre>
          <code>{`import csv

with open("out.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerows(rows)`}</code>
        </pre>
        <p>
          Two details in that line are worth keeping. <code>newline=&quot;&quot;</code> is not
          <code>newline=&quot;\n&quot;</code> — the empty string disables translation entirely,
          while the named values change what <code>\n</code> becomes. And{" "}
          <code>encoding=&quot;utf-8&quot;</code> is there because the default is the locale
          encoding, which is how the same script produces cp1252 files on one machine and UTF-8 files
          on the next.
        </p>
        <p>
          The read side takes the same argument, for the same reason:{" "}
          <code>open(path, &quot;r&quot;, newline=&quot;&quot;, encoding=&quot;utf-8&quot;)</code>{" "}
          hands the raw line endings to <code>csv.reader</code> instead of normalising them first.
        </p>
        <p>
          To confirm the fix, read the file back and count records instead of trusting the
          spreadsheet view:
        </p>
        <pre>
          <code>{`with open("out.csv", "rb") as f:
    raw = f.read()
print(len(raw), raw.count(b"\\r\\r\\n"))   # 49 0`}</code>
        </pre>

        <h2>Does it happen on Linux too?</h2>
        <p>
          Not in that form. The translation is to <code>os.linesep</code>, and on Linux and macOS
          that is <code>\n</code>, so the writer&apos;s <code>\r\n</code> passes through unchanged and
          the file is correct by accident. That is exactly what makes this bug expensive: the same
          code is fine on your laptop and broken on the machine that runs the nightly export.
        </p>
        <p>
          Leaving out <code>newline=&apos;&apos;</code> is still wrong on Linux, only quieter. A
          quoted field that contains a line break gets its interior newlines translated too, so a
          notes column with a paragraph in it arrives with different bytes depending on the platform.
          The <code>csv</code> module cannot parse that reliably, which is the first half of the
          documented footnote.
        </p>
        <p>
          You can also meet the result without writing it: a file produced on Windows and read on
          Linux keeps its <code>\r\r\n</code> sequences, because reading only translates when you ask
          it to. At that point you are the consumer, and{" "}
          <Link href="/blog/remove-blank-rows-from-csv">stripping the empty rows</Link> is a
          reasonable one-off — as long as the writer gets fixed, or the file will come back next week.
        </p>

        <h2>What about pandas.to_csv?</h2>
        <p>
          pandas has the same exposure, and the deciding factor is who opens the file. Give{" "}
          <code>to_csv()</code> a path and it manages the stream itself:
        </p>
        <pre>
          <code>{`df.to_csv("out.csv", index=False)                    # 45 bytes, no doubled breaks
with open("out.csv", "w") as f:                       # you opened it: translation is back on
    df.to_csv(f, index=False)`}</code>
        </pre>
        <p>
          In our measurement the path version wrote 45 bytes with zero doubled breaks. The same
          dataframe written as <code>\r\n</code> into a stream that translates newlines produced 53
          bytes, four <code>\r\r\n</code> sequences and eight parsed records for four rows of data.
          Nothing about pandas changed between those two lines except the second argument.
        </p>
        <p>
          If you do need the file object — for a buffer, an upload, or a streamed response — open it
          with <code>newline=&apos;&apos;</code> and let pandas write its own terminators. If you
          suspect a pandas file already has the problem, the field-count and row-count checks in{" "}
          <Link href="/blog/csv-delimiter-in-pandas">setting sep in pandas</Link> will show it as a
          row count that does not match the data.
        </p>

        <h2>Does append mode make it worse?</h2>
        <p>
          Append mode does not create the doubled break, but it multiplies it. A loop that appends
          one record per iteration repeats the same mistake on every pass, and because each run adds
          to a file that already exists, the defect accumulates instead of being overwritten.
        </p>
        <p>
          Measured: two appends of one data row each, through a translating stream, wrote 25 bytes
          and a parser read four records — two real rows and two empty ones. Opened with{" "}
          <code>newline=&apos;&apos;</code>, the same two appends write two clean records.
        </p>
        <p>
          There is a second, unrelated append trap worth knowing. Append mode does not check that the
          file ends with a terminator. If a previous run died mid-write, the last record has no line
          ending, and the next append glues its first field onto it, producing one merged record
          rather than a blank one. Both look like &quot;the file is corrupted&quot; from a
          spreadsheet, and they need different repairs.
        </p>

        <h2>Is a file with \n instead of \r\n a problem?</h2>
        <p>
          Sometimes, and the fix is not to remove <code>newline=&apos;&apos;</code>. RFC 4180 section
          2 is explicit about the expected terminator: &quot;Each record is located on a separate
          line, delimited by a line break (CRLF).&quot; A consumer that implements the spec strictly
          is entitled to see <code>\n</code>-only files as one long line.
        </p>
        <p>
          Most consumers are lenient. Python&apos;s reader documents that it &quot;is hard-coded to
          recognise either <code>\r</code> or <code>\n</code> as end-of-line, and ignores{" "}
          <code>lineterminator</code>&quot;, and our Linux-written file with plain{" "}
          <code>\n</code> endings parsed as four correct records. Excel on Windows and a few older
          importers are the ones that care.
        </p>
        <p>
          When a receiver demands CRLF, set it on the writer and leave the file object alone:
        </p>
        <pre>
          <code>{`with open("out.csv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f, lineterminator="\\r\\n").writerows(rows)`}</code>
        </pre>
        <p>
          That gives exactly one CRLF per record. Setting <code>lineterminator=&quot;\r\n&quot;</code>{" "}
          on a file opened without <code>newline=&apos;&apos;</code> gives the doubled break again —
          the two settings have to agree, and the file object is the one that wins.
        </p>

        <h2>Which cause do you have?</h2>
        <p>
          Four symptoms, four different repairs. Read the bytes before you change code.
        </p>
        <div className="not-prose my-8 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-zinc-300 text-left">
                <th className="py-2 pr-4">Symptom</th>
                <th className="py-2 pr-4">Cause</th>
                <th className="py-2">Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">
                  Empty record after every row, <code>\r\r\n</code> in the file
                </td>
                <td className="py-2 pr-4">
                  Output opened without <code>newline=&apos;&apos;</code>
                </td>
                <td className="py-2">
                  Add <code>newline=&apos;&apos;</code> to <code>open()</code>
                </td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Empty rows pile up across runs</td>
                <td className="py-2 pr-4">
                  Same omission inside an <code>&apos;a&apos;</code> loop
                </td>
                <td className="py-2">Fix the writer, then rewrite the file once</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">One merged record where two belong</td>
                <td className="py-2 pr-4">Previous run left no final terminator</td>
                <td className="py-2">Repair the last line before appending</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Importer rejects the file, no blank rows</td>
                <td className="py-2 pr-4">
                  Consumer expects CRLF, got <code>\n</code>
                </td>
                <td className="py-2">
                  Set <code>lineterminator=&quot;\r\n&quot;</code>, keep{" "}
                  <code>newline=&apos;&apos;</code>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          One habit covers all four: after writing, print the byte count and the count of{" "}
          <code>b&quot;\r\r\n&quot;</code>. A single assertion in the script is cheaper than
          discovering the problem in a downstream import next month, and it is the same check that
          catches a stray quote or a truncated final record before the file leaves your machine.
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
            Python 3 documentation, <em>csv — CSV File Reading and Writing</em> (retrieved
            2026-11-01): <code>csv.writer</code> — &quot;If csvfile is a file object, it should be
            opened with <code>newline=&apos;&apos;</code>&quot;; footnote 1 — &quot;If{" "}
            <code>newline=&apos;&apos;</code> is not specified, newlines embedded inside quoted
            fields will not be interpreted correctly, and on platforms that use <code>\r\n</code>{" "}
            line endings on write an extra <code>\r</code> will be added. It should always be safe to
            specify <code>newline=&apos;&apos;</code>, since the csv module does its own (universal)
            newline handling&quot;; <code>Dialect.lineterminator</code> — &quot;The string used to
            terminate lines produced by the writer. It defaults to <code>\r\n</code>&quot; and
            &quot;The reader is hard-coded to recognise either <code>\r</code> or <code>\n</code> as
            end-of-line, and ignores lineterminator.&quot;
          </li>
          <li>
            Python 3 documentation, <em>Built-in Functions — open()</em> (retrieved 2026-11-01):
            &quot;When writing output to the stream, if newline is None, any <code>\n</code>{" "}
            characters written are translated to the system default line separator,{" "}
            <code>os.linesep</code>. If newline is <code>&apos;&apos;</code> or <code>\n</code>, no
            translation takes place. If newline is any of the other legal values, any{" "}
            <code>\n</code> characters written are translated to the given string.&quot;
          </li>
          <li>
            RFC 4180, <em>Common Format and MIME Type for CSV Files</em>, section 2 (retrieved
            2026-11-01): &quot;Each record is located on a separate line, delimited by a line break
            (CRLF)&quot;; &quot;Fields containing line breaks (CRLF), double quotes, and commas should
            be enclosed in double-quotes.&quot;
          </li>
          <li>
            Local measurement, 2026-11-01, Python 3.13.5 and pandas 2.3.3 on Linux, script and raw
            output kept in <code>/tmp/nc_m/</code>: four records of three columns written with{" "}
            <code>newline=&apos;&apos;</code> gave 49 bytes, 0 <code>\r\r\n</code> and 4 parsed rows;
            the same records written through a stream translating <code>\n</code> to{" "}
            <code>\r\n</code> (the Windows text-layer behaviour, reproduced with{" "}
            <code>newline=&quot;\r\n&quot;</code> on Linux) gave 53 bytes, 4{" "}
            <code>\r\r\n</code> and 8 parsed rows;{" "}
            <code>DataFrame.to_csv(path, index=False)</code> gave 45 bytes and 0 doubled breaks,
            while <code>to_csv()</code> into a translating file object gave 53 bytes, 4 doubled
            breaks and 8 rows; two single-row appends through a translating stream gave 25 bytes and
            4 parsed records.
          </li>
        </ul>

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Clean Up a File You Already Have</h2>
          <p className="text-blue-100 mb-5">
            Fixing the writer stops new blank rows. For the export that already contains them, the
            cleaner removes empty records and then counts rows before and after so you can see what
            changed. Nothing is uploaded.
          </p>
          <Link href="/tools/csv-cleaner">
            <Button size="lg" variant="secondary" className="text-base px-8">
              Clean Your CSV Free
            </Button>
          </Link>
        </div>
        <RelatedPosts slug="csv-writer-extra-blank-lines" />
      </article>
    </>
  );
}
