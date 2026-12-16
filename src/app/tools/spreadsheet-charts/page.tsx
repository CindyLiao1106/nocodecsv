import type { Metadata } from "next";
import Link from "next/link";
import ChartMaker from "@/components/tools/chart-maker";

const URL_PATH = "/tools/spreadsheet-charts";

export const metadata: Metadata = {
  title: "Chart Maker & Graph Maker — CSV to Chart in Seconds",
  description:
    "Free chart maker and graph maker: drop in a CSV or Excel file, pick your columns, get a bar, line or pie chart in seconds. Export PNG — no signup, nothing uploaded.",
  keywords: [
    "chart maker",
    "graph maker",
    "csv to graph",
    "make a chart from csv",
    "excel chart maker",
    "pie chart maker",
    "line chart maker",
    "free chart maker",
  ],
  alternates: { canonical: `https://nocodecsv.com${URL_PATH}` },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "Chart Maker" }],
    title: "Chart Maker & Graph Maker — CSV to Chart in Seconds",
    description:
      "Upload a CSV or Excel file, pick your columns, export a PNG. No signup, nothing uploaded.",
    type: "website",
    url: `https://nocodecsv.com${URL_PATH}`,
    siteName: "NoCodeCSV",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chart Maker & Graph Maker — CSV to Chart in Seconds",
    description: "Upload a CSV or Excel file, pick your columns, export a PNG.",
  },
};

