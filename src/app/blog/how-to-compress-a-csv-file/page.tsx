import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "How to Compress a CSV File: gzip vs zip vs xz (Measured)",
  description: "A CSV is plain text, so it compresses to a fraction of its size. gzip, zip, xz and bzip2 compared on a real 10 MB CSV, with the commands and the measured ratios.",
  keywords: ["how to compress a csv file", "how to compress csv file", "compress csv file size", "gzip csv file", "zip csv file", "csv compression", "shrink csv file size"],
  alternates: { canonical: "https://nocodecsv.com/blog/how-to-compress-a-csv-file" },
  openGraph: {
    title: "How to Compress a CSV File: gzip vs zip vs xz (Measured) | NoCodeCSV",
    description: "A 10 MB CSV dropped to 1.9 MB with gzip in our test. The commands, the ratios, and when compression is the wrong tool.",
    type: "article",
    url: "https://nocodecsv.com/blog/how-to-compress-a-csv-file",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-13",
    modifiedTime: "2026-11-13",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Compress a CSV File: gzip vs zip vs xz (Measured)",
    description: "A 10 MB CSV dropped to 1.9 MB with gzip in our test. Here are the commands and the trade-offs.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Compress a CSV File: gzip vs zip vs xz (Measured)",
  description: "A CSV is plain text, so it compresses to a fraction of its size. gzip, zip, xz and bzip2 compared on a real 10 MB CSV, with the commands and the measured ratios.",
  url: "https://nocodecsv.com/blog/how-to-compress-a-csv-file",
  datePublished: "2026-11-13",
  dateModified: "2026-11-13",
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
  mainEntityOfPage: "https://nocodecsv.com/blog/how-to-compress-a-csv-file",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I compress a CSV file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "From a terminal, run gzip orders.csv and you get orders.csv.gz. To keep the original add -k: gzip -k orders.csv. On Windows you can right-click the file and pick Send to > Compressed (zipped) folder. All of these are lossless, so the original CSV comes back byte for byte when you decompress.",
      },
    },
    {
      "@type": "Question",
      name: "Does compressing a CSV lose any data?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. gzip, zip and xz are lossless formats, so decompressing restores the exact original file. There is no rounding, no dropped rows and no re-encoding, unlike a format conversion. Compression only removes redundancy in how the bytes are stored.",
      },
    },
    {
      "@type": "Question",
      name: "What is the best way to compress a CSV file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "gzip is the everyday choice: it is fast, works everywhere and in our test shrank a 10 MB CSV to 1.9 MB. xz and bzip2 squeeze out more (1.4 MB and 1.2 MB) but run slower. Use zip when the person on the other end is on Windows and expects a .zip file they can double-click.",
      },
    },
    {
      "@type": "Question",
      name: "Can I compress a CSV before uploading it somewhere?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Only if the tool you are uploading to accepts .gz or .zip files. Many upload forms and APIs want the raw CSV and will reject a compressed file, so check the accepted file types first. If the limit is the file size, compression helps; if the limit is the row count, splitting the file is the right fix instead.",
      },
    },
    {
      "@type": "Question",
      name: "How much smaller does a CSV get when compressed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on how repetitive the data is. In our test a 100,000-row, 10 MB CSV shrank to 1.9 MB with gzip (about 81% smaller), 1.4 MB with xz and 1.2 MB with bzip2. Text compresses well because names, emails and repeated values share a lot of structure.",
      },
    },
    {
      "@type": "Question",
      name: "Why does my CSV compress a lot but my XLSX file barely shrinks?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because an .xlsx file is already compressed. Internally it is a zip archive of XML files, so zipping it again gains almost nothing. A CSV is uncompressed plain text, so it has the most redundancy to remove. That is the same reason a CSV can be larger than an XLSX that holds the same data.",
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
      name: "How to Compress a CSV File",
      item: "https://nocodecsv.com/blog/how-to-compress-a-csv-file",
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
      <p className="text-blue-600 font-medium">📦 File Operations · 6 min read</p>
      <h1>How to Compress a CSV File</h1>
      <p><strong>Compress a CSV with gzip and it typically shrinks to about a fifth of its size.</strong> In our test a 10 MB CSV dropped to 1.9 MB with gzip, and to 1.2 MB with bzip2. The trade-off is simple: gzip and zip are fast and work everywhere, xz and bzip2 squeeze out more but run slower, and a CSV is plain text, which is why it compresses so well in the first place.</p>
      <p>Compression is the fastest way to get a file under an email or upload limit, and it is lossless, so nothing in the data changes. The catch is that the person or tool on the receiving end has to accept a <code>.gz</code> or <code>.zip</code> file, and some upload forms will only take the raw CSV.</p>

      <h2>Why a CSV Shrinks So Much</h2>
      <p>A CSV is uncompressed text. Every value is stored as characters, and real data repeats itself: the same country code in ten thousand rows, the same company name in a hundred, similar email addresses. Compression works by finding that repetition and describing it once instead of writing it out each time.</p>
      <p>RFC 4180, which registers the <code>text/csv</code> media type, defines the format as plain characters with no built-in compression. That is the whole reason a CSV can be larger than an XLSX holding the same data: the XLSX is already a zip archive inside, while the CSV leaves all of its redundancy on the table for a compressor to pick up. We go into that comparison in the guide to why a CSV can be bigger than XLSX.</p>

      <h2>The Four Ways to Compress a CSV</h2>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">Format</th>
              <th className="py-2 pr-4 font-semibold">Measured size (10 MB CSV)</th>
              <th className="py-2 pr-4 font-semibold">Best for</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>gzip</code></td><td className="py-2 pr-4">1.9 MB (81% smaller)</td><td className="py-2">the default; fast, universal, good ratio</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>zip</code></td><td className="py-2 pr-4">1.9 MB (81% smaller)</td><td className="py-2">sending to someone on Windows who double-clicks files</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>xz</code></td><td className="py-2 pr-4">1.4 MB (86% smaller)</td><td className="py-2">the best ratio of the fast-enough group</td></tr>
            <tr><td className="py-2 pr-4"><code>bzip2</code></td><td className="py-2 pr-4">1.2 MB (88% smaller)</td><td className="py-2">maximum size reduction when time does not matter</td></tr>
          </tbody>
        </table>
      </div>
      <p>gzip and zip use the same underlying algorithm, DEFLATE, which is why their sizes match. That algorithm is described in RFC 1951, and the gzip file wrapper is RFC 1952. xz and bzip2 use different, slower algorithms that find a little more redundancy, which is why they come out smaller.</p>

      <h2>How to Compress from the Command Line</h2>
      <p>On Linux and macOS the tools are already installed. The basic gzip command compresses in place and replaces the original:</p>
      <pre className="text-sm bg-zinc-100 p-4 rounded overflow-x-auto">{`gzip orders.csv
# produces orders.csv.gz and deletes orders.csv

gzip -k orders.csv
# keeps the original, writes orders.csv.gz

gzip -9 orders.csv
# maximum effort; -1 is fastest, -9 is smallest`}</pre>
      <p>To get the file back, decompress with <code>gunzip orders.csv.gz</code>, which restores the exact original bytes. xz works the same way: <code>xz -k orders.csv</code> writes <code>orders.csv.xz</code>, and <code>unxz</code> reverses it.</p>
      <p>On Windows, right-click the file and choose Send to, then Compressed (zipped) folder. This produces a <code>.zip</code> anyone can open, and the same DEFLATE algorithm is behind it, so the ratio is essentially the gzip number in the table above.</p>

      <h2>What We Measured</h2>
      <p>Rather than quote a marketing number, we generated a 100,000-row CSV with ten columns (id, names, emails, companies, cities, countries, amounts, dates and a notes field), then compressed the same bytes four ways. The environment was Python 3.13 with the standard library modules for gzip, bzip2, lzma and zipfile.</p>
      <pre className="text-sm bg-zinc-100 p-4 rounded overflow-x-auto">{`original CSV         10,067,751 bytes   (10.07 MB)
gzip -1               2,787,137 bytes   27.7% of original
gzip -6               1,969,121 bytes   19.6% of original
gzip -9               1,925,935 bytes   19.1% of original
zip (deflate)         1,926,035 bytes   19.1% of original
xz (lzma, preset 6)   1,414,596 bytes   14.1% of original
bzip2                 1,201,939 bytes   11.9% of original`}</pre>
      <p>Two things stand out. First, gzip -6 and gzip -9 are nearly identical here, a difference of about 2%, so the default level is almost always the right call. Second, the gap between gzip and bzip2 is real but small in absolute terms, about 0.7 MB on a 10 MB file, which you would only chase when the file has to fit under a hard byte limit.</p>
      <p>Small files are the exception. A six-row, 84-byte CSV compressed to 78 bytes with gzip, because the format adds a small header of its own. Below a few hundred bytes, compression is not worth the effort.</p>

      <h2>When Compression Is the Wrong Tool</h2>
      <p>Compression only fixes a byte-size problem. If the limit you are running into is a row count, a cell count or a per-sheet ceiling, a smaller file will not help, you need to split the file instead. Splitting keeps the header row on every part and stays readable, which compression does not give you.</p>
      <p>It also does nothing for files that are already compressed. Zipping an XLSX, a PNG or a PDF barely changes the size, because those formats already compress their internals. And if a tool, form or API rejects anything but a raw CSV, the answer is to shrink the data itself, fewer columns and fewer rows, rather than hand over a <code>.gz</code> it will refuse.</p>

      <h2>Frequently Asked Questions</h2>
      {faqVisible.map((f, i) => (
        <div key={i}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">Shrink the File, Not Just the Size</h2>
        <p className="text-blue-100 mb-5">If the real problem is too many rows or too many columns, the splitter cuts the file into parts that keep the header, and the analyzer shows you which columns you can drop.</p>
        <Link href="/tools/csv-splitter"><Button size="lg" variant="secondary" className="text-base px-8">Split Your CSV Free</Button></Link>
      </div>
      <RelatedPosts slug="how-to-compress-a-csv-file" />
    </article>
    </>
  );
}
