import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "Invoice CSV: One Row per Invoice or One per Line Item?",
  description:
    "An invoice CSV has two possible shapes: one row per invoice with a total, or one row per line item. Pick the wrong one and every total doubles. Measured on a 3-invoice file: joining the invoice total onto 7 line rows and summing gave 2,354.50 instead of 940.00.",
  keywords: [
    "invoice csv",
    "invoice csv format",
    "invoice line items csv",
    "one row per invoice",
    "invoice data csv",
    "invoice csv example",
    "how to structure invoice data",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/invoice-csv-line-items" },
  openGraph: {
    title: "Invoice CSV: One Row per Invoice or One per Line Item? | NoCodeCSV",
    description:
      "Two shapes, one file name. The invoice-level row is easy to read, the line-item row is easy to count. Measured: summing an invoice total copied onto every line row gave 2.5x the real number.",
    type: "article",
    url: "https://nocodecsv.com/blog/invoice-csv-line-items",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-03",
    modifiedTime: "2026-11-03",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Invoice CSV: 2,354.50 or 940.00?",
    description:
      "One row per invoice, or one row per line item. Same numbers, and one of the two shapes makes the total 2.5x too large.",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Invoice CSV: One Row per Invoice or One per Line Item?",
  description:
    "An invoice CSV can be stored as one row per invoice or one row per line item. The choice decides whether subtotals are repeated. In a 2026-11-03 measurement, three invoices with seven line items summed to 940.00 in both shapes, but copying the invoice total onto each line row and summing produced 2,354.50, because the totals were counted 2, 2 and 3 times.",
  url: "https://nocodecsv.com/blog/invoice-csv-line-items",
  datePublished: "2026-11-03",
  dateModified: "2026-11-03",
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
    "@id": "https://nocodecsv.com/blog/invoice-csv-line-items",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Should an invoice CSV have one row per invoice or one row per line item?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use one row per line item when you need to count or sum what was sold, because every number is then an amount you can add without repeats. Use one row per invoice when the file is a register: one record per document with its total, tax and due date. Storing both shapes in one file is what breaks totals, since a subtotal copied onto several lines gets counted once per line.",
      },
    },
    {
      "@type": "Question",
      name: "Why does my invoice total double when I add a lookup column?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because the lookup repeats a per-invoice value on every row of that invoice. In our 2026-11-03 test, three invoices carried 2, 2 and 3 line items; after joining invoice_total onto each line row, summing the column returned 2,354.50 against a true 940.00, which is 2.5 times too much. Sum the invoice-level table instead, or divide the joined total by the row count per invoice before trusting it.",
      },
    },
    {
      "@type": "Question",
      name: "What columns does an invoice line-item CSV need?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "At minimum: invoice number, invoice date, customer, line number, description, quantity, unit price, line amount, tax amount, and currency. Keep the invoice number on every line so the rows can be regrouped, and keep the invoice total out of the line table — it can be rebuilt with a group sum, and duplicating it invites double counting.",
      },
    },
    {
      "@type": "Question",
      name: "Do invoice amounts with thousands separators break a CSV?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "They must be quoted. RFC 4180 requires double quotes around any field containing a comma, so a value written as 1,200.50 has to appear as \"1,200.50\" in the file. Readers that split on commas without honouring quotes will treat one amount as two fields and shift the rest of the row. Writing 1200.50 with no separator avoids the problem entirely.",
      },
    },
    {
      "@type": "Question",
      name: "How do I check that my invoice CSV totals are right?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Run three counts and compare them: number of distinct invoice numbers, number of line rows, and the sum of line amounts against the sum of invoice totals. If the two sums differ, one of the shapes is being double counted or a line is missing. Rounding also has to be decided up front — three lines of 33.335 round to 100.02 when each line is rounded, and to 100.00 when only the total is, a 0.02 gap that grows with volume.",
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
      name: "Invoice CSV: One Row per Invoice or One per Line Item?",
      item: "https://nocodecsv.com/blog/invoice-csv-line-items",
    },
  ],
};

