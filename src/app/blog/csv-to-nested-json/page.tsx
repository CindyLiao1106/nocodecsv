import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV to Nested JSON: How to Group Flat Rows Into Objects",
  description:
    "A CSV is a flat grid, so nested JSON needs a grouping step: pick the parent key, group the rows, then pack the child fields. Working Python and pandas code, plus what flattening does on the way back.",
  keywords: [
    "csv to nested json",
    "convert csv to nested json",
    "csv to json nested",
    "csv to json with nested array",
    "nested json from csv",
    "group csv rows into json objects",
    "csv to hierarchical json",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-to-nested-json" },
  openGraph: {
    title: "CSV to Nested JSON: How to Group Flat Rows Into Objects",
    description:
      "Nesting is not a conversion setting, it is a decision about which column is the parent. Two working implementations and the round-trip trap.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-to-nested-json",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-02",
    modifiedTime: "2026-11-02",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV to Nested JSON",
    description:
      "Pick the parent column, group the rows, pack the children. Code for the standard library and pandas, with real output.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV to Nested JSON: How to Group Flat Rows Into Objects",
  description:
    "CSV records are a flat grid per RFC 4180, so nesting has to be decided during conversion. Grouping code in the standard library and pandas, verified output, and the flattening trap on the way back.",
  url: "https://nocodecsv.com/blog/csv-to-nested-json",
  datePublished: "2026-11-02",
  dateModified: "2026-11-02",
  inLanguage: "en",
  author: { "@type": "Organization", name: "NoCodeCSV Team" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png" },
  },
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-to-nested-json",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://nocodecsv.com/" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://nocodecsv.com/blog" },
    {
      "@type": "ListItem",
      position: 3,
      name: "CSV to Nested JSON",
      item: "https://nocodecsv.com/blog/csv-to-nested-json",
    },
  ],
};

