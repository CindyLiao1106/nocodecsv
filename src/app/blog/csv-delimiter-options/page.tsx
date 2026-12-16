import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV Delimiter Options: Comma, Semicolon, Tab, Pipe Explained",
  description: "CSV files can use various delimiters such as comma, semicolon, tab, or pipe. Learn how to choose the right delimiter to avoid parsing errors when your data contains the delimiter character.",
  keywords: ["csv delimiter", "csv delimiter options", "comma delimited", "semicolon delimited", "tab delimited", "pipe delimited", "delimiter selection"],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-delimiter-options" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "CSV Delimiter Options: Comma, Semicolon, Tab, Pipe Explained | NoCodeCSV",
    description: "CSV files can use various delimiters such as comma, semicolon, tab, or pipe. Learn how to choose the right delimiter to avoid parsing errors when your data contains the delimiter character.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-delimiter-options",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-14",
    modifiedTime: "2026-10-14",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV Delimiter Options: Comma, Semicolon, Tab, Pipe Explained | NoCodeCSV",
    description: "CSV files can use various delimiters such as comma, semicolon, tab, or pipe. Learn how to choose the right delimiter to avoid parsing errors when your data contains the delimiter character.",
    images: ["https://nocodecsv.com/og-image.png"],
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV Delimiter Options: Comma, Semicolon, Tab, Pipe Explained",
  description: "CSV files can use various delimiters such as comma, semicolon, tab, or pipe. Learn how to choose the right delimiter to avoid parsing errors when your data contains the delimiter character.",
  datePublished: "2026-10-14",
  dateModified: "2026-10-14",
  author: { "@type": "Organization", name: "NoCodeCSV" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  image: ["https://nocodecsv.com/og-image.png"],
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-delimiter-options",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a delimiter in a CSV file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A delimiter is the character that separates fields (columns) in a CSV file. The most common delimiter is a comma, but other characters like semicolons, tabs, or pipes can also be used.",
      },
    },
    {
      "@type": "Question",
      name: "When should I use a semicolon instead of a comma?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use a semicolon as the delimiter when your data contains commas (e.g., numbers with thousands separators like \"1,234.56\") or when you are in a locale where the comma is used as a decimal separator (common in European countries).",
      },
    },
    {
      "type": "Question",
      name: "Can I use a tab as a delimiter?",
      acceptedAnswer: {
        "@type": "Answer",
        "text": "Yes. Tab-delimited files are often used when you want to avoid both commas and semicolons in your data. They are common in scientific and engineering applications.",
      },
    },
    {
      "@type": "Question",
      name: "What about the pipe (|) delimiter?",
      acceptedAnswer: {
        "@type": "Answer",
        "text": "The pipe delimiter is useful when your data may contain commas, semicolons, and tabs. It is less common but supported by many data processing tools.",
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
    { "@type": "ListItem", position: 3, name: "CSV Delimiter Options: Comma, Semicolon, Tab, Pipe Explained", item: "https://nocodecsv.com/blog/csv-delimiter-options" },
  ],
};

export default function Page() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <p className="text-sm text-zinc-500">Updated 2026-10-14</p>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-6">CSV Delimiter Options: Comma, Semicolon, Tab, Pipe Explained</h1>
      <p className="text-lg text-zinc-700 leading-relaxed">
        CSV files can use various delimiters such as comma, semicolon, tab, or pipe. Choosing the right delimiter avoids parsing errors when your data contains the delimiter character.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Comma Delimiter (Default)</h2>
      <p className="text-zinc-700 leading-relaxed">
        The comma is the most common delimiter and the default for CSV files. It works well when your data does not contain commas within fields. If you need to include a comma inside a field, you must enclose the field in double quotes.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Semicolon Delimiter</h2>
      <p className="text-zinc-700 leading-relaxed">
        Use a semicolon as the delimiter when your data contains commas (e.g., numbers formatted with thousands separators like \"1,234.56\") or when you are in a locale where the comma serves as a decimal separator (common in many European countries). This prevents the parser from mistaking internal commas as field separators.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Tab Delimiter</h2>
      <p className="text-zinc-700 leading-relaxed">
        A tab character (\\t) as delimiter is useful when you want to avoid both commas and semicolons in your data. Tab-delimited files are often used in scientific data exchange and are easily imported into spreadsheets.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Pipe Delimiter</h2>
      <p className="text-zinc-700 leading-relaxed">
        The pipe (|) delimiter is handy when your data may contain commas, semicolons, and tabs. It is less common but supported by many data processing tools and scripting languages.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">How to Choose the Right Delimiter</h2>
      <ol className="space-y-2 text-zinc-700">
        <li className="ml-5 list-decimal">Examine your data: does it contain commas, semicolons, tabs, or pipes?</li>
        <li className="ml-5 list-decimal">Pick a delimiter that does not appear inside your data fields.</li>
        <li className="ml-5 list-decimal">If your data contains multiple problematic characters, consider using a less common delimiter like pipe or using a quoted format with the default comma.</li>
        <li className="ml-5 list-decimal">Always test a small sample before processing the full file.</li>
      </ol>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Tools to Help</h2>
      <p className="text-zinc-700 leading-relaxed">
        NoCodeCSV provides a free tool to convert between delimiters quickly and safely, ensuring your data remains intact.
      </p>
      <div className="mt-6 rounded-xl border p-6 bg-zinc-50">
        <p className="font-semibold mb-3">Try the delimiter converter</p>
        <p className="text-zinc-700 mb-4">
          Upload a CSV file, select the current delimiter and the target delimiter, and convert instantly — no installation required.
        </p>
        <Link href="/tools/csv-delimiter-converter"><Button size="lg" variant="secondary" className="text-base px-8">Convert CSV Delimiter Free</Button></Link>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Frequently asked questions</h2>
      <div className="mt-6">
        <h3 className="font-semibold">What is a delimiter in a CSV file?</h3>
        <p className="text-zinc-700 leading-relaxed mt-1">A delimiter is the character that separates fields (columns) in a CSV file. The most common delimiter is a comma, but other characters like semicolons, tabs, or pipes can also be used.</p>
      </div>
      <div className="mt-6">
        <h3 className="font-semibold">When should I use a semicolon instead of a comma?</h3>
        <p className="text-zinc-700 leading-relaxed mt-1">Use a semicolon as the delimiter when your data contains commas (e.g., numbers with thousands separators like \"1,234.56\") or when you are in a locale where the comma is used as a decimal separator (common in European countries).</p>
      </div>
      <div className="mt-6">
        <h3 className="font-semibold">Can I use a tab as a delimiter?</h3>
        <p className="text-zinc-700 leading-relaxed mt-1">Yes. Tab-delimited files are often used when you want to avoid both commas and semicolons in your data. They are common in scientific and engineering applications.</p>
      </div>
      <div className="mt-6">
        <h3 className="font-semibold">What about the pipe (|) delimiter?</h3>
        <p className="text-zinc-700 leading-relaxed mt-1">The pipe delimiter is useful when your data may contain commas, semicolons, and tabs. It is less common but supported by many data processing tools.</p>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Related reading</h2>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/tools/csv-delimiter-converter">Try the free CSV delimiter converter</Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/csv-file-format">What Is CSV File Format? (RFC 4180 Explained)</Link>
      </div>
      <div className="mt-6">
        <Link className="text-blue-600 underline" href="/blog/change-csv-delimiter">How to Change CSV Delimiter</Link>
      </div>

      <RelatedPosts slug="csv-delimiter-options" />
    </article>
  );
}