import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV to iCal: Turn a Spreadsheet of Dates Into a Calendar File",
  description: "An .ics file is RFC 5545 text, and four rules decide whether your events import or vanish: CRLF line endings, the DTSTART format, escaped commas, and a unique UID.",
  keywords: ["csv to ical", "csv to ics", "convert csv to calendar", "ical file format", "import spreadsheet dates into google calendar", "generate ics from csv"],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-to-ical" },
  openGraph: {
    title: "CSV to iCal: Spreadsheet Dates to a Calendar File | NoCodeCSV",
    description: "RFC 5545 in practice: the VEVENT skeleton, the all-day end date that is exclusive, and why a folder of correct events can still import as nothing.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-to-ical",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-11-10",
    modifiedTime: "2026-11-10",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV to iCal: Dates Into a Calendar File",
    description: "CRLF, DTSTART, escaping, UID. The four rules that make an .ics import instead of disappearing.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV to iCal: Turn a Spreadsheet of Dates Into a Calendar File",
  description: "An .ics file is RFC 5545 text. The VEVENT skeleton, the DTSTART formats, the escaping rules, and the mistakes that make a calendar import silently drop events.",
  url: "https://nocodecsv.com/blog/csv-to-ical",
  datePublished: "2026-11-10",
  dateModified: "2026-11-10",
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
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-to-ical",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is an iCal file, in one sentence?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An iCal file, usually named with an .ics extension, is a plain-text calendar defined by RFC 5545: a VCALENDAR block containing one or more VEVENT blocks, where every line is a property name, a colon and a value. Google Calendar, Apple Calendar, Outlook and Thunderbird all import and export it.",
      },
    },
    {
      "@type": "Question",
      name: "Why do my events disappear when I import the .ics file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The usual causes are a missing or duplicated UID, a DTSTART whose format does not match what the property declares, line endings written as LF instead of CRLF, or a file saved as .ics that is still comma separated underneath. Calendars that parse a file strictly will import zero events and report nothing rather than import the good ones.",
      },
    },
    {
      "@type": "Question",
      name: "How should dates be written in DTSTART?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "As a basic-format timestamp with no separators: YYYYMMDD for a date, and YYYYMMDDTHHMMSS for a local time, optionally followed by Z for UTC. So 9am on 15 March 2026 in UTC is 20260315T090000Z. ISO strings with hyphens or colons are not valid in this property and will be rejected or parsed as text.",
      },
    },
    {
      "@type": "Question",
      name: "Why is the end date of an all-day event one day later than I expected?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because an all-day event declared with VALUE=DATE has an exclusive DTEND, following the same convention as DTEND in RFC 5545. An event covering 15 March is written with DTSTART;VALUE=DATE:20260315 and DTEND;VALUE=DATE:20260316. Using the same date for both produces either a zero-length event or an event that some clients drop.",
      },
    },
    {
      "@type": "Question",
      name: "Do commas and semicolons in an event title need escaping?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. In a TEXT value such as SUMMARY or LOCATION, a comma, a semicolon and a backslash must each be preceded by a backslash, and a line break is written as the two characters \\n. An unescaped comma usually truncates the title at that point, and a semicolon can split a structured value into pieces the client cannot reassemble.",
      },
    },
    {
      "@type": "Question",
      name: "How many events can one .ics file hold?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The format sets no maximum, but importers do. Large files take longer to parse and some services cap a single import, so past a few thousand events it is more reliable to split the file by month or by category and import the parts. Each part keeps its own VCALENDAR wrapper and its own set of UIDs.",
      },
    },
  ],
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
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
      "name": "CSV to iCal",
      "item": "https://nocodecsv.com/blog/csv-to-ical",
    },
  ],
};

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
      <p className="text-blue-600 font-medium">📅 Format Conversion · 7 min read</p>
      <h1>CSV to iCal: Turn a Spreadsheet of Dates Into a Calendar File</h1>
      <p><strong>An .ics file is not a converted spreadsheet. It is a small text document defined by RFC 5545, and a calendar either fits those rules or it does not import.</strong> Five lines of skeleton carry a working event; the difficulty is in four rules that fail silently: line endings, the date format, escaped punctuation, and a unique identifier per event.</p>
      <p>If you have a list of dates in a CSV and want them in Google Calendar, Apple Calendar or Outlook, you have two routes. Import the CSV into a calendar that reads CSV, which almost none of them do, or write the .ics yourself. The second route is about twenty lines of Python and produces a file that works everywhere.</p>

      <h2>The Smallest Valid Calendar</h2>
      <p>This whole block is a complete, importable file with one event:</p>
      <pre><code>{`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//NoCodeCSV//CSV to iCal//EN
CALSCALE:GREGORIAN
BEGIN:VEVENT
UID:20260315-0930-site-visit@example.com
DTSTAMP:20260301T120000Z
DTSTART:20260315T093000Z
DTEND:20260315T110000Z
SUMMARY:Site visit - Bristol depot
LOCATION:Unit 4, Avonmouth
END:VEVENT
END:VCALENDAR`}</code></pre>
      <p>Four properties are non-negotiable. <code>VERSION:2.0</code> because version 1 files are treated as something else entirely. <code>PRODID</code> because it identifies what wrote the file, and some clients refuse a calendar without it. <code>UID</code> because that string is how a calendar recognises an event it has seen before. <code>DTSTAMP</code> because it records when the event object was created.</p>
      <p>The rest is optional, which is worth knowing when a file imports but looks bare: a <code>SUMMARY</code> missing means an untitled block on the calendar, not an error.</p>

      <h2>Line Endings Are Part of the Format</h2>
      <p>RFC 5545 requires each content line to end with CRLF, the carriage return and line feed pair. Most editors on macOS and Linux write LF only. Many importers tolerate LF, which is exactly why this problem is hard to learn: a file built on a Mac works locally and fails on a client, or the reverse.</p>
      <p>Writing with Python's <code>csv</code>-free route makes it explicit: open the file with <code>newline=""</code> and join lines with <code>"\\r\\n"</code>. If you are hand-editing, check the bytes rather than trusting the editor. A file with no carriage returns is worth rebuilding before you spend an hour on the other three rules.</p>

      <h2>DTSTART: The Date Format Nobody Guesses</h2>
      <p>Dates inside an .ics are basic format, meaning no separators at all. Compare:</p>
      <div className="not-prose overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-4 font-semibold">What you have</th>
              <th className="py-2 pr-4 font-semibold">What goes in the file</th>
              <th className="py-2 font-semibold">Property</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>2026-03-15</code></td><td className="py-2 pr-4"><code>20260315</code></td><td className="py-2"><code>DTSTART;VALUE=DATE:</code></td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>2026-03-15 09:30</code></td><td className="py-2 pr-4"><code>20260315T093000</code></td><td className="py-2">Floating local time</td></tr>
            <tr className="border-b border-zinc-200"><td className="py-2 pr-4"><code>2026-03-15 09:30 UTC</code></td><td className="py-2 pr-4"><code>20260315T093000Z</code></td><td className="py-2">The trailing Z means UTC</td></tr>
            <tr><td className="py-2 pr-4"><code>2026-03-15 09:30 +01:00</code></td><td className="py-2 pr-4"><code>20260315T083000Z</code></td><td className="py-2">Convert, then use Z</td></tr>
          </tbody>
        </table>
      </div>
      <p>Two choices follow from that table. A timestamp ending in <code>Z</code> is absolute: every client shows it at the correct local hour. A timestamp with no <code>Z</code> is floating, meaning 9:30 stays 9:30 no matter where the calendar is opened. A <code>TZID</code> parameter would give a named zone, but it requires a <code>VTIMEZONE</code> block in the file, and getting those rules wrong is a longer detour than converting your times to UTC once.</p>
      <p>For a spreadsheet full of local times and a worldwide audience, floating is usually the better answer. For booking systems and anything with a deadline, use UTC.</p>

      <h2>All-Day Events and the Exclusive End Date</h2>
      <p>An all-day event uses <code>VALUE=DATE</code>, and its <code>DTEND</code> is exclusive. One day, 15 March:</p>
      <pre><code>{`DTSTART;VALUE=DATE:20260315
DTEND;VALUE=DATE:20260316`}</code></pre>
      <p>Reusing <code>20260315</code> for both produces a zero-length event. Some clients show it as a one-day banner, others drop it, and a batch imported that way looks like a file with missing rows. Adding one day to the end is the whole fix, and it is the single mistake that comes up most in calendar imports.</p>

      <h2>Escaping: Commas, Semicolons, Backslashes</h2>
      <p>Inside a TEXT value such as <code>SUMMARY</code>, <code>LOCATION</code> or <code>DESCRIPTION</code>, three characters are structural and must be escaped with a backslash: the comma, the semicolon, and the backslash itself. A line break becomes a literal <code>\\n</code>.</p>
      <p>A title like <code>Review, final</code> written unescaped is truncated by strict parsers at the comma. A location like <code>Hall B; gate 3</code> is worse, because the semicolon is the separator for structured values and the client may try to read what follows as another component.</p>
      <pre><code>{`SUMMARY:Review\\, final
LOCATION:Hall B\\; gate 3
DESCRIPTION:Agenda:\\n1. Budget\\n2. Schedule`}</code></pre>
      <p>Escaping is cheap when you write it in code and easy to forget when you build the file in a spreadsheet with string concatenation. If you are assembling lines in Excel, the escaping step belongs in a helper column, not in your head.</p>

      <h2>The Script</h2>
      <p>Standard library, CRLF endings, UTC timestamps, exclusive end dates, and escaping handled in one place:</p>
      <pre><code>{`import csv, hashlib
from datetime import datetime, timedelta

def esc(s):
    return (s.replace("\\\\", "\\\\\\\\").replace(";", "\\\\;")
             .replace(",", "\\\\,").replace("\\n", "\\\\n"))

def dt(value):
    """'2026-03-15 09:30' -> '20260315T093000Z' (input treated as UTC)"""
    return datetime.fromisoformat(value.strip()).strftime("%Y%m%dT%H%M%SZ")

def day(value):
    return datetime.fromisoformat(value.strip()).strftime("%Y%m%d")

events = []
with open("events.csv", newline="", encoding="utf-8-sig") as f:
    for row in csv.DictReader(f):
        uid = hashlib.sha1((row["title"] + row["start"]).encode()).hexdigest()[:16]
        if row.get("all_day", "").strip().lower() in ("1", "yes", "true"):
            start = "DTSTART;VALUE=DATE:" + day(row["start"])
            end = "DTEND;VALUE=DATE:" + day(
                (datetime.fromisoformat(row["start"].strip())
                 + timedelta(days=1)).isoformat())
        else:
            start = "DTSTART:" + dt(row["start"])
            end = "DTEND:" + dt(row["end"])
        events += [
            "BEGIN:VEVENT",
            "UID:" + uid + "@nocodecsv.com",
            "DTSTAMP:20260301T000000Z",
            start, end,
            "SUMMARY:" + esc(row["title"]),
            "END:VEVENT",
        ]

ics = ["BEGIN:VCALENDAR", "VERSION:2.0",
       "PRODID:-//NoCodeCSV//CSV to iCal//EN"] + events + ["END:VCALENDAR"]
open("events.ics", "w", newline="", encoding="utf-8").write("\\r\\n".join(ics) + "\\r\\n")`}</code></pre>
      <p>The <code>dt</code> helper treats your column as UTC, which is the assumption to make explicit rather than accidental. If the times are local, convert them before they reach this function.</p>
      <p>The <code>UID</code> is derived from the title and start time, which gives the same event the same identifier on every run. That matters more than it looks. Re-import a file with fresh UIDs and the calendar gains duplicates; re-import one with stable UIDs and the calendar updates the existing events.</p>

      <h2>Test With Three Events, Not Three Hundred</h2>
      <p>Build a file with three events: one all-day, one with a comma in the title, one that crosses midnight. Import it, then check the calendar for four things. The all-day event occupies exactly one day. The title shows its comma. The overnight event ends on the next date rather than at 00:00. And the count of imported events matches the count in your CSV.</p>
      <p>If the import returns nothing at all, suspect line endings first and UIDs second. If it returns the events with empty titles, the problem is on the <code>SUMMARY</code> line, usually an unescaped character that ended the value early.</p>
      <p>Spreadsheet side problems tend to arrive before the calendar does: dates reformatted on save, leading zeros lost from times, blank rows from a trailing newline. The <Link href="/blog/csv-date-format-keeps-changing">date format that changes on save</Link> and <Link href="/blog/remove-blank-rows-from-csv">blank row removal</Link> cover both. If you want a reference file to test against, the <Link href="/blog/csv-file-example">CSV example set</Link> has quoted fields and mixed types.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>What is an iCal file, in one sentence?</h3>
      <p>A plain-text calendar defined by RFC 5545: a <code>VCALENDAR</code> block holding one or more <code>VEVENT</code> blocks, where each line is a property name, a colon and a value. The extension is usually .ics.</p>
      <h3>Why do my events disappear on import?</h3>
      <p>Missing or duplicated UID, a <code>DTSTART</code> format that does not match its declared value type, LF instead of CRLF line endings, or a file that is still comma separated underneath the .ics name. Strict parsers import zero events and report nothing.</p>
      <h3>How should dates be written?</h3>
      <p><code>YYYYMMDD</code> for a date and <code>YYYYMMDDTHHMMSS</code> for a local time, with a trailing <code>Z</code> for UTC. No hyphens, no colons.</p>
      <h3>Why is the all-day end date one day later?</h3>
      <p><code>DTEND</code> is exclusive, so a single day on 15 March needs an end of <code>20260316</code>. Reusing the same date gives a zero-length event.</p>
      <h3>Do commas in titles need escaping?</h3>
      <p>Yes, along with semicolons and backslashes. A line break inside a description is written as <code>\\n</code>. Unescaped commas truncate the value.</p>
      <h3>How many events fit in one file?</h3>
      <p>The format has no limit; importers do. Past a few thousand events, split by month or category and import the parts, each with its own wrapper and its own UIDs.</p>

      <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">Fix the Dates Before the Calendar</h2>
        <p className="text-blue-100 mb-5">Half of every calendar import failure starts in the spreadsheet: a date column stored as text, a time that lost its leading zero. Check both in one pass.</p>
        <Link href="/tools/csv-analyzer"><Button size="lg" variant="secondary" className="text-base px-8">Analyze Your CSV Free</Button></Link>
      </div>
      <RelatedPosts slug="csv-to-ical" />
    </article>
    </>
  );
}
