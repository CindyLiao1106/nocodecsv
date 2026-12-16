import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RelatedPosts } from "@/components/blog/related-posts";

export const metadata: Metadata = {
  title: "CSV to KML: Plot a CSV of Coordinates on Google Earth (2026)",
  description: "My Maps imports a CSV with latitude and longitude columns directly, up to 2,000 rows. When you do need a KML file, here is the smallest one that works and the longitude-first order that catches everyone.",
  keywords: ["csv to kml", "convert csv to kml", "csv to google earth", "csv latitude longitude to kml", "kml from csv coordinates", "csv to kmz"],
  alternates: { canonical: "https://nocodecsv.com/blog/csv-to-kml" },
  openGraph: {
    title: "CSV to KML: Plot a CSV of Coordinates on Google Earth | NoCodeCSV",
    description: "Two destinations, two answers: My Maps takes the CSV straight, Google Earth needs KML. Plus the longitude-first coordinate order that swaps your pins.",
    type: "article",
    url: "https://nocodecsv.com/blog/csv-to-kml",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-10-22",
    modifiedTime: "2026-10-22",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSV to KML: Coordinates on a Map, Correctly",
    description: "The lon,lat order trap, the 2,000-row import limit, and a 15-line script that writes valid KML.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CSV to KML: Plot a CSV of Coordinates on Google Earth",
  description: "My Maps imports a CSV with latitude and longitude directly, up to 2,000 rows. When you need a KML file, here is the smallest one that works and the coordinate order that catches everyone.",
  url: "https://nocodecsv.com/blog/csv-to-kml",
  datePublished: "2026-10-22",
  dateModified: "2026-10-22",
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
  mainEntityOfPage: "https://nocodecsv.com/blog/csv-to-kml",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do I need KML to put a CSV on a map?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not for Google My Maps, which imports CSV, TSV, KML, KMZ, GPX, XLSX and Google Sheets directly, as long as one column holds latitude and longitude, an address, a place name, or WKT geometry. You need KML when the destination accepts only KML: Google Earth, most GIS and CAD tools, and any deliverable you hand to someone else as a single layer file.",
      },
    },
    {
      "@type": "Question",
      name: "Why are my points in the wrong place after converting CSV to KML?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Almost always because latitude and longitude were written in the wrong order. A KML coordinate tuple is longitude first, then latitude, then optional altitude, in that order, per Google's KML reference. Most GPS exports and most spreadsheets list latitude first, so a straight copy puts 51.5 (a latitude) where the longitude belongs and the point lands in the wrong hemisphere.",
      },
    },
    {
      "@type": "Question",
      name: "How many rows can I import into Google My Maps?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Google's own help says not to import files with more than 2,000 rows. Unzipped KML and KMZ files can be up to 5 MB, and other file types up to 40 MB. Above those limits the import either fails or silently truncates, so split the CSV into batches by region or by date range.",
      },
    },
    {
      "@type": "Question",
      name: "What coordinate format does KML expect?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Decimal degrees. Longitude runs from -180 to 180 and latitude from -90 to 90, so a western or southern position is negative. Degrees, minutes and seconds are not accepted in a coordinates element; convert 51 degrees 30 minutes 26 seconds north to 51.5072 first. Altitude is optional, in metres above sea level, and the three values in a tuple are separated by commas with no spaces.",
      },
    },
    {
      "@type": "Question",
      name: "How do I add attributes such as name and phone to each point?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Put them in an ExtendedData block inside the Placemark, using Data elements with a name attribute and a value. They travel with the file, appear in Google Earth's properties panel, and survive a hand-off to a client without a separate spreadsheet. A short description in the description element is enough if a human only needs to read it.",
      },
    },
    {
      "@type": "Question",
      name: "CSV, KML or KMZ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "CSV is the working file, KML is the map file, and KMZ is a KML zipped together with its icons and images. Pick KML for anything text-only and readable, and KMZ when the file carries custom icons or a large number of placemarks and you want one smaller attachment to email.",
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
      "item": "https://nocodecsv.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://nocodecsv.com/blog"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "CSV to KML",
      "item": "https://nocodecsv.com/blog/csv-to-kml"
    }
  ]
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
      <p className="text-blue-600 font-medium">🗺️ Format Conversion · 8 min read</p>
      <h1>CSV to KML: Plot a CSV of Coordinates on Google Earth</h1>
      <p><strong>If you are going to Google My Maps, you may not need KML at all: My Maps imports a CSV with a latitude and longitude column directly, up to 2,000 rows.</strong> You need a KML file when the destination only reads KML, which includes Google Earth, most GIS tools, and a deliverable you send to somebody else as one layer. Either way the hard part is the same: your spreadsheet almost certainly lists latitude first, and KML wants longitude first.</p>
      <p>That single ordering rule accounts for most of the "my pins are in the ocean" reports. The rest are degrees-minutes-seconds left unconverted, a sign dropped from a western longitude, or a file over the row limit that imported without complaint and lost half its points.</p>

      <h2>First, Check Whether You Need KML at All</h2>
      <p>Google's My Maps help page lists the file types it accepts: CSV, TSV, KML, KMZ, GPX, XLSX and Google Sheets. For a CSV it needs one column it can position a point from, and it accepts any of these:</p>
      <ul>
        <li>a latitude column and a longitude column</li>
        <li>a full address, which it geocodes</li>
        <li>a place name</li>
        <li>a WKT geometry column literally named <code>WKT</code></li>
      </ul>
      <p>The same page gives the limits in plain numbers: do not import files with more than 2,000 rows, unzipped KML and KMZ files can be up to 5 MB, and other file types up to 40 MB. If your CSV is 40,000 delivery stops, My Maps is the wrong tool regardless of format; you want a real GIS layer, or several maps split by region.</p>
      <p>So the decision tree is short. Sharing a quick view with a colleague: upload the CSV to My Maps. Handing a file to a client, opening it in Google Earth, feeding a CAD or GIS workflow, or archiving one self-contained layer: build KML.</p>

      <h2>The Coordinate Order Trap</h2>
      <p>Google's KML reference defines a <code>&lt;coordinates&gt;</code> tuple as "floating point values for longitude, latitude, and altitude (in that order)", with longitude between -180 and 180 and latitude between -90 and 90, no spaces between the values. Longitude first. Always.</p>
      <p>Now look at a typical CSV exported from a phone app, a fleet tracker or a CRM with a geocoding step. The columns are usually <code>Latitude, Longitude</code>, in that order, because that is how people say it. Concatenate them in column order and every point is mirrored across the diagonal. The map still renders. It just shows your London depot somewhere in the Indian Ocean, and the first reaction is to blame the data.</p>
      <p>Two cheap checks catch it before anyone sees the map. Confirm that the first number in every tuple is between -180 and 180 and the second between -90 and 90: if the "longitude" column tops out at 90 or the "latitude" column goes past 90, the columns are swapped. Then plot one known point, a head office with an address you can check, and see if it lands on the right street.</p>

      <h2>The Smallest KML File That Works</h2>
      <p>KML is XML with a namespace, a Document, and one Placemark per point. This is the whole structure:</p>
      <pre><code>{`<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>Depots</name>
    <Placemark>
      <name>Bristol</name>
      <description>Orders: 142</description>
      <Point>
        <coordinates>-2.5879,51.4545,0</coordinates>
      </Point>
    </Placemark>
  </Document>
</kml>`}</code></pre>
      <p>Read that coordinate again: -2.5879 is longitude, 51.4545 is latitude, and 0 is altitude in metres. Bristol's longitude is negative because it is west of Greenwich; the same file with <code>2.5879</code> puts the pin in France.</p>
      <p>Keep the namespace exactly as written. A KML file without <code>xmlns="http://www.opengis.net/kml/2.2"</code> is XML that Google Earth may refuse to open, and the error message says nothing useful about namespaces.</p>

      <h2>A Script That Reads the CSV and Writes the KML</h2>
      <p>Fifteen lines, standard library only, no API key:</p>
      <pre><code>{`import csv
from xml.sax.saxutils import escape

marks = []
with open("sites.csv", newline="", encoding="utf-8-sig") as f:
    for row in csv.DictReader(f):
        lat = float(row["Latitude"])
        lon = float(row["Longitude"])
        name = escape(row.get("Name", "").strip())
        marks.append(
            "<Placemark><name>" + name + "</name>"
            "<Point><coordinates>" + f"{lon},{lat},0" + "</coordinates></Point>"
            "</Placemark>"
        )

kml = ('<?xml version="1.0" encoding="UTF-8"?>'
       '<kml xmlns="http://www.opengis.net/kml/2.2"><Document>'
       + "".join(marks) + "</Document></kml>")

open("sites.kml", "w", encoding="utf-8").write(kml)`}</code></pre>
      <p>Note the deliberate reversal: the CSV columns are read as <code>lat</code> and <code>lon</code> by name, then written <code>lon,lat</code> into the tuple. Naming the variables after what they hold is what stops the swap from creeping back in when the file changes.</p>
      <p><code>escape()</code> handles the ampersands and angle brackets that appear the moment a place name is "Smith & Sons" or a note contains a comparison. Without it the XML is malformed and the failure is a parser error with no line number.</p>

      <h2>Carrying the Attributes Across</h2>
      <p>A pin with no data is a dot. If the CSV has order counts, phone numbers or status columns, put them in the Placemark so they travel with the file and show in Google Earth's properties panel:</p>
      <pre><code>{`<Placemark>
  <name>Bristol</name>
  <ExtendedData>
    <Data name="orders"><value>142</value></Data>
    <Data name="status"><value>active</value></Data>
  </ExtendedData>
  <Point><coordinates>-2.5879,51.4545,0</coordinates></Point>
</Placemark>`}</code></pre>
      <p>Google Earth renders ExtendedData as a table, which is usually enough for a client review. If a person only needs to read one line about the point, a plain <code>&lt;description&gt;</code> is simpler and shows in the balloon.</p>

      <h2>Cleaning the Coordinates Before You Convert</h2>
      <p>Coordinate columns fail in a small number of predictable ways, and all of them produce a map that looks plausible but is wrong.</p>
      <ol>
        <li><strong>Degrees, minutes, seconds.</strong> <code>51°30&apos;26"N</code> cannot go into a coordinates tuple. Convert to 51.5072 first. A converter that accepts the string and returns NaN will usually drop the point silently rather than fail.</li>
        <li><strong>Letters in the values.</strong> <code>51.4545 N</code> and <code>2.5879 W</code> carry the hemisphere as a letter instead of a sign, and a naive float conversion throws. Strip the letter and negate when it is S or W.</li>
        <li><strong>Missing altitude.</strong> The third value is optional. <code>lon,lat</code> is valid; <code>lon,lat,</code> with a trailing comma is not.</li>
        <li><strong>Blank rows and duplicate points.</strong> A CSV exported from a form has empty rows, and 300 duplicate pins at one address turn the map into a blob. The <Link href="/blog/how-to-clean-dirty-csv-data">dirty data clean-up guide</Link> covers both, and <Link href="/blog/remove-duplicates-from-csv">removing duplicates</Link> is a two-minute pass before conversion.</li>
      </ol>
      <p>Look at the raw column values before anything else. The <Link href="/tools/csv-analyzer">CSV analyzer</Link> reports each column's inferred type, so a "latitude" column that it reads as text is a signal that letters, degree symbols or stray spaces are in there. A sample file with quoted commas and mixed types is in the <Link href="/blog/csv-file-example">CSV example set</Link> if you want something to test the script against.</p>

      <h2>KML or KMZ</h2>
      <p>KMZ is a zip containing one KML file plus whatever it references, commonly custom icons. A text-only layer is often smaller as plain KML and is readable in any editor, which matters when something looks wrong and you need to inspect the coordinates yourself. Choose KMZ when the layer carries icons or runs into the thousands of placemarks, and when you want a single compact attachment instead of a folder. Rename a .kmz to .zip and unzip it to see exactly what is inside.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Do I need KML to put a CSV on a map?</h3>
      <p>Not for Google My Maps, which imports CSV, TSV, KML, KMZ, GPX, XLSX and Google Sheets as long as one column holds latitude and longitude, an address, a place name, or WKT. You need KML when the destination is Google Earth, a GIS or CAD tool, or a single-layer deliverable you hand to someone else.</p>
      <h3>Why are my points in the wrong place after converting CSV to KML?</h3>
      <p>Almost always a latitude and longitude swap. A KML tuple is longitude first, then latitude, then optional altitude. Most CSVs list latitude first, so a straight copy puts the latitude where the longitude belongs.</p>
      <h3>How many rows can I import into Google My Maps?</h3>
      <p>Google's help says not to import files with more than 2,000 rows. Unzipped KML and KMZ can be up to 5 MB and other file types up to 40 MB. Beyond that, split the file by region or date.</p>
      <h3>What coordinate format does KML expect?</h3>
      <p>Decimal degrees: longitude -180 to 180, latitude -90 to 90, so west and south are negative. No degrees-minutes-seconds. Altitude is optional, in metres. Values in a tuple are comma separated with no spaces.</p>
      <h3>How do I add name and phone to each point?</h3>
      <p>Use an ExtendedData block with Data elements inside the Placemark. They travel with the file and appear in Google Earth's properties panel. A short description element is enough if a person only needs to read one line.</p>
      <h3>CSV, KML or KMZ?</h3>
      <p>CSV is the working file, KML is the map file, KMZ is KML zipped with its icons and images. Plain KML for text-only layers you may need to inspect; KMZ when icons are involved or the layer is large and you want one attachment.</p>

      <div className="not-prose my-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">Check the Coordinate Columns First</h2>
        <p className="text-blue-100 mb-5">The analyzer shows whether your latitude and longitude columns are really numbers, or text hiding degree symbols and hemisphere letters.</p>
        <Link href="/tools/csv-analyzer"><Button size="lg" variant="secondary" className="text-base px-8">Analyze Your CSV Free</Button></Link>
      </div>
      <RelatedPosts slug="csv-to-kml" />
    </article>
    </>
  );
}
