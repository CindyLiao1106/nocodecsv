import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "Excel CSV Separator Setting: Why Your Comma-Delimited File Has No Commas",
  description:
    "Excel's \"CSV (Comma delimited)\" writes whatever your Windows list separator is set to, so a semicolon-locale machine produces a .csv with zero commas. Microsoft documents the setting and the global side effect. Here is how to check, how to change it per machine or per Excel, and what a comma-decimal file does to a parser that assumes commas.",
  keywords: [
    "excel csv separator setting",
    "excel csv delimiter",
    "why is my csv not comma delimited",
    "csv uses semicolons instead of commas",
    "excel save as csv semicolon",
    "windows list separator csv",
    "change csv delimiter in excel",
    "csv comma delimited no commas",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/excel-csv-separator-setting" },
  openGraph: {
    title: "The CSV Excel Writes Is Not Always Comma-Delimited | NoCodeCSV",
    description:
      "One 52-byte table, written twice: 8 commas or 8 semicolons. Same extension, same menu item, different file. The separator comes from Windows, not from Excel.",
    type: "article",
    url: "https://nocodecsv.com/blog/excel-csv-separator-setting",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-31",
    modifiedTime: "2026-10-31",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV (Comma delimited) can contain zero commas",
    description:
      "Excel writes the Windows list separator, not a comma. Microsoft says so, then warns the fix changes every app on the machine.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Excel CSV Separator Setting: Why Your Comma-Delimited File Has No Commas",
  description:
    "When Excel saves a workbook as CSV, the separator it writes is the Windows list separator, not necessarily a comma. Microsoft's documentation states that the default list separator is a comma and that it can be changed in Windows Region settings, and warns that the change applies to all applications. In comma-decimal locales the resulting file also contains unquoted commas inside numbers, which is not valid RFC 4180 CSV. Measured on 2026-10-31: a 52-byte semicolon file read by pandas with its default comma separator returned 3 rows by 1 column, and forcing the split raised a ParserError.",
  url: "https://nocodecsv.com/blog/excel-csv-separator-setting",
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
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://nocodecsv.com/blog/excel-csv-separator-setting",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why does Excel save my CSV with semicolons instead of commas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because the separator is not chosen by Excel. Microsoft's documentation says that when you save a workbook as a .csv file the default list separator is a comma, and that you can change it to another character using Windows Region settings. On a machine configured for a comma-decimal locale the list separator is normally a semicolon, so Save As CSV (Comma delimited) writes semicolons. The menu name describes the file type, not the character inside it.",
      },
    },
    {
      "@type": "Question",
      name: "How do I know which separator my CSV actually uses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Open the file in a plain text editor and look at the first line, or let a parser detect it: in our test Python's csv.Sniffer returned the comma for the US-style file and the semicolon for the European-style file. A tool that reports the delimiter it found, such as the CSV analyzer on this site, answers it in one step. Counting characters is already enough: the same two-line, three-column table has eight separators either way, but only one of the two files contains commas.",
      },
    },
    {
      "@type": "Question",
      name: "Is changing the Windows list separator safe?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Microsoft's own caution is explicit: changing the Windows setting will cause a global change on your computer, affecting all applications. It alters how numbers, dates and delimiters are formatted everywhere, including in programs and scripts that expect the previous separator. If you only need Excel to write a different delimiter, change it inside Excel instead of at the operating-system level, or export with an explicit delimiter so no machine setting is involved.",
      },
    },
    {
      "@type": "Question",
      name: "Can I change the CSV separator for Excel only?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Microsoft documents a workaround: clear Excel Options > Advanced > Editing options > Use system separators, then set the Decimal separator to a comma and the Thousands separator to a period. Their documentation states that this forces Excel to use a semi-colon for the list separator. The trade-off is that decimal numbers in Excel then display with a comma, so the same article suggests changing the thousands separator as well to limit the confusion.",
      },
    },
    {
      "@type": "Question",
      name: "Why does a semicolon CSV break in pandas, R or an importer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because those tools are not guessing, they are defaulting. pandas.read_csv assumes a comma unless you pass sep. In our measurement the default returned 3 rows by 1 column named id;name;price, and forcing the split with header=None raised ParserError: Expected 1 fields in line 2, saw 2. Passing sep=';' returned the intended three columns. Tools that sniff the delimiter, such as csv.Sniffer, recover on their own; tools with a fixed default cannot.",
      },
    },
    {
      "@type": "Question",
      name: "What is the real fix for files that will be shared?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Stop depending on the writer's machine. Either export with an explicit delimiter so the file is unambiguous for everyone downstream, or convert the file once, with proper quoting, before you send it. A find-and-replace on commas is not equivalent: in a comma-decimal locale the comma is part of the number, so replacing it destroys the values. A delimiter converter that parses fields first and rewrites the separator afterwards is safe, because it knows which commas are structure and which are data.",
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
      name: "Excel CSV Separator Setting",
      item: "https://nocodecsv.com/blog/excel-csv-separator-setting",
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
        <p className="text-blue-600 font-medium">📄 CSV Fundamentals · 8 min read</p>
        <h1>Excel CSV Separator Setting: Why Your Comma-Delimited File Has No Commas</h1>
        <p>
          <strong>
            Excel does not decide the separator when it saves a CSV. It writes the Windows list
            separator, and on a machine set up for a comma-decimal language that character is a
            semicolon. Microsoft&apos;s support documentation says the default is a comma, then
            documents how to change it in Region settings and warns that the change affects every
            application on the computer.
          </strong>{" "}
          So a file called <code>report.csv</code>, created through the menu item labelled{" "}
          <em>CSV (Comma delimited)</em>, can contain zero commas and still be exactly what Excel
          promised to write.
        </p>
        <p>
          This matters because the two failure modes look nothing alike. A parser that assumes
          commas frequently does not error — it returns one column, or it silently splits the
          decimals off your numbers and keeps going. Below: how to see which character your file
          really uses, the two different ways to change it, what we measured, and the one case where
          changing the setting is the wrong fix.
        </p>

        <h2>The menu item describes the format, not the character</h2>
        <p>
          Microsoft&apos;s support article on importing and exporting text files is the primary
          source here, and it settles the question in one sentence:
        </p>
        <blockquote>
          <p>
            &quot;When you save a workbook as a .csv file, the default list separator (delimiter) is
            a comma. You can change this to another separator character using Windows Region
            settings.&quot;
          </p>
        </blockquote>
        <p>
          Read that as a two-part statement. The default is a comma, and it is a <em>default</em>{" "}
          inherited from the operating system, not a property of the CSV format. When the same page
          tells you to pick a format in the Save As dialog — &quot;click Text (Tab delimited) or CSV
          (Comma delimited)&quot; — it is naming the format family. The character that ends up inside
          the file is whatever <em>List separator</em> is set to at that moment.
        </p>
        <p>
          On most English-language installs that character is a comma, which is why the distinction
          stays invisible for years. On a German, French, Spanish, Italian, Dutch or Brazilian
          machine it is usually a semicolon, because those locales use the comma for the decimal
          point and therefore cannot also use it to separate fields.
        </p>

        <h2>How to check which separator your file uses (10 seconds)</h2>
        <p>
          Do not open the file by double-clicking. Excel will apply the current list separator as the
          delimiter and quietly put everything in one column, which tells you nothing about the
          bytes. Instead:
        </p>
        <ul>
          <li>
            <strong>Text editor.</strong> Open the first line in Notepad, TextEdit or any code
            editor. Commas between values, or semicolons, or tabs — visible immediately. This is the
            whole diagnostic for a file under a few hundred megabytes.
          </li>
          <li>
            <strong>A tool that reports the delimiter.</strong>{" "}
            <Link href="/tools/csv-analyzer">The CSV analyzer</Link> prints the delimiter it detected,
            the encoding, and the parsed row and column counts, so a mismatch shows up as a column
            count of 1 instead of a failed import three steps later.
          </li>
          <li>
            <strong>Count characters.</strong> A table with three columns has exactly two separators
            per line, whatever the character is. Our test file below is 52 bytes with eight
            semicolons and three commas — and every one of those three commas is inside a number, not
            between fields.
          </li>
        </ul>

        <h2>Fix 1: change the Windows list separator (affects everything)</h2>
        <p>
          This is the change Microsoft documents first, and the one to think about twice. Windows 11:
        </p>
        <ol>
          <li>Select the Search bar and type <em>Region Settings</em>.</li>
          <li>Select <em>Administrative language settings</em>.</li>
          <li>
            Under the <em>Formats</em> tab, select <em>Additional settings</em>.
          </li>
          <li>
            In the <em>Customize Format</em> dialog, on the <em>Numbers</em> tab, type the character
            you want in the <em>List separator</em> box.
          </li>
          <li>
            Select <em>OK</em> twice.
          </li>
        </ol>
        <p>
          On Windows 10 the path runs through <em>Settings &gt; Time &amp; Language &gt; Region &gt;
          Additional date, time, and regional settings &gt; Change date, time, or number formats
          &gt; Additional settings</em>, then the same <em>List separator</em> box on the{" "}
          <em>Numbers</em> tab. Older Windows versions put the same dialog under{" "}
          <em>Control Panel &gt; Clock, Language, and Region &gt; Change date, time, or number
          formats</em>.
        </p>
        <p>
          Microsoft attaches a caution to this section that is worth quoting verbatim, because it is
          the part people skip:
        </p>
        <blockquote>
          <p>
            &quot;Changing the Windows setting will cause a global change on your computer, affecting
            all applications.&quot;
          </p>
        </blockquote>
        <p>
          That is not boilerplate. Every program that formats numbers, dates or delimited text for
          that user changes behaviour at once — including accounting exports, ERP clients and the
          scripts your team wrote last year against the old separator.
        </p>

        <h2>Fix 2: change it for Excel only</h2>
        <p>
          If the goal is &quot;my Excel should write semicolons&quot; and nothing else should move,
          Microsoft documents a trick that changes the number format instead of the separator:
        </p>
        <blockquote>
          <p>
            &quot;If you want to use a semi-colon as the default list separator when you Save As
            .csv, but need to limit the change to Excel, consider changing the default decimal
            separator to a comma - this forces Excel to use a semi-colon for the list
            separator.&quot;
          </p>
        </blockquote>
        <ol>
          <li>
            Clear <em>Excel Options &gt; Advanced &gt; Editing options &gt; Use system
            separators</em>.
          </li>
          <li>
            Set <em>Decimal separator</em> to a comma.
          </li>
          <li>
            Set <em>Thousands separator</em> to a period.
          </li>
        </ol>
        <p>
          The documentation adds the consequence in the same breath: this changes how decimal
          numbers are displayed in Excel, so also set the thousands separator to limit the confusion.
          You have traded one global setting for one workbook-wide setting. It is the right trade
          when you must produce files for a semicolon-consuming system and your colleagues must keep
          their commas.
        </p>

        <h2>What we measured</h2>
        <p>
          We wrote the same three-row table twice — once US-style, once European-style — and fed both
          to pandas with its default settings. Environment: Python 3.13.5, pandas 2.3.3, 2026-10-31,
          script kept at <code>seo_geo_ops/nc_measure_20261031b/m2.py</code>.
        </p>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 text-left">
                <th className="py-2 pr-4 font-semibold">File</th>
                <th className="py-2 pr-4 font-semibold">Bytes</th>
                <th className="py-2 pr-4 font-semibold">Semicolons</th>
                <th className="py-2 font-semibold">Commas</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>us.csv</code> (1,Kiel,12.50)</td>
                <td className="py-2 pr-4">52</td>
                <td className="py-2 pr-4">0</td>
                <td className="py-2">8</td>
              </tr>
              <tr>
                <td className="py-2 pr-4"><code>eu.csv</code> (1;Kiel;12,50)</td>
                <td className="py-2 pr-4">52</td>
                <td className="py-2 pr-4">8</td>
                <td className="py-2">3 — all inside prices</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Both files are 52 bytes and both are named <code>.csv</code>. Only one of them contains a
          comma between fields. Then we read the European file with pandas&apos; default separator:
        </p>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 text-left">
                <th className="py-2 pr-4 font-semibold">Call</th>
                <th className="py-2 font-semibold">Result</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>read_csv(&quot;eu.csv&quot;)</code></td>
                <td className="py-2">shape (3, 1), single column named <code>id;name;price</code></td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>read_csv(&quot;eu.csv&quot;, header=None)</code></td>
                <td className="py-2">
                  <code>
                    ParserError: Error tokenizing data. C error: Expected 1 fields in line 2, saw 2
                  </code>
                </td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>read_csv(&quot;eu.csv&quot;, sep=&quot;;&quot;)</code></td>
                <td className="py-2">
                  shape (3, 3), columns id/name/price, but price is <code>object</code> holding{" "}
                  <code>12,50</code>, <code>99,00</code>, <code>7,25</code>
                </td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">
                  <code>read_csv(&quot;eu.csv&quot;, sep=&quot;;&quot;, decimal=&quot;,&quot;)</code>
                </td>
                <td className="py-2">
                  price becomes <code>float64</code>: 12.5, 99.0, 7.25
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4"><code>csv.Sniffer().sniff(eu.csv)</code></td>
                <td className="py-2">
                  delimiter <code>;</code> — detection works, assuming does not
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Two details in that table are worth more than the labels. First, the wrong-separator read
          returned data instead of an error: pandas produced three rows with one column and printed a
          table where the price had been torn off the row and shown as a separate value. Silent
          corruption of that kind is worse than a crash, because nothing prompts you to look. Second,
          even the correct separator was not the end of the job: the prices arrived as text, because
          the decimal comma is a second setting the reader has to be told about. Any tool that claims
          to fix &quot;the delimiter problem&quot; without asking about the decimal character fixes
          half of it.
        </p>

        <h2>The comma-decimal trap: the semicolon exists for a reason</h2>
        <p>
          It is tempting to treat the semicolon as a mistake somebody made. It is not. In a
          comma-decimal locale, <code>12,50</code> means twelve and a half, so a comma can no longer
          be trusted to mean &quot;next column&quot;. The semicolon is the escape hatch that keeps
          numbers readable and fields separable at the same time. Remove it and you have to choose
          which of the two meanings to break.
        </p>
        <p>
          That choice is what makes these files fail the CSV grammar rather than merely differ from
          it. RFC 4180, section 2 defines a record as fields separated by commas, and then states the
          rule that a comma-decimal export cannot satisfy without quoting:
        </p>
        <blockquote>
          <p>
            &quot;Fields containing line breaks (CRLF), double quotes, and commas should be enclosed
            in double-quotes.&quot;
          </p>
        </blockquote>
        <p>
          A file containing the unquoted string <code>12,50</code> therefore is not a valid
          comma-separated file at all: it contains commas that are data, in fields that are not
          quoted. Anything that parses it strictly will either fail on the field count or split the
          number. This is precisely what our third test row showed — the parser was not being
          pedantic, it was following the grammar it was given.
        </p>
        <p>
          The practical consequence: never run find-and-replace on commas to &quot;fix&quot; a
          semicolon file from a comma-decimal locale. You will delete the decimal points and keep the
          structure, producing numbers that are wrong by a factor of ten or a hundred and a file that
          still does not parse. Convert by parsing first, then rewriting the field separators, which
          is what <Link href="/tools/csv-delimiter-converter">the delimiter converter</Link> does and
          what <Link href="/blog/csv-delimiter-change">the safe rewrite in pandas</Link> walks
          through line by line.
        </p>

        <h2>When changing the setting is the wrong fix</h2>
        <p>
          Three situations where the operating-system change causes more trouble than it solves:
        </p>
        <p>
          <strong>1. You are the only one who needs the other separator.</strong> The Windows list
          separator is per-user and machine-wide. If four colleagues receive your files and one
          system consumes them, changing your machine makes your files the odd ones out. Convert the
          files instead: the cost stays inside the file, not inside everybody&apos;s settings.
        </p>
        <p>
          <strong>2. An importer upstream expects commas.</strong> Most uploads and APIs assume
          RFC 4180 CSV. If a portal rejects your file, changing your list separator to get a different
          delimiter <em>out</em> of Excel is not the repair you want — you wanted the opposite. Read
          the field mapping first, then produce exactly the delimiter the receiver documents. If the
          site refuses the upload for other reasons,{" "}
          <Link href="/blog/csv-file-not-uploading">why a CSV gets rejected on upload</Link> covers
          the usual causes.
        </p>
        <p>
          <strong>3. The file is already published or shared.</strong> A .csv sitting in a folder, an
          attachment or a data pipeline does not read the setting — it reads bytes. Changing the
          setting only affects files you save <em>next</em>. Existing files must be converted
          individually, and that is a one-line job with{" "}
          <Link href="/blog/csv-delimiter-in-pandas">sep in pandas</Link> or in the browser.
        </p>
        <p>
          One habit prevents all of it: before sending a CSV, open it in a text editor and look at
          the first line. The character you see is the character the receiver&apos;s software will
          argue with. If you cannot tell,{" "}
          <Link href="/blog/csv-opens-in-one-column">everything that causes one-column imports</Link>{" "}
          starts with the same two-question check, and{" "}
          <Link href="/blog/change-csv-delimiter">the semicolon explainer</Link> covers the reader
          side of the same problem.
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
            Microsoft Support, <em>Import or export text (.txt or .csv) files</em> (retrieved
            2026-10-31): &quot;When you save a workbook as a .csv file, the default list separator
            (delimiter) is a comma. You can change this to another separator character using Windows
            Region settings&quot;; the caution &quot;Changing the Windows setting will cause a global
            change on your computer, affecting all applications&quot;; the Excel-only workaround
            &quot;consider changing the default decimal separator to a comma - this forces Excel to
            use a semi-colon for the list separator&quot; together with <em>Excel Options &gt;
            Advanced &gt; Editing options &gt; Use system separators</em> and the Decimal/Thousands
            separator fields; and the Windows 11 and Windows 10 paths to <em>List separator</em> under
            <em> Customize Format &gt; Numbers</em>.
          </li>
          <li>
            RFC 4180, <em>Common Format and MIME Type for CSV Files</em>, section 2: records consist
            of fields separated by commas; the last field in a record must not be followed by a
            comma; &quot;Fields containing line breaks (CRLF), double quotes, and commas should be
            enclosed in double-quotes.&quot; Retrieved 2026-10-31.
          </li>
          <li>
            Local measurement, 2026-10-31, Python 3.13.5 and pandas 2.3.3, script and raw output
            stored at <code>seo_geo_ops/nc_measure_20261031b/</code>: two 52-byte files,{" "}
            <code>us.csv</code> with 8 commas and 0 semicolons, <code>eu.csv</code> with 8 semicolons
            and 3 commas (all inside price fields); <code>read_csv</code> default returned shape
            (3, 1) with the column named <code>id;name;price</code>;{" "}
            <code>header=None</code> raised <code>ParserError: Expected 1 fields in line 2, saw 2</code>;
            <code>sep=&quot;;&quot;</code> returned (3, 3) with price as <code>object</code>; adding{" "}
            <code>decimal=&quot;,&quot;</code> returned price as <code>float64</code> (12.5, 99.0,
            7.25); <code>csv.Sniffer</code> identified <code>;</code> correctly.
          </li>
        </ul>

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Convert the Separator, Not the Machine</h2>
          <p className="text-blue-100 mb-5">
            The converter reads your file with the separator it actually has, then writes it back
            with the one you need — quoting the fields that contain commas, so decimals survive the
            trip. Nothing on your computer changes.
          </p>
          <Link href="/tools/csv-delimiter-converter">
            <Button size="lg" variant="secondary" className="text-base px-8">
              Convert Your CSV Free
            </Button>
          </Link>
        </div>
      <p className="text-zinc-700 leading-relaxed mt-6">
        If the delimiter is already right and you just want the data in a workbook, the <Link className="text-blue-600 underline" href="/tools/csv-to-excel">CSV to Excel converter</Link> applies the same separator rules automatically.
      </p>


        <RelatedPosts slug="excel-csv-separator-setting" />
      </article>
    </>
  );
}
