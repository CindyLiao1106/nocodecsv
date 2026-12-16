import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "Microsoft Outage: How to Reach Your Data When Outlook, Teams and OneDrive Are Down",
  description:
    "A Microsoft 365 outage does not delete your files — it removes the door to them. What still works offline, where your files physically live, and how to get a local copy you can open without a login.",
  keywords: [
    "microsoft outage",
    "microsoft 365 outage",
    "outlook down",
    "onedrive down",
    "teams outage",
    "export data during outage",
    "excel offline",
    "csv backup",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/microsoft-outage-export-your-data" },
  openGraph: {
    title: "Microsoft Outage: How to Reach Your Data When Outlook, Teams and OneDrive Are Down | NoCodeCSV",
    description:
      "Your files are still there. What works offline, where the local copies live, and how to export something you can open without a Microsoft login.",
    type: "article",
    url: "https://nocodecsv.com/blog/microsoft-outage-export-your-data",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-13",
    modifiedTime: "2026-11-13",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Microsoft Outage: getting a local copy of your data",
    description: "Offline paths, local cache, and a two-minute integrity check.",
  },
};

const URL_ = "https://nocodecsv.com/blog/microsoft-outage-export-your-data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Microsoft Outage: How to Reach Your Data When Outlook, Teams and OneDrive Are Down",
  description:
    "What still works offline during a Microsoft 365 outage, where local copies of your files live, and how to verify a copy before you rely on it.",
  url: URL_,
  datePublished: "2026-11-13",
  dateModified: "2026-11-13",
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
    { "@type": "ListItem", position: 3, name: "Microsoft outage: reaching your data", item: URL_ },
  ],
};

