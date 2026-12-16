import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "What Is CSV File Format? (RFC 4180 Explained)",
  description: "CSV (Comma-Separated Values) is a plain-text file format for tabular data, defined by RFC 4180. Learn its structure, quoting rules, and common pitfalls.",
  keywords: ["csv format", "csv file format", "rfc 4180", "comma separated values", "csv specification"],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-file-format" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "What Is CSV File Format? (RFC 4180 Explained) | NoCodeCSV",
    description: "CSV (Comma-Separated Values) is a plain-text file format for tabular data, defined by RFC 4180. Learn its structure, quoting rules, and common pitfalls.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-file-format",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-14",
    modifiedTime: "2026-10-14",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "What Is CSV File Format? (RFC 4180 Explained) | NoCodeCSV",
    description: "CSV (Comma-Separated Values) is a plain-text file format for tabular data, defined by RFC 4180. Learn its structure, quoting rules, and common pitfalls.",
    images: ["https://nocodecsv.com/og-image.png"],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "What Is CSV File Format? (RFC 4180 Explained)",
  description: "CSV (Comma-Separated Values) is a plain-text file format for tabular data, defined by RFC 4180. Learn its structure, quoting rules, and common pitfalls.",
  datePublished: "2026-10-14",
  dateModified: "2026-10-14",
  author: { "@type": "Organization", name: "NoCodeCSV" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  image: ["https://nocodecsv.com/og-image.png"],
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-file-format",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does CSV stand for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "CSV stands for Comma-Separated Values. It is a simple file format used to store tabular data, such as spreadsheets or databases.",
      },
    },
    {
      "@type": "Question",
      name: "Who defined the CSV format?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The CSV format is defined by RFC 4180, published in October 2005 by the Internet Engineering Task Force (IETF).",
      },
    },
    {
      "@type": "Question",
      name: "Do I need quotes around fields that contain commas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. According to RFC 4180, if a field contains a comma, double quote, or line break, the field must be enclosed in double quotes, and any double quotes inside the field must be escaped by doubling them.",
      },
    },
    {
      "@type": "Question",
      name: "Can CSV files use delimiters other than commas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "While the term CSV implies commas, many tools allow other delimiters like semicolons, tabs, or pipes. However, strict RFC 4180 compliance requires a comma delimiter.",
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
    { "@type": "ListItem", position: 3, name: "What Is CSV File Format? (RFC 4180 Explained)", item: "https://nocodecsv.com/blog/csv-file-format" },
  ],
};

export default function Page() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <p className="text-sm text-zinc-500">Updated 2026-10-14</p>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-6">What Is CSV File Format? (RFC 4180 Explained)</h1>
      <p className="text-lg text-zinc-700 leading-relaxed">
        CSV (Comma-Separated Values) is a plain-text file format for tabular data, defined by RFC 4180.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Why CSV Matters</h2>
      <p className="text-zinc-700 leading-relaxed">
        CSV is widely used for data exchange between systems because it is simple, human-readable, and supported by almost every spreadsheet and database program. Its simplicity makes it ideal for exporting and importing data without proprietary formats.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">RFC 4180 Rules</h2>
      <p className="text-zinc-700 leading-relaxed">
        RFC 4180 specifies that each line in a CSV file is a record (row). Fields within a record are separated by commas. If a field contains a comma, double quote, or line break, it must be enclosed in double quotes. Double quotes inside a field are escaped by doubling them (""). The last field in a record must not be followed by a comma.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Common Pitfalls</h2>
      <ul className="space-y-2 text-zinc-700">
        <li className="ml-5 list-disc">Missing quotes around fields with commas, causing extra columns.</li>
        <li className="ml-5 list-disc">Inconsistent quoting (some fields quoted, others not).</li>
        <li className="ml-5 list-disc">Using a delimiter that appears inside data without proper escaping.</li>
        <li className="ml-5 list-disc">Line breaks within fields without quoting.</li>
        <li className="ml-5 list-disc">Assuming all CSV files use UTF-8 encoding (they may use other encodings).</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Tools to Help</h2>
      <p className="text-zinc-700 leading-relaxed">
        When working with CSV files, you can use tools to view, clean, convert, or validate them. NoCodeCSV offers several free utilities that run in your browser.
      </p>
      <div className="mt-6 rounded-xl border p-6 bg-zinc-50">
        <p className="font-semibold mb-3">Try a CSV viewer</p>
        <p className="text-zinc-700 mb-4">
          Upload a CSV file to see its structure, check for quoting issues, and verify delimiter usage — no installation required.
        </p>
        <Link href="/blog/free-csv-viewer-online"><Button size="lg" variant="secondary" className="text-base px-8">View Your CSV Free</Button></Link>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Frequently asked questions</h2>
      <div className="mt-6">
        <h3 className="font-semibold">What does CSV stand for?</h3>
        <p className="text-zinc-700 leading-relaxed mt-1">CSV stands for Comma-Separated Values. It is a simple file format used to store tabular data, such as spreadsheets or databases.</p>
      </div>
      <div className="mt-6">
        <h3 className="font-semibold">Who defined the CSV format?</h3>
        <p className="text-zinc-700 leading-relaxed mt-1">The CSV format is defined by RFC 4180, published in October 2005 by the Internet Engineering Task Force (IETF).</p>
      </div>
      <div className="mt-6">
        <h3 className="font-semibold">Do I need quotes around fields that contain commas?</h3>
        <p className="text-zinc-700 leading-relaxed mt-1">Yes. According to RFC 4180, if a field contains a comma, double quote, or line break, the field must be enclosed in double quotes, and any double quotes inside the field must be escaped by doubling them.</p>
      </div>
      <div className="mt-6">
        <h3 className="font-semibold">Can CSV files use delimiters other than commas?</h3>
        <p className="text-zinc-700 leading-relaxed mt-1">While the term CSV implies commas, many tools allow other delimiters like semicolons, tabs, or pipes. However, strict RFC 4180 compliance requires a comma delimiter.</p>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Related reading</h2>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/free-csv-viewer-online">Try the free CSV viewer</Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/how-to-open-a-csv-file">How to Open a CSV File</Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/csv-column-limit">How Many Columns Can a CSV Have?</Link>
      </div>

      <RelatedPosts slug="csv-file-format" />
    </article>
  );
}