import type { Metadata } from "next";
import Link from "next/link";

const URL_PATH = "/blog/pangram-ai-detector-review";
const TITLE = "Pangram AI Detector: Price, Accuracy and False Positives (2026)";
const DESC =
  "What Pangram costs, what two independent studies found (97.5% detection, 0% false positives on ESL essays), and where it is the wrong tool.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "pangram ai detector",
    "pangram ai detector review",
    "pangram ai detector accuracy",
    "pangram ai detector cost",
    "pangram ai detector false positive rate",
    "pangram ai detector vs turnitin",
  ],
  alternates: { canonical: `https://nocodecsv.com${URL_PATH}` },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: `${TITLE} | NoCodeCSV`,
    description: DESC,
    type: "article",
    url: `https://nocodecsv.com${URL_PATH}`,
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-14",
    modifiedTime: "2026-11-14",
    authors: ["NoCodeCSV Team"],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const STUDIES = [
  {
    source: "Vrije Universiteit Brussel — peer reviewed, June 2026",
    detail: "160 academic papers, 4,000+ words each, four subsets: human-written by ESL students, fully AI, hybrid, humanised AI.",
    doi: "10.1007/s40979-026-00226-w",
    rows: [
      ["Pangram", "97.5%", "95%", "95%", "0%"],
      ["Turnitin", "0%", "60%", "52.5%", "0%"],
      ["Copyleaks", "0%", "32.5%", "25%", "0%"],
      ["GPTZero", "0%", "0%", "2.5%", "positive bias on human text"],
    ],
  },
];

