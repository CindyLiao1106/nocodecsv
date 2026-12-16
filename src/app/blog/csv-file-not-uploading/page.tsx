import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "Why Is My CSV File Not Uploading? 8 Causes and Fixes",
  description:
    "Most rejected CSV uploads fail on the file itself, not the site: wrong extension, wrong MIME type, a size cap, a BOM, or a delimiter the importer cannot see. Diagnose it in order.",
  keywords: [
    "why is my csv file not uploading",
    "csv upload failed",
    "csv file not uploading",
    "csv invalid file type",
    "csv upload error",
    "text/csv mime type",
    "csv file rejected",
    "csv import fails",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-file-not-uploading" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "Why Is My CSV File Not Uploading? 8 Causes and Fixes | NoCodeCSV",
    description:
      "Wrong extension, wrong MIME type, size cap, BOM, delimiter, quoting, blank rows. The eight reasons a CSV upload is rejected, in the order worth checking them.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-file-not-uploading",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-18",
    modifiedTime: "2026-10-18",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Is My CSV File Not Uploading? 8 Causes and Fixes | NoCodeCSV",
    description:
      "A rejected CSV upload is usually a header the browser sent or a byte a parser could not read. Here is the diagnostic order, with measured examples.",
    images: ["https://nocodecsv.com/og-image.png"],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Why Is My CSV File Not Uploading? 8 Causes and Fixes",
  description:
    "Eight reasons a CSV upload is rejected: hidden double extension, MIME type mismatch, server size cap, byte order mark, delimiter, quoting, blank rows and field count mismatch. Diagnostic order plus measured parser behaviour.",
  datePublished: "2026-10-18",
  dateModified: "2026-10-18",
  author: { "@type": "Organization", name: "NoCodeCSV" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  image: ["https://nocodecsv.com/og-image.png"],
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-file-not-uploading",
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
      name: "Why Is My CSV File Not Uploading? 8 Causes and Fixes",
      item: "https://nocodecsv.com/blog/csv-file-not-uploading",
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
        name: "Why does a site say my CSV file is an invalid file type?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The uploader is checking either the extension or the MIME type the browser sent, and one of them does not match what it expects. The CSV media type is text/csv, registered in section 3 of RFC 4180. Browsers derive the type from the file extension using the operating system table, so a .csv that Windows associates with Excel can be sent as application/vnd.ms-excel, and a server that compares the header to text/csv exactly will reject it. Renaming the file to .txt or zipping it usually gets past a bad type check, which tells you the content was never the problem.",
        },
      },
      {
        "@type": "Question",
        name: "Is there a size limit for CSV uploads?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "There is no limit in the format. Any cap you meet belongs to the site, the web server or the proxy in front of it. When a request body is larger than the server accepts, the response is HTTP 413, called Content Too Large in RFC 9110. A 413 is a size answer, not a format answer, so editing the content will not help; the file has to be split or compressed. Splitting by rows keeps every record intact, and splitting by bytes can cut a quoted field in half.",
        },
      },
      {
        "@type": "Question",
        name: "Can a byte order mark stop a CSV from uploading?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, when the importer reads the file as plain UTF-8 and checks the first header name. The BOM is three bytes at the start of the file, and a UTF-8 reader that does not strip them keeps them as part of the first field. We measured this on 2026-10-18 with Python 3.13.5: reading a BOM-prefixed file as utf-8 gave a first header of \ufeffid and a lookup for id failed, while reading the same file as utf-8-sig gave id. Saving the file without a BOM, or having the importer use a BOM-aware reader, fixes it without touching the data.",
        },
      },
      {
        "@type": "Question",
        name: "Why does the upload succeed but the columns are empty?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "That is a delimiter mismatch rather than a failed upload. The file was accepted, then parsed with the wrong separator, so every record became a single field. In our 2026-10-18 check, a semicolon-separated file parsed with a comma delimiter produced one field per row on all three lines, and the same bytes parsed with a semicolon produced three fields per row. Semicolon files are common in locales that use the comma as a decimal separator. Convert the delimiter before uploading, or pick the right one in the importer.",
        },
      },
      {
        "@type": "Question",
        name: "Why is my CSV rejected for having the wrong number of columns?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Because some row has a different field count from the header. The usual causes are an unquoted comma inside a value, a quoted field that lost its closing quote and swallowed the rest of the line, a trailing comma at the end of a record, or a blank line at the end of the file. RFC 4180 says every record should contain the same number of fields, so an importer that validates the shape will stop at the first row that does not. Find the row by comparing field counts, not by reading the file.",
        },
      },
      {
        "@type": "Question",
        name: "Does the file extension matter if the content is CSV?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "To the format, no. To the uploader, often yes. Many sites accept only a list of extensions, so a correct CSV named data.txt or data.xls is refused before anything reads it. Windows also hides known extensions by default, which is how a file saved as data.csv.txt ends up looking like data.csv in Explorer. Turn on file name extensions in Explorer before you debug anything else, because a double extension looks exactly like a correct one.",
        },
      },
      {
        "@type": "Question",
        name: "Why does my CSV upload fail only in one browser?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Because the browser is the layer that decides the Content-Type header, and browsers on different operating systems do not always agree on what a .csv is. The same file can arrive as text/csv in one browser and as an Excel type in another, especially on Windows where Excel claims the extension. If a file uploads from one machine and not another, compare the request headers rather than the file, and report the type to the site so the check can be widened.",
        },
      },
      {
        "@type": "Question",
        name: "How do I test a CSV before uploading it again?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Check four things in order: the extension as the operating system sees it, the file size against the site limit, the encoding at the first bytes, and the field count per record against the header. The CSV analyzer does the last two in one pass and reports the field count per row and the width of each column, so a mismatch or a BOM shows up as a number before the upload does.",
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

      <p className="text-sm text-zinc-500">Updated 2026-10-18</p>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
        Why Is My CSV File Not Uploading? 8 Causes and Fixes
      </h1>
      <p className="text-lg text-zinc-700 leading-relaxed">
        A CSV upload is refused for one of eight reasons, and only two of them are about the data. The rest are about
        how the file is named, how big it is, and which bytes sit at the start of the first line. Check them in the
        order below and you will usually find the answer in under a minute.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Quick answer</h2>
      <p className="text-zinc-700 leading-relaxed">
        If the site rejects the file before it shows any rows, the problem is the container: extension, MIME type or
        size. If it accepts the file and then reports empty columns, a bad header, or the wrong number of fields, the
        problem is the content: encoding, delimiter, quoting or row shape. That split is the whole diagnosis. A 413 or
        a file type error is never fixed by editing values inside the file, and a column error is never fixed by
        renaming it.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">1. The extension is not what it looks like</h2>
      <p className="text-zinc-700 leading-relaxed">
        Windows hides known file extensions by default. A file exported as data.csv.txt shows up in Explorer as
        &quot;data.csv&quot; with a text file icon, and every uploader that checks the last segment of the name sees
        .txt. Turn on file name extensions in Explorer view settings before anything else. On macOS the equivalent
        check is Get Info, and the terminal command <code>file</code> answers the same question on every platform.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        The other version of this problem is a spreadsheet file with a CSV name. Renaming data.xlsx to data.csv does
        not convert anything: the bytes are still a zip archive, and the importer will fail while reading the first
        record. Use Save As and pick CSV, which is covered in{" "}
        <Link className="text-blue-600 underline" href="/blog/convert-csv-to-excel-without-excel">
          converting between CSV and Excel formats
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">2. The MIME type does not match what the server expects</h2>
      <p className="text-zinc-700 leading-relaxed">
        The CSV media type is text/csv, registered in section 3 of RFC 4180. The browser does not read the file to
        decide that. It looks up the extension in the operating system table and sends the result in the Content-Type
        header of the upload request. On Windows, where Excel claims the .csv extension, that lookup can return an
        Excel type such as application/vnd.ms-excel rather than text/csv.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        A server that compares the header to text/csv exactly will then reject a perfectly valid file. You cannot fix
        this from your side of the form, but you can confirm it: if the same file uploads from another browser or
        another machine, the content was never the issue. The workaround that usually works is to upload the same bytes
        with a .txt name (when the site accepts text files) or inside a zip, and then report the type check to the site.
        This is also why a site that accepts CSV should check the parsed content rather than the header alone.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">3. The file is over the server size cap</h2>
      <p className="text-zinc-700 leading-relaxed">
        The CSV format has no size limit. Every limit you meet belongs to the site, the web server, or the proxy in
        front of it. When the request body is larger than the server accepts, the HTTP response is 413, called Content
        Too Large in RFC 9110, and many sites surface it as a generic &quot;upload failed&quot; message with no detail.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        A 413 is a size answer. Compressing the file, splitting it, or reducing the number of columns will help;
        editing values will not. Split by rows rather than by bytes when the file is going to be reassembled, because a
        byte split can land in the middle of a quoted field and produce two files that neither parse nor join cleanly.
        The{" "}
        <Link className="text-blue-600 underline" href="/tools/csv-splitter">
          CSV splitter
        </Link>{" "}
        cuts on record boundaries, and{" "}
        <Link className="text-blue-600 underline" href="/blog/split-large-csv-file-online">
          splitting a large CSV
        </Link>{" "}
        covers the cases where splitting is the wrong answer.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">4. The encoding is not what the importer assumes</h2>
      <p className="text-zinc-700 leading-relaxed">
        Two failures live here, and they look different. The first is a file the reader cannot decode at all: a UTF-16
        export read as UTF-8 stops immediately with an error about an invalid start byte. The second is a file that
        decodes fine but carries three extra bytes at the front, the UTF-8 byte order mark (EF BB BF), which a
        non-BOM-aware reader keeps as part of the first field.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        We measured both on 2026-10-18 with Python 3.13.5. Reading a BOM-prefixed file as utf-8 gave a first header of
        \ufeffid, and looking up id failed; the same file read as utf-8-sig gave id. Reading a UTF-16 file as utf-8
        raised UnicodeDecodeError: &apos;utf-8&apos; codec can&apos;t decode byte 0xff in position 0: invalid start
        byte. The file was correct in both cases, and the reader had the wrong idea about it.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        The fix is to save without a BOM when the importer asks for plain UTF-8, and to keep the BOM when it asks for
        Excel compatibility. Both are a menu choice in a text editor rather than a change to the data, and the
        trade-off is described in{" "}
        <Link className="text-blue-600 underline" href="/blog/csv-file-encoding">
          CSV file encoding
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">5. The delimiter is not the one the importer expects</h2>
      <p className="text-zinc-700 leading-relaxed">
        This is the most common &quot;it uploaded but nothing is there&quot; case. The upload succeeds because the file
        is a valid text file; the import then produces one column containing everything, or an error saying no columns
        were found. A semicolon file parsed with a comma delimiter does exactly that, silently.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        In our 2026-10-18 check, one semicolon-separated file read with a comma delimiter returned three rows of one
        field each; read with a semicolon it returned three rows of three fields. Same bytes, two different files as far
        as the importer is concerned. This is not a corruption, and it is common in locales where the comma is the
        decimal separator, because the export has to use something else. Convert it with the{" "}
        <Link className="text-blue-600 underline" href="/tools/csv-delimiter-converter">
          delimiter converter
        </Link>{" "}
        or change the setting in the importer. The four common delimiters are compared in{" "}
        <Link className="text-blue-600 underline" href="/blog/csv-delimiter-options">
          CSV delimiter options
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">6. A field contains an unquoted comma, quote or line break</h2>
      <p className="text-zinc-700 leading-relaxed">
        RFC 4180 allows a field to contain a comma only when the whole field is wrapped in double quotes, and it
        requires an inner double quote to be written twice. An export that skips that rule produces a file which looks
        fine in a text editor and falls apart in a parser.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        The symptom is a row with too many fields, or a record that appears to restart in the middle of a sentence.
        Because a quoted line break is legal, a single record can legitimately span several visual lines, so the row
        count in an editor is not the record count. The rules are set out in{" "}
        <Link className="text-blue-600 underline" href="/blog/quotes-in-csv-files">
          quotes in CSV files
        </Link>
        , and the column symptom is the same one described in{" "}
        <Link className="text-blue-600 underline" href="/blog/csv-opens-in-one-column">
          a CSV opening in one column
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">7. Blank rows, trailing commas and empty header cells</h2>
      <p className="text-zinc-700 leading-relaxed">
        An importer that validates shape treats a trailing blank line as a record with one empty field, and treats a
        trailing comma as an extra column. Both are invisible in a spreadsheet, which ignores them, and fatal in a
        strict parser, which does not. The same applies to a header row with an empty cell: the importer has to give
        that column a name, and many refuse instead.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        Strip the blank rows before uploading. The{" "}
        <Link className="text-blue-600 underline" href="/blog/remove-blank-rows-from-csv">
          blank row removal
        </Link>{" "}
        walkthrough covers the cases where a row looks blank but is not, and the{" "}
        <Link className="text-blue-600 underline" href="/tools/csv-cleaner">
          CSV cleaner
        </Link>{" "}
        does the pass without a spreadsheet adding its own interpretation.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">8. A value trips a security filter</h2>
      <p className="text-zinc-700 leading-relaxed">
        Some uploaders reject or sanitise fields that begin with =, +, - or @, because spreadsheets treat those as the
        start of a formula. This is the CSV injection defence, and it fires on data that is legitimate: a negative
        amount written as -12.50 in a text field, a product code starting with a plus sign, a note beginning with an
        equals sign. The rejection message is usually vague, which is why this cause is easy to miss.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        If every other check passes, look for a field whose first character is one of those four. Changing the value is
        not always acceptable, so the practical options are a leading apostrophe (if the importer strips it) or
        reporting the case, because a well-built importer should sanitise rather than reject.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">The diagnostic order that saves the most time</h2>
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">Symptom</th>
              <th className="py-2 pr-4 font-semibold">Check first</th>
              <th className="py-2 font-semibold">Fix</th>
            </tr>
          </thead>
          <tbody className="text-zinc-700">
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Rejected instantly, no rows shown</td>
              <td className="py-2 pr-4">the real extension, then the file size</td>
              <td className="py-2">rename, or split the file</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">&quot;Invalid file type&quot;</td>
              <td className="py-2 pr-4">Content-Type sent by the browser</td>
              <td className="py-2">try another browser, report the check</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Upload works, columns empty</td>
              <td className="py-2 pr-4">the delimiter</td>
              <td className="py-2">convert the delimiter</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Header missing its first column name</td>
              <td className="py-2 pr-4">the first three bytes for a BOM</td>
              <td className="py-2">save as UTF-8 without BOM</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Garbled accented characters</td>
              <td className="py-2 pr-4">the encoding the file was exported in</td>
              <td className="py-2">re-export as UTF-8</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Wrong number of columns</td>
              <td className="py-2 pr-4">field count per record against the header</td>
              <td className="py-2">fix quoting, remove blank rows</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-zinc-700 leading-relaxed mt-4">
        One more limit worth knowing before you conclude the file is corrupt: spreadsheets have their own ceilings, so a
        file can be valid and still not fit. Excel accepts 1,048,576 rows by 16,384 columns per worksheet, per
        Microsoft&apos;s published specifications. A CSV larger than that opens partially or not at all, which is
        covered in{" "}
        <Link className="text-blue-600 underline" href="/blog/excel-row-limit">
          Excel row limits
        </Link>
        . The format itself is fine with the extra rows.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">What to do when you own the uploader</h2>
      <p className="text-zinc-700 leading-relaxed">
        If you are on the other side of this problem, three changes remove most false rejections. Accept the file by
        extension and by parsed content instead of by MIME type alone, since the browser is an unreliable narrator of
        what a .csv is. Read the first bytes and strip a BOM before parsing, which costs nothing and fixes the most
        confusing header bug. Report the specific reason for a rejection, row number and column name included, so the
        person uploading can act instead of guessing.
      </p>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Frequently asked questions</h2>
      {faqVisible.map((item, i) => (
        <div className="mt-6" key={i}>
          <h3 className="font-semibold">{item.q}</h3>
          <p className="text-zinc-700 leading-relaxed mt-1">{item.a}</p>
        </div>
      ))}

      <h2 className="text-2xl font-semibold mt-12 mb-4">Sources</h2>
      <ul className="space-y-2 text-zinc-700 text-sm">
        <li className="ml-5 list-disc">
          IETF, RFC 4180: Common Format and MIME Type for CSV Files, section 2 (fields, quoting, equal field count) and
          section 3 (registration of text/csv).
        </li>
        <li className="ml-5 list-disc">IETF, RFC 9110: HTTP Semantics, section 15.5.14 (413 Content Too Large).</li>
        <li className="ml-5 list-disc">
          Microsoft Support, Excel specifications and limits (1,048,576 rows by 16,384 columns per worksheet).
        </li>
        <li className="ml-5 list-disc">
          Our own measurement, 2026-10-18, Python 3.13.5: BOM-prefixed file read as utf-8 gives a first header of
          \ufeffid and a failed lookup for id, utf-8-sig gives id; UTF-16 read as utf-8 raises UnicodeDecodeError on
          byte 0xff; a semicolon file parsed with a comma delimiter yields one field per row.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Related reading</h2>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/csv-file-encoding">
          CSV File Encoding: UTF-8, BOM and Windows-1252
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/csv-delimiter-options">
          CSV Delimiter Options: Comma, Semicolon, Tab, Pipe
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/csv-opens-in-one-column">
          Why a CSV Opens in One Column
        </Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/remove-blank-rows-from-csv">
          Remove Blank Rows From a CSV
        </Link>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Check the file before the next upload</h2>
      <p className="text-zinc-700 leading-relaxed">
        The{" "}
        <Link className="text-blue-600 underline" href="/tools/csv-analyzer">
          CSV analyzer
        </Link>{" "}
        reports the header, the field count per record and the width of each column, which is enough to catch a BOM, a
        delimiter mismatch or a broken record before a server does. If the file needs cleaning rather than diagnosis,
        run it through the{" "}
        <Link className="text-blue-600 underline" href="/tools/csv-cleaner">
          CSV cleaner
        </Link>{" "}
        and compare the result with{" "}
        <Link className="text-blue-600 underline" href="/blog/compare-two-csv-files-online">
          the original
        </Link>
        .
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/tools/csv-analyzer">
          <Button size="lg" variant="secondary" className="text-base">
            Open the CSV Analyzer
          </Button>
        </Link>
        <Link href="/tools/csv-cleaner">
          <Button size="lg" variant="secondary" className="text-base">
            Clean the File
          </Button>
        </Link>
      </div>

      <RelatedPosts slug="csv-file-not-uploading" />
    </article>
  );
}
