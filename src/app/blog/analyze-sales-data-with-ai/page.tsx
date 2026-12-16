import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "Analyze Sales Data With AI: The Six Questions Worth Asking First",
  description:
    "Most sales CSVs are one export away from answering six questions: revenue by month, best product by margin, repeat customers, refund rate, average order value, and seasonality. What to prepare, what to ask, and how to check the answer.",
  keywords: [
    "analyze sales data with ai",
    "ai sales data analysis",
    "sales csv analysis",
    "analyze sales csv",
    "small business sales analysis",
    "sales data questions",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/analyze-sales-data-with-ai" },
  openGraph: {
    title: "Analyze Sales Data With AI: The Six Questions Worth Asking First | NoCodeCSV",
    description:
      "Revenue by month, best product by margin, repeat customers, refunds, order value, seasonality — what to prepare and how to check the answer.",
    type: "article",
    url: "https://nocodecsv.com/blog/analyze-sales-data-with-ai",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-15",
    modifiedTime: "2026-11-15",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Analyze sales data with AI: six questions worth asking first",
    description: "What your export needs, what to ask, and how to check the number it gives you.",
  },
};

const URL_ = "https://nocodecsv.com/blog/analyze-sales-data-with-ai";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Analyze Sales Data With AI: The Six Questions Worth Asking First",
  description:
    "A practical order of operations for analysing sales data with AI: the columns you need, six questions that produce decisions, and how to verify each answer.",
  url: URL_,
  datePublished: "2026-11-15",
  dateModified: "2026-11-15",
  inLanguage: "en",
  author: { "@type": "Organization", name: "NoCodeCSV Team" },
  publisher: {
    "@type": "Organization",
    name: "NoCodeCSV",
    logo: { "@type": "ImageObject", url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630 },
  },
  mainEntityOfPage: URL_,
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://nocodecsv.com/" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://nocodecsv.com/blog" },
    { "@type": "ListItem", position: 3, name: "Analyze sales data with AI", item: URL_ },
  ],
};