export default function Page() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <p className="text-sm text-zinc-500">Updated 2026-11-03</p>
      <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
        Invoice CSV: One Row per Invoice or One per Line Item?
      </h1>
      <p className="text-lg text-zinc-700 leading-relaxed">
        Store one row per line item when the file will be summed or counted, and one row per invoice
        when the file is a register of documents. The two shapes hold the same money. What changes is
        where the subtotal lives, and whether a simple sum of a column returns the truth.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Quick answer</h2>
      <p className="text-zinc-700 leading-relaxed">
        A line-item row is the finest grain: invoice number, description, quantity, unit price, line
        amount. An invoice row is the document: one record with its own total, tax and due date.
        Either shape is fine on its own. Trouble starts when one file carries both, because the
        invoice total then repeats on every line and any sum of that column counts the same money
        more than once.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">The two shapes side by side</h2>
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">Question</th>
              <th className="py-2 pr-4 font-semibold">One row per invoice</th>
              <th className="py-2 font-semibold">One row per line item</th>
            </tr>
          </thead>
          <tbody className="text-zinc-700">
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Row count means</td>
              <td className="py-2 pr-4">Number of documents</td>
              <td className="py-2">Number of things sold</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Summing the amount column</td>
              <td className="py-2 pr-4">Correct, if the column is the total</td>
              <td className="py-2">Correct, if the column is the line amount</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Revenue per product</td>
              <td className="py-2 pr-4">Not available</td>
              <td className="py-2">Direct</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">Due date, tax, payment terms</td>
              <td className="py-2 pr-4">One value per document</td>
              <td className="py-2">Repeated on every line, or missing</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Safe to join to payments</td>
              <td className="py-2 pr-4">Yes, key on invoice number</td>
              <td className="py-2">Only after grouping by invoice number</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Why totals double when the two shapes mix</h2>
      <p className="text-zinc-700 leading-relaxed">
        Take three invoices with seven line items between them: INV-1001 has 2 lines, INV-1002 has
        2, INV-1003 has 3. The invoice-level table sums to 940.00 and the line amounts also sum to
        940.00, so the source data is consistent. Now copy invoice_total onto every line row and sum
        that column. The result is 2,354.50.
      </p>
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">Invoice</th>
              <th className="py-2 pr-4 font-semibold">Lines</th>
              <th className="py-2 pr-4 font-semibold">Invoice total</th>
              <th className="py-2 font-semibold">Counted as</th>
            </tr>
          </thead>
          <tbody className="text-zinc-700">
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">INV-1001</td>
              <td className="py-2 pr-4">2</td>
              <td className="py-2 pr-4">320.00</td>
              <td className="py-2">640.00</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">INV-1002</td>
              <td className="py-2 pr-4">2</td>
              <td className="py-2 pr-4">145.50</td>
              <td className="py-2">291.00</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-4">INV-1003</td>
              <td className="py-2 pr-4">3</td>
              <td className="py-2 pr-4">474.50</td>
              <td className="py-2">1,423.50</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-semibold">Repeated sum</td>
              <td className="py-2 pr-4">7</td>
              <td className="py-2 pr-4">940.00</td>
              <td className="py-2 font-semibold">2,354.50</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-zinc-700 leading-relaxed mt-4">
        The error is not random. It is exactly the row count per invoice, so the ratio here is 2.5.
        A month where one customer buys ten lines barely moves the total; the same month with a
        single-line customer hides the problem, and both errors appear in the same report.
      </p>

      <h3 className="text-xl font-semibold mt-6 mb-3">The tell is a sum larger than the bank</h3>
      <p className="text-zinc-700 leading-relaxed">
        When a revenue figure comes out bigger than the money received, check the grain before
        checking the formula. Compare the count of distinct invoice numbers with the count of rows.
        If the row count is higher and one column holds the same value repeatedly within an invoice,
        that column is a document-level field sitting in a line-level table.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Columns that belong in each file</h2>
      <h3 className="text-xl font-semibold mt-6 mb-3">Invoice register</h3>
      <p className="text-zinc-700 leading-relaxed">
        invoice_no, invoice_date, due_date, customer, currency, net_total, tax_total, gross_total,
        status. One row per document. This is the shape an accountant recognises, and the shape that
        joins cleanly to a payments file on invoice_no.
      </p>
      <h3 className="text-xl font-semibold mt-6 mb-3">Line items</h3>
      <p className="text-zinc-700 leading-relaxed">
        invoice_no, line_no, sku, description, quantity, unit, unit_price, line_amount, tax_rate,
        tax_amount. The invoice total is deliberately absent. It is rebuilt by grouping on invoice_no,
        which keeps a single source of truth for every amount.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        A CSV has no types, so nothing in the file stops a total from being pasted next to a
        description. RFC 4180 describes a text container: fields, a separator, quoting rules, and no
        metadata about what a column means. Grain is a decision the file cannot enforce.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Quoting amounts with thousands separators</h2>
      <p className="text-zinc-700 leading-relaxed">
        A value written as 1,200.50 contains a comma, and RFC 4180 requires that such a field be
        wrapped in double quotes. Without quotes, a reader that splits on the separator sees two
        fields and every column to the right shifts by one. Writing plain 1200.50 avoids the issue,
        and keeps the column numeric in every tool that infers types.
      </p>
      <p className="text-zinc-700 leading-relaxed">
        Related traps live in the same file: a description containing a comma, an address spanning two
        lines inside quotes, and a leading-zero invoice number that a spreadsheet silently turns into
        a number. The <Link className="text-blue-600 underline" href="/blog/quotes-in-csv-files">quoting rules for CSV</Link>{" "}
        and the <Link className="text-blue-600 underline" href="/blog/keep-leading-zeros-in-csv">leading zero problem</Link>{" "}
        are worth reading before an invoice export leaves the building.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Converting between the two shapes</h2>
      <h3 className="text-xl font-semibold mt-6 mb-3">Invoice to line items</h3>
      <p className="text-zinc-700 leading-relaxed">
        Split the total across the lines you know about, and treat freight, discount and rounding as
        lines of their own. A total that does not equal the sum of its parts is the normal case, not
        an exception, and it belongs in a visible row rather than hidden inside one product price.
      </p>
      <h3 className="text-xl font-semibold mt-6 mb-3">Line items to invoice</h3>
      <p className="text-zinc-700 leading-relaxed">
        Group on invoice_no and sum line_amount. Anything you can compute should be computed rather
        than stored twice: totals, tax, and counts of lines. In pandas that is a groupby on the key
        column; with SQL it is a plain GROUP BY, which the{" "}
        <Link className="text-blue-600 underline" href="/blog/query-csv-with-sql">SQL-on-CSV guide</Link>{" "}
        walks through on a file with no database.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Rounding: decide once, then keep it</h2>
      <p className="text-zinc-700 leading-relaxed">
        Three lines of 33.335 add up to 100.00 only if you round the total. Round each line first and
        the sum is 100.02 — a two-cent gap on a three-line invoice, growing with line count. Pick one
        rule (round per line, or round the total), write it down, and apply it to both shapes so the
        reconciliation compares like with like.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Three checks before the file is sent</h2>
      <ol className="space-y-2 text-zinc-700 ml-5 list-decimal">
        <li>
          Distinct invoice numbers against row count. Equal means one row per invoice; higher row
          count means line items.
        </li>
        <li>
          Sum of line amounts against sum of invoice totals. They should match to the cent.
        </li>
        <li>
          Empty required fields per column. A blank invoice_no on a line row is a row that no report
          will find.
        </li>
      </ol>
      <p className="text-zinc-700 leading-relaxed mt-4">
        A quick way to run checks one and three is to load the file in the{" "}
        <Link className="text-blue-600 underline" href="/tools/csv-analyzer">CSV analyzer</Link>, which
        shows parsed row count and per-column fill before you touch a formula. For very large exports,
        split the file first rather than fighting a spreadsheet — see{" "}
        <Link className="text-blue-600 underline" href="/blog/split-large-csv-file-online">splitting a large CSV</Link>.
        The same double-counting logic shows up in{" "}
        <Link className="text-blue-600 underline" href="/blog/bank-statement-to-csv">bank statement exports</Link>{" "}
        and in <Link className="text-blue-600 underline" href="/blog/supplier-price-list-comparison">price list comparisons</Link>{" "}
        whenever a per-document value lands on a per-item row.
      </p>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Frequently asked questions</h2>
      <div className="mt-6">
        <h3 className="font-semibold">
          Should an invoice CSV have one row per invoice or one row per line item?
        </h3>
        <p className="text-zinc-700 leading-relaxed mt-1">
          Use one row per line item when you need to count or sum what was sold, because every number
          is then an amount you can add without repeats. Use one row per invoice when the file is a
          register: one record per document with its total, tax and due date. Storing both shapes in
          one file is what breaks totals, since a subtotal copied onto several lines gets counted once
          per line.
        </p>
      </div>
      <div className="mt-6">
        <h3 className="font-semibold">Why does my invoice total double when I add a lookup column?</h3>
        <p className="text-zinc-700 leading-relaxed mt-1">
          Because the lookup repeats a per-invoice value on every row of that invoice. In our
          2026-11-03 test, three invoices carried 2, 2 and 3 line items; after joining invoice_total
          onto each line row, summing the column returned 2,354.50 against a true 940.00, which is 2.5
          times too much. Sum the invoice-level table instead, or divide the joined total by the row
          count per invoice before trusting it.
        </p>
      </div>
      <div className="mt-6">
        <h3 className="font-semibold">What columns does an invoice line-item CSV need?</h3>
        <p className="text-zinc-700 leading-relaxed mt-1">
          At minimum: invoice number, invoice date, customer, line number, description, quantity, unit
          price, line amount, tax amount, and currency. Keep the invoice number on every line so the
          rows can be regrouped, and keep the invoice total out of the line table — it can be rebuilt
          with a group sum, and duplicating it invites double counting.
        </p>
      </div>
      <div className="mt-6">
        <h3 className="font-semibold">Do invoice amounts with thousands separators break a CSV?</h3>
        <p className="text-zinc-700 leading-relaxed mt-1">
          They must be quoted. RFC 4180 requires double quotes around any field containing a comma, so
          a value written as 1,200.50 has to appear as &quot;1,200.50&quot; in the file. Readers that
          split on commas without honouring quotes will treat one amount as two fields and shift the
          rest of the row. Writing 1200.50 with no separator avoids the problem entirely.
        </p>
      </div>
      <div className="mt-6">
        <h3 className="font-semibold">How do I check that my invoice CSV totals are right?</h3>
        <p className="text-zinc-700 leading-relaxed mt-1">
          Run three counts and compare them: number of distinct invoice numbers, number of line rows,
          and the sum of line amounts against the sum of invoice totals. If the two sums differ, one
          of the shapes is being double counted or a line is missing. Rounding also has to be decided
          up front — three lines of 33.335 round to 100.02 when each line is rounded, and to 100.00
          when only the total is, a 0.02 gap that grows with volume.
        </p>
      </div>

      <h2 className="text-2xl font-semibold mt-12 mb-4">Sources</h2>
      <ul className="space-y-2 text-zinc-700 text-sm">
        <li className="ml-5 list-disc">
          IETF, RFC 4180: Common Format and MIME Type for CSV Files — section 2 requires double quotes
          around any field containing a comma, a double quote or a line break, and states that each
          record should contain the same number of fields. Retrieved 2026-11-03.
        </li>
        <li className="ml-5 list-disc">
          Microsoft Support, Excel specifications and limits — a worksheet holds 1,048,576 rows and
          16,384 columns, which is the ceiling a single invoice export runs into. Retrieved 2026-11-03.
        </li>
        <li className="ml-5 list-disc">
          Local measurement, 2026-11-03, Python 3.13.5, fixtures and script at{" "}
          <code>seo_geo_ops/nc_measure_20261103/</code>: 3 invoices (320.00 / 145.50 / 474.50) and 7
          line items (2 / 2 / 3 per invoice); invoice totals 940.00, line amounts 940.00; totals
          joined onto line rows then summed = 2,354.50 (2.5048×); three 33.335 lines → 100.02 when
          each line is rounded, 100.00 when the total is.
        </li>
      </ul>

      <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">Check the Grain Before You Add It Up</h2>
        <p className="text-blue-100 mb-5">
          The analyzer shows the parsed row count, the column names and how full each column is — so a
          total sitting in a line-level table is visible before it reaches a report.
        </p>
        <Link href="/tools/csv-analyzer">
          <Button size="lg" variant="secondary" className="text-base px-8">
            Analyze Your Invoice CSV Free
          </Button>
        </Link>
      </div>
      <p>
          If you would rather skip the copy-paste, the <Link href="/tools/invoice-scanner">invoice scanner</Link> reads a
          digital PDF invoice in your browser and outputs exactly the layout described above — vendor, invoice number,
          both dates, subtotal, tax, total, and one row per line item — as a CSV you can open in a spreadsheet.
        </p>

        <RelatedPosts slug="invoice-csv-line-items" />
    </article>
  );
}