const faqs = [
  {
    q: "Does a Microsoft 365 outage delete my files?",
    a: "No. An outage is an access problem, not a storage one. The file stays on Microsoft's servers, and in most setups a copy also sits on your own disk. The risk during an outage is working from a stale or partial local copy and not noticing.",
  },
  {
    q: "How do I open a OneDrive file while OneDrive is down?",
    a: "Open the local folder itself rather than the OneDrive app. Files marked to be kept on the device open normally. Files set to online-only have no local content, so they cannot be opened during an outage — that distinction is the one worth checking before an incident, not during it.",
  },
  {
    q: "Can I still use Excel during a Microsoft outage?",
    a: "The desktop application works offline on files that are already on the machine. Excel for the web does not, because it runs on Microsoft's servers. If the outage is affecting identity or licensing checks, a desktop app that was already signed in usually keeps working until it needs to revalidate.",
  },
  {
    q: "How do I know the copy I exported is complete?",
    a: "Compare the row count against the source, confirm the last line ends with a line break and not mid-value, and check the encoding. A truncated export is the most common silent failure: the file opens, looks plausible, and is missing the tail.",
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
        <p className="text-blue-600 font-medium">🗂 File Operations · 6 min read</p>
        <h1>Microsoft Outage: How to Reach Your Data When Outlook, Teams and OneDrive Are Down</h1>

        <p>
          <strong>
            An outage does not take your files. It takes the door. During a Microsoft 365 incident the data
            usually still exists in two places — Microsoft&rsquo;s servers and a local copy on your own machine —
            and the practical problem is reaching the second one before you need it.
          </strong>{" "}
          This guide is about that: what keeps working offline, where the local copy actually lives, and how to
          confirm it is complete before you build anything on it.
        </p>

        <h2>What was reported, and what to treat as unsettled</h2>
        <p>
          Public reporting on 12 November 2026 described access problems across Exchange Online mailboxes for
          Outlook on Windows and the web, with knock-on reports for Microsoft 365, Teams, OneDrive, Copilot and
          Azure. Details changed through the day, and recovery times varied by region.
        </p>
        <p>
          Treat aggregator and social reports as a signal, not a record. The authoritative timeline is
          Microsoft&rsquo;s own status history —{" "}
          <a href="https://azure.status.microsoft/en-us/status/history" rel="nofollow noopener" target="_blank">
            Azure status history
          </a>{" "}
          for cloud services and the Microsoft 365 service health page for the rest. Anything else, this page
          included, is a summary of what was observable at the time.
        </p>

        <h2>What still works when the cloud does not</h2>
        <div className="not-prose overflow-x-auto my-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 text-left">
                <th className="py-2 pr-4 font-semibold">Tool</th>
                <th className="py-2 pr-4 font-semibold">Works offline?</th>
                <th className="py-2 font-semibold">Why</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Excel (desktop)</td>
                <td className="py-2 pr-4">Yes, for local files</td>
                <td className="py-2">Runs on your machine; needs no server to open a saved file</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Excel for the web</td>
                <td className="py-2 pr-4">No</td>
                <td className="py-2">The spreadsheet and the UI both live on Microsoft&rsquo;s servers</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Outlook (desktop)</td>
                <td className="py-2 pr-4">Partly</td>
                <td className="py-2">Already-synced mail is in the local cache; new mail is not arriving</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4">Outlook on the web</td>
                <td className="py-2 pr-4">No</td>
                <td className="py-2">Nothing renders without the service</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">OneDrive files</td>
                <td className="py-2 pr-4">Depends</td>
                <td className="py-2">Files kept on the device open; online-only files have no local content</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The distinction that decides everything is <strong>online-only versus kept on device</strong>. A file
          that has never been downloaded has no bytes on your disk; no outage workaround invents them. A file set
          to stay on the device opens at full speed with the network unplugged.
        </p>

        <h2>Three ways to get a copy you own</h2>
        <h3>1. Copy the local folder, not the cloud view</h3>
        <p>
          In Explorer or Finder, open the OneDrive folder directly and copy the file somewhere outside the sync
          root — a plain folder, an external drive, anywhere that is not managed by the client. Copying inside
          the sync folder risks reproducing the same placeholder you are trying to escape.
        </p>
        <h3>2. Export from the application to CSV</h3>
        <p>
          A spreadsheet is a container; CSV is the contents.{" "}
          <Link href="/blog/convert-excel-to-csv-free-online">Exporting to CSV</Link> gives you a file that any
          tool can open, with no license check and no cloud round-trip. Do it while the app is open and the data
          is in memory.
        </p>
        <h3>3. Download a copy through the browser, if the service is up</h3>
        <p>
          If the outage is partial, the web UI may still serve downloads even when editing is degraded. A
          download is a snapshot; take it, then verify it rather than assuming it is whole.
        </p>

        <h2>Verify before you trust it</h2>
        <p>
          A partial export is the failure mode that hurts: the file opens, the header is right, and the last
          few thousand rows are missing. Two minutes of checking beats discovering it in a report.
        </p>
        <ol>
          <li>
            <strong>Row count against the source.</strong> If the source said 42,180 rows and the export has
            31,004, it stopped mid-write.
          </li>
          <li>
            <strong>Last line complete.</strong> Open the tail: a row that ends mid-value, or a file with no
            final line break, was cut off.
          </li>
          <li>
            <strong>Encoding.</strong> Re-saved files often flip between UTF-8 and a legacy code page, which
            turns accented characters and currency symbols into question marks. See{" "}
            <Link href="/blog/fix-garbled-csv-in-excel">fixing garbled CSV in Excel</Link>.
          </li>
          <li>
            <strong>Column count per row.</strong> A delimiter that changes mid-file shows up as rows with a
            different number of fields.
          </li>
        </ol>
        <p>
          Running the file through the{" "}
          <Link href="/tools/csv-analyzer">CSV analyzer</Link> gives you rows, columns, empty fields and type
          guesses in one pass, which is the fastest way to see whether the shape is what you expect.
        </p>

        <h2>Then work from the copy, not the cloud</h2>
        <p>
          Once you have a verified local CSV, the rest of the day does not depend on Microsoft being up: analyze
          it locally, or upload it to a browser tool that asks for no Microsoft account. That is the point of
          exporting — the outage stops being your problem the moment the data is on your disk.
        </p>

        <h2>Frequently Asked Questions</h2>
        {faqs.map((f, i) => (
          <div key={i}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Check the Copy Before You Rely On It</h2>
          <p className="text-blue-100 mb-5">
            Upload the CSV you just exported and get row count, column count and empty-field breakdown in
            seconds — no account needed.
          </p>
          <Link href="/tools/csv-analyzer">
            <Button size="lg" variant="secondary" className="text-base px-8">
              Analyze Your CSV Free
            </Button>
          </Link>
        </div>

        <RelatedPosts slug="microsoft-outage-export-your-data" />
      </article>
    </>
  );
}
