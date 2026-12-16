import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV to RIS: Import a Spreadsheet of References Into Zotero",
  description: "RIS is a tagged line format, not a delimited one. How to turn a CSV of references into records that Zotero and Mendeley actually read, with the tag map and a short script.",
  keywords: ["csv to ris", "convert csv to ris", "csv to zotero", "ris file format", "import csv references into zotero", "ris tag format", "csv to bibtex alternative"],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-to-ris" },
  openGraph: {
    title: "CSV to RIS: Import a Spreadsheet of References Into Zotero | NoCodeCSV",
    description: "Five tags decide whether your file imports: TY, AU, TI, PY, ER. The tag map from CSV columns, the script that writes them, and the four mistakes that produce zero records.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-to-ris",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-10",
    modifiedTime: "2026-11-10",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV to RIS: Spreadsheet to Reference Manager",
    description: "The two-space tag syntax, the ER terminator, and a 20-line script that survives real bibliographies.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV to RIS: Import a Spreadsheet of References Into Zotero",
  description: "RIS is a tagged line format rather than a delimited one. The tag map from CSV columns, a script that writes valid records, and the mistakes that make an import return nothing.",
  url: "https://nocodecsv.com/blog/csv-to-ris",
  datePublished: "2026-11-10",
  dateModified: "2026-11-10",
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
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-to-ris",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I convert a CSV to RIS in Excel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not directly. Excel writes delimited files, and RIS is a tagged line format where every field carries a two-letter code. You can build the tagged lines in extra columns and save as plain text, but the file needs one line per field and a TY tag at the start and an ER tag at the end of each record. Most people get there faster with a script or a converter that understands RIS.",
      },
    },
    {
      "@type": "Question",
      name: "Why did Zotero import zero items from my RIS file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Three causes cover most cases. The file has no ER tag closing each record, the tag lines use one space or a tab instead of the two spaces RIS expects, or the file was saved with an extension Zotero does not map to RIS. Open the file in a text editor and count TY lines against ER lines: if the counts differ, the file is truncated.",
      },
    },
    {
      "@type": "Question",
      name: "What does the two-space syntax in an RIS file mean?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Each line is a tag made of two letters, then two spaces, a hyphen, a space, and the value, as in AU  - Smith, Jane. Parsers split on that pattern rather than on commas or tabs. A line with one space before the hyphen is not a valid tag, and the importer will usually skip the line instead of raising an error, which is why a broken file can still look correct in a text editor.",
      },
    },
    {
      "@type": "Question",
      name: "How do I handle multiple authors in a CSV column?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Write one AU line per author rather than joining names with a semicolon or an ampersand. Inside each line use the family name first, then a comma, then the given names, as in AU  - Okafor, Adaeze M. The first author determines how the reference sorts in a bibliography, so keep the original order from the source rather than alphabetising the column.",
      },
    },
    {
      "@type": "Question",
      name: "Should the DOI go in the DO tag or the UR tag?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use DO for a DOI and UR for any other link, such as a publisher page or a repository record. Reference managers resolve DO tags into citation metadata and check them when you run a bibliography update, so a DOI parked in UR is treated as an ordinary link and gains nothing. Strip the https://doi.org/ prefix and leave the bare identifier, for example 10.1038/s41586-020-2649-2.",
      },
    },
    {
      "@type": "Question",
      name: "Is RIS or BibTeX the better export?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "RIS carries more record types and is read by Zotero, Mendeley, EndNote and most reference managers, which makes it the safer interchange format. BibTeX preserves LaTeX-specific fields and citation keys, so it is the right choice when the destination is a LaTeX project. When in doubt export RIS, because a reference manager can convert to BibTeX later but cannot recover fields that were never exported.",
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
      "item": "https://nocodecsv.com",
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://nocodecsv.com/blog",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "CSV to RIS",
      "item": "https://nocodecsv.com/blog/csv-to-ris",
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
      <p className="text-blue-600 font-medium">📚 Format Conversion · 7 min read</p>
      <h1>CSV to RIS: Import a Spreadsheet of References Into Zotero</h1>
      <p><strong>A CSV does not convert to RIS by changing the extension, because the two formats disagree about what a row is.</strong> RIS marks every field with a two-letter tag on its own line and closes each record with <code>ER</code>. A CSV row has no tags at all. So the job is not conversion in the usual sense; it is writing each row out as a block of tagged lines.</p>
      <p>Once you know that, the rest is bookkeeping. There are five tags a record cannot survive without, a fixed spacing rule that trips up hand-written files, and a handful of column types, authors and page ranges in particular, that need to be split rather than copied.</p>

      <h2>What an RIS Record Actually Looks Like</h2>
      <p>Here is a complete journal article record, five tags plus the terminator:</p>
      <pre><code>{`TY  - JOUR
AU  - Okafor, Adaeze M.
AU  - Lindqvist, Per
TI  - Sediment transport in tidal inlets
JO  - Estuarine Research
PY  - 2024
SP  - 112
EP  - 128
DO  - 10.1038/s41586-020-2649-2
ER  - `}</code></pre>
      <p>Two letters, two spaces, a hyphen, one space, then the value. That spacing is not cosmetic. Parsers look for the tag pattern to decide where a field begins, and a line written with a single space before the hyphen is read as a continuation of the previous field or dropped outright. Nothing errors. The record simply arrives with fields missing.</p>
      <p><code>TY</code> declares the record type and comes first. <code>ER</code> closes the record and is mandatory. A file of forty references with thirty-nine <code>ER</code> lines imports as thirty-nine items, and the fortieth vanishes quietly.</p>

      <h2>The Tag Map From CSV Columns</h2>
      <p>Most reference spreadsheets carry the same dozen columns. This is the mapping that works across Zotero, Mendeley and EndNote:</p>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">CSV column</th>
              <th className="py-2 pr-4 font-semibold">RIS tag</th>
              <th className="py-2 font-semibold">Notes</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>title</code></td><td className="py-2 pr-4"><code>TI</code></td><td className="py-2">Strip trailing periods; the style adds them.</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>authors</code></td><td className="py-2 pr-4"><code>AU</code></td><td className="py-2">One line per author, family name first.</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>year</code></td><td className="py-2 pr-4"><code>PY</code></td><td className="py-2">Four digits. <code>2024/05/12</code> is also accepted.</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>journal</code></td><td className="py-2 pr-4"><code>JO</code></td><td className="py-2"><code>T2</code> also works and is common for books.</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>volume</code> / <code>issue</code></td><td className="py-2 pr-4"><code>VL</code> / <code>IS</code></td><td className="py-2">Keep them apart; merging them breaks the style.</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>pages</code></td><td className="py-2 pr-4"><code>SP</code> + <code>EP</code></td><td className="py-2">Split <code>112-128</code> into start and end.</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>doi</code></td><td className="py-2 pr-4"><code>DO</code></td><td className="py-2">Bare identifier, no <code>https://doi.org/</code>.</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>url</code></td><td className="py-2 pr-4"><code>UR</code></td><td className="py-2">Publisher page or repository record.</td></tr>
            <tr><td className="py-2 pr-4"><code>abstract</code></td><td className="py-2 pr-4"><code>AB</code></td><td className="py-2">Line breaks inside the value will break the record.</td></tr>
          </tbody>
        </table>
      </div>
      <p>The <code>TY</code> value deserves a moment. <code>JOUR</code> is a journal article, <code>BOOK</code> a book, <code>CHAP</code> a book chapter, <code>CONF</code> a conference paper, <code>THES</code> a thesis, <code>RPRT</code> a report, <code>ELEC</code> a web page. Write <code>JOUR</code> for everything and a book chapter will be formatted as a journal article in every citation style, because the importer trusts the tag over the fields.</p>

      <h2>A Script That Writes the Records</h2>
      <p>Standard library only. It reads columns by name, so reordering the spreadsheet does not silently swap titles for journals:</p>
      <pre><code>{`import csv

def authors(value):
    return [a.strip() for a in value.split(";") if a.strip()]

def pages(value):
    value = value.strip()
    if "-" in value:
        start, end = value.split("-", 1)
        return ["SP  - " + start.strip(), "EP  - " + end.strip()]
    return ["SP  - " + value] if value else []

with open("references.csv", newline="", encoding="utf-8-sig") as f, \\
     open("references.ris", "w", encoding="utf-8") as out:
    for row in csv.DictReader(f):
        lines = ["TY  - " + (row.get("type") or "JOUR").strip().upper()]
        lines += ["AU  - " + a for a in authors(row.get("authors", ""))]
        for col, tag in (("title", "TI"), ("journal", "JO"), ("year", "PY"),
                         ("volume", "VL"), ("issue", "IS"),
                         ("doi", "DO"), ("url", "UR")):
            v = (row.get(col) or "").strip()
            if v:
                lines.append(tag + "  - " + v)
        lines += pages(row.get("pages", ""))
        lines.append("ER  - ")
        out.write("\\n".join(lines) + "\\n\\n")`}</code></pre>
      <p>Two details in that script are load-bearing. Reading with <code>utf-8-sig</code> drops the byte order mark that Excel writes, which otherwise attaches itself to the first header and makes <code>title</code> unfindable. Writing with a blank line between records keeps the file readable and is what most importers expect.</p>
      <p>Abstracts are left out on purpose. A multi-line abstract breaks the one-line-per-field rule unless newlines are stripped, and a missing abstract does not affect a single citation style. If you need them, replace line breaks with spaces before writing.</p>

      <h2>The Four Mistakes That Produce an Empty Import</h2>
      <ol>
        <li><strong>No ER line.</strong> The record terminator is what makes a record a record. Count the <code>TY</code> and <code>ER</code> lines with a text editor or <code>grep -c "^ER"</code>; unequal counts mean the file is broken before it reaches the importer.</li>
        <li><strong>One space instead of two.</strong> Hand-edited files, and exports from a few web tools, collapse the gap. The fix is a find and replace on the pattern rather than a rewrite.</li>
        <li><strong>All authors on one AU line.</strong> <code>AU  - Smith, Jane; Okafor, Adaeze</code> imports as one author with a very long name. Every author needs its own line.</li>
        <li><strong>Leading zeros lost before export.</strong> An ISBN or a report number stored as a number in Excel loses its leading zero, and the imported reference carries a wrong identifier with no warning. Keeping the column as text is covered in <Link href="/blog/keep-leading-zeros-in-csv">keeping leading zeros in CSV</Link>.</li>
      </ol>
      <p>Duplicates are the fifth problem, and the quieter one. Bibliographies assembled from three databases usually contain the same paper twice, once with a DOI and once without. Removing duplicates after the import is easier than before it, because the manager can compare resolved metadata rather than strings.</p>

      <h2>Check the File Before You Import It</h2>
      <p>Open the .ris in a plain text editor, not a spreadsheet. A spreadsheet will parse the two-space syntax as columns and show you something that looks plausible while telling you nothing. Then run three checks: every record starts with <code>TY</code>, every record ends with <code>ER</code>, and the first record contains the title you expect as a single line.</p>
      <p>Import a file of five references before exporting four hundred. Zotero and Mendeley both report how many items were imported, and a mismatch of one is much easier to trace at five than at four hundred. If the import lands as a single untitled item, the tags are being read as body text, which points at spacing or at a file saved with the wrong extension.</p>

      <h2>When RIS Is the Wrong Target</h2>
      <p>Three destinations want something else. A LaTeX project wants BibTeX or BibLaTeX, because RIS loses citation keys and LaTeX-only fields. A web tool that accepts CSL-JSON wants the JSON variant, which is also the format Zotero uses internally and therefore the one that round-trips without loss. A Word reference list built by hand wants nothing at all: pasting formatted references into a document looks fine until the numbering changes.</p>
      <p>For most people moving a spreadsheet into a reference manager, RIS is the right call. It is text, it is readable, and every manager on the market accepts it.</p>
      <p>If the spreadsheet is a mess before it becomes RIS, the <Link href="/tools/csv-analyzer">CSV analyzer</Link> reports column types and empty-field counts, which is how you find the author column that is half empty. Cleaning steps that apply to any reference list are in the <Link href="/blog/how-to-clean-dirty-csv-data">dirty data guide</Link>, and the <Link href="/blog/csv-file-format">CSV format overview</Link> covers quoting when a title contains a comma.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Can I convert a CSV to RIS in Excel?</h3>
      <p>Not directly. Build the tagged lines in helper columns, save as plain text, and make sure each field is on its own line with a <code>TY</code> at the start and <code>ER</code> at the end of every record. A script or a converter that understands RIS is usually faster.</p>
      <h3>Why did Zotero import zero items from my RIS file?</h3>
      <p>Usually a missing <code>ER</code>, a single space before the hyphen in the tags, or a file extension that is not mapped to RIS. Count <code>TY</code> lines against <code>ER</code> lines first.</p>
      <h3>What does the two-space syntax mean?</h3>
      <p>Each line is two letters, two spaces, a hyphen, one space, then the value. Parsers split on that pattern instead of on commas, and a malformed line is skipped rather than reported.</p>
      <h3>How do I handle multiple authors?</h3>
      <p>One <code>AU</code> line per author, family name first, in the source order. The first author decides how the reference sorts.</p>
      <h3>DOI in DO or UR?</h3>
      <p><code>DO</code> for the DOI without the resolver prefix, <code>UR</code> for any other link. A DOI in <code>UR</code> is treated as an ordinary URL and will not be checked during a bibliography update.</p>
      <h3>RIS or BibTeX?</h3>
      <p>RIS for interchange between managers and for anything that goes into Word, BibTeX when the destination is LaTeX. RIS carries more record types and converts to BibTeX later; the reverse loses fields.</p>

      <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">Find the Empty Columns First</h2>
        <p className="text-blue-100 mb-5">Most failed imports start with a half-empty author column. The analyzer reports fill rates and inferred types for every column in seconds.</p>
        <Link href="/tools/csv-analyzer"><Button size="lg" variant="secondary" className="text-base px-8">Analyze Your CSV Free</Button></Link>
      </div>
      <RelatedPosts slug="csv-to-ris" />
    </article>
    </>
  );
}
