import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "How to Open a CSV File on a Mac (Numbers, Excel, TextEdit)",
  description:
    "Double-clicking a CSV on a Mac opens whichever app owns the extension. How to get real columns in Numbers, force Excel to ask about the delimiter, and fix the Mac Roman and CR-only files that still look broken.",
  keywords: [
    "how to open csv file in mac",
    "open csv on mac",
    "csv opens in textedit mac",
    "csv one column mac",
    "numbers import csv delimiter",
    "excel for mac csv delimiter",
    "mac roman csv encoding",
    "csv line endings mac",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/open-csv-file-in-mac" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "How to Open a CSV File on a Mac (Numbers, Excel, TextEdit) | NoCodeCSV",
    description:
      "Which app gets the double-click, how to set the delimiter in Numbers, how to make Excel for Mac ask, and the two Mac-era file quirks that still break imports.",
    type: "article",
    url: "https://nocodecsv.com/blog/open-csv-file-in-mac",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-20",
    modifiedTime: "2026-10-20",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Open a CSV File on a Mac (Numbers, Excel, TextEdit) | NoCodeCSV",
    description:
      "CSV on macOS: the app that answers the double-click, the Numbers import settings that fix one-column files, and the byte-level causes behind both.",
    images: ["https://nocodecsv.com/og-image.png"],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Open a CSV File on a Mac (Numbers, Excel, TextEdit)",
  description:
    "A CSV on a Mac opens in whichever app owns the .csv extension. Numbers imports it as a table with adjustable delimiter and encoding, Excel for Mac opens it into a workbook without asking, and TextEdit shows the raw text. What each one does with the file, plus the CR-only line endings and Mac Roman bytes that make a valid CSV look broken.",
  datePublished: "2026-10-20",
  dateModified: "2026-10-20",
  author: { "@type": "Organization", name: "NoCodeCSV" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  image: ["https://nocodecsv.com/og-image.png"],
  mainEntityOfPage: "https://nocodecsv.com/blog/open-csv-file-in-mac",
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
      name: "How to Open a CSV File on a Mac (Numbers, Excel, TextEdit)",
      item: "https://nocodecsv.com/blog/open-csv-file-in-mac",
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
        name: "Why does my CSV open in TextEdit instead of Numbers on a Mac?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Because TextEdit is the app that currently owns the .csv extension on that Mac, usually after a text editor or a code editor was installed and claimed every plain-text type. The ownership is per file type, not per file. Select the file in Finder, choose File > Get Info, open the Open with section, pick Numbers, then click Change All. Right-clicking a single file and choosing Open With changes it for that one file only.",
        },
      },
      {
        "@type": "Question",
        name: "How do I open a CSV in Numbers with the columns separated?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Open the file in Numbers, click anywhere in the imported table, then in the Format sidebar open the Table tab and click Adjust Import Settings. On the Delimited tab, tick the character the file actually uses under Separate Values Using, or type a custom one. The Text Encoding pop-up sits in the same panel and fixes garbled accents. Click Update Table when the preview looks right. Apple notes that import settings cannot be changed once you start editing the table, so fix them first.",
        },
      },
      {
        "@type": "Question",
        name: "Why does Excel for Mac put my whole CSV in one column?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Excel opens a .csv straight into a workbook without asking about the delimiter, and it assumes the list separator of the current region. A file written with semicolons or tabs therefore lands in a single column. Two ways out: import it with Data > From Text/CSV, which gives a preview where the delimiter and each column's type can be set, or rename a copy to .txt and open that, which makes Excel start its import wizard instead of guessing.",
        },
      },
      {
        "@type": "Question",
        name: "Why do accented characters show as garbage when I open a CSV on a Mac?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The bytes are not UTF-8. Older Mac software wrote text in Mac Roman, where e-acute is the single byte 0x8E, while UTF-8 writes it as 0xC3 0xA9. A reader expecting UTF-8 stops at 0x8E with an invalid start byte error. In TextEdit, use File > Open, select the file without opening it, click Show Options and pick the encoding. In Numbers, change the Text Encoding pop-up in Adjust Import Settings. Converting the file to UTF-8 once, with the right source encoding, stops the problem coming back.",
        },
      },
      {
        "@type": "Question",
        name: "Why does my CSV look like one long paragraph on a Mac?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Either the app is showing raw text, which is what a CSV is, or the file uses CR-only line endings from a classic Mac export. We measured a three-record file of that kind on 2026-10-20: 38 bytes, three CR bytes and zero LF bytes, so a tool that splits on LF finds one record, while Python's csv reader with newline='' finds three. Numbers handles CR, most modern tools do not. Rewriting the line endings as CRLF, the record separator named in RFC 4180, fixes it everywhere.",
        },
      },
      {
        "@type": "Question",
        name: "Can a Mac open a very large CSV?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The file size itself is not the limit; memory is. Numbers and Excel both build the table in memory, so a file of several hundred megabytes will take a long time and may fail on a machine with little free RAM. Excel also stops at 1,048,576 rows and 16,384 columns per worksheet, which Microsoft documents as the grid size. For anything bigger, split the file by rows first or read it with a streaming tool instead of a spreadsheet.",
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

      <p className="text-sm text-zinc-500">Updated 2026-10-20</p>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
        How to Open a CSV File on a Mac (Numbers, Excel, TextEdit)
      </h1>
      <p className="text-lg text-zinc-700 leading-relaxed">
        Double-clicking a CSV on a Mac opens whichever app owns the .csv extension: Numbers, Excel, or a text editor
        that was installed later and claimed every plain-text type. A spreadsheet app shows columns, a text editor
        shows the commas, and neither is a broken file. When the columns come out wrong, the delimiter or the encoding
        is the cause, not macOS.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Quick answer</h2>
      <p className="text-zinc-700 leading-relaxed">
        Right-click the file and choose Open With to pick the app for that one file. Use Numbers for a table, since it
        is on every Mac and its import settings expose the delimiter and the text encoding. Use TextEdit when you want
        to see the raw bytes. If the data lands in one column, the file is separated by something other than a comma.
        If the accents are wrong, the file is not UTF-8. Both are file properties, and both are fixable without
        touching the data.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Which app answers the double-click</h2>
      <p className="text-zinc-700 leading-relaxed">
        macOS keeps one default app per file type. Install a code editor or a text editor and it may register .csv as a
        text type, which is technically correct and practically annoying: you get a wall of commas instead of a table.
        The assignment is not permanent:
      </p>
      <ul className="space-y-2 text-zinc-700 mt-4">
        <li className="ml-5 list-disc">One file only: right-click, Open With, choose the app.</li>
        <li className="ml-5 list-disc">
          Every file of that type: select one, File &gt; Get Info, open the &quot;Open with&quot; section, choose the
          app, then click Change All.
        </li>
        <li className="ml-5 list-disc">
          What a CSV actually is: plain text with one record per line and fields separated by commas, defined in{" "}
          <a className="text-blue-600 underline" href="https://www.rfc-editor.org/rfc/rfc4180">
            RFC 4180
          </a>
          . Nothing about that definition says spreadsheet, which is why a text editor is a legitimate handler.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">What each app gives you</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm text-zinc-700 border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">App</th>
              <th className="py-2 pr-4 font-semibold">What you get</th>
              <th className="py-2 font-semibold">Use it when</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Numbers</td>
              <td className="py-2 pr-4">A table, with delimiter and encoding adjustable after import</td>
              <td className="py-2">You want columns, sorting, or a quick edit</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Excel for Mac</td>
              <td className="py-2 pr-4">A workbook; a .csv is opened without a delimiter prompt</td>
              <td className="py-2">You need formulas, pivot tables, or a client&apos;s workbook</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">TextEdit</td>
              <td className="py-2 pr-4">Raw text, one line per record, quotes and commas visible</td>
              <td className="py-2">You need to see the real delimiter or a stray quote</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Quick Look (space bar)</td>
              <td className="py-2 pr-4">A read-only preview</td>
              <td className="py-2">A glance, to confirm which file you are about to open</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">A code editor</td>
              <td className="py-2 pr-4">Text with explicit encoding control, and a hex view</td>
              <td className="py-2">A large file, or an encoding you cannot identify</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Why TextEdit shows one long line</h2>
      <p className="text-zinc-700 leading-relaxed">
        First, the boring answer: a CSV record is one line. If the file has ten records you should see ten lines, each
        with commas in it. That is not a failure to parse, it is the format. TextEdit is not a spreadsheet and does not
        pretend to be one.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        Second, the less boring answer. If you see a single unbroken paragraph, the file may have no LF bytes at all.
        Classic Mac software wrote records separated by a bare carriage return (CR, 0x0D), a convention that predates
        OS X. Modern tools split on LF (0x0A) and see one enormous record. RFC 4180 asks for CRLF, which is both bytes
        and satisfies everyone.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        The test takes one command in Terminal:
      </p>
      <pre className="mt-4 rounded-lg bg-zinc-900 text-zinc-100 text-sm p-4 overflow-x-auto">
        <code>{`wc -l export.csv    # 0 means no LF bytes: CR-only line endings`}</code>
      </pre>
      <p className="text-zinc-700 leading-relaxed mt-4">
        Numbers copes with CR-only files. Most web tools and every naive script do not, which is why a file that looks
        fine on the Mac a colleague sent it from can arrive as a single row everywhere else.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Why the whole file lands in one column</h2>
      <p className="text-zinc-700 leading-relaxed">
        This is the most common Mac CSV complaint and it is almost never macOS. The file is separated by semicolons,
        tabs, or pipes, and the app is looking for commas. Semicolon exports come from locales that use the comma as a
        decimal separator, and they are normal in European data. Tab exports come from database and reporting tools
        that call the file a CSV anyway.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        Excel for Mac makes this worse by being helpful. Microsoft documents the behaviour plainly: if the file is a
        .csv file, Excel opens it and displays the data in a new workbook, using the current default data format
        settings to interpret each column. There is no delimiter question, so there is no chance to answer it
        correctly. The same page gives the workaround, which is to change the extension from .csv to .txt before
        opening, because Excel runs its import wizard for text files.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        If you would rather not rename anything, use Data &gt; From Text/CSV. That path loads the file through a
        preview where the delimiter, the file origin, and the type of each column are set before the data reaches a
        worksheet. It is also the only path that protects long IDs and leading zeros, because the preview lets you
        declare a column as Text before Excel converts it to a number.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        The full symptom-to-cause table for one-column files is in{" "}
        <Link className="text-blue-600 underline" href="/blog/csv-opens-in-one-column">
          why a CSV opens in one column
        </Link>
        , and the delimiter itself is covered in{" "}
        <Link className="text-blue-600 underline" href="/blog/csv-delimiter-options">
          the four delimiters CSV files turn up with
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Opening a CSV in Numbers, step by step</h2>
      <p className="text-zinc-700 leading-relaxed">
        Numbers is the least surprising option on a Mac because it exposes the two settings that decide whether the
        import works. The steps, using Apple&apos;s own labels:
      </p>
      <ol className="space-y-2 text-zinc-700 mt-4">
        <li className="ml-5 list-decimal">
          Open the file: File &gt; Open, or drag it onto the Numbers icon in the Dock or the Applications folder.
        </li>
        <li className="ml-5 list-decimal">
          Click anywhere in the imported table. In the Format sidebar, open the Table tab.
        </li>
        <li className="ml-5 list-decimal">
          Click Adjust Import Settings. On the Delimited tab, tick the character the file uses under Separate Values
          Using, or type a custom delimiter.
        </li>
        <li className="ml-5 list-decimal">
          If the accents are wrong, change the Text Encoding pop-up in the same panel. If the file has junk rows above
          the header, set where the data starts.
        </li>
        <li className="ml-5 list-decimal">Click Update Table once the preview looks right.</li>
      </ol>
      <p className="text-zinc-700 leading-relaxed mt-4">
        Apple adds a warning worth reading before you start editing: import settings cannot be adjusted after you edit
        the imported table. Get the columns right first, then type. When you are done, File &gt; Export To &gt; CSV
        writes a comma-separated file, and Apple notes that the text encoding for the export is set under Advanced
        Options in that dialog, which matters if the next person to open it is on Windows.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">The encoding trap: Mac Roman is not UTF-8</h2>
      <p className="text-zinc-700 leading-relaxed">
        Text exported by older Mac software, and by some Mac-era databases, is written in Mac Roman rather than UTF-8.
        Both are valid text files. They do not agree on how to write an accented letter, and a file in the wrong
        encoding produces the classic two-character garbage instead of the letter you expected.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        We encoded the same line,{" "}
        <code className="bg-zinc-100 px-1 rounded">café,grüezi,naïve</code>, in four encodings on 2026-10-20 and
        compared the bytes. The difference is not cosmetic: it is one byte versus two, and a reader that expects the
        wrong one either garbles the field or refuses the file.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm text-zinc-700 border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">Encoding</th>
              <th className="py-2 pr-4 font-semibold">Size</th>
              <th className="py-2 font-semibold">Bytes for é / ü / ï</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">UTF-8</td>
              <td className="py-2 pr-4">21 bytes</td>
              <td className="py-2 font-mono text-xs">c3 a9 · c3 bc · c3 af</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">UTF-8 with BOM</td>
              <td className="py-2 pr-4">24 bytes</td>
              <td className="py-2 font-mono text-xs">ef bb bf, then the same three pairs</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Mac Roman</td>
              <td className="py-2 pr-4">18 bytes</td>
              <td className="py-2 font-mono text-xs">8e · 9f · 95</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Windows-1252</td>
              <td className="py-2 pr-4">18 bytes</td>
              <td className="py-2 font-mono text-xs">e9 · fc · ef</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">UTF-16 (with BOM)</td>
              <td className="py-2 pr-4">38 bytes</td>
              <td className="py-2 font-mono text-xs">ff fe, then two bytes per character</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-zinc-700 leading-relaxed mt-4">
        Reading the Mac Roman file as UTF-8 fails at the first accented byte with{" "}
        <code className="bg-zinc-100 px-1 rounded">
          UnicodeDecodeError: &apos;utf-8&apos; codec can&apos;t decode byte 0x8e in position 3: invalid start byte
        </code>
        . Reading it as Mac Roman returns the string you wrote. In TextEdit, choose File &gt; Open, select the file
        without double-clicking it, click Show Options, and pick the encoding from the Plain Text Encoding pop-up;
        Apple notes that the list can be extended with Customize Encodings List. In Numbers, it is the Text Encoding
        pop-up in Adjust Import Settings. The general subject, including the BOM that makes the first header read as{" "}
        <code className="bg-zinc-100 px-1 rounded">\ufeffid</code>, is covered in{" "}
        <Link className="text-blue-600 underline" href="/blog/csv-file-encoding">
          CSV file encoding
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Keeping leading zeros and long numbers</h2>
      <p className="text-zinc-700 leading-relaxed">
        A CSV has no types. Every field is text. The moment a spreadsheet opens it, the app decides what each column
        looks like: a postal code of 01234 becomes 1234, a 16-digit card or account number loses its last digit, and a
        long number turns into 1.23E+15. Microsoft&apos;s own documentation names this case as a reason to import
        rather than open: converting a column of numbers that contains leading zeros to text preserves the zeros.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        On a Mac the practical version is: import through Data &gt; From Text/CSV and set those columns to Text in the
        preview, or open the file in Numbers and set the cell format to Text before you type or paste anything. If the
        file already went through a spreadsheet and the digits are gone, the fix is in{" "}
        <Link className="text-blue-600 underline" href="/blog/keep-leading-zeros-in-csv">
          keeping leading zeros in CSV
        </Link>
        , not in re-opening the damaged copy.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">What we measured</h2>
      <p className="text-zinc-700 leading-relaxed">
        Every byte figure above comes from a run on 2026-10-20, Python 3.13.5, on a Linux host. The bytes are the bytes
        a Mac file would contain; only the app that reads them differs. The commands and outputs are kept so the
        numbers can be re-run rather than trusted.
      </p>
      <ul className="space-y-2 text-zinc-700 mt-4">
        <li className="ml-5 list-disc">
          Three-record file written with CR-only endings: 38 bytes, 0 LF bytes, 3 CR bytes. Splitting on LF returns 1
          record. <code className="bg-zinc-100 px-1 rounded">csv.reader</code> on a string raises{" "}
          <code className="bg-zinc-100 px-1 rounded">
            new-line character seen in unquoted field - do you need to open the file with newline=&apos;&apos;?
          </code>{" "}
          and returns 3 records when the file is opened with <code className="bg-zinc-100 px-1 rounded">newline=&apos;&apos;</code>.
        </li>
        <li className="ml-5 list-disc">
          Same accented line in five encodings: 21, 24, 18, 18 and 38 bytes, with the per-character byte values in the
          table above.
        </li>
        <li className="ml-5 list-disc">
          Mac Roman file read as UTF-8: UnicodeDecodeError on byte 0x8e. Read as Mac Roman: the original string.
        </li>
        <li className="ml-5 list-disc">
          UTF-8 file with a BOM read as UTF-8: first header comes back as{" "}
          <code className="bg-zinc-100 px-1 rounded">\ufeffcafé</code>. Read as utf-8-sig:{" "}
          <code className="bg-zinc-100 px-1 rounded">café</code>.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">If you only need the table</h2>
      <p className="text-zinc-700 leading-relaxed">
        When the goal is the data and not the app, skip the desktop entirely. The{" "}
        <Link className="text-blue-600 underline" href="/tools/csv-delimiter-converter">
          delimiter converter
        </Link>{" "}
        detects the separator and rewrites the file with the one you want, in the browser, without uploading it. The{" "}
        <Link className="text-blue-600 underline" href="/tools/csv-analyzer">
          CSV analyzer
        </Link>{" "}
        shows the header, the field count per record and the width of each column, which is how you catch a trailing
        comma or a broken quote before a spreadsheet turns it into a silent one-column mess.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        If you would rather see the rows as a grid without installing anything, the{" "}
        <Link className="text-blue-600 underline" href="/blog/free-csv-viewer-online">
          free CSV viewer
        </Link>{" "}
        route is one page and no account.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Frequently asked questions</h2>
      {faqVisible.map((item, i) => (
        <div className="mt-6" key={i}>
          <h3 className="font-semibold">{item.q}</h3>
          <p className="text-zinc-700 leading-relaxed mt-1">{item.a}</p>
        </div>
      ))}

      <h2 className="text-2xl font-semibold mt-12 mb-4">Sources</h2>
      <ul className="space-y-2 text-zinc-700 text-sm">
        <li className="ml-5 list-disc">
          Apple, Numbers User Guide for Mac, &quot;Import an Excel or text file into Numbers on Mac&quot; (drag to the
          Numbers icon, Adjust Import Settings, Delimited tab, Separate Values Using, Text Encoding, Update Table, and
          the note that import settings cannot be changed after editing the table).
        </li>
        <li className="ml-5 list-disc">
          Apple, Numbers User Guide for Mac, &quot;Export to other file formats in Numbers on Mac&quot; (CSV export and
          the text encoding setting under Advanced Options).
        </li>
        <li className="ml-5 list-disc">
          Apple, TextEdit User Guide, &quot;If characters aren&apos;t displayed correctly in TextEdit on Mac&quot;
          (File &gt; Open, Show Options, Plain Text Encoding, Customize Encodings List).
        </li>
        <li className="ml-5 list-disc">
          Microsoft Support, &quot;Import or export text (.txt or .csv) files&quot; (a .csv opens straight into a
          workbook using the current default data format settings; renaming to .txt forces the import wizard; Data
          &gt; From Text/CSV; the leading-zeros example).
        </li>
        <li className="ml-5 list-disc">
          Microsoft Support, Excel specifications and limits (1,048,576 rows by 16,384 columns per worksheet).
        </li>
        <li className="ml-5 list-disc">
          IETF, RFC 4180: Common Format and MIME Type for CSV Files, section 2 (CRLF record separator, comma fields,
          quoting).
        </li>
        <li className="ml-5 list-disc">
          Our own measurements, 2026-10-20, Python 3.13.5: CR-only file byte counts and parser behaviour, and the byte
          values for one accented line in UTF-8, UTF-8-BOM, Mac Roman, Windows-1252 and UTF-16.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Related reading</h2>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/open-csv-file-in-windows">
          How to Open a CSV File in Windows
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/open-csv-file-in-notepad">
          How to Open a CSV File in Notepad++
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/how-to-open-a-csv-file">
          How to Open a CSV File (every platform)
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/csv-opens-in-one-column">
          Why a CSV Opens in One Column
        </Link>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Fix the file before the next app guesses</h2>
      <p className="text-zinc-700 leading-relaxed">
        A CSV that opens badly on a Mac will open badly in the next tool too, because the problem travels with the
        bytes. Convert the delimiter and the encoding once and every app after that agrees with you.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/tools/csv-delimiter-converter">
          <Button size="lg" variant="secondary" className="text-base">
            Convert the Delimiter
          </Button>
        </Link>
        <Link href="/tools/csv-analyzer">
          <Button size="lg" variant="secondary" className="text-base">
            Open the CSV Analyzer
          </Button>
        </Link>
      </div>

      <RelatedPosts slug="open-csv-file-in-mac" />
    </article>
  );
}