const FAQ = [
  {
    q: "How much does the Pangram AI detector cost?",
    a: "The Individual plan is $20 a month and the Professional plan is $65 a month, both with a 7-day free trial that starts at $0. The free tier allows a limited number of words per day. API access is pay-as-you-go at $0.05 per 100 words of text, $0.25 per image, and $0.05 per second of video, with a 20% discount on the bulk text endpoint.",
  },
  {
    q: "Is Pangram more accurate than Turnitin?",
    a: "On one peer-reviewed dataset it was, by a wide margin. In a June 2026 study in the International Journal for Educational Integrity, researchers tested four tools on 160 papers. Pangram detected 97.5% of fully AI-generated papers; Turnitin scored 0% on that subset while catching 60% of hybrid text. That is one dataset, not a universal ranking — but it is published, peer reviewed, and checkable via its DOI.",
  },
  {
    q: "Does Pangram produce false positives on non-native English writers?",
    a: "In the same study, Pangram reported a 0% false-positive rate on the ESL subset, while GPTZero was the only tool with a measurable positive bias on human text. Earlier research had found false positives on ESL writing with other detectors, which is why this result is notable rather than assumed.",
  },
  {
    q: "Can I build my own detection service on top of Pangram's API?",
    a: "Not without talking to them first. The terms of service grant a licence for internal business use and describe it as non-transferable and non-sublicensable, so reselling detection as your own product is not covered by the standard plan. If that is your plan, ask their sales team before you build.",
  },
  {
    q: "What file types and media does it support?",
    a: "Text detection is the core product and accepts pasted text and PDF, DOCX and RTF uploads. Separate models handle images and video, priced differently. The API returns a per-document verdict plus a breakdown of which passages the model considered AI-generated, which matters when a document is mixed.",
  },
  {
    q: "Is an AI detector enough to accuse someone of using AI?",
    a: "No single detector output should be treated as proof. Detection is a probability estimate over patterns, and every published study reports error rates that vary by genre, length and language. Use it as a screening signal, look at the passage-level breakdown, and give the writer a chance to respond before anything is decided.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  datePublished: "2026-11-14",
  dateModified: "2026-11-14",
  author: { "@type": "Organization", name: "NoCodeCSV" },
  publisher: { "@type": "Organization", name: "NoCodeCSV" },
  mainEntityOfPage: `https://nocodecsv.com${URL_PATH}`,
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://nocodecsv.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://nocodecsv.com/blog" },
    { "@type": "ListItem", position: 3, name: "Pangram AI detector", item: `https://nocodecsv.com${URL_PATH}` },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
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
        <p className="text-blue-600 font-medium">🔍 Tool review · 8 min read</p>
        <h1>Pangram AI Detector: What It Costs, What the Studies Found, and Where It Fails</h1>

        <p>
          <strong>Pangram is an AI-text detector priced at $20 a month for individuals, with a 7-day free
          trial and a pay-as-you-go API at $0.05 per 100 words.</strong> It is the only detector that came out
          of a June 2026 peer-reviewed comparison with a working detection rate on fully AI-generated academic
          papers. That is a real result and it is checkable. What follows is the pricing, the two independent
          studies, and the cases where paying for it is the wrong decision.
        </p>

        <div className="not-prose my-8 overflow-x-auto rounded-xl border border-zinc-200">
          <table className="w-full border-collapse text-left text-[15px]">
            <tbody>
              {[
                ["What it is", "AI-text, image and video detection from Pangram Labs"],
                ["Individual price", "$20 / month, 7-day free trial at $0"],
                ["Professional price", "$65 / month, includes $200 of API credit"],
                ["API rate", "$0.05 per 100 words of text, 20% off in bulk"],
                ["Best independent result", "97.5% detection on fully AI text, 0% false positives on ESL essays"],
                ["Weakest fit", "Anyone who needs detection inside their own product — the licence is internal-use only"],
              ].map(([k, v]) => (
                <tr key={k} className="border-b border-zinc-200 last:border-0">
                  <td className="w-2/5 bg-zinc-50 px-4 py-3 font-medium text-zinc-900">{k}</td>
                  <td className="px-4 py-3 text-zinc-700">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Pricing, in the detail that actually matters</h2>
        <p>
          The headline numbers are simple, but two details decide whether the bill surprises you.
        </p>
        <ul>
          <li>
            <strong>The trial is a real trial.</strong> Seven days at $0, then $20 a month. If you only need to
            test a thesis or a batch of submissions, the trial covers it — set a reminder to cancel before day
            eight, because the plan converts automatically.
          </li>
          <li>
            <strong>Paid plans include API credit.</strong> Individual includes $10 of API credit a month,
            Professional includes $200. If you are building a workflow that runs documents through programmatically,
            that credit is often the whole cost — $10 at $0.05 per 100 words is 20,000 words a month before you
            pay anything extra.
          </li>
        </ul>
        <p>
          Per-document cost is the number people get wrong. At $0.05 per 100 words, a 4,000-word paper costs
          $2.00 to scan. Twenty of those a month is $40 — more than the Individual subscription, which is why the
          subscription exists.
        </p>

        <h2>What the independent research found</h2>
        <p>
          Two studies matter here, and both are public. The first is the one that changes the picture.
        </p>

        {STUDIES.map((s) => (
          <div key={s.source} className="not-prose my-6 rounded-xl border border-zinc-200 p-5">
            <p className="font-semibold text-zinc-900">{s.source}</p>
            <p className="mt-1 text-sm text-zinc-600">{s.detail}</p>
            <p className="mt-1 text-sm text-zinc-500">DOI: {s.doi}</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-300 text-zinc-700">
                    <th className="py-2 pr-3 font-semibold">Tool</th>
                    <th className="py-2 pr-3 font-semibold">Fully AI</th>
                    <th className="py-2 pr-3 font-semibold">Hybrid</th>
                    <th className="py-2 pr-3 font-semibold">Humanised</th>
                    <th className="py-2 font-semibold">False positives</th>
                  </tr>
                </thead>
                <tbody className="text-zinc-700">
                  {s.rows.map((r) => (
                    <tr key={r[0]} className="border-b border-zinc-100">
                      <td className="py-2 pr-3 font-medium text-zinc-900">{r[0]}</td>
                      <td className="py-2 pr-3">{r[1]}</td>
                      <td className="py-2 pr-3">{r[2]}</td>
                      <td className="py-2 pr-3">{r[3]}</td>
                      <td className="py-2">{r[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        <p>
          The finding that stands out is not Pangram&apos;s 97.5%. It is that the other three tools scored 0% on
          fully AI-generated papers. The relative ranking changes by dataset and by threshold, but the absolute
          numbers are being published now, which was not true two years ago.
        </p>
        <p>
          The second study is from the University of Chicago&apos;s Becker Friedman Institute (Jabarian and Imas,
          August 2025), which tested 1,992 pre-2020 human texts against 1,992 AI texts and compared false
          positive and false negative rates across thresholds. It reports that Pangram is the only detector
          meeting a strict false-positive cap without losing detection, and puts its cost per correctly flagged
          AI passage at $0.0228, against $0.0416 for OriginalityAI and $0.0575 for GPTZero.
        </p>

        <h2>The false-positive question, which is the one that matters</h2>
        <p>
          Detection accuracy gets the headlines; false positives get people accused. For anyone writing in a
          second language this is not academic — earlier research on other detectors found human writing by
          non-native speakers being flagged as AI, because the signals those models learned (even sentence
          rhythm, limited vocabulary variety, textbook connectives) overlap with how ESL writing looks.
        </p>
        <p>
          In the Brussels dataset, the ESL subset produced a 0% false-positive rate for Pangram, and GPTZero was
          the only tool with a measurable bias toward calling human text AI. That is a meaningful result. It is
          also one dataset of academic papers written by students, so treat it as evidence rather than a promise
          about your own documents.
        </p>
        <p>
          The practical rule for institutions: never act on a single verdict. Look at the passage-level
          breakdown, which tells you how much of the document was flagged rather than whether it was, and give
          the writer a chance to explain before anything is decided. A detector is a screening instrument, not a
          finding.
        </p>

        <h2>Who should pay for it</h2>
        <ul>
          <li>
            <strong>Admissions and academic integrity teams</strong> — the use case the studies measure, and the
            one where the passage-level output actually helps a human reviewer.
          </li>
          <li>
            <strong>Publishers and editors screening submissions</strong> — where a false negative costs more
            than the subscription.
          </li>
          <li>
            <strong>Developers building an internal moderation queue</strong> — the API plus included credit is
            cheaper than the per-paper maths suggests, and the licence covers exactly this use.
          </li>
        </ul>

        <h2>Who should not</h2>
        <ul>
          <li>
            <strong>Anyone planning to resell detection as their own product.</strong> The terms of service grant
            an internal-business-use licence and call it non-transferable and non-sublicensable. Building a
            public detector on the API without an agreement is not covered by the plan you can buy on the
            pricing page.
          </li>
          <li>
            <strong>Anyone who just needs a rough signal once.</strong> The 7-day trial at $0 covers it, and so
            does a free tier elsewhere. Paying $20 for a one-off check is a subscription you will forget.
          </li>
          <li>
            <strong>Anyone who needs a definite answer.</strong> No detector provides one. If a decision has
            consequences — a grade, a job, a contract — the detector output should be one input among several.
          </li>
        </ul>

        <h2>A note on this page</h2>
        <p>
          Every number above is attributed to a source you can open: the pricing page, the peer-reviewed paper
          by DOI, and the University of Chicago working paper. We are running our own small first-person test —
          writing samples in native and non-native English, mixed human and AI, and repeated scans of the same
          text — and this page will be updated with those results when they are complete. Until then, nothing
          here claims to be our own measurement.
        </p>
        <p>
          If your work with these tools involves data rather than text — cleaning exports, converting formats
          before analysis — the <Link href="/tools/csv-to-excel">CSV to Excel converter</Link> runs in the browser,
          and the <Link href="/templates/gantt-chart-excel">Gantt template</Link> is a free download.
        </p>

        <h2>Frequently asked questions</h2>
        <div className="not-prose mt-4 divide-y divide-zinc-200 border-y border-zinc-200">
          {FAQ.map((f) => (
            <details key={f.q} className="py-4">
              <summary className="cursor-pointer font-semibold text-zinc-900">{f.q}</summary>
              <p className="mt-2 text-zinc-700">{f.a}</p>
            </details>
          ))}
        </div>
      </article>
    </>
  );
}