export default function BlogPost() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can a CSV file be nested?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. RFC 4180 section 2 says each record sits on its own line and contains one or more fields separated by commas, and that each line should contain the same number of fields throughout the file. That is a rectangle: rows, fields, one level. There is no syntax in the format for a field that contains a set of named children. A cell can hold JSON text, but that is a string the reader has to parse, not structure the CSV carries.",
        },
      },
      {
        "@type": "Question",
        name: "How do I convert a CSV to nested JSON?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Choose the column that identifies a parent record, group all rows sharing that value, then build one object per group: the shared columns go in the parent object, the columns that differ row by row become an array of child objects. In Python this is a sort followed by itertools.groupby, or df.groupby in pandas. If your target nesting is only one level deep, naming the columns customer.name and customer.email and then nesting on the dot is enough.",
        },
      },
      {
        "@type": "Question",
        name: "Which column should become the parent object?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The one whose value repeats across rows while the other columns change. In an order export, order_id identifies the order, and the item columns differ per row, so order_id is the parent and the item rows become the array. If no column repeats, the file has no parent-child relationship in it and one object per row is the correct output, which is what a plain CSV to JSON conversion already gives you.",
        },
      },
      {
        "@type": "Question",
        name: "Why does my nested data show up as [object Object] in a CSV?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "That message comes from the other direction, JSON into CSV. A CSV cell holds text, so a converter that writes an object into a cell falls back to the language default: JavaScript writes [object Object], Python writes the dict repr. The fix is to flatten before writing, which is what pandas.json_normalize does with a separator such as a dot, then write the resulting columns. Nothing recovers the nesting automatically when the file is read back.",
        },
      },
      {
        "@type": "Question",
        name: "Does row order matter when grouping?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, if you use itertools.groupby. The Python documentation states that the iterable generally needs to be sorted on the same key function, and unsorted input produces a new group each time the key reappears: two rows with order_id 1001 either side of 1002 give two separate groups instead of one. Sort by the parent key first, or use a dict keyed by the parent value, which does not care about order. pandas groupby does not require sorted input.",
        },
      },
      {
        "@type": "Question",
        name: "How do I keep numbers as numbers in the JSON?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "CSV has no types, so a reader gives you strings and you convert them explicitly, for example int(qty) or float(price). Doing it explicitly is safer than guessing, because an identifier like 007 is text that looks numeric and a value like 1,234 is text that looks broken. If a column is an identifier, leave it as a string even when every value is digits.",
        },
      },
      {
        "@type": "Question",
        name: "Can I get nested JSON without writing code?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A browser converter can reshape one row into one object, which covers the case where each row is already a complete record. It cannot decide on your behalf which repeated column is the parent, and guessing wrong is worse than not guessing: it produces keys nobody asked for. When there is a real parent-child relationship in the file, the grouping is a data decision and belongs in code or in a tool that lets you name the key.",
        },
      },
    ],
  };

  const faqVisible = faqJsonLd.mainEntity.map((item) => ({
    q: item.name,
    a: item.acceptedAnswer.text,
  }));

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
        <p className="text-blue-600 font-medium">🔁 Format Conversion · 8 min read</p>

        <h1>How Do I Convert a CSV to Nested JSON?</h1>

        <p>
          A CSV holds one flat record per line with no nesting in the format, so nested JSON is
          produced by grouping, not by a conversion switch: you choose which column identifies the
          parent, then pack the repeating columns under it as an array.
        </p>

        <p>
          Every attempt that skips that decision ends the same way. There is no converter setting
          for &quot;make this nested&quot;, because the file does not say what the parent is. The
          order export below has four rows, two of which belong to the same order, and only a human
          reading the header can tell that <code>order_id</code> is the thing being described and the
          item columns are the things being listed.
        </p>

        <h2>Quick answer</h2>

        <p>
          Group the rows by the column that repeats, build one object per group, put the shared
          columns in the parent and the row-level columns in a child array. In Python that is a sort
          plus <code>itertools.groupby</code> or <code>df.groupby</code>; the whole job is about
          fifteen lines. If the nesting you need is only one level deep, columns named{" "}
          <code>customer.name</code> and <code>customer.email</code> give you the path without any
          grouping at all.
        </p>

        <h2>Why the file format forbids nesting</h2>

        <p>
          RFC 4180, section 2 describes the format in five lines: each record is on its own line,
          records are delimited by a line break, a record contains one or more fields separated by
          commas, and each line should contain the same number of fields throughout the file. Fields
          containing commas, double quotes or line breaks have to be enclosed in double quotes, and
          a quote inside a quoted field is escaped by doubling it.
        </p>

        <p>
          Nothing in that description can hold a name. A field is text between delimiters; it does
          not have members. The nesting on the other side is real: RFC 8259 describes an object as an
          unordered collection of name/value pairs and an array as an ordered sequence of values, and
          a value in either can itself be an object or an array. So the structure you want exists in
          the JSON data model and has no counterpart in the CSV one. The conversion has to add it.
        </p>

        <h2>Three different things people mean by &quot;nested&quot;</h2>

        <p>
          The phrase covers at least three target shapes, and they need different work. Pick yours
          before writing code, because the last two are the ones that go wrong.
        </p>

        <table>
          <thead>
            <tr>
              <th>Target shape</th>
              <th>What changes</th>
              <th>Work required</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>A sub-object inside the record</td>
              <td>
                <code>{"{"}&quot;customer&quot;: {"{"}&quot;name&quot;: ...{"}"}{"}"}</code>
              </td>
              <td>split the column names on a prefix, then nest one level</td>
            </tr>
            <tr>
              <td>A parent with a child array</td>
              <td>
                <code>{"{"}&quot;order_id&quot;: 1001, &quot;items&quot;: [...]{"}"}</code>
              </td>
              <td>group rows by the parent key, then collect the children</td>
            </tr>
            <tr>
              <td>A wrapper around the whole file</td>
              <td>
                <code>{"{"}&quot;meta&quot;: ..., &quot;rows&quot;: [...]{"}"}</code>
              </td>
              <td>a header object plus the flat array, no grouping</td>
            </tr>
          </tbody>
        </table>

        <p>
          The middle one is where most &quot;nested&quot; requests land, and it is the only one that
          can lose rows. A group of three becomes one object, so the output has fewer top-level
          entries than the input had lines, and anything that counted rows will now count orders.
        </p>

        <h2>The file we will convert</h2>

        <p>
          Four rows, two orders, one repeated customer per order. This is the smallest file that
          actually needs grouping.
        </p>

        <pre><code>{`order_id,customer_name,customer_email,item_sku,qty
1001,Ann Lee,ann@example.com,SKU-1,2
1001,Ann Lee,ann@example.com,SKU-2,1
1002,Bo Chen,bo@example.com,SKU-3,5
`}</code></pre>

        <h2>Grouping in the standard library</h2>

        <p>
          Open the file with <code>newline=&quot;&quot;</code> so the csv module handles the line
          breaks itself, sort by the parent key, then let <code>groupby</code> hand you one group at
          a time. The output below is the real output of this script on the file above, not a
          sketch.
        </p>

        <pre><code>{`import csv, json
from itertools import groupby

with open("orders.csv", newline="") as f:
    rows = list(csv.DictReader(f))
rows.sort(key=lambda r: r["order_id"])

out = []
for order_id, group in groupby(rows, key=lambda r: r["order_id"]):
    group = list(group)
    first = group[0]
    out.append({
        "order_id": int(order_id),
        "customer": {"name": first["customer_name"], "email": first["customer_email"]},
        "items": [{"sku": r["item_sku"], "qty": int(r["qty"])} for r in group],
    })
print(json.dumps(out, indent=2))
`}</code></pre>

        <pre><code>{`[
  {
    "order_id": 1001,
    "customer": {
      "name": "Ann Lee",
      "email": "ann@example.com"
    },
    "items": [
      { "sku": "SKU-1", "qty": 2 },
      { "sku": "SKU-2", "qty": 1 }
    ]
  },
  {
    "order_id": 1002,
    "customer": { "name": "Bo Chen", "email": "bo@example.com" },
    "items": [
      { "sku": "SKU-3", "qty": 5 }
    ]
  }
]
`}</code></pre>

        <p>
          Two details in that code are load-bearing. The sort is not optional: the Python docs say
          the iterable given to <code>groupby</code> generally needs to be sorted on the same key
          function, and without it a key that appears, disappears and reappears yields two groups.
          The <code>int()</code> calls are also deliberate, because <code>DictReader</code> hands you
          strings and JSON would otherwise carry <code>&quot;qty&quot;: &quot;2&quot;</code>.
        </p>

        <h2>The same grouping in pandas</h2>

        <p>
          pandas does not need the sort, and the group key arrives as a separate variable rather than
          as an attribute of the frame. Measured on pandas 2.3.3.
        </p>

        <pre><code>{`import json
import pandas as pd

df = pd.read_csv("orders.csv")

def pack(order_id, g):
    return {
        "order_id": int(order_id),
        "customer": {"name": g.customer_name.iloc[0], "email": g.customer_email.iloc[0]},
        "items": g[["item_sku", "qty"]].rename(columns={"item_sku": "sku"}).to_dict("records"),
    }

nested = [pack(oid, g) for oid, g in df.groupby("order_id")]
print(json.dumps(nested, indent=2))
`}</code></pre>

        <p>
          <code>to_dict(&quot;records&quot;)</code> is the useful piece: it returns one dict per row,
          which is exactly the child array you want, with column names already acting as keys. The{" "}
          <code>.iloc[0]</code> is how the shared columns are lifted out, since every row of a group
          repeats them.
        </p>

        <h2>Going back: what flattening does to that document</h2>

        <p>
          Nested JSON that has to become a spreadsheet again goes through flattening, and
          <code>pandas.json_normalize</code> is the usual tool. Its output on the JSON above, with{" "}
          <code>record_path=&quot;items&quot;</code> and the parent columns passed as{" "}
          <code>meta</code>, is a normal table:
        </p>

        <pre><code>{`     sku  qty order_id customer.name
0  SKU-1    2     1001       Ann Lee
1  SKU-2    1     1001       Ann Lee
2  SKU-3    5     1002       Bo Chen
`}</code></pre>

        <p>
          Without <code>record_path</code> the same document flattens differently: the nested object
          becomes a dot-notation column, but the array stays one object in one cell, printed as a
          Python list. That is the same trap as{" "}
          <Link href="/blog/quotes-in-csv-files">quoting in CSV files</Link> in a different costume:
          the cell holds text that looks like structure and is not. Any round trip through CSV
          therefore needs the nesting to be rebuilt from a rule, not read back off the file.
        </p>

        <h2>Doing the simple version in the browser</h2>

        <p>
          When each row really is one record, and the only nesting you need is a level of grouping on
          a prefix, our{" "}
          <Link href="/tools/json-csv-converter">JSON / CSV converter</Link> covers the mechanical
          part: it turns each CSV row into one JSON object, recovers numbers and booleans from the
          text, and on the JSON to CSV side flattens nested keys into dot-notation columns. It does
          not decide that <code>order_id</code> is your parent, and it should not: a tool that picks
          a parent by guessing produces keys nobody asked for, which is worse than a flat array you
          can see is wrong.
        </p>

        <p>
          For the flat cases, the honest shortcut is column naming. A header of{" "}
          <code>customer.name, customer.email</code> converts to JSON with those exact keys, and
          those keys are the path you would have to build by hand anyway. If you need the real
          parent-child shape, group in code, and use{" "}
          <Link href="/tools/csv-analyzer">the CSV analyzer</Link> first to confirm that the column
          you plan to group on is actually unique per parent, rather than mostly unique.
        </p>

        <p>
          Related reading: <Link href="/blog/csv-to-json-free-online">CSV to JSON</Link> for the flat
          case, <Link href="/blog/json-to-csv-converter-online">JSON to CSV</Link> for the reverse
          direction, and <Link href="/blog/csv-vs-json">CSV vs JSON</Link> for which format suits
          which job.
        </p>

        <h2>Frequently asked questions</h2>

        {faqVisible.map((item, i) => (
          <div key={i}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Check the Columns Before You Group</h2>
          <p className="text-blue-100 mb-5">
            Paste the first rows and confirm which column repeats per record before you collapse
            rows into objects.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/tools/csv-analyzer">
              <Button size="lg" variant="secondary" className="text-base px-8">
                Open the CSV Analyzer
              </Button>
            </Link>
            <Link href="/tools/json-csv-converter">
              <Button size="lg" variant="secondary" className="text-base px-8">
                Convert CSV and JSON
              </Button>
            </Link>
          </div>
        </div>

        <p className="text-sm text-slate-500">
          The record, field, quoting and field-count wording is from RFC 4180, section 2; the object
          and array definitions are from RFC 8259, section 1 and section 4. The grouping requirement
          for <code>itertools.groupby</code> is stated in the Python standard library documentation
          for itertools, and the flattening parameters (<code>record_path</code>, <code>meta</code>)
          come from the pandas <code>json_normalize</code> documentation. Both code listings were run
          on 2026-11-02 with Python 3.13.5 and pandas 2.3.3 on the four-row file shown above; the
          JSON and table output in this article is copied from those runs.
        </p>

        <RelatedPosts slug="csv-to-nested-json" />
      </article>
    </>
  );
}