const FAQ = [
  {
    q: "Is this chart maker free?",
    a: "Yes. Uploading a file, choosing your columns, switching chart types and exporting a PNG are all free, with no account and no credit card.",
  },
  {
    q: "Do I need to sign up or install anything?",
    a: "No. The chart maker runs in the browser. You don't create an account, install an add-in or connect a spreadsheet service. Drop your file in, get your chart out, and close the tab.",
  },
  {
    q: "What file types can I upload?",
    a: "CSV and Excel (.xlsx, .xls) files, plus tab- or semicolon-separated text and data you paste directly out of a spreadsheet. If your file has one header row and numeric value columns, it will plot.",
  },
  {
    q: "Can I use the exported charts in reports, articles and slides?",
    a: "Yes — the PNG you export is yours to use, including commercially. Put it in a report, a blog post, a slide deck or a class presentation without attribution.",
  },
  {
    q: "Does it work on a phone or tablet?",
    a: "Yes, though a laptop is more comfortable for choosing columns and comparing chart types on a larger screen.",
  },
  {
    q: "Is a graph maker the same as a chart maker?",
    a: "In practice yes — both names are used for a tool that turns data into a picture. This page makes bar charts, line graphs, pie charts and donuts from the same CSV or Excel file, so it works whichever term you searched.",
  },
  {
    q: "How is this different from making a chart in a spreadsheet?",
    a: "A spreadsheet is built to calculate; this is built to display. There are no formulas, no cell formatting to break, and the chart you export looks the same everywhere it's opened. If you need the arithmetic, use a spreadsheet; if you need the picture, use this.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["WebApplication", "SoftwareApplication"],
      name: "Chart Maker",
      url: `https://nocodecsv.com${URL_PATH}`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      browserRequirements: "Requires JavaScript",
      description:
        "Free chart maker: upload a CSV or Excel file, pick your columns, and get a bar, line, pie or donut chart. Export PNG, no signup.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "CSV, xlsx, xls and pasted data",
        "Choose label and value columns",
        "Bar, line, pie and donut charts",
        "PNG export at screen or print resolution",
        "Runs in the browser, no upload",
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://nocodecsv.com" },
        { "@type": "ListItem", position: 2, name: "Tools", item: "https://nocodecsv.com/tools" },
        { "@type": "ListItem", position: 3, name: "Chart Maker", item: `https://nocodecsv.com${URL_PATH}` },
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

      <article className="mx-auto max-w-4xl px-4 sm:px-6 py-12 prose prose-zinc prose-lg">
        <h1>Chart Maker &amp; Graph Maker</h1>
        <p>
          Turn a CSV or Excel file into a bar, line or pie chart in your browser — no formulas, no
          spreadsheet skills, no signup. Drop the file in below and pick your columns.
        </p>

        <ChartMaker />

        <h2>Chart Maker or Graph Maker?</h2>
        <p>
          People search both names for the same job, so this page answers to both. A
          <strong>chart maker</strong> is the term used when the output is a business graphic — a bar chart, a pie
          chart, a column chart. A <strong>graph maker</strong> is the older, more general name for the same tool,
          and it also covers line graphs and scatter plots. If you searched either one, you are in the right place:
          the tool below makes bar, line, pie and donut charts from the same data.
        </p>
        <p>
          The practical difference, if you want one: charts are usually built to present a specific number
          (&ldquo;Q3 revenue by region&rdquo;), while graphs are often built to show a relationship (how one value
          moves as another changes). Both start the same way — one column of labels, one or more columns of numbers.
        </p>

        <h2>What This Chart Maker Does</h2>
        <p>
          A chart maker should do one thing well: turn numbers you already have into a picture you can put in front
          of someone. This one starts with your data, not with a blank canvas. Drop in a CSV or Excel file, pick the
          column that labels your categories and the columns that hold your values, and the chart appears. Switch
          between bar, line, pie and donut without uploading anything again. When it looks right, export a PNG at
          screen or print resolution.
        </p>
        <p>
          Most people open a chart maker once a month — the quarterly review, the pitch deck, the class report, the
          blog post that needs one clean figure. Those are exactly the moments when a full spreadsheet is overkill
          and a design tool is too slow. You don&rsquo;t need formulas, you don&rsquo;t need to learn a layout grid,
          and you don&rsquo;t need an account. Upload a file, choose your columns, export an image.
        </p>
        <p>
          Every chart on this page is built from the file you just uploaded and lives only in that session. Nothing
          is stored, and nothing is shared with anyone else.
        </p>

        <h2>Make a Graph From Your Data</h2>
        <p>
          &ldquo;Chart&rdquo; and &ldquo;graph&rdquo; mean roughly the same thing to most people, and this page
          treats them the same way. If you searched for a graph maker rather than a chart maker, you&rsquo;re in the
          right place: everything here draws from the same columns you picked.
        </p>
        <p>
          A graph is the better choice when your data is about movement or relationship rather than comparison. If
          your rows are dates and your values rise and fall, you want a line graph — that&rsquo;s covered further
          down. If you&rsquo;re comparing two numeric columns to see whether one predicts the other, a scatter plot
          shows the relationship that a bar chart would flatten into two rows of bars.
        </p>
        <p>
          A bar chart is better when you&rsquo;re comparing separate things: revenue by region, hours by task, scores
          by student. The categories don&rsquo;t relate to each other, so the eye should compare lengths, not follow
          a line.
        </p>
        <p>
          Three practical notes. First, sorting your values before plotting makes a comparison chart far easier to
          read — largest first, smallest last. Second, a graph with more than about twelve categories stops being
          readable at slide size, so group the small ones into &ldquo;Other&rdquo;. Third, label your axes with
          units. A chart that says &ldquo;Revenue&rdquo; without telling anyone whether it&rsquo;s dollars or
          thousands of dollars forces your reader to guess.
        </p>

        <h2>Turn a CSV Into a Chart</h2>
        <p>
          This is the case the page was built around. A CSV file is the most common way data leaves a database, an
          export tool, a survey platform or a finance system, and it&rsquo;s also the format most chart builders
          handle badly — you end up opening a spreadsheet, fighting the delimiter settings, and building the chart
          by hand.
        </p>
        <p>
          Upload the file and the chart maker reads the first row as column headers, then treats the remaining rows
          as data. Pick the column you want along the bottom, pick the column you want as values, and you have a
          chart. If your file uses semicolons or tabs instead of commas, or you pasted tab-separated text out of a
          spreadsheet, that works too — the parser looks at the first few lines and works out the delimiter.
        </p>
        <p>A few things worth knowing before you upload:</p>
        <ul>
          <li>
            Keep one header row at the top. Extra title rows, merged cells or blank lines above the header will be
            read as data and produce broken labels.
          </li>
          <li>
            Numbers need to be numbers. $1,200 and 1,200.00 are usually understood; a cell that quietly contains a
            stray space or a trailing unit is not. If a column won&rsquo;t plot, that&rsquo;s almost always why.
          </li>
          <li>
            One value column is enough. If your file has many numeric columns, pick the one or two that answer your
            question. Plotting eight series into one chart is how a good dataset becomes an unreadable image.
          </li>
          <li>
            Long files are fine. Thousands of rows plot without you doing anything first; the chart maker aggregates
            or samples so the image stays readable.
          </li>
        </ul>
        <p>
          If you want to go the other way — start with a spreadsheet you already have and ask questions about it in
          plain English — the <Link href="/tools/csv-analyzer">CSV analyzer</Link> on this site handles that. Charts
          you can look at are this page; answers about your data are that one.
        </p>

        <h2>Chart Excel Data Without Excel Charts</h2>
        <p>
          Excel makes charts. It just makes you work for them. You highlight a range, insert a chart, drag the plot
          area until the labels stop overlapping, then discover the file won&rsquo;t render the same way when a
          colleague opens it on a different version. For one figure in a report, that&rsquo;s a lot of ceremony.
        </p>
        <p>
          Paste the cells or upload your .xlsx file into this excel chart maker — it reads the values, not the
          formatting, so merged cells, cell colours and conditional formatting don&rsquo;t matter and only the numbers
          do. Pick your columns and export a PNG. That image renders identically in a Word document, a Google Slides
          deck, a Notion page, a PDF and an email.
        </p>
        <p>
          Two things this is not. It is not a replacement for a spreadsheet that calculates: it doesn&rsquo;t sum
          your rows, apply formulas or maintain running totals. And it doesn&rsquo;t write back into your workbook.
          It takes numbers out and gives you a picture, which is the part you needed a chart for anyway.
        </p>
        <p>
          If your workbook has several sheets, use the sheet selector to pick which one to plot, or copy the relevant
          range into the upload area. One clean range in, one clean chart out.
        </p>

        <h2>Pie Charts That Add Up to 100%</h2>
        <p>
          This free pie chart maker turns one value column into a labelled pie or donut. A pie chart answers exactly
          one question: how does this total split into parts? That&rsquo;s a genuinely useful question, and the
          honesty of the chart depends on you.
        </p>
        <p>
          Use it when the parts are a real whole, when there are six or fewer of them, and when none of them is tiny.
          Five segments are readable at presentation size; nine are not, and the three 1%-ers will be invisible
          slivers that only add noise. Fold everything small into an &ldquo;Other&rdquo; slice and the chart becomes
          honest again. Pie charts also can&rsquo;t show negative values or zero values in any meaningful way — if
          your data has returns, credits or gaps, a bar chart will tell the truth better.
        </p>
        <p>
          The donut variant carries the same data with the middle removed, which gives you a place to put one
          headline number: the total, the biggest share, the period.
        </p>
        <p>
          One last thing most pie charts get wrong: percentages that don&rsquo;t add up to 100% because of rounding.
          Round the large slices normally and adjust the smallest one so the total lands on 100. Nobody thanks you
          for an extra 0.3%, but people notice when a chart&rsquo;s own numbers disagree.
        </p>

        <h2>Line Charts Over Time</h2>
        <p>
          When one of your columns is a date, a line chart is almost always the right answer. Time runs left to
          right, values rise and fall, and the slope between two points is the information your reader came for.
          This is the most requested graph type on the site, and the one where the wrong choices cost the most.
        </p>
        <p>
          Put the date column on the bottom axis and your value column on the vertical axis — the line graph maker
          plots your date column across time. If you have several measures — revenue, cost and margin, say — plot
          them as separate series with a legend, but keep it to three or four; past that, split into two charts
          rather than crowd one.
        </p>
        <p>
          Two decisions change what your chart claims. The first is whether the vertical axis starts at zero.
          Starting at zero understates small changes over a large base, but starting higher exaggerates them — a dip
          from 100 to 96 looks like a collapse if the axis begins at 95. Choose deliberately, and say so in the
          caption. The second is smoothing. A smoothed line looks confident, but it draws values that never appeared
          in your data; for anything you&rsquo;ll present as fact, plot the raw points.
        </p>
        <p>
          If your dates are unevenly spaced — weekly for a while, then monthly — the line will imply transitions that
          didn&rsquo;t happen at a constant rate. Either aggregate everything to the same interval or use markers so
          the actual observation points stay visible.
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
          The chart maker runs entirely in your browser: the file is parsed in this tab and is never uploaded to a
          server. Charts are drawn as SVG and exported to PNG on your device.
        </p>
      </article>
    </>
  );
}
