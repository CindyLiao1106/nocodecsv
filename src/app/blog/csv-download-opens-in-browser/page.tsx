import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "Why Your CSV Download Opens in the Browser Instead of Saving",
  description:
    "A CSV opens in a tab instead of downloading because the response never said attachment. The Content-Disposition header that fixes it, in Next.js, Express, Flask and PHP, plus the browser settings that override it.",
  keywords: [
    "why is my csv file not downloading",
    "csv file download",
    "csv download opens in browser",
    "content-disposition attachment csv",
    "force download csv file",
    "csv opens in new tab instead of downloading",
    "text/csv content type",
    "download csv nextjs",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-download-opens-in-browser" },
  openGraph: {
    title: "Why Your CSV Download Opens in the Browser Instead of Saving | NoCodeCSV",
    description:
      "The browser only saves a file when the response is marked attachment. One header fixes it, and we show the four header combinations we tested.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-download-opens-in-browser",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-23",
    modifiedTime: "2026-10-23",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV Download Opens in the Browser? One Header Missing",
    description:
      "Content-Disposition: attachment is what makes a browser save the file. Here is where to add it, and why report.csv arrives as report.csv.txt.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Why Your CSV Download Opens in the Browser Instead of Saving",
  description:
    "A CSV opens in a browser tab because the HTTP response declared text/csv but not Content-Disposition: attachment. The fix per framework, the RFC 6266 rules behind it, and the browser settings that override the server.",
  url: "https://nocodecsv.com/blog/csv-download-opens-in-browser",
  datePublished: "2026-10-23",
  dateModified: "2026-10-23",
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
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-download-opens-in-browser",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why does my CSV open in a browser tab instead of downloading?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because the response header says what the content is, text/csv, but not what to do with it. RFC 6266 section 4.2 says a response is saved locally only when the disposition type is attachment; without that header the browser applies default processing for the media type, and for text/csv that means displaying the text. Add Content-Disposition: attachment to the response and the same bytes download.",
      },
    },
    {
      "@type": "Question",
      name: "Which header forces a CSV file to download?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Content-Disposition: attachment. Add filename or filename* so the saved file gets a proper name: Content-Disposition: attachment; filename=\"report.csv\". Content-Type: text/csv should still be sent, because it tells the client what the file is, but it is the disposition header that turns a view into a download.",
      },
    },
    {
      "@type": "Question",
      name: "Why is my downloaded file called report.csv.txt?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Something added a second extension. The two usual causes are a browser that trusts the server's Content-Type over the filename, so a file served as text/plain gets .txt appended, and a text editor saving in plain text mode with file extensions hidden, which produces report.csv.txt without the name looking any different in the save dialog. Rename it back to a single .csv extension and check the Content-Type your server sends.",
      },
    },
    {
      "@type": "Question",
      name: "Can I make the file download without changing the server?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sometimes. In Chrome, a site can remember an always-open choice from the download bubble, and clearing it in Settings, Privacy and security, Site settings, Additional content settings, Automatic downloads restores the prompt. That works for your own browser only. If the file must download for every visitor, the header has to change on the server, because the browser has nothing else to act on.",
      },
    },
    {
      "@type": "Question",
      name: "Why does clicking Export CSV open the data in Excel instead of saving it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Excel is registered as the handler for text/csv on that machine, so default processing means handing the response to Excel. The server is behaving correctly and the file is not being saved anywhere. Send Content-Disposition: attachment and the browser saves the bytes first, leaving the user to open the file whenever they want.",
      },
    },
    {
      "@type": "Question",
      name: "Do accented characters get lost in a CSV download?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Two different causes. If the response declares no charset, the browser guesses, and a Windows-1252 byte stream can be read as UTF-8. If the client is Excel, it needs a UTF-8 byte order mark to recognise UTF-8 at all, so export with utf-8-sig rather than plain utf-8. RFC 4180 section 3 registers charset as an optional parameter of text/csv, and the matching header is Content-Type: text/csv; charset=utf-8.",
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
      "position": 1,
      "name": "Home",
      "item": "https://nocodecsv.com",
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://nocodecsv.com/blog",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "CSV Download Opens in the Browser",
      "item": "https://nocodecsv.com/blog/csv-download-opens-in-browser",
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
        <p className="text-blue-600 font-medium">📥 File Operations · 7 min read</p>
        <h1>Why Your CSV Download Opens in the Browser Instead of Saving</h1>
        <p>
          <strong>
            Your server described the file correctly but never told the browser what to do with
            it. RFC 6266 says a response is saved only when the disposition type is
            <code> attachment</code>; without it the browser applies default processing for the
            media type, and for <code>text/csv</code> that means showing the text in a tab.
          </strong>{" "}
          One response header fixes it: <code>Content-Disposition: attachment</code>, with a
          filename. Everything else in this article is about the cases where that header is
          already there and the file still arrives wrong.
        </p>
        <p>
          The symptom has three common shapes, and they are not the same bug. A new tab full of
          comma-separated text means no disposition header. A file that saves as{" "}
          <code>report.csv.txt</code> means the type or the filename was wrong. A file that saves
          correctly but opens with one column, or with <code>cafÃ©</code> instead of{" "}
          <code>café</code>, is a delimiter or encoding problem further down the chain.
        </p>

        <h2>What the browser reads before it decides</h2>
        <p>
          Three headers decide the outcome, and only the middle one is usually missing.
        </p>
        <ul>
          <li>
            <code>Content-Type</code> tells the client what the bytes are. RFC 4180 section 3
            registers the type as <code>text/csv</code>, with <code>charset</code> and{" "}
            <code>header</code> as its only optional parameters. MDN&apos;s list of common MIME
            types gives the same mapping: <code>.csv</code> is <code>text/csv</code>.
          </li>
          <li>
            <code>Content-Disposition</code> tells the client what to do. RFC 6266 section 4.2 is
            explicit: if the disposition type is <code>attachment</code>, the recipient should
            &quot;prompt the user to save the response locally, rather than process it normally
            (as per its media type)&quot;. If it is <code>inline</code>, that &quot;implies
            default processing&quot;. No header at all is the same as inline.
          </li>
          <li>
            <code>Content-Length</code> lets the browser show a progress bar and a file size. It
            does not change the behaviour, but a chunked response with no length is where
            &quot;the download says 0 KB and never finishes&quot; comes from.
          </li>
        </ul>
        <p>
          So a CSV that renders in a tab is not broken, and the browser is not ignoring you. The
          response said &quot;this is text&quot; and nothing more.
        </p>

        <h2>The fix, per stack</h2>
        <p>
          Every framework can set two headers on the response. In a Next.js route handler, return
          a <code>Response</code> with both:
        </p>
        <pre><code>{`// app/api/export/route.ts
export async function GET() {
  const csv = "id,name,amount\\r\\n1,ada,10\\r\\n";

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="report.csv"',
      "Cache-Control": "no-store",
    },
  });
}`}</code></pre>
        <p>
          Express has a method for exactly this, and it sets both headers at once:{" "}
          <code>res.attachment(&quot;report.csv&quot;)</code> then <code>res.send(csv)</code>. In
          Flask, <code>send_file(path, mimetype=&quot;text/csv&quot;, as_attachment=True, download_name=&quot;report.csv&quot;)</code>{" "}
          does the same. In PHP,{" "}
          <code>header(&apos;Content-Disposition: attachment; filename=&quot;report.csv&quot;&apos;)</code>{" "}
          before the output, with <code>header(&apos;Content-Type: text/csv; charset=utf-8&apos;)</code>{" "}
          beside it.
        </p>
        <p>
          Two details worth copying from that snippet. Send CRLF line endings, as RFC 4180 section
          2 requires, because a file written with bare newlines is what makes Excel show every
          record on one line. And write the header row yourself rather than letting a library drop
          it, since RFC 4180 leaves the presence of the header line to the producer.
        </p>

        <h2>We measured the four header combinations</h2>
        <p>
          To check that the disposition header is really the switch, we ran a local HTTP server
          with four endpoints returning identical bytes,{" "}
          <code>id,name,amount</code> plus two records, and read the responses back with curl on
          2026-10-23:
        </p>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 text-left">
                <th className="py-2 pr-4 font-semibold">Endpoint</th>
                <th className="py-2 pr-4 font-semibold">Headers sent</th>
                <th className="py-2 font-semibold">What the client is told to do</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>/plain</code></td>
                <td className="py-2 pr-4"><code>Content-Type: text/csv</code></td>
                <td className="py-2">Nothing. Default processing, so the browser renders it.</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>/attach</code></td>
                <td className="py-2 pr-4">
                  <code>text/csv</code> + <code>Content-Disposition: attachment; filename=&quot;report.csv&quot;</code>
                </td>
                <td className="py-2">Save locally, under that filename.</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-2 pr-4"><code>/inline</code></td>
                <td className="py-2 pr-4">
                  <code>text/csv</code> + <code>Content-Disposition: inline</code>
                </td>
                <td className="py-2">Default processing, same as no header.</td>
              </tr>
              <tr>
                <td className="py-2 pr-4"><code>/octet</code></td>
                <td className="py-2 pr-4">
                  <code>application/octet-stream</code> + <code>attachment</code>
                </td>
                <td className="py-2">Save, but with no idea what the file is.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The fourth row is the shortcut people reach for, and it costs them:{" "}
          <code>application/octet-stream</code> makes the browser download the file, but it also
          removes the hint that this is a CSV, so the operating system has nothing to associate it
          with and the file may arrive with a generic icon and a &quot;how do you want to open
          this&quot; dialog. Keep <code>text/csv</code> and add the disposition header instead.
        </p>

        <h2>Filenames: why the name comes back wrong</h2>
        <p>
          RFC 6266 section 4.3 defines two parameters. <code>filename</code> is the plain one, and{" "}
          <code>filename*</code> takes an RFC 5987 encoded value so that names outside
          ISO-8859-1 survive: <code>filename*=UTF-8&apos;&apos;%E9%94%80%E9%87%8F.csv</code> for a
          Chinese filename. A bare non-ASCII <code>filename</code> is where names turn into
          percent signs or underscores.
        </p>
        <p>
          Quote the filename. An unquoted value containing a space or a comma is legal-looking and
          parses wrong, which is why <code>filename=&quot;Q3 report (final).csv&quot;</code> is the
          safe form. If both forms are present, browsers prefer <code>filename*</code>, and
          servers that support old clients send both.
        </p>

        <h2>When the server is right and the download still misbehaves</h2>
        <p>
          Four client-side causes account for most of the remaining reports.
        </p>
        <ol>
          <li>
            <strong>A remembered always-open choice.</strong> Chrome&apos;s download bubble lets a
            site set &quot;always open files of this type&quot;, and that setting outranks the
            header for that site. It lives under Settings, Privacy and security, Site settings,
            Additional content settings, Automatic downloads. Clearing it restores the save
            prompt.
          </li>
          <li>
            <strong>A double extension.</strong> <code>report.csv.txt</code> happens in two ways:
            a server that sends <code>text/plain</code> and a browser that trusts the type over
            the name, or a text editor saving as plain text while file extensions are hidden, so
            the name looks correct in the dialog. Turning on file name extensions in the file
            manager is the one-second check.
          </li>
          <li>
            <strong>Excel registered as the CSV handler.</strong> Clicking the link opens a
            spreadsheet instead of saving a file, because default processing means &quot;hand it
            to the associated app&quot;. This is expected behaviour with no disposition header,
            and the user often never sees where the file went.
          </li>
          <li>
            <strong>A proxy that rewrites headers.</strong> Some CDNs and corporate proxies replace{" "}
            <code>Content-Type</code> on text-ish responses, and a few strip{" "}
            <code>Content-Disposition</code> on the way out. Compare what your app returns with{" "}
            <code>curl -sI https://your.site/api/export</code> against the browser&apos;s network
            tab: if the headers differ, the header is being lost in transit, not in your code.
          </li>
        </ol>

        <h2>The bytes are right but the file reads wrong</h2>
        <p>
          Once the file saves, the next complaint is usually inside it: everything in one column,
          or accented letters mangled. Both are separate problems with their own checks. A
          one-column file means the delimiter in the file is not the one the reader expects, which
          the guide to <Link href="/blog/csv-opens-in-one-column">a CSV opening in one column</Link>{" "}
          covers, and mangled letters are an encoding mismatch, covered in{" "}
          <Link href="/blog/csv-file-encoding">CSV file encoding</Link>. If you are about to send
          the file to someone else, <Link href="/blog/csv-file-not-uploading">the eight reasons a
          CSV upload is rejected</Link> lists what their importer will check before it accepts
          your export.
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
            RFC 6266, <em>Use of the Content-Disposition Header Field in the Hypertext Transfer
            Protocol</em>, section 4.2 (attachment versus inline) and section 4.3 (filename,
            filename*, RFC 5987 encoding). Retrieved 2026-10-23.
          </li>
          <li>
            RFC 4180, <em>Common Format and MIME Type for CSV Files</em>, section 2 (CRLF record
            separator) and section 3 (registration of <code>text/csv</code> with optional{" "}
            <code>charset</code> and <code>header</code> parameters). Retrieved 2026-10-23.
          </li>
          <li>
            MDN Web Docs, <em>Content-Disposition</em> header reference, and{" "}
            <em>Common MIME types</em> (<code>.csv</code> to <code>text/csv</code>). Retrieved
            2026-10-23.
          </li>
          <li>
            Local header probe, 2026-10-23: Python 3.13.5 <code>http.server</code> on
            127.0.0.1:8791, four endpoints, headers read with <code>curl -D -</code>. Output
            reproduced in the table above.
          </li>
        </ul>

        <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Check the File You Just Downloaded</h2>
          <p className="text-blue-100 mb-5">
            Drop the CSV into the analyzer and it reports the delimiter, the encoding, the column
            types and the row count it actually parsed, which is the fastest way to see whether
            the download or the reader is at fault.
          </p>
          <Link href="/tools/csv-analyzer">
            <Button size="lg" variant="secondary" className="text-base px-8">
              Analyze Your CSV Free
            </Button>
          </Link>
        </div>
        <RelatedPosts slug="csv-download-opens-in-browser" />
      </article>
    </>
  );
}
