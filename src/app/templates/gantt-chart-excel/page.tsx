import type { Metadata } from "next";
import Link from "next/link";

const URL_PATH = "/templates/gantt-chart-excel";
const TITLE = "Excel Gantt Chart Template — Free Download, No Macros";
const DESC =
  "A working Excel Gantt chart template: type tasks and dates, the bars draw themselves with conditional formatting. No macros, no add-ins, free download.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "gantt chart excel template",
    "gantt chart template free",
    "gantt chart excel template download",
    "gantt chart excel formula",
    "excel gantt chart conditional formatting",
    "free gantt chart spreadsheet",
  ],
  alternates: { canonical: `https://nocodecsv.com${URL_PATH}` },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: `${TITLE} (2026) | NoCodeCSV`,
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

const FAQ = [
  {
    q: "Does this Gantt chart template need macros?",
    a: "No. The bars are drawn with conditional formatting rules, and every calculated column is a plain formula. That means the file opens in Excel 2016 or later, in Excel for the web, and in Google Sheets without enabling anything or approving a macro prompt.",
  },
  {
    q: "Why do the bars move when I change a date?",
    a: "Because each bar cell carries a rule, not a colour. The rule asks whether the week in that column overlaps the task in that row, and fills the cell only if it does. Change a start date or a duration and the overlap moves, so the bar moves with it. There is nothing to re-draw.",
  },
  {
    q: "Can I add more than 15 tasks?",
    a: "Yes, insert rows above row 18 and copy the formulas from the row above into Start, End, Progress and Status. The bar rules cover a fixed range, so extend the conditional formatting range to include the new rows: Home, Conditional Formatting, Manage Rules, then change the Applies to box.",
  },
  {
    q: "How do dependencies work in this file?",
    a: "Three examples are set up in rows 6, 8 and 10. Their start date is written as a formula pointing at the end date of the row above, for example =E5. Change the duration of the first task and the chain of dependent tasks shifts with it. For tasks that can run in parallel, type a date instead of the formula.",
  },
  {
    q: "Is a Gantt chart in Excel better than a project management tool?",
    a: "It depends on what you need to share. A single project with a dozen tasks, sent to a client who will not sign up for anything, is exactly what a spreadsheet does well. Resource levelling across several projects, or a live status that five people update, is where a purpose-built tool wins and this template deliberately stops.",
  },
  {
    q: "How do I colour the bar by progress instead of by date?",
    a: "The file already does this: the darker segment of each bar ends where the progress percentage ends. The rule compares the week against the computed point start + (end - start) x progress. Set progress to 0% and only the light bar shows; set it to 100% and the whole bar turns dark.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Excel Gantt Chart Template",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Windows, macOS, Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: DESC,
  url: `https://nocodecsv.com${URL_PATH}`,
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://nocodecsv.com" },
    { "@type": "ListItem", position: 2, name: "Templates", item: "https://nocodecsv.com/templates" },
    { "@type": "ListItem", position: 3, name: "Gantt chart", item: `https://nocodecsv.com${URL_PATH}` },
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
        <p className="text-blue-600 font-medium">📄 Free template · Gantt chart</p>
        <h1>Excel Gantt Chart Template: Type Dates, Watch the Bars Draw Themselves</h1>

        <p>
          <strong>Download the file, change one cell to set your start week, then type your tasks.</strong> The
          bars are conditional formatting rules rather than drawn shapes, so they follow the dates you enter
          instead of sitting where you put them. No macros, no add-ins, no sign-up — it opens in Excel 2016 or
          later, in Excel for the web, and in Google Sheets.
        </p>

        <div className="not-prose my-8 rounded-xl border border-zinc-200 bg-zinc-50 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-lg font-semibold text-zinc-900">gantt-chart-template.xlsx</p>
              <p className="mt-1 text-sm text-zinc-600">
                3 sheets · 15 task rows · 16 weeks · formulas and bar rules included · 9 KB
              </p>
            </div>
            <a
              href="/templates/gantt-chart-template.xlsx"
              download
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              Download free template
            </a>
          </div>
          <p className="mt-4 text-xs text-zinc-500">
            No email required. The file contains no macros and no external links, so nothing runs when you open it.
          </p>
        </div>

        <h2>What is actually inside the file</h2>
        <p>
          There are three sheets, and only one of them is the chart.
        </p>
        <ul>
          <li>
            <strong>How to use</strong> — five steps and the one thing this template deliberately does not do.
          </li>
          <li>
            <strong>Gantt</strong> — a date grid with 16 week columns. Columns A to F hold your input: task,
            owner, start date, duration in days, end date (calculated) and progress. Column G labels the status.
          </li>
          <li>
            <strong>16 week columns</strong> — each header cell is a formula pointed at cell C1, so moving the
            chart start date re-dates the whole axis at once.
          </li>
        </ul>
        <p>
          The sample rows are a real delivery sequence rather than Lorem ipsum: survey, drawings, quotation,
          client approval, factory order, production, inspection, freight, clearance, delivery, installation,
          handover. Replacing them with your own tasks is a copy-paste job, and keeping them for a minute shows
          you how the dependencies behave before you touch anything.
        </p>

        <h2>Why a spreadsheet Gantt usually fails — and what changes here</h2>
        <p>
          Most Excel Gantt charts are a stacked bar chart with the first series set to no fill. They look right
          in a screenshot and they break the first time a date moves, because the bars are chart geometry, not
          responses to data. The second common version is a grid someone coloured by hand, which is correct
          exactly once.
        </p>
        <p>
          This template uses the third approach: a date grid plus conditional formatting. Each bar cell asks a
          question about the current row, and only paints itself if the answer is yes. That is why the file keeps
          working after you delete half the rows, and why it survives a change of duration on task two.
        </p>

        <h2>Five steps to make it yours</h2>
        <ol>
          <li>
            <strong>Set the first week.</strong> Cell C1 is the Monday your chart begins. Change it and every
            week header moves with it.
          </li>
          <li>
            <strong>Replace the tasks.</strong> Rows 4 to 18 are the grid. Keep columns A to D filled in; the rest
            is calculated.
          </li>
          <li>
            <strong>Let the bars follow.</strong> Nothing to drag. The colour appears where the dates say it
            should.
          </li>
          <li>
            <strong>Update progress weekly.</strong> Column F takes a percentage between 0 and 100. The darker
            segment grows to match.
          </li>
          <li>
            <strong>Read column G.</strong> It compares today against the bar and returns Not started, In progress,
            Overdue or Done — the four answers a weekly status call actually needs.
          </li>
        </ol>

        <h2>The four formulas (so you can rebuild this from scratch)</h2>
        <p>
          If you would rather build your own than use the download, these are the four rules the file is made of.
          Everything else is formatting.
        </p>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-zinc-300">
                <th className="py-2 pr-4 font-semibold">Column</th>
                <th className="py-2 font-semibold">Formula (row 4)</th>
              </tr>
            </thead>
            <tbody className="text-zinc-700">
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">End date</td>
                <td className="py-2 font-mono text-sm">=IF($C4=&quot;&quot;,&quot;&quot;,$C4+$D4-1)</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Status</td>
                <td className="py-2 font-mono text-sm">
                  =IF($C4=&quot;&quot;,&quot;&quot;,IF($F4&gt;=1,&quot;Done&quot;,IF($E4&lt;TODAY(),&quot;Overdue&quot;,IF($C4&gt;TODAY(),&quot;Not
                  started&quot;,&quot;In progress&quot;))))
                </td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Bar (any cell)</td>
                <td className="py-2 font-mono text-sm">
                  =AND($C4&lt;&gt;&quot;&quot;,H$3&lt;=$E4,H$3+6&gt;=$C4)
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Progress segment</td>
                <td className="py-2 font-mono text-sm">
                  =AND($F4&gt;0,H$3+6&lt;=$C4+($E4-$C4+1)*$F4)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The bar rule asks one question: does the week in this column overlap the task&apos;s start and end
          dates? Because it compares a week start and a week end, a one-day task still paints a whole cell —
          which is the right trade for a weekly axis. If you need daily columns, the same rule works, one cell
          per day instead of per week.
        </p>
        <p>
          The progress rule is the interesting one. It works out where the bar should stop if only the completed
          fraction had been built, and paints only that much. That is what produces the two-tone bar without a
          second chart series.
        </p>

        <h2>How the dependencies are set up</h2>
        <p>
          Rows 6, 8 and 10 start with a formula such as <span className="font-mono text-sm">=E5</span> instead of
          a typed date. That makes the task start the day after the previous one ends. Edit the duration of the
          first row and the whole chain slides — which is the actual reason to keep a plan in a spreadsheet at
          all: the arithmetic between the rows is the product.
        </p>
        <p>
          Lead time that can overlap should not use the formula. Type the date instead, and let the bars show the
          overlap. A plan where everything is chained end-to-end always looks longer than the work really is.
        </p>

        <h2>Three mistakes that break this kind of template</h2>
        <ul>
          <li>
            <strong>Typing dates instead of formulas.</strong> The moment a date is hard-typed, the row stops
            responding to change, and the file quietly becomes the hand-coloured version.
          </li>
          <li>
            <strong>Merging cells across the bar area.</strong> Merged cells and conditional formatting do not
            mix; bars will paint the wrong region or nothing at all. If you need wider columns, change the column
            width, not the merge.
          </li>
          <li>
            <strong>Forgetting to freeze panes.</strong> Sixteen week columns means the task names scroll off by
            week four. Freeze at H4 so column A stays visible, which the download already does.
          </li>
        </ul>

        <h2>Excel versus Google Sheets</h2>
        <p>
          The file opens in Google Sheets and the conditional formatting survives, because it uses the same
          relative-reference rules. Two differences worth knowing: TODAY() recalculates on open rather than
          continuously, and the percentage validation may convert to a plain number format. Neither breaks the
          chart.
        </p>

        <h2>What this template is not for</h2>
        <p>
          It has no resource levelling, no critical path calculation, no baseline comparison and no multiple
          projects. Those are the three things that actually justify dedicated software, and building half of
          them in a spreadsheet is how people end up maintaining a spreadsheet instead of a project.
        </p>
        <p>
          If you need to turn the underlying data into a chart instead of a schedule — a line of monthly totals, a
          bar of categories — the{" "}
          <Link href="/blog/csv-to-chart-online-free">CSV to chart guide</Link> covers that, the{" "}
          <Link href="/tools/spreadsheet-charts">chart maker</Link> draws it straight from the file, and the{" "}
          <Link href="/tools/csv-to-excel">CSV to Excel converter</Link> handles getting the data in cleanly
          first.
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

        <p className="not-prose mt-10 text-sm text-zinc-500">
          The template is free to use and modify, including in commercial projects. No attribution required, no
          email gate, no upsell waiting at the bottom.
        </p>
      </article>
    </>
  );
}
