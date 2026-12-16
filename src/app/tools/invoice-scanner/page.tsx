import type { Metadata } from "next";
import Link from "next/link";
import InvoiceScanner from "@/components/tools/invoice-scanner";

const URL_PATH = "/tools/invoice-scanner";
const TITLE = "Invoice Scanner — PDF Invoice to CSV in Your Browser";
const DESC =
  "Scan a PDF invoice and get the fields plus line items as CSV: vendor, invoice number, dates, subtotal, tax, total. Runs in your browser — nothing is uploaded.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "invoice scanner",
    "invoice scanner online",
    "invoice to csv",
    "pdf invoice to csv",
    "extract data from invoice",
    "invoice data extraction",
    "convert invoice to spreadsheet",
    "free invoice scanner",
  ],
  alternates: { canonical: `https://nocodecsv.com${URL_PATH}` },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "Invoice Scanner" }],
    title: TITLE,
    description: "Turn a PDF invoice into CSV rows — vendor, dates, totals and line items. Nothing is uploaded.",
    type: "website",
    url: `https://nocodecsv.com${URL_PATH}`,
    siteName: "NoCodeCSV",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: "PDF invoice → CSV, in the browser." },
};

const FAQ = [
  {
    q: "Is this invoice scanner free?",
    a: "Yes — uploading, parsing and downloading the CSV are free, with no account. The file is read in your browser and never sent to a server.",
  },
  {
    q: "Does it work on scanned or photographed invoices?",
    a: "No. It reads the text layer inside a PDF. A scan or a phone photo is an image with no text layer, so there is nothing to extract — that needs OCR, which this tool does not do. Export the invoice as a digital PDF from the sender's system, or paste the text into the box below the upload area.",
  },
  {
    q: "What fields does it extract?",
    a: "Vendor, invoice number, invoice date, due date, currency, subtotal, tax/VAT and total, plus line items (description, quantity, unit price, amount). Every extracted field is an editable box — check it against the PDF and correct anything that came out wrong before exporting.",
  },
  {
    q: "Why is a field empty or wrong?",
    a: "The parser uses patterns, not a language model. It looks for labels like \"Invoice No\", \"Total\" or \"VAT\" and the number next to them. Invoices that put the label and value on different lines, use unusual label wording, or position everything absolutely can defeat it. Editing the box or pasting the text takes a few seconds and is always more reliable than trusting an automatic guess.",
  },
  {
    q: "Which columns does the CSV have?",
    a: "vendor, invoice_number, invoice_date, due_date, currency, description, qty, unit_price, line_amount, subtotal, tax, total. One row per line item; the invoice-level fields repeat on each row so the file imports cleanly into a bookkeeping tool or a spreadsheet pivot.",
  },
  {
    q: "Can I get an Excel file instead of CSV?",
    a: "Yes — download the CSV, then run it through the CSV to Excel converter, which writes a real .xlsx in your browser. CSV first is deliberate: it is the format every accounting import accepts, and it keeps this step reversible.",
  },
  {
    q: "How many pages does it read?",
    a: "The first five pages, which covers the vast majority of invoices. Multi-page appendices of terms and conditions are skipped on purpose — they add noise and no numbers you need.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["WebApplication", "SoftwareApplication"],
      name: "Invoice Scanner",
      url: `https://nocodecsv.com${URL_PATH}`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      browserRequirements: "Requires JavaScript",
      description:
        "Parse a PDF invoice in the browser and export the fields plus line items as CSV. No upload, no account.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "Reads the text layer of PDF invoices",
        "Extracts vendor, invoice number, dates, subtotal, tax and total",
        "Extracts line items with quantity, unit price and amount",
        "Editable fields before export",
        "CSV download, optional Excel conversion",
        "Runs locally — the file is not uploaded",
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://nocodecsv.com" },
        { "@type": "ListItem", position: 2, name: "Tools", item: "https://nocodecsv.com/tools" },
        { "@type": "ListItem", position: 3, name: "Invoice Scanner", item: `https://nocodecsv.com${URL_PATH}` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="mx-auto max-w-4xl px-4 py-12 prose prose-zinc prose-lg sm:px-6">
        <h1>Invoice Scanner</h1>
        <p>
          Drop in a PDF invoice and get its fields and line items as CSV — vendor, invoice number, both dates,
          subtotal, tax, total, and one row per item. The parsing happens in this tab: the file is never uploaded,
          which is the whole point when the document contains your prices and your customer&rsquo;s details.
        </p>

        <InvoiceScanner />

        <h2>What an invoice scanner can and cannot do without OCR</h2>
        <p>
          Two very different things get called &ldquo;scanning&rdquo;. A digital PDF — the kind a supplier emails you,
          exported from their accounting system — contains a text layer: real characters with coordinates. A scan or a
          phone photo contains pixels. Only the first can be parsed reliably in a browser without sending your
          document to someone&rsquo;s server.
        </p>
        <p>
          That is the honest boundary of this tool. It is excellent at digital invoices, and it will tell you plainly
          when a PDF has no text layer instead of inventing values. If your invoices arrive as scans, the reliable
          path is to ask the supplier for a digital copy, or run OCR on your own machine first.
        </p>

        <h2>Fields extracted, and why each one is editable</h2>
        <p>
          Extraction uses label matching and coordinate grouping, not a language model: it finds the words
          &ldquo;invoice no&rdquo;, &ldquo;total&rdquo;, &ldquo;VAT&rdquo; and takes the number that sits beside them.
          That works on the overwhelming majority of templates and fails in predictable ways on unusual ones — a label
          on one line and its value on the next, a total written as &ldquo;Amount payable&rdquo;, a table split across
          pages.
        </p>
        <p>
          So every field comes back as a text box you can correct. This is deliberate: an invoice number that is
          wrong by one character is worse than an empty box, because you will not notice it later. Fix the two or
          three fields that need it, confirm the total matches the PDF, then export.
        </p>

        <h2>Why CSV, and not straight to Excel</h2>
        <p>
          CSV is the format every bookkeeping import accepts, it opens anywhere, and it stays readable twenty years
          from now. It is also reversible: if a row is wrong, you edit text, not a binary workbook. Once the CSV looks
          right, the <Link href="/tools/csv-to-excel">CSV to Excel converter</Link> turns it into a real
          <code>.xlsx</code> with the same browser-only behaviour.
        </p>
        <p>
          For recurring invoices, the pattern that saves the most time is: export one CSV per month, keep a single
          folder, and concatenate them at quarter end — the columns match by design, so no mapping step is needed.
        </p>

        <h2>What to check before you trust the numbers</h2>
        <ul>
          <li><strong>The total.</strong> If it differs from the PDF, stop and fix the line items — the CSV is only as good as the rows behind it.</li>
          <li><strong>Negative lines.</strong> Discounts and credits sometimes parse as positive amounts depending on how the template writes the minus sign.</li>
          <li><strong>Currency.</strong> A bare <code>$</code> is assumed to be USD; if the invoice is CAD or AUD, correct the box.</li>
          <li><strong>Thousands separators.</strong> <code>1.234,56</code> and <code>1,234.56</code> mean the same number in different locales; the parser handles both, but glance at the totals column.</li>
        </ul>

        <h2>What to do with the CSV next</h2>
        <p>
          Two tools pick up where this one stops. If the export has doubled rows, stray spaces or a currency symbol
          glued to every amount, run it through the <Link href="/tools/csv-cleaner">CSV cleaner</Link>. If you want to
          know what the invoices add up to — total by vendor, by month, by line item — the
          <Link href="/tools/csv-analyzer">CSV analyzer</Link> answers that without opening a spreadsheet.
        </p>

        <h2>Frequently Asked Questions</h2>
        <div className="not-prose mt-4 divide-y divide-zinc-200 border-y border-zinc-200">
          {FAQ.map((f) => (
            <details key={f.q} className="py-4">
              <summary className="cursor-pointer font-semibold text-zinc-900">{f.q}</summary>
              <p className="mt-2 text-zinc-700">{f.a}</p>
            </details>
          ))}
        </div>

        <p className="not-prose mt-10 text-sm text-zinc-500">
          The invoice is parsed with pdf.js inside your browser and is never uploaded to a server. Extracted values
          stay in this tab and disappear when you close it.
        </p>
      </article>
    </>
  );
}
