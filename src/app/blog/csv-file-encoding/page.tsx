import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV UTF-8 vs CSV: What the BOM Changes (and Why Excel Shows Garbled Text)",
  description:
    "\"CSV UTF-8\" and plain CSV differ by one thing: the BOM, three bytes that tell Excel the file is UTF-8. Without it, accented characters open as question marks. How to check which one you have.",
  keywords: [
    "csv file encoding",
    "csv encoding utf-8",
    "csv encoding types",
    "how to check csv encoding",
    "utf-8 bom csv",
    "windows-1252 csv",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-file-encoding" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "CSV UTF-8 vs CSV: What the BOM Changes (and Why Excel Shows Garbled Text)",
    description:
      "The encodings a CSV actually arrives in, the BOM bytes that identify them, and how to check and convert a file without guessing.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-file-encoding",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-12",
    modifiedTime: "2026-10-12",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV File Encoding Explained",
    description:
      "UTF-8, UTF-8 with BOM, UTF-16 and Windows-1252: what each one is, how to identify a file, and how to convert it.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV UTF-8 vs CSV: What the BOM Changes (and Why Excel Shows Garbled Text)",
  description:
    "How to check a CSV file's encoding, read the BOM bytes, and choose between UTF-8, UTF-16 and Windows-1252.",
  url: "https://nocodecsv.com/blog/csv-file-encoding",
  datePublished: "2026-10-12",
  dateModified: "2026-10-12",
  inLanguage: "en",
  author: { "@type": "Organization", name: "NoCodeCSV Team" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-file-encoding",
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
      name: "CSV File Encoding",
      item: "https://nocodecsv.com/blog/csv-file-encoding",
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the difference between \"CSV UTF-8\" and \"CSV\" in Excel's Save As dialog?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The UTF-8 option writes a BOM — three bytes (EF BB BF) at the start of the file — which tells Excel to read the file as UTF-8 next time. The plain CSV option writes no BOM, so Excel falls back to the system code page and non-ASCII characters are lost or garbled on reopen. Choose CSV UTF-8 whenever the data contains anything beyond plain English letters and digits.",
      },
    },
    {
      "@type": "Question",
      name: "Should I remove the BOM from a CSV file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Remove it when the file is going to a script, a database import or an API, because some parsers treat the BOM as part of the first column name. Keep it when the file has to open correctly on a double-click in Excel. The bytes are identical either way; only the first field is affected.",
      },
    },
    {
      "@type": "Question",
      name: "What encoding should a CSV file use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "UTF-8 is the safe default. RFC 4180, which registers the text/csv media type, lists an optional charset parameter and notes that common usage is US-ASCII while any character set defined by IANA for the text tree may be used. Nothing in the format requires UTF-8, which is why two exports labelled CSV can disagree. Modern databases, APIs and data tools expect UTF-8, so producing it keeps the file portable. Add a BOM only when the file has to open correctly on a double-click in Excel.",
      },
    },
    {
      "@type": "Question",
      name: "How do I check a CSV file's encoding?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Three checks, in order of effort. Read the first bytes: EF BB BF means UTF-8 with a BOM, FF FE means UTF-16 little-endian, FE FF means UTF-16 big-endian, and no marker means the encoding has to be inferred. In a terminal, file -i data.csv prints the detected charset and head -c 3 data.csv prints the opening bytes. In an editor, Visual Studio Code and Notepad++ both show the current encoding in a status bar you can click to change it. In Python, open the file in binary mode and read four bytes.",
      },
    },
    {
      "@type": "Question",
      name: "Why does my CSV show characters like Ã© instead of é?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The file is UTF-8 and something read it as Windows-1252. The two encodings map the same bytes to different characters, so a two-byte UTF-8 character is rendered as two Windows-1252 characters: é becomes Ã©, € becomes â‚¬, and Chinese text becomes a run of symbols. The bytes in the file are intact. The mirror-image case is Windows-1252 data read as UTF-8, which produces the replacement character. Both are reading errors rather than corruption, and the repair steps in Excel are covered in the guide on fixing a garbled CSV.",
      },
    },
    {
      "@type": "Question",
      name: "What is a UTF-8 BOM?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A byte order mark is the character U+FEFF written at the start of a data stream, where it acts as a signature identifying the encoding. In UTF-8 that character is written as the three bytes EF BB BF, per the Unicode FAQ. It is not visible text. Some tools treat a BOM as a marker to switch to UTF-8 automatically, which is why a BOM-prefixed CSV opens correctly in Excel, and some tools write it out as an unwanted character at the start of the first field, which is the argument for leaving it off when the file is going to a script.",
      },
    },
    {
      "@type": "Question",
      name: "How do I convert a CSV file to UTF-8?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Read the file with the encoding it currently uses and write it out as UTF-8, so no bytes are guessed. In Python, open the source with the encoding it is in, parse it with the csv module, and write the result with encoding=\"utf-8\". In an editor, use Save with Encoding and pick UTF-8, or UTF-8 with BOM if the file is headed for Excel. LibreOffice Calc and Google Sheets both re-export as UTF-8 through their own save and download dialogs. Converting does not recover characters that were already replaced by the wrong encoding, so keep the original file.",
      },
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
        <p className="text-blue-600 font-medium">🔤 Data Cleaning · 7 min read</p>

        <h1>CSV UTF-8 vs CSV: What the BOM Changes (and Why Excel Shows Garbled Text)</h1>

        <p>
          <strong>The difference between &quot;CSV UTF-8&quot; and plain &quot;CSV&quot; is three bytes at the
          start of the file called a BOM (EF BB BF).</strong> Those bytes are not data; they tell Excel
          &quot;this file is UTF-8, read it that way&quot;. A plain CSV has no such marker, so Excel falls
          back to your system&apos;s legacy code page and any accented character, currency symbol or non-Latin
          text opens as a question mark or as mojibake.
        </p>
        <p>
          That is the whole distinction, and it explains the two names in Excel&apos;s own Save As dialog.
          Everything after this section is about the wider question — which encoding a file is actually in,
          and how to tell — but if you only came for the difference: <strong>BOM present means Excel opens it
          correctly; BOM absent means Excel guesses, and it usually guesses wrong.</strong>
        </p>

        <h2>What &quot;encoding&quot; means for a CSV file</h2>

        <p>
          A file is bytes. A character is a code point in the Unicode standard. An encoding is the rule
          that turns one into the other. UTF-8 writes most characters as a single byte and anything
          outside plain ASCII as two to four bytes. Windows-1252 writes one byte per character from a
          much smaller set, which is why a character it cannot represent is lost outright rather than
          stored differently.
        </p>

        <p>
          The CSV format itself says very little about this. RFC 4180 registers the{" "}
          <code>text/csv</code> media type with an optional <code>charset</code> parameter, and notes
          that common usage of CSV is US-ASCII but that other character sets defined by IANA for the
          text tree may be used with it. In other words, a CSV is simply a text file, and the encoding is
          whatever the program that wrote it decided.
        </p>

        <h2>The encodings a CSV actually arrives in</h2>

        <table>
          <thead>
            <tr>
              <th>Encoding</th>
              <th>Bytes per character</th>
              <th>Opening marker (BOM)</th>
              <th>Where you meet it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>UTF-8</td>
              <td>1 to 4</td>
              <td>EF BB BF (optional)</td>
              <td>Modern databases, APIs, data platforms, most web exports</td>
            </tr>
            <tr>
              <td>UTF-8 with BOM</td>
              <td>1 to 4</td>
              <td>EF BB BF</td>
              <td>Excel&apos;s UTF-8 CSV export, files meant to be double-clicked</td>
            </tr>
            <tr>
              <td>UTF-16, little-endian</td>
              <td>2 or 4</td>
              <td>FF FE</td>
              <td>Windows &quot;Unicode Text&quot; exports, some ERP and payroll systems</td>
            </tr>
            <tr>
              <td>UTF-16, big-endian</td>
              <td>2 or 4</td>
              <td>FE FF</td>
              <td>Rarer; some Java and database exports</td>
            </tr>
            <tr>
              <td>Windows-1252 (cp1252)</td>
              <td>1</td>
              <td>None</td>
              <td>Older Excel &quot;CSV&quot; saves, Windows desktop apps</td>
            </tr>
            <tr>
              <td>US-ASCII</td>
              <td>1, 7-bit</td>
              <td>None</td>
              <td>Machine pipelines; breaks the moment a name has an accent</td>
            </tr>
          </tbody>
        </table>

        <p>
          The marker column comes from the Unicode FAQ: a BOM is the character U+FEFF at the start of a
          data stream, and the bytes that appear on disk are whatever that character converts into in
          the chosen encoding form — EF BB BF for UTF-8, FF FE for UTF-16 little-endian, FE FF for
          UTF-16 big-endian, and 00 00 FE FF or FF FE 00 00 for the two UTF-32 forms.
        </p>

        <h2>How to check a CSV file&apos;s encoding</h2>

        <h3>1. Read the first bytes</h3>

        <p>
          A BOM, if present, is the fastest answer because it is a signature rather than an inference.
          From a terminal:
        </p>

        <pre><code>{`head -c 3 data.csv | xxd
# efbbbf   -> UTF-8 with BOM
# fffe     -> UTF-16 little-endian
# feff     -> UTF-16 big-endian`}</code></pre>

        <p>
          No marker all means the file has to be inferred from its content. That is where the wrong guess
          comes from.
        </p>

        <h3>2. Ask a tool that reports it</h3>

        <p>
          <code>file -i data.csv</code> prints the detected charset. In an editor, Visual Studio Code
          and Notepad++ both show the encoding in a status bar; the same control lets you reopen the
          file with a different one to see whether the text becomes readable, which is the quickest way
          to confirm a theory without changing the file on disk.
        </p>

        <h3>3. Read it in Python</h3>

        <p>
          Two statements settle it. The first shows whether a BOM is present; the second forces an
          encoding and fails loudly if the guess is wrong:
        </p>

        <pre><code>{`with open("data.csv", "rb") as f:
    print(f.read(4))
# b'\\xef\\xbb\\xbf'  -> UTF-8 with BOM
# b'\\xff\\xfe'       -> UTF-16 little-endian
# no BOM            -> try utf-8, then cp1252`}</code></pre>

        <pre><code>{`import csv

with open("data.csv", newline="", encoding="utf-8") as f:
    print(next(csv.reader(f)))
`}</code></pre>

        <p>
          A <code>UnicodeDecodeError</code> from <code>encoding=&quot;utf-8&quot;</code> is useful
          information rather than a dead end: it means the file is not UTF-8, and{" "}
          <code>cp1252</code> or <code>utf-16</code> is usually the answer. The wider Python case, with
          pandas and chunked reads, is in{" "}
          <Link href="/blog/open-csv-file-in-python">how to open a CSV in Python</Link>.
        </p>

        <h2>The symptom tells you the pair</h2>

        <p>
          When you cannot inspect the file — a screenshot, a report from a colleague, a file already on
          a server — the shape of the mangled text names both encodings at once.
        </p>

        <table>
          <thead>
            <tr>
              <th>What you see</th>
              <th>File is encoded as</th>
              <th>Something read it as</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>é as Ã©, € as â‚¬, Chinese as a run of symbols</td>
              <td>UTF-8</td>
              <td>Windows-1252</td>
            </tr>
            <tr>
              <td>é as a replacement character</td>
              <td>Windows-1252</td>
              <td>UTF-8</td>
            </tr>
            <tr>
              <td>Every character separated by a gap, or by NUL bytes</td>
              <td>UTF-16</td>
              <td>An 8-bit encoding</td>
            </tr>
            <tr>
              <td>Wrong characters in the first field only</td>
              <td>UTF-8 with BOM</td>
              <td>A parser that keeps the BOM as text</td>
            </tr>
          </tbody>
        </table>

        <p>
          None of these are corruption. The bytes are unchanged; the reader used the wrong rule. That
          distinction matters, because if the file was saved in an encoding that could not represent the
          characters in the first place, the characters are gone and no conversion brings them back.
        </p>

        <p>
          If the job is to get the text readable in a spreadsheet, the step-by-step repair is a separate
          guide: <Link href="/blog/fix-garbled-csv-in-excel">fix garbled CSV in Excel</Link> covers the
          import dialog, the BOM, and the re-encode options.
        </p>

        <h2>Which encoding to choose when you export</h2>

        <ul>
          <li>
            <strong>UTF-8, no BOM</strong> — for anything read by software: database loads, API imports,
            scripts, data platforms. This is the default worth standardising on.
          </li>
          <li>
            <strong>UTF-8 with BOM</strong> — for a file that has to survive a double-click in Excel on a
            machine you do not control, because the marker saves the reader from guessing.
          </li>
          <li>
            <strong>UTF-16</strong> — only when a target system demands it. It doubles the size of the
            file for text that is mostly ASCII and gives no benefit in return.
          </li>
          <li>
            <strong>Windows-1252</strong> — expect to receive it from older Windows tools; do not create
            new files in it. Any character outside its set is replaced, and the replacement is
            permanent.
          </li>
        </ul>

        <p>
          When the destination is Excel, the safest habit is to set the file origin in the import dialog
          rather than accepting the default, so the encoding is a decision instead of a guess. Microsoft
          documents the row and column ceiling for that import and export at 1,048,576 rows by 16,384
          columns, which is worth knowing before you blame the encoding for a truncated file.
        </p>

        <h2>Converting a CSV file to UTF-8</h2>

        <p>
          Every method is the same two steps: read with the encoding the file is in, write with the
          encoding you want. The first half is the part that is easy to get wrong, and it is why you
          check before you convert.
        </p>

        <pre><code>{`import csv

with open("in.csv", newline="", encoding="cp1252") as f:
    rows = list(csv.reader(f))

with open("out.csv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f).writerows(rows)

# add a BOM instead of plain utf-8 if the file must
# open correctly on a double-click in Excel
`}</code></pre>

        <ul>
          <li>
            <strong>In an editor:</strong> open the file, then use the encoding control to reopen it with
            the correct one, and save with UTF-8 (or UTF-8 with BOM).
          </li>
          <li>
            <strong>In Google Sheets:</strong> import the file so Google decodes it, then download as a
            CSV, which comes back as UTF-8.
          </li>
          <li>
            <strong>On the command line:</strong> <code>iconv -f cp1252 -t utf-8 in.csv</code> writes the
            converted stream, and adding{" "}
            <code>-f utf-8 -t utf-8</code> lets you check whether a file is already valid UTF-8 before
            touching it.
          </li>
        </ul>

        <p>
          Converting changes the encoding, not the structure. If a converted file arrives back with the
          columns fused into one, the problem was never the text — that is a delimiter question, and{" "}
          <Link href="/blog/csv-opens-in-one-column">CSV opens in one column</Link> covers it. The{" "}
          <Link href="/tools/csv-analyzer">CSV analyzer</Link> reads UTF-8 files directly, which is a
          quick way to confirm a converted file before you hand it to anything else.
        </p>

        <h2>Frequently asked questions</h2>

        {faqVisible.map((item, i) => (
          <div key={i}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}

        {/* ===== Author byline ===== */}
        <div className="mt-8 flex items-center gap-3 border-t border-zinc-200 pt-6 text-sm text-zinc-500">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">NC</div>
          <div>
            <p className="font-semibold text-zinc-700">NoCodeCSV Team</p>
            <p>Updated October 12, 2026 · Practical guides by the NoCodeCSV team.</p>
          </div>
        </div>

        {/* ===== Affiliate tools recommendation ===== */}
        <div className="my-10 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-xl font-bold mb-2">Tools mentioned in this guide</h2>
          <p className="text-slate-600 mb-4">
            Encoding work is a check-then-convert loop, so the useful tools are the ones that take the
            repetition out of it:
          </p>
          <ul className="space-y-3">
            <li>
              <strong>OpenCode Go</strong> — a folder of exports that all need detecting and converting to
              UTF-8 is a short script you run once and keep.{' '}
              <a
                href="https://opencode.ai/go?ref=64V3FDAF5T"
                target="_blank"
                rel="nofollow sponsored noopener"
                className="text-blue-600 underline"
              >
                Try OpenCode Go
              </a>
            </li>
            <li>
              <strong>Stack AI</strong> — when a file arrives on a schedule, a workflow can convert and
              load it without anyone opening an import dialog.{' '}
              <a
                href="https://www.stack-ai.com/partnership"
                target="_blank"
                rel="nofollow sponsored noopener"
                className="text-blue-600 underline"
              >
                Try Stack AI
              </a>
            </li>
            <li>
              <strong>Softr</strong> — if the CSV exists to feed a lookup table, holding the records in a
              no-code app removes the export step and the encoding question with it.{' '}
              <a
                href="https://www.softr.io"
                target="_blank"
                rel="nofollow sponsored noopener"
                className="text-blue-600 underline"
              >
                Try Softr
              </a>
            </li>
          </ul>
          <p className="text-xs text-slate-400 mt-3">
            Some links above are affiliate links — if you buy through them we may earn a commission at
            no extra cost to you. OpenCode Go uses our referral link; the other two point to each
            vendor&apos;s official page until our tracking links are approved.
          </p>
        </div>

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Check the File Before You Convert It</h2>
          <p className="text-blue-100 mb-5">
            Open the CSV in the analyzer and read the text as it is stored, so you know what you are
            converting rather than what a spreadsheet decided.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/tools/csv-analyzer">
              <Button size="lg" variant="secondary" className="text-base px-8">
                Open the CSV Analyzer
              </Button>
            </Link>
            <Link href="/blog/fix-garbled-csv-in-excel">
              <Button size="lg" variant="secondary" className="text-base px-8">
                Fix a Garbled File
              </Button>
            </Link>
          </div>
        </div>

        <p className="text-sm text-slate-500">
          Sources for this article: the Unicode FAQ &quot;UTF-8, UTF-16, UTF-32 &amp; BOM&quot; for the
          BOM character U+FEFF and the byte sequences EF BB BF, FF FE, FE FF and the two UTF-32 forms;
          RFC 4180 for the text/csv media type, its optional charset parameter and the CRLF line rule;
          and Microsoft Support &quot;Import or export text (.txt or .csv) files&quot; for the 1,048,576
          by 16,384 import and export ceiling. The commands shown are from the Python, GNU file and
          iconv documentation. All were checked on the day this page was published.
        </p>

        <RelatedPosts slug="csv-file-encoding" />
      </article>
    </>
  );
}
