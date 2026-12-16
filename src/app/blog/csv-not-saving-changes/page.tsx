import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV Not Saving Changes? Why Excel Reverts Your Edits",
  description:
    "Edits vanish, formatting disappears, only one sheet saves. The three things that are really happening when a CSV will not save changes, and the fix for each one.",
  keywords: [
    "csv not saving changes",
    "csv not saving format",
    "excel not saving csv changes",
    "csv changes not saved",
    "excel csv keeps reformatting",
    "save csv file excel",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-not-saving-changes" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "CSV Not Saving Changes? Why Excel Reverts Your Edits",
    description:
      "Three causes, one symptom: the save went somewhere else, only one sheet was written, or the thing that reverted was formatting a CSV cannot hold.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-not-saving-changes",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-12",
    modifiedTime: "2026-10-12",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV Not Saving Changes? Why Excel Reverts Your Edits",
    description:
      "The save landed in the wrong place, only the active sheet was written, or Excel re-applied its own formatting on open.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV Not Saving Changes? Why Excel Reverts Your Edits",
  description:
    "Edits vanish, formatting disappears, only one sheet saves. The three things that are really happening when a CSV will not save changes, and the fix for each one.",
  url: "https://nocodecsv.com/blog/csv-not-saving-changes",
  datePublished: "2026-10-12",
  dateModified: "2026-10-12",
  inLanguage: "en",
  author: { "@type": "Organization", name: "NoCodeCSV Team" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-not-saving-changes",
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
      name: "CSV Not Saving Changes",
      item: "https://nocodecsv.com/blog/csv-not-saving-changes",
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I make Excel actually save changes to a CSV file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Edit the file and then use File > Save (Ctrl+S), not Save As. Excel keeps the .csv extension on the title bar, and saving writes straight back to that file. If you do use Save As, keep CSV (Comma delimited) in the Save as type list and the same file name and folder, then answer both prompts. Microsoft documents that only the current worksheet is written to the new file, and that a second prompt warns about worksheet features that text file formats do not support.",
      },
    },
    {
      "@type": "Question",
      name: "Why did my formatting disappear after saving as CSV?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A CSV file has nowhere to put formatting. It is plain text described by RFC 4180: rows separated by line breaks, fields separated by a delimiter, with double quotes reserved for values that contain the delimiter. Cells, colours, column widths, number formats and formulas exist only in the workbook. Microsoft's own Save As flow warns that the worksheet may contain features that are not supported by text file formats, which is exactly what that prompt is telling you.",
      },
    },
    {
      "@type": "Question",
      name: "Why do leading zeros keep disappearing each time I save the CSV?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because Excel is re-reading the file, not failing to save it. Microsoft documents that Excel removes leading zeros from numeric-looking codes, truncates numbers to 15 digits of precision, and displays long numbers in scientific notation, because it treats them as numbers. Each time the CSV is opened, those conversions are applied again. Set the column type to Text during import instead of letting Excel guess, which is what the guide on keeping leading zeros in a CSV walks through.",
      },
    },
    {
      "@type": "Question",
      name: "Can one CSV file hold more than one sheet?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. A CSV is a single table with one header row and no concept of worksheets. Microsoft's Save As instructions say a prompt appears reminding you that only the current worksheet will be saved to the new file, and that other sheets have to be saved as separate text files by repeating the procedure. If edits on a second sheet are missing from the file, that is the reason.",
      },
    },
    {
      "@type": "Question",
      name: "The CSV looks unchanged after I edited it — what happened?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The most common cause is Save As to an Excel workbook type, which leaves the original .csv untouched and puts your edits in a new .xlsx. The second is saving to a different folder and then opening the old copy. Compare the file's Modified time, and open the file in a plain viewer rather than Excel so you are reading the bytes on disk. Cancelling out of the Save As prompts is the third cause: nothing is written until those prompts are accepted.",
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
        <p className="text-blue-600 font-medium">🧩 Data Cleaning · 6 min read</p>

        <h1>CSV Not Saving Changes? Why Excel Reverts Your Edits</h1>

        <p>
          <strong>Your edit was saved — just not where you were looking, or not in a form a CSV can
          hold.</strong> Excel writes straight back to the same .csv when you press Save, so when the
          file on disk looks untouched, one of three things happened: you used Save As and picked an
          Excel workbook type, the edit was on a worksheet that never got written, or the thing that
          &quot;reverted&quot; was formatting, not data. Each has a different fix and the first step is
          working out which one you have.
        </p>

        <p>
          This page covers Excel first, because that is where the question is asked, and Google Sheets
          and LibreOffice behave the same way for the same reason: a CSV is a text file with no
          formatting layer to save.
        </p>

        <h2>The three things &quot;not saving&quot; usually means</h2>

        <table>
          <thead>
            <tr>
              <th>What you see</th>
              <th>What actually happened</th>
              <th>Go to</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Reopened the CSV and the edits are gone</td>
              <td>Save As was used and an Excel workbook type was chosen, so the original .csv was never overwritten</td>
              <td>Fix 1</td>
            </tr>
            <tr>
              <td>Edits on the second or third sheet are missing</td>
              <td>A CSV holds one table; only the active worksheet is written, and Microsoft documents a prompt saying so</td>
              <td>Fix 1</td>
            </tr>
            <tr>
              <td>Values look right in Excel but wrong in the file</td>
              <td>Formatting was applied in the sheet; a CSV stores values as plain text only</td>
              <td>Fix 2</td>
            </tr>
            <tr>
              <td>Leading zeros, dates or long IDs change on reopening</td>
              <td>Excel re-interprets each column on open using its default data format settings</td>
              <td>Fix 2</td>
            </tr>
            <tr>
              <td>The file has an unchanged Modified time</td>
              <td>The save never completed, or it went to a different file name or folder</td>
              <td>Fix 3</td>
            </tr>
          </tbody>
        </table>

        <h2>Why a CSV cannot remember formatting</h2>

        <p>
          RFC 4180 describes a CSV as plain text: records separated by line breaks, fields separated by
          a delimiter (a comma by default), and double quotes around any value that contains the
          delimiter, a quote, or a line break. There are no cells, no types, no column widths and no
          formulas in that description, because the format has no way to express them.
        </p>

        <p>
          Microsoft makes the same point in its own instructions. When you use Save As to write a
          worksheet as text, a second dialog box warns that your worksheet may contain features that
          are not supported by text file formats. That dialog is the explanation for a whole category of
          &quot;my CSV did not save&quot; reports: the save worked, and the formatting could never have
          been part of it.
        </p>

        <p>
          The same page notes that opening a text file in Excel does not change the file&apos;s format —
          the title bar keeps the .csv extension. Excel reads the bytes and renders a table; the file
          stays text.
        </p>

        <h2>Fix 1: Save the CSV itself, not a copy of it</h2>

        <ol>
          <li>
            Edit the file, then press <strong>Ctrl+S</strong> (File &gt; Save). Skip Save As unless you
            are deliberately creating a new file.
          </li>
          <li>
            If you do open Save As, keep <strong>CSV (Comma delimited)</strong> in the Save as type
            list, and keep the same file name and folder. Choosing &quot;Excel Workbook&quot; writes a
            new .xlsx and leaves the .csv as it was.
          </li>
          <li>
            Answer both prompts. Microsoft&apos;s instructions describe the first as a reminder that
            only the current worksheet will be saved, and the second as a warning that unsupported
            features will be dropped. Nothing is written until you accept them.
          </li>
          <li>
            Check the title bar. If it still shows .csv, saves go back to the CSV. If it shows .xlsx and
            you meant to keep a CSV, you are editing the wrong document.
          </li>
        </ol>

        <p>
          If the work spans several worksheets, a single CSV cannot be the destination. Export one CSV
          per sheet, or keep an .xlsx master and produce the CSV only for the system that demands one —
          the round trip in the other direction is covered in{" "}
          <Link href="/blog/convert-csv-to-excel-without-excel">convert CSV to Excel without Excel</Link> — or run it through the <Link href="/tools/csv-to-excel">CSV to Excel converter</Link> if you want the .xlsx written in the browser with the text columns intact.
        </p>

        <h2>Fix 2: Treat the reverted columns as text</h2>

        <p>
          The complaints that are really about values, not saving, come from Excel re-reading the file.
          Microsoft documents three automatic conversions that cause it: leading zeros removed when a
          code is read as a number, numbers truncated to 15 digits of precision, and long numbers
          displayed in scientific notation. The formatting you applied in the sheet is a display
          setting; the file holds only the characters.
        </p>

        <ul>
          <li>
            ZIP codes, account numbers and product codes losing their leading zeros: see{" "}
            <Link href="/blog/keep-leading-zeros-in-csv">keep leading zeros in a CSV</Link>.
          </li>
          <li>
            Days and months swapping on the way through the file: see{" "}
            <Link href="/blog/csv-date-format-keeps-changing">why CSV dates keep changing</Link>.
          </li>
          <li>
            A long ID shown as 1.23E+15: see{" "}
            <Link href="/blog/csv-scientific-notation">CSV scientific notation in Excel</Link>.
          </li>
        </ul>

        <p>
          The durable fix is to set the column type yourself instead of accepting the guess. In Excel
          that means importing with <strong>Data &gt; From Text/CSV</strong> and setting the column to
          Text in the preview or Power Query, rather than double-clicking the file. Once the column is
          text, the values stop changing and the &quot;not saving&quot; report disappears with them.
        </p>

        <h2>Fix 3: Prove where the save landed</h2>

        <p>
          When you cannot tell whether the file changed, stop reading it through Excel. Excel shows you
          its interpretation of the bytes, which is the thing in question.
        </p>

        <ul>
          <li>
            Check the <strong>Modified</strong> time of the file on disk, next to the time you saved.
          </li>
          <li>
            Open the CSV in a viewer that shows the raw table: the free{" "}
            <Link href="/tools/csv-analyzer">CSV analyzer</Link> renders the columns and rows as they
            are stored, with no type guessing to undo.
          </li>
          <li>
            A file at the wrong path is a common miss: search the folder for a second copy with the same
            name.
          </li>
          <li>
            If the columns themselves are still fused into one, that is a delimiter problem rather than
            a save problem, and{" "}
            <Link href="/blog/csv-opens-in-one-column">CSV opens in one column</Link> deals with it.
          </li>
        </ul>

        <h2>What a CSV is the wrong place for</h2>

        <p>
          If the file needs multiple sheets, formulas you will reuse, or number formats that must
          survive, keep it as an .xlsx and export a CSV for the systems that require one. Two problems
          genuinely do belong to the file rather than the spreadsheet: text that arrives with the wrong
          characters, which is an encoding question covered in{" "}
          <Link href="/blog/fix-garbled-csv-in-excel">fix garbled CSV</Link>, and a delimiter that the
          reader is not expecting, covered in{" "}
          <Link href="/blog/change-csv-delimiter">change a CSV delimiter</Link>.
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
            The work around a stubborn CSV file is usually repetitive, so the tools that earn their
            place are the ones that remove the manual step:
          </p>
          <ul className="space-y-3">
            <li>
              <strong>OpenCode Go</strong> — checking a folder of exports, or rewriting one that keeps
              getting reformatted, is a few lines of script you can run and reuse.{' '}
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
              <strong>Stack AI</strong> — when the same export is saved and re-checked on a schedule, a
              workflow can do the pass without a manual step.{' '}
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
              <strong>Softr</strong> — if the file exists only to feed a lookup table, a no-code app can
              hold the records so nobody has to re-save a CSV to change one row.{' '}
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
          <h2 className="text-2xl font-bold mb-3">See What the File Actually Contains</h2>
          <p className="text-blue-100 mb-5">
            Open the CSV in the analyzer and read the rows as they are stored, without a spreadsheet
            re-interpreting them first.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/tools/csv-analyzer">
              <Button size="lg" variant="secondary" className="text-base px-8">
                Open the CSV Analyzer
              </Button>
            </Link>
            <Link href="/blog/keep-leading-zeros-in-csv">
              <Button size="lg" variant="secondary" className="text-base px-8">
                Fix the Leading Zeros
              </Button>
            </Link>
          </div>
        </div>

        <p className="text-sm text-slate-500">
          Sources for this article: Microsoft Support, &quot;Import or export text (.txt or .csv)
          files&quot; (the Save As prompts, and the note that opening a text file does not change its
          format), &quot;Excel specifications and limits&quot;, and &quot;Keeping leading zeros and
          large numbers&quot; (leading zeros removed, 15 digits of precision, scientific notation).
          The row and column ceiling of 1,048,576 by 16,384 is from those Microsoft pages. The comma,
          CRLF and quoting rules are from RFC 4180. All were checked on the day this page was
          published.
        </p>

        <RelatedPosts slug="csv-not-saving-changes" />
      </article>
    </>
  );
}
