import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "Supplier Price List Comparison in CSV: The Unit Trap",
  description:
    "Two supplier price lists rarely share column names, item spellings or units. Measured on a five-item list: a naive merge matched 2 rows, normalising matched 3, and comparing a per-sheet price against a per-m2 price faked a 181.6% gap when the real answer was 6.1% the other way. Here is the four-step comparison that survives an audit.",
  keywords: [
    "supplier price list comparison",
    "compare supplier quotes csv",
    "supplier price list csv",
    "how to compare supplier prices",
    "price list excel compare",
    "unit price per m2 vs per sheet",
    "procurement price comparison template",
    "vendor price comparison csv",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/supplier-price-list-comparison" },
  openGraph: {
    title: "Supplier Price List Comparison: The Unit Trap | NoCodeCSV",
    description:
      "One list prices per m2, the other per sheet. Compared as they are, supplier B looks 181.6% more expensive. Converted to the same unit, B is 6.1% cheaper — and one item is missing, which is a question rather than a win.",
    type: "article",
    url: "https://nocodecsv.com/blog/supplier-price-list-comparison",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-02",
    modifiedTime: "2026-11-02",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "181.6% vs 6.1%: the same two price lists",
    description:
      "Measured: compare a per-sheet price with a per-m2 price and the gap is 181.6% in the wrong direction. Convert the unit first and the real difference is 6.1% the other way.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Supplier Price List Comparison in CSV: The Unit Trap",
  description:
    "Supplier price lists differ in three ways that break naive comparison: column names, item spellings and units. Measured on 2026-11-02 with pandas 2.3.3, a five-item list against a four-item list matched only 2 rows on exact string equality, 3 rows after strip/lower/whitespace normalisation, and one pair stayed unmatched because of a hyphen. Comparing a price per sheet with a price per m2 produced a 181.6% gap, while converting sheet to m2 at 3 m2 per sheet reversed it to a 6.1% saving.",
  url: "https://nocodecsv.com/blog/supplier-price-list-comparison",
  datePublished: "2026-11-02",
  dateModified: "2026-11-02",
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
    "@id": "https://nocodecsv.com/blog/supplier-price-list-comparison",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why do my two supplier price lists not line up?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because they were written for different readers. One calls the column Item, the other Description; one writes Aluminium ceiling panel 600x600, the other lower case with different spacing, or Clip-in instead of Clip in. In our test a merge on the exact strings matched 2 of 5 rows; after stripping spaces, collapsing double spaces and lowercasing, it matched 3. The remaining failure was a hyphen, which no amount of normalisation fixes automatically.",
      },
    },
    {
      "@type": "Question",
      name: "How do I compare a price per sheet with a price per square metre?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Convert both to one unit before comparing anything. If a sheet covers 3 square metres, a price of 27.60 per sheet is 9.20 per square metre. Skipping that step compares 27.60 against 9.80 and reports the second supplier as 181.6% more expensive; after conversion the same pair is 6.1% cheaper. The direction of the answer flips, so unit handling is not a detail.",
      },
    },
    {
      "@type": "Question",
      name: "An item is on one list but not the other. Is the missing one cheaper?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No — it is an unanswered question. A blank means the supplier did not quote it, which can mean they cannot make it, did not notice it, or need a drawing before pricing it. Treat every unmatched row as a follow-up item with an owner and a date, not as a zero. In our five-item test two items existed only in list A and one only in list B, so a third of the comparison was really a question list.",
      },
    },
    {
      "@type": "Question",
      name: "Is the lower unit price always the better supplier?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No, because a price list is not a landed cost. It says nothing about freight, minimum order quantity, packing (how many sheets per pallet), tolerance and surface finish, payment terms, or lead time. Two suppliers can differ by 6% on unit price and by 40% on landed cost once packing density and payment terms are applied. Compare unit price first, then model the landed cost with the same quantities for both.",
      },
    },
    {
      "@type": "Question",
      name: "What columns should a comparison sheet keep?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Keep the item key exactly as it appears in each source, the raw price and unit from each source, the normalised unit price, the gap as a percentage, and the source file name and date. The last two are what make the sheet auditable: without them nobody can tell whether a 6% gap came from a real discount or from comparing last quarter's list with this quarter's.",
      },
    },
    {
      "@type": "Question",
      name: "Can I do this comparison without code?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, in a spreadsheet or a browser tool, with one rule: never compare two numbers until their units match, and keep a column showing the unit you converted from. A browser analyser is useful for the first step because it shows the parsed row count and column names of each file, which is where mismatched headers and swallowed header rows surface before any arithmetic happens.",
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
      name: "Supplier Price List Comparison",
      item: "https://nocodecsv.com/blog/supplier-price-list-comparison",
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
        <p className="text-blue-600 font-medium">📊 Procurement Data · 9 min read</p>
        <h1>Supplier Price List Comparison in CSV: The Unit Trap</h1>
        <p>
          <strong>
            Two supplier price lists never arrive in the same shape: the columns are named
            differently, the items are spelled differently, and the prices are quoted per different
            unit. Any comparison has to normalise three things — the item key, the unit, and the
            currency — before it compares a single number. Skip the unit step and the answer can
            reverse direction.
          </strong>{" "}
          On our five-item test it did exactly that: comparing a price per sheet against a price per
          square metre showed one supplier 181.6% more expensive, while the converted figures made the
          same supplier 6.1% cheaper.
        </p>

        <h2>Why the two lists never line up</h2>
        <p>
          RFC 4180 defines the shape of a CSV record but says nothing about what a column means — no
          required column names, no types, no unit. Everything that would make two files comparable
          lives outside the format, in conventions each supplier invents for itself. Three differences
          account for nearly all of the breakage:
        </p>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 text-left">
                <th className="py-2 pr-4 font-semibold">Difference</th>
                <th className="py-2 pr-4 font-semibold">List A</th>
                <th className="py-2 font-semibold">List B</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Column name</td>
                <td className="py-2 pr-4"><code>Item</code>, <code>Unit price (USD/m2)</code></td>
                <td className="py-2"><code>Description</code>, <code>Price (USD/sheet)</code></td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Item spelling</td>
                <td className="py-2 pr-4"><code>Aluminium ceiling panel 600x600</code></td>
                <td className="py-2"><code>aluminium ceiling panel 600x600</code></td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Unit</td>
                <td className="py-2 pr-4">per square metre</td>
                <td className="py-2">per sheet, or per m2, in the same column</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          None of that is an error by either supplier. It is what happens when two people describe the
          same product to two different customers.
        </p>

        <h2>What we measured</h2>
        <p>
          We wrote two lists: supplier A with five items priced in USD per m2, supplier B with four of
          the same items priced per sheet or per m2, spelled in lower case with a hyphen variation.
          Read and merged with pandas 2.3.3 on Python 3.13.5, 2026-11-02. Fixtures and script live in{" "}
          <code>seo_geo_ops/nc_measure_20261102/</code>.
        </p>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 text-left">
                <th className="py-2 pr-4 font-semibold">Merge strategy</th>
                <th className="py-2 pr-4 font-semibold">Rows matched</th>
                <th className="py-2 font-semibold">What was left over</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Exact string equality</td>
                <td className="py-2 pr-4">2 of 5</td>
                <td className="py-2">Case and spacing differences killed the rest</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Trim + lowercase + collapse spaces</td>
                <td className="py-2 pr-4">3 of 5</td>
                <td className="py-2">
                  2 items only in A, 1 only in B — and one pair still unmatched:{" "}
                  <code>clip-in ceiling tile</code> vs <code>clip in ceiling tile</code>
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Unit comparison, unconverted</td>
                <td className="py-2 pr-4">—</td>
                <td className="py-2">
                  <strong>181.6%</strong> gap in the wrong direction
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The unit row is the one worth staring at. Supplier B quotes 27.60 per sheet; supplier A
          quotes 9.80 per square metre. Subtracting those two numbers is meaningless, yet it is the
          first thing any spreadsheet does when the columns are placed side by side — and it reported B
          as 181.6% more expensive. Divide by 3 m² per sheet and B becomes 9.20 per m², which is 6.1%
          cheaper than A.
        </p>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 text-left">
                <th className="py-2 pr-4 font-semibold">Item</th>
                <th className="py-2 pr-4 font-semibold">A (USD/m2)</th>
                <th className="py-2 pr-4 font-semibold">B raw</th>
                <th className="py-2 pr-4 font-semibold">B (USD/m2)</th>
                <th className="py-2 font-semibold">Gap</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Aluminium ceiling panel 600x600</td>
                <td className="py-2 pr-4">9.80</td>
                <td className="py-2 pr-4">27.60 / sheet</td>
                <td className="py-2 pr-4">9.20</td>
                <td className="py-2">−6.1%</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Aluminium baffle 50x100</td>
                <td className="py-2 pr-4">14.50</td>
                <td className="py-2 pr-4">15.10 / m2</td>
                <td className="py-2 pr-4">15.10</td>
                <td className="py-2">+4.1%</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Aluminium soffit panel</td>
                <td className="py-2 pr-4">11.30</td>
                <td className="py-2 pr-4">12.05 / m2</td>
                <td className="py-2 pr-4">12.05</td>
                <td className="py-2">+6.6%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Three comparable items, and the winner depends on the line: B is cheaper on the 600x600
          panel and more expensive on the other two. That is the normal shape of a real comparison, and
          it is invisible until the units match.
        </p>

        <h2>Step 1: normalise the item key, then accept its limits</h2>
        <p>
          Trimming, lowercasing and collapsing internal spaces is the cheap 80%:
        </p>
        <pre className="not-prose my-6 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs leading-relaxed text-zinc-100">{`key = col.str.strip().str.lower().str.replace(r"\\s+", " ", regex=True)`}</pre>
        <p>
          It is not enough, and pretending otherwise is how comparisons quietly under-report. Our{" "}
          <code>clip-in</code> versus <code>clip in</code> pair survived normalisation because a hyphen
          is a real character. Fixing that means a mapping table you maintain by hand — a deliberate
          list of &quot;these two strings are the same product&quot;. That table is the actual
          procurement knowledge; keep it in the repo next to the script so the next comparison inherits
          it.
        </p>
        <p>
          Do not try to solve this with fuzzy matching on the first pass. A 90% string similarity
          threshold will happily merge <em>600x600</em> with <em>600x1200</em>, and a wrong merge is
          worse than an unmatched row because it looks like a finding.
        </p>

        <h2>Step 2: convert to one unit before comparing</h2>
        <p>
          Pick one unit per product family and convert everything into it. Common conversions in
          building materials: sheet → m² via the sheet area, box → m² via the pack coverage, pallet →
          m² via the packing density, linear metre → m² via the panel width. Write the conversion
          factor in its own column so a reviewer can see where a number came from.
        </p>
        <pre className="not-prose my-6 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-xs leading-relaxed text-zinc-100">{`SHEET_M2 = 3.0
b["usd_per_m2"] = np.where(b["Unit"] == "sheet", b["price"] / SHEET_M2, b["price"])`}</pre>
        <p>
          Two rules that prevent most mistakes here: never mix units inside one column (list B did
          exactly that, with a <code>Unit</code> column carrying both <code>sheet</code> and{" "}
          <code>m2</code>), and never derive the factor from a single sample. One sheet being 3 m² does
          not mean every product from that supplier is 3 m².
        </p>

        <h2>Step 3: unmatched rows are questions, not zeroes</h2>
        <p>
          In our test two items existed only in A and one only in B. A spreadsheet that sorts by
          &quot;cheapest&quot; will silently drop them, and the buyer reads that as &quot;supplier B
          could not beat us on those lines&quot;. What actually happened is that B never quoted them.
          Those are three follow-up actions with a date, not three data points.
        </p>
        <p>
          Keep the merge indicator — pandas returns it with{" "}
          <code>how=&quot;outer&quot;, indicator=True</code> — and print the three counts before any
          price sorting: both, only A, only B. If &quot;only A&quot; is large, the comparison is not
          finished, it is a draft.
        </p>

        <h2>Step 4: keep the sheet auditable</h2>
        <p>
          A comparison that cannot be re-checked in six months is worth very little. These columns are
          the minimum:
        </p>
        <ul>
          <li>item key as it appears in each source (verbatim, not normalised)</li>
          <li>raw price and raw unit from each supplier</li>
          <li>converted unit price, plus the factor used</li>
          <li>gap as a percentage, computed on converted values only</li>
          <li>source file name and the date the list was issued</li>
        </ul>
        <p>
          The last one decides whether a 6% gap is a real discount or a comparison between last
          quarter&apos;s list and this quarter&apos;s. Two price lists without dates are two rumours.
        </p>

        <h2>What a price list cannot tell you</h2>
        <p>
          Unit price is one line of a landed cost. A price list says nothing about freight and
          container loading, minimum order quantity, packing density per pallet, tolerance and surface
          finish, payment terms, or lead time — and those move the total further than a 6% unit
          difference usually does. Model the landed cost with identical quantities for both suppliers
          before deciding, and treat the unit-price comparison as the screen that decides who gets the
          detailed request.
        </p>
        <p>
          Two mechanical checks before you even get that far: leading zeros and long numeric codes in
          product references must stay text (<Link href="/blog/keep-leading-zeros-in-csv">keeping
          leading zeros</Link> covers the fix), and the quantity column must be numeric rather than
          text with thousands separators — a quantity that silently stayed a string will not sum. If
          the numbers arrive from a PDF,{" "}
          <Link href="/blog/extract-data-from-pdf-to-csv-ai">extracting the table into CSV first</Link>{" "}
          is more reliable than retyping it.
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
            RFC 4180, <em>Common Format and MIME Type for CSV Files</em>, section 2: records consist of
            fields separated by commas, and fields containing commas must be quoted. The format defines
            no column names, types or units — which is why two valid CSVs can be incomparable without
            either being wrong. Retrieved 2026-11-02.
          </li>
          <li>
            pandas 2.3.3 documentation, <em>pandas.merge</em>: <code>how=&quot;outer&quot;</code> keeps
            unmatched keys from both sides and <code>indicator=True</code> adds a{" "}
            <code>_merge</code> column with the values <code>left_only</code>,{" "}
            <code>right_only</code> and <code>both</code>; <code>on</code> requires identically named
            keys, while <code>left_on</code>/<code>right_on</code> match differently named columns.
            Retrieved 2026-11-02.
          </li>
          <li>
            Local measurement, 2026-11-02, Python 3.13.5 / pandas 2.3.3, fixtures and script at{" "}
            <code>seo_geo_ops/nc_measure_20261102/</code>: list A 5 items priced USD/m2, list B 4 items
            priced per sheet or per m2; exact-string merge matched 2 rows; strip+lower+whitespace
            normalisation matched 3, leaving 2 only-in-A and 1 only-in-B and one pair unmatched on a
            hyphen; comparing 27.60/sheet against 9.80/m2 gave +181.6%, and converting at 3 m2 per
            sheet gave 9.20/m2, i.e. −6.1%.
          </li>
        </ul>

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Check Both Files Before You Compare Them</h2>
          <p className="text-blue-100 mb-5">
            The analyzer shows the parsed rows, the detected delimiter and the column types for each
            list — so a swallowed header or a quantity column that stayed text is caught before any
            number gets subtracted from another number.
          </p>
          <Link href="/tools/csv-analyzer">
            <Button size="lg" variant="secondary" className="text-base px-8">
              Analyze Both Lists Free
            </Button>
          </Link>
        </div>
        <RelatedPosts slug="supplier-price-list-comparison" />
      </article>
    </>
  );
}
