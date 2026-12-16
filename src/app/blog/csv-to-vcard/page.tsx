import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV to vCard: Turn a CSV Contact List into a .vcf File (2026)",
  description: "A CSV is not a contact file. Here is the column mapping that turns one into vCard, a script that writes valid .vcf blocks, and the phone-number and encoding traps that make an import silently fail.",
  keywords: ["csv to vcard", "csv to vcf", "convert csv to vcard", "csv to vcf converter", "csv contact list to iphone contacts", "vcard csv import", "csv to vcard online"],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-to-vcard" },
  openGraph: {
    title: "CSV to vCard: Turn a CSV Contact List into a .vcf File | NoCodeCSV",
    description: "Map your columns to vCard properties, write one BEGIN:VCARD block per row, and avoid the four traps that make a .vcf file import as empty or garbled.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-to-vcard",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-22",
    modifiedTime: "2026-10-22",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV to vCard (.vcf): The Column Mapping That Works",
    description: "Why a CSV will not import as contacts, and how to build a .vcf file that phones actually accept.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV to vCard: Turn a CSV Contact List into a .vcf File",
  description: "A CSV is not a contact file. The column mapping that turns one into vCard, a script that writes valid .vcf blocks, and the traps that make an import silently fail.",
  url: "https://nocodecsv.com/blog/csv-to-vcard",
  datePublished: "2026-10-22",
  dateModified: "2026-10-22",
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
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-to-vcard",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I import a CSV file directly as contacts?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sometimes. Google Contacts will read a CSV and let you map its columns to contact fields during import. iPhone and Android system-level importers expect vCard (.vcf), not CSV, so for those you convert first. A plain CSV carries no field names beyond its header row, so nothing tells the phone that one column is a phone number and another is a job title.",
      },
    },
    {
      "@type": "Question",
      name: "How many contacts can one .vcf file hold?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A vCard file is just one BEGIN:VCARD block repeated per contact, and the format sets no upper limit on how many blocks a file contains. Practically, the importer is the limit: large single files take a long time to parse on a phone and fail with a generic error. Splitting into files of a few thousand contacts each is easier to diagnose when one batch fails.",
      },
    },
    {
      "@type": "Question",
      name: "Why does my .vcf file import with empty names?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most often the FN property is missing or empty. In vCard 4.0 (RFC 6350) FN is mandatory, and many importers including 3.0-era ones show a contact by its FN value, so a file with only N and TEL appears as a blank row. Writing FN with the display name on every block fixes it.",
      },
    },
    {
      "@type": "Question",
      name: "Should I write vCard 3.0 or 4.0?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Write 3.0 (RFC 2426) when the file is going to phones, and use 4.0 (RFC 6350) when both ends are modern software you control. 3.0 is the version that older iOS and Android importers handle without argument; 4.0 has cleaner phone-number handling as tel: URIs but some importers quietly drop properties they do not recognise.",
      },
    },
    {
      "@type": "Question",
      name: "Why do phone numbers lose the plus sign or leading zero?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because a spreadsheet decided the cell was a number. A number has no leading zero, so 0044 20 7946 0018 becomes 442079460018 before any conversion happens, and the dialling prefix is gone. Store phone columns as text in the CSV, keep the plus sign, and strip only spaces, brackets and dashes when you write the vCard.",
      },
    },
    {
      "@type": "Question",
      name: "Do line endings matter in a .vcf file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The vCard grammar ends every content line with CRLF, so a file written with Unix line feeds only may import as a single unreadable contact on strict parsers. Write the file with CRLF endings and UTF-8 encoding, and keep any single line under 75 octets, folding longer values onto a continuation line that starts with a space.",
      },
    },
  ],
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://nocodecsv.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://nocodecsv.com/blog"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "CSV to vCard",
      "item": "https://nocodecsv.com/blog/csv-to-vcard"
    }
  ]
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
      <p className="text-blue-600 font-medium">📇 Format Conversion · 7 min read</p>
      <h1>CSV to vCard: Turn a CSV Contact List into a .vcf File</h1>
      <p><strong>Google Contacts will read your CSV directly; iPhone and Android will not.</strong> Those importers want vCard, a text format where every contact is a BEGIN:VCARD block with named properties instead of bare columns. So the job is not really a file conversion, it is a column mapping: decide which CSV header becomes FN, which becomes TEL, which becomes EMAIL, then write one block per row.</p>
      <p>That distinction matters because it explains every failure people hit. The conversion itself takes minutes. What takes an afternoon is a file that imports 4,000 blank contacts, or one where every number starts with 44 instead of +44, and nothing in the error message tells you which column did it.</p>

      <h2>Why a CSV Cannot Be Read as Contacts</h2>
      <p>RFC 4180 gives CSV one job: represent a table as text, with a header row and comma-separated values. It says nothing about what the columns mean. A file with headers <code>Name,Phone,Email</code> is a table. A file with headers <code>a,b,c</code> holding the same data is the same table, and the format is equally happy with both.</p>
      <p>vCard is the opposite. It is a format built for one kind of object, and it names its fields. vCard 4.0 is RFC 6350, published in August 2011; vCard 3.0 is RFC 2426. In a vCard file the field names are part of the payload:</p>
      <pre><code>{`BEGIN:VCARD
VERSION:3.0
N:Okafor;Adaeze;;;
FN:Adaeze Okafor
ORG:Northwind Traders
TEL;TYPE=CELL:+442079460018
EMAIL;TYPE=INTERNET:adaeze@northwind.example
END:VCARD`}</code></pre>
      <p>Two properties are not optional. FN carries the display name and must be present, and VERSION must appear immediately after BEGIN:VCARD. Everything else can be left out without breaking the file. That is the whole specification you need to get an import working.</p>

      <h2>The Column Mapping</h2>
      <p>Before writing any code, sit with your header row and decide the mapping. This table covers what most contact exports from a CRM or a spreadsheet actually contain.</p>
      <table>
        <thead><tr><th>CSV column</th><th>vCard property</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>First name + Last name</td><td><code>N:Last;First;;;</code></td><td>Structured name. Semicolons separate the parts, so a comma inside a surname needs escaping.</td></tr>
          <tr><td>Full name</td><td><code>FN:</code></td><td>Required. If you have no separate first and last columns, put the whole name here.</td></tr>
          <tr><td>Company</td><td><code>ORG:</code></td><td>One value, no semicolons unless you mean a department.</td></tr>
          <tr><td>Job title</td><td><code>TITLE:</code></td><td>Free text.</td></tr>
          <tr><td>Mobile</td><td><code>TEL;TYPE=CELL:</code></td><td>Keep the plus sign and country code. Drop spaces and brackets.</td></tr>
          <tr><td>Work phone</td><td><code>TEL;TYPE=WORK,VOICE:</code></td><td>Two type values, comma separated, no spaces.</td></tr>
          <tr><td>Email</td><td><code>EMAIL;TYPE=INTERNET:</code></td><td>One property per address if a row has several.</td></tr>
          <tr><td>Website</td><td><code>URL:</code></td><td>Include the scheme, so <code>https://</code> and not a bare domain.</td></tr>
          <tr><td>Notes</td><td><code>NOTE:</code></td><td>Escape commas, semicolons and backslashes. Newlines become <code>\n</code>.</td></tr>
        </tbody>
      </table>
      <p>Columns you have no property for should be dropped, not crammed into NOTE. Importers show NOTE as a wall of text on the contact card, and it is the first thing a user deletes.</p>

      <h2>Method 1: Google Contacts, Which Reads CSV</h2>
      <p>If the destination is a Google account, skip vCard entirely. Google Contacts imports CSV and asks you to match its fields to your columns during the import, so <code>Mobile</code> can be pointed at "Phone 1 - Mobile" without renaming anything.</p>
      <p>Two things make that import go wrong. The first is a duplicate: if the same address already exists, Google may create a second card rather than merge, which doubles your list. The second is group labels: a "Labels" column has to match an existing label or the import creates new ones with typos included. Clean the file first with the <Link href="/tools/csv-cleaner">free CSV cleaner</Link> so duplicates and stray whitespace are gone before anything reaches your account.</p>

      <h2>Method 2: A Script, One Block Per Row</h2>
      <p>This is the version worth keeping, because contact lists get re-exported every quarter. It reads a CSV, escapes the values the spec requires, and writes CRLF line endings.</p>
      <pre><code>{`import csv, re

def esc(v):
    return (v.replace("\\\\", "\\\\\\\\").replace(";", "\\\\;")
             .replace(",", "\\\\,").replace("\\n", "\\\\n"))

with open("contacts.csv", newline="", encoding="utf-8-sig") as src, \\
     open("contacts.vcf", "w", encoding="utf-8", newline="") as out:
    for row in csv.DictReader(src):
        first = row.get("First", "").strip()
        last = row.get("Last", "").strip()
        full = f"{first} {last}".strip()
        if not full:
            continue
        tel = re.sub(r"[^\\d+]", "", row.get("Phone", ""))
        out.write("BEGIN:VCARD\\r\\nVERSION:3.0\\r\\n")
        out.write(f"N:{esc(last)};{esc(first)};;;\\r\\n")
        out.write(f"FN:{esc(full)}\\r\\n")
        if tel:
            out.write(f"TEL;TYPE=CELL:{tel}\\r\\n")
        email = row.get("Email", "").strip()
        if email:
            out.write(f"EMAIL;TYPE=INTERNET:{email}\\r\\n")
        out.write("END:VCARD\\r\\n")`}</code></pre>
      <p>Three details in that script are doing real work. <code>encoding="utf-8-sig"</code> strips the byte-order mark Excel adds, which otherwise becomes part of your first header and makes <code>row["First"]</code> fail. <code>newline=""</code> stops Python from rewriting the CRLF pairs. And the regex keeps only digits and the plus sign, which is the difference between a number that dials and one that does not.</p>
      <p>Run it, then open the .vcf in a text editor and read the first block. If FN is there and the phone number starts with a plus, the file is probably fine.</p>

      <h2>Method 3: A Converter, When You Have One File</h2>
      <p>For a single list on a deadline, an online CSV-to-vCard converter is the right call. Upload, map the columns, download. Check three things in the output before you hand it over: that the number of BEGIN:VCARD blocks matches your row count, that every block has an FN line, and that accented characters survived as UTF-8 rather than question marks.</p>
      <p>Excel can fake it too, with a formula-built column that concatenates the vCard lines and a save as plain text with a .vcf extension. It works, but only if the file lands as UTF-8 with CRLF endings, and Excel's "save as" dialog is not always helpful about either. If you go this route, open the result in a text editor and confirm the encoding first.</p>

      <h2>The Four Ways an Import Fails</h2>
      <ol>
        <li><strong>The phone number was a number.</strong> Spreadsheets drop the leading zero and the plus sign, so the vCard inherits a number that cannot be dialled from abroad. Keep the column as text in the source. The <Link href="/blog/keep-leading-zeros-in-csv">leading zero guide</Link> covers the same trap in CSV terms.</li>
        <li><strong>No FN property.</strong> A block with only N, TEL and EMAIL is valid-looking and shows as an unnamed contact, or gets skipped by importers that require FN. Write it on every block.</li>
        <li><strong>Unescaped commas and semicolons.</strong> A company called "Smith, Jones & Co" breaks ORG unless the comma is backslash-escaped. Same for a semicolon in a surname, which N reads as a field divider.</li>
        <li><strong>Long values on one line.</strong> RFC 6350 says a content line should be folded to a maximum width of 75 octets, with the remainder on the next line starting with a single space. A 400-character NOTE on one line is the usual reason one contact fails while the rest import fine.</li>
      </ol>

      <h2>Before You Import, Check the Source File</h2>
      <p>Every one of those failures starts in the CSV, not the vCard. Open the source and look at the delimiter, the encoding and the column types: a file exported from a European Excel may be semicolon-delimited, and a phone column may already have lost its leading zero before you touched it. The <Link href="/tools/csv-analyzer">CSV analyzer</Link> reports delimiter, encoding and inferred column types in one pass, and the <Link href="/blog/extract-email-addresses-from-csv">email extraction guide</Link> covers cleaning an address column when the list came out of a CRM.</p>
      <p>If the list is going somewhere other than a phone, vCard is the wrong target. For a spreadsheet, the <Link href="/blog/csv-vs-excel">CSV vs Excel comparison</Link> explains what you gain and lose by staying in plain text. For an app or an API, JSON is the usual destination and the <Link href="/blog/csv-to-json-free-online">CSV to JSON guide</Link> covers that direction.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Can I import a CSV file directly as contacts?</h3>
      <p>Sometimes. Google Contacts reads CSV and lets you map columns to contact fields. iPhone and Android system importers expect vCard (.vcf), so for those you convert first. A plain CSV carries no field names beyond its header, so nothing tells the phone that one column is a phone number.</p>
      <h3>How many contacts can one .vcf file hold?</h3>
      <p>The format sets no limit; it is one BEGIN:VCARD block repeated per contact. The importer is the real limit, and large single files fail slowly with a generic error on a phone. Splitting into batches of a few thousand makes a failure easy to isolate.</p>
      <h3>Why does my .vcf file import with empty names?</h3>
      <p>Usually a missing FN property. FN is mandatory in RFC 6350 and most importers display the contact by it, so a block with only N and TEL shows as a blank row. Write FN with the display name on every block.</p>
      <h3>Should I write vCard 3.0 or 4.0?</h3>
      <p>3.0 for anything going to phones, 4.0 when both ends are modern software you control. 3.0 is what older iOS and Android importers handle without argument; 4.0 is cleaner for phone numbers as tel: URIs but some importers drop properties they do not recognise.</p>
      <h3>Why do phone numbers lose the plus sign or leading zero?</h3>
      <p>Because the spreadsheet stored the cell as a number. Numbers have no leading zero, so 0044 20 7946 0018 becomes 442079460018 and the dialling prefix is gone. Store the column as text, keep the plus, and strip only spaces, brackets and dashes on the way out.</p>
      <h3>Do line endings matter in a .vcf file?</h3>
      <p>Yes. The vCard grammar ends every content line with CRLF, so a Unix-linefeed file can import as one unreadable contact on strict parsers. Write CRLF and UTF-8, and fold lines longer than 75 octets onto a continuation line starting with a space.</p>

      <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">Check the Contact CSV First</h2>
        <p className="text-blue-100 mb-5">See the delimiter, the encoding and the column types before you convert, so a lost leading zero or a semicolon-delimited export does not turn into a failed import.</p>
        <Link href="/tools/csv-analyzer"><Button size="lg" variant="secondary" className="text-base px-8">Analyze Your CSV Free</Button></Link>
      </div>
      <RelatedPosts slug="csv-to-vcard" />
    </article>
    </>
  );
}