const faqs = [
  {
    q: "What columns does a sales CSV need before AI can analyse it?",
    a: "Six are enough for most questions: order id, order date, product (or SKU), quantity, unit price, and country or channel. Refunds and customer identifiers are optional but unlock two of the most useful answers — refund rate and repeat purchase.",
  },
  {
    q: "Can AI analyse sales data without Excel or SQL?",
    a: "Yes, for question-shaped analysis. You ask in plain English and get a number with a short explanation. What it cannot do is replace the spreadsheet for formatting, and it cannot decide which question matters — that part is still your job.",
  },
  {
    q: "How do I know the AI's sales numbers are right?",
    a: "Ask for the derivation, then check one figure independently: filter the same month in your spreadsheet and compare the total. If the two agree, the rest of the answer is usually sound. If they disagree, the usual cause is a text-formatted price column, not a model error.",
  },
  {
    q: "Is it safe to upload sales data that contains customer names?",
    a: "Upload the columns the question needs and drop the rest. Most sales questions are answerable from order id, date, product and amount — customer names, emails and addresses add risk without adding insight.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-12 prose prose-zinc prose-lg">
        <p className="text-blue-600 font-medium">🤖 AI &amp; Analysis · 7 min read</p>
        <h1>Analyze Sales Data With AI: The Six Questions Worth Asking First</h1>

        <p>
          <strong>
            Analysing sales data with AI is not a reporting feature. It is a way to answer one question at a time,
            in plain English, without building a pivot table first.
          </strong>{" "}
          That is the whole difference: a dashboard shows you everything and leaves you to find the story; a
          question gets you one number you can act on this week.
        </p>
        <p>
          If you run a small business, you almost certainly already have the export — an orders CSV from your
          shop, a till system, or a spreadsheet someone maintains by hand. What is usually missing is not data.
          It is the order of the questions.
        </p>

        <h2>What the file needs (six columns)</h2>
        <p>
          Most of the questions below can be answered from six columns. If your export has more, that is fine —
          the extras only matter when a specific question needs them.
        </p>
        <div className="not-prose overflow-x-auto my-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 text-left">
                <th className="py-2 pr-4 font-semibold">Column</th>
                <th className="py-2 pr-4 font-semibold">Why it matters</th>
                <th className="py-2 font-semibold">What breaks without it</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">order id</td>
                <td className="py-2 pr-4">Counts orders instead of rows</td>
                <td className="py-2">Multi-line orders inflate every total</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">order date</td>
                <td className="py-2 pr-4">Everything time-based</td>
                <td className="py-2">No trend, no seasonality, no comparison</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">product / SKU</td>
                <td className="py-2 pr-4">Rankings and mix</td>
                <td className="py-2">You only get a company-wide total</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">quantity</td>
                <td className="py-2 pr-4">Volume vs value split</td>
                <td className="py-2">Can&rsquo;t tell discounting from growth</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">unit price</td>
                <td className="py-2 pr-4">Revenue and average order value</td>
                <td className="py-2">A revenue column alone hides price changes</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">country / channel</td>
                <td className="py-2 pr-4">Where the money actually comes from</td>
                <td className="py-2">Every market looks the same</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Two optional columns pay for themselves: a <strong>cost</strong> column turns revenue ranking into
          margin ranking (the difference is usually a surprise), and a <strong>customer id</strong> makes repeat
          purchase measurable. Refund amounts, if you have them, answer the most expensive question of all.
        </p>

        <h2>Question 1 — Revenue by month, with the order count beside it</h2>
        <p>
          Ask for revenue by month <em>and</em> the number of orders in each month. Revenue alone cannot tell you
          whether growth came from more customers or bigger baskets, and those two facts lead to opposite
          decisions.
        </p>
        <p>
          <strong>Check:</strong> pick one month, filter it in your spreadsheet, compare the total. If the two
          disagree, look at the price column format before blaming the model — a price stored as text
          (&ldquo;$1,240.00&rdquo;) is the most common cause of a wrong sum.
        </p>

        <h2>Question 2 — Best product by margin, not by revenue</h2>
        <p>
          The top-selling product is rarely the most profitable one, and the ranking by margin often reorders the
          list completely. If you have no cost column, ask for revenue ranking and treat the result as a
          hypothesis rather than an answer.
        </p>

        <h2>Question 3 — Average order value, and how it moved</h2>
        <p>
          AOV is revenue divided by distinct orders. It is the fastest read on whether discounting is working:
          if AOV falls while order count rises, you are buying volume with margin.
        </p>

        <h2>Question 4 — Repeat vs first-time customers</h2>
        <p>
          With a customer id column, ask how much of the revenue came from customers who had bought before.
          Businesses with weak repeat rates usually discover that acquisition is being used to plug a retention
          hole — which is a marketing decision, not a data one.
        </p>

        <h2>Question 5 — Refund and return rate by product</h2>
        <p>
          If refunds are in the file, this is the highest-value question in the list. A product that sells well
          and returns often can be unprofitable after shipping both ways, and the aggregate revenue number
          hides it completely.
        </p>

        <h2>Question 6 — Seasonality, stated as months not adjectives</h2>
        <p>
          Ask for the three strongest and three weakest months with their revenue, and the same month a year
          earlier if the history allows. It turns &ldquo;December is busy&rdquo; into a number you can plan
          stock and staffing against.
        </p>

        <h2>How to ask so the answer is usable</h2>
        <p>
          The phrasing that works is specific about the column, the period and the unit. Compare these two
          requests on the same file:
        </p>
        <div className="not-prose my-6 rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-sm">
          <p className="mb-3 text-zinc-500">Weak — produces a description</p>
          <p className="mb-4 text-zinc-800">“How are my sales doing?”</p>
          <p className="mb-3 text-zinc-500">Strong — produces a number and a decision</p>
          <p className="text-zinc-800">
            “Using the order date and line total columns, give me revenue and order count for each month of 2026.
            Then tell me which product had the highest revenue and which had the highest revenue per order.”
          </p>
        </div>
        <p>
          Naming the columns removes the guesswork about which field means what, and asking for two metrics
          together makes the answer self-checking.
        </p>

        <h2>When not to use AI for this</h2>
        <ul>
          <li>
            <strong>The file is enormous.</strong> Hundreds of thousands of rows are better handled by a script or
            a database; a browser tool will be slow and may sample instead of compute.
          </li>
          <li>
            <strong>The numbers are regulated.</strong> Anything that feeds a tax filing or an audit should be
            reproducible by a formula you can show someone else.
          </li>
          <li>
            <strong>You need a recurring report.</strong> One-off questions suit AI; a monthly report that must
            look identical each time suits a fixed template.
          </li>
        </ul>

        <h2>Then look at it</h2>
        <p>
          Once the numbers are right, charts are the fast way to spot the shape — which month bends, which product
          carries the mix. For that step, see{" "}
          <Link href="/blog/visualize-sales-data-csv">visualising sales data from a CSV</Link>. And if the export
          itself is the problem (limits, encoding, truncation), start with{" "}
          <Link href="/blog/open-csv-file-too-big-for-excel">opening a CSV that is too big for Excel</Link>.
        </p>

        <h2>Frequently Asked Questions</h2>
        {faqs.map((f, i) => (
          <div key={i}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Ask Your Sales CSV a Question</h2>
          <p className="text-blue-100 mb-5">
            Upload the export and ask for revenue by month, best product, or average order value — in plain
            English, with the row counts visible so you can sanity-check the answer.
          </p>
          <Link href="/tools/csv-analyzer">
            <Button size="lg" variant="secondary" className="text-base px-8">
              Analyze Your CSV Free
            </Button>
          </Link>
        </div>

        <RelatedPosts slug="analyze-sales-data-with-ai" />
      </article>
    </>
  );
}
