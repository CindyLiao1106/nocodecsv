import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV Files Lose Formatting After Save: Leading Zeros, Dates, Long Numbers",
  description: "A CSV stores characters, not formats. Saving removes number formats, so 00123 becomes 123, dates swap day and month, and 16-digit references lose their last digit. What is actually written, why quoting does not help, and the fixes that survive a round trip.",
  keywords: ["csv files lose formatting after save", "csv leading zeros lost", "csv date format changes after save", "excel csv removes formatting", "csv long numbers scientific notation", "keep formatting when saving csv"],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-loses-formatting-after-save" },
  openGraph: {
    title: "CSV Files Lose Formatting After Save: Why It Happens | NoCodeCSV",
    description: "Formats live in the spreadsheet, not in the file. What a CSV keeps, what it drops, and the four fixes that survive reopening.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-loses-formatting-after-save",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-11",
    modifiedTime: "2026-11-11",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV Files Lose Formatting After Save",
    description: "Leading zeros, dates, and long numbers change because a CSV holds text, not cell formats.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV Files Lose Formatting After Save: Leading Zeros, Dates, Long Numbers",
  description: "A CSV file stores characters rather than cell formats, so saving a spreadsheet to CSV writes the displayed value and discards the format. Why leading zeros disappear, why dates swap, why long numbers lose digits, and the fixes that keep their meaning after reopening.",
  url: "https://nocodecsv.com/blog/csv-loses-formatting-after-save",
  datePublished: "2026-11-11",
  dateModified: "2026-11-11",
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
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-loses-formatting-after-save",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why does Excel remove leading zeros when I open a CSV file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because the CSV stores the characters 00123 and nothing else. When Excel opens a .csv it does not read a cell format, so it guesses the type of each field and treats 00123 as the number 123. The digits were never lost from the file, only reinterpreted on import.",
      },
    },
    {
      "@type": "Question",
      name: "Why do the last digits of a 16-digit number turn into zeros?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Excel keeps 15 significant digits of precision. A 16-digit reference such as a card or tracking number exceeds that, so the stored number is rounded and the last digit becomes 0. The text in the CSV is still correct; the loss happens when Excel converts it to a number.",
      },
    },
    {
      "@type": "Question",
      name: "Why do dates change when a CSV is opened on another computer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "CSV has no date type. Excel writes the date using the short-date format of the machine that saved it, so 03/04/2026 can mean 3 April on one machine and 4 March on another. Files exchanged across locales should store dates as YYYY-MM-DD, which is unambiguous.",
      },
    },
    {
      "@type": "Question",
      name: "Does putting quotes around a field keep its formatting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Quotes are syntax, not a type declaration. RFC 4180 quoting exists so a field can contain commas, quotes and line breaks. A quoted 00123 is still the number 123 to a spreadsheet that infers types on import.",
      },
    },
    {
      "@type": "Question",
      name: "What file format keeps formatting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A workbook format such as .xlsx stores cell formats alongside values and keeps them on reopen. JSON keeps types explicitly for machine use. CSV is the right choice for interchange and bulk import, not for storing presentation.",
      },
    },
  ],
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
      name: "CSV Files Lose Formatting After Save",
      item: "https://nocodecsv.com/blog/csv-loses-formatting-after-save",
    },
  ],
};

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
      <p className="text-blue-600 font-medium">🧹 Data Cleaning · 8 min read</p>
      <h1>CSV Files Lose Formatting After Save: Leading Zeros, Dates, Long Numbers</h1>
      <p><strong>A CSV file stores characters, not formats. When you save a workbook as CSV, the spreadsheet writes out the value it displays and throws the number format away, which is why 00123 reopens as 123 and a 16-digit reference comes back with a zero on the end.</strong> The digits are usually still in the file. What changed is the set of rules used to read them.</p>
      <p>This is not a bug in Excel, Google Sheets or LibreOffice, and there is no setting that turns it off, because the format was never designed to carry presentation. Knowing exactly what crosses the boundary makes the fix obvious: protect the value on import, or stop using CSV for that column.</p>

      <h2>What Actually Gets Written</h2>
      <p>RFC 4180 defines a CSV as records of fields separated by commas, where a field may be wrapped in double quotes if it contains a comma, a quote or a line break. That is the whole specification. There is no field type, no locale, no number format, no colour, no column width.</p>
      <p>Microsoft states the consequence plainly in its own documentation for saving workbooks: when you save in .csv or .txt format, formatting, graphics and other objects are lost. What survives is the text of each cell as it would be displayed, joined by the list separator.</p>
      <p>So the file is a faithful record of what you saw. The ambiguity appears on the way back in, when a program has to decide whether <code>00123</code> is a number, a product code, or a nine-digit phone fragment, and it has no evidence beyond the characters.</p>

      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">Cell in the sheet</th>
              <th className="py-2 pr-4 font-semibold">What the CSV contains</th>
              <th className="py-2 font-semibold">What reopens</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">00123 (text or zero-padded)</td><td className="py-2 pr-4"><code>00123</code></td><td className="py-2">123</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">4111 1111 1111 1111</td><td className="py-2 pr-4"><code>4111111111111111</code></td><td className="py-2">4.11111111111111E+15</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">03/04/2026 (3 April)</td><td className="py-2 pr-4"><code>03/04/2026</code></td><td className="py-2">4 March on a US locale</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">£1,250.00</td><td className="py-2 pr-4"><code>1250</code> or <code>£1,250.00</code></td><td className="py-2">Depends on the writer</td></tr>
            <tr><td className="py-2 pr-4">12.5% (stored 0.125)</td><td className="py-2 pr-4"><code>12.5%</code></td><td className="py-2">Text, not a number</td></tr>
          </tbody>
        </table>
      </div>

      <h2>The Four Failures People Actually Report</h2>
      <h3>1. Leading zeros</h3>
      <p>Postcodes, SKUs, employee numbers and phone fragments lose their padding because the reader infers a number. The fix has to happen at import time. In Excel, use Data then From Text/CSV and set the column type to Text before loading; in Power Query the same choice appears as a column type of Text. In Google Sheets, open the import dialog and turn off the option to convert text to numbers and dates, then format the column as Plain text.</p>
      <p>An apostrophe typed in front of the value works inside the sheet and dies on save: the apostrophe is a display prefix, so the CSV receives the digits and the next program repeats the guess.</p>

      <h3>2. Long numbers</h3>
      <p>Excel holds 15 significant digits of precision. A 16-digit card, IMEI or tracking number exceeds that, so the stored number is rounded and the last digit becomes 0, or the column switches to scientific notation. Nothing in the CSV is wrong; the conversion is lossy. Set the column to Text on import, or keep identifiers as strings with the last digits intact.</p>

      <h3>3. Dates</h3>
      <p>There is no date type in CSV, only the string the writer chose. Excel writes the date in the short-date format of the machine that saved the file, and reads it back using the locale of the machine that opens it. Send a file from London to New York and 03/04/2026 changes meaning without any error.</p>
      <p>Use ISO 8601, <code>2026-04-03</code>, for anything that crosses a border or a system boundary. It sorts correctly as text, it is unambiguous, and every importer recognises it.</p>

      <h3>4. Currency, percentages and thousand separators</h3>
      <p>Depending on the writer, <code>1250.5</code> or <code>1,250.50</code> or <code>£1,250.50</code> arrives in the file. Only the first parses cleanly everywhere; the second breaks a comma-delimited file outright, and the third arrives as text in most tools. Export a raw number column and handle the presentation in the report.</p>

      <h2>Why Quoting Does Not Help</h2>
      <p>It is a reasonable guess that wrapping a value in quotes tells the reader to keep it as text. It does not. RFC 4180 quoting is a container for commas, quotes and line breaks; it says nothing about type. A quoted <code>"00123"</code> is read by Excel as 123 exactly like an unquoted one.</p>
      <p>The Excel-only trick <code>="00123"</code> does survive a round trip inside Excel, because the cell holds a formula that returns text. It also writes the equals sign and quotes into the CSV, so pandas, SQL loaders and CRM importers receive a literal string with punctuation attached. Use it only when the file never leaves Excel.</p>

      <h2>Fixes That Survive a Round Trip</h2>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">Situation</th>
              <th className="py-2 font-semibold">What actually works</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">Humans will reopen it and edit it</td><td className="py-2">Keep .xlsx as the working copy; export CSV only for machines</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">Identifiers with leading zeros</td><td className="py-2">Import as Text (From Text/CSV, column type Text; Sheets: Plain text)</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">Dates shared across locales</td><td className="py-2">Write YYYY-MM-DD and never anything else</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4">Cards, IMEIs, VAT numbers</td><td className="py-2">Text column, full stop; never a number format</td></tr>
            <tr><td className="py-2 pr-4">Code that reads the file</td><td className="py-2">Read everything as string, then cast deliberately</td></tr>
          </tbody>
        </table>
      </div>
      <p>In pandas, <code>read_csv(path, dtype=str, keep_default_na=False)</code> makes every column text and stops the empty-string-to-NaN conversion at the same time. That single line removes most of the silent damage in a data pipeline, at the cost of casting the numeric columns yourself a moment later.</p>
      <p>If the file is produced by a script you control, write the identifiers with their padding and keep the schema next to the file. A one-line README saying which columns are text prevents the next person from opening the export in Excel and saving it back.</p>

      <h2>Check What Is Actually in the File</h2>
      <p>Before you rebuild anything, open the CSV in a plain text editor such as Notepad, VS Code or TextEdit in plain-text mode. Look for the leading zeros in the raw bytes. If they are present, the file is fine and the problem is entirely on the import side; if they are absent, the export already lost them and the sheet needs fixing first.</p>
      <p>Two quick checks catch most cases: the number of fields per line should match the header, and the first data row should look like the values you typed rather than what the spreadsheet displayed. A parser that reports field counts per row will find both problems in seconds.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Why does Excel remove leading zeros when I open a CSV file?</h3>
      <p>Because a CSV has no cell formats to read. Excel infers the type from the characters and treats 00123 as the number 123. The digits are still in the file; they are reinterpreted on import.</p>
      <h3>Why do the last digits of a 16-digit number turn into zeros?</h3>
      <p>Excel keeps 15 significant digits, so a longer number is rounded during conversion. Import the column as Text, or store identifiers as strings from the start.</p>
      <h3>Why do dates change when the file is opened on another computer?</h3>
      <p>The writer used its own short-date format and the reader applies its own. Store dates as YYYY-MM-DD to remove the ambiguity entirely.</p>
      <h3>Does quoting a field keep it as text?</h3>
      <p>No. Quoting exists so a field can contain commas, quotes and line breaks. It is not a type declaration.</p>
      <h3>What format should I use if formatting matters?</h3>
      <p>.xlsx for anything a person will edit and look at. CSV for interchange, bulk import and version control, where plain text is an advantage rather than a limitation.</p>

      <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">See What Your File Really Contains</h2>
        <p className="text-blue-100 mb-5">Paste the export and get row counts, column counts, empty fields and type drift before the values reach anyone who trusts them.</p>
        <Link href="/tools/csv-analyzer"><Button size="lg" variant="secondary" className="text-base px-8">Analyze Your CSV Free</Button></Link>
      </div>
      <RelatedPosts slug="csv-loses-formatting-after-save" />
    </article>
    </>
  );
}
