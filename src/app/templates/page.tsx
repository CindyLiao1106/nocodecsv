import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "Free Excel Templates — Download, Type Your Data, Done";
const DESC =
  "Free, working Excel templates with real formulas and conditional formatting. No macros, no email gate, no sign-up. Download the file and change one cell to start.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: ["free excel templates", "excel templates download", "free spreadsheet templates", "excel template no macros"],
  alternates: { canonical: "https://nocodecsv.com/templates" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: `${TITLE} | NoCodeCSV`,
    description: DESC,
    type: "website",
    url: "https://nocodecsv.com/templates",
    siteName: "NoCodeCSV",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://nocodecsv.com" },
    { "@type": "ListItem", position: 2, name: "Templates", item: "https://nocodecsv.com/templates" },
  ],
};

const TEMPLATES = [
  {
    href: "/templates/gantt-chart-excel",
    title: "Excel Gantt chart template",
    file: "gantt-chart-template.xlsx",
    blurb:
      "A 16-week schedule where the bars are conditional formatting, not drawings. Type a start date and a duration; the bar moves, the status column keeps up, and three dependency examples show how a chain behaves.",
    tags: ["15 task rows", "16 week columns", "No macros"],
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-12 prose prose-zinc prose-lg">
        <p className="text-blue-600 font-medium">📄 Templates</p>
        <h1>Free Excel Templates That Still Work After You Change a Number</h1>
        <p>
          <strong>Every template here is a real workbook, not a screenshot of one.</strong> The formulas are
          visible, the formatting is conditional rather than hand-coloured, and there are no macros to enable. No
          email address is required and nothing is locked behind a paid tier.
        </p>
        <p>
          The rule for what gets published here: if changing one input would break the file, it is not a template
          — it is a picture. Each download below survives having its sample data replaced.
        </p>

        <div className="not-prose mt-8 space-y-6">
          {TEMPLATES.map((t) => (
            <div key={t.href} className="rounded-xl border border-zinc-200 p-6">
              <h2 className="text-xl font-semibold text-zinc-900">{t.title}</h2>
              <p className="mt-2 text-zinc-700">{t.blurb}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {t.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm">
                <Link href={t.href} className="font-medium text-blue-600 hover:underline">
                  See what is inside {t.file} →
                </Link>
              </p>
            </div>
          ))}
        </div>

        <h2>Why so few</h2>
        <p>
          Because each one is built and tested before it is listed. A template that breaks when you delete a row
          costs you more time than building your own, and that cost lands on the person who downloaded it. New
          files are added as they clear the same test.
        </p>

        <h2>If the data is still messy</h2>
        <p>
          A template assumes clean rows, and most CSVs are not clean. Convert the format first with the{" "}
          <Link href="/tools/csv-to-excel">CSV to Excel converter</Link>, and if the goal is a chart rather than a
          schedule, the <Link href="/blog/csv-to-chart-online-free">CSV to chart guide</Link> covers that path.
        </p>
      </article>
    </>
  );
}
