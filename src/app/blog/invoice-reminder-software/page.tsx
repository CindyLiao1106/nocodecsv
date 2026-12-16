import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata: Metadata = {
  title: "Invoice Reminder Software: What It Costs in 2026",
  description:
    "Real prices for invoice reminder software, checked on 7 Dec 2026: Billdu from $4.99, SolidInvoice from $8, QuickBooks $25.50, Xero $59. Plus when you do not need any of it.",
  keywords: [
    "invoice reminder software",
    "invoice reminder tool",
    "automated invoice reminders",
    "payment reminder software",
    "overdue invoice reminder",
  ],
  alternates: { canonical: "https://nocodecsv.com/blog/invoice-reminder-software" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "Invoice Reminder Software: What It Costs in 2026",
    description:
      "Real prices checked on 7 Dec 2026, plus the case where a spreadsheet beats every tool on this page.",
    type: "article",
    url: "https://nocodecsv.com/blog/invoice-reminder-software",
    siteName: "NoCodeCSV",
    locale: "en_US",
    publishedTime: "2026-12-07",
    modifiedTime: "2026-12-07",
    authors: ["NoCodeCSV Team"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Invoice Reminder Software: What It Costs in 2026",
    description: "Real prices checked on 7 Dec 2026, and when a spreadsheet is the better answer.",
    images: ["https://nocodecsv.com/og-image.png"],
  },
};

const faqs = [
  {
    q: "What is the best program to keep track of invoices?",
    a: "If you already run your books in QuickBooks or Xero, use the reminders built into them — they are included and need no second subscription. If you only need reminders, a lighter tool such as Billdu ($4.99–$27.99/month) or SolidInvoice ($8–$33/month) costs less than adding a full accounting suite.",
  },
  {
    q: "Can you automate invoice reminders in QuickBooks?",
    a: "Yes. QuickBooks Online has automatic reminders under Settings → Sales → Reminders, where you set how many days before and after the due date a reminder goes out. The feature is included in every paid plan (Simple Start from $25.50/month at the time of writing).",
  },
  {
    q: "How do I send a reminder for an invoice?",
    a: "Three sentences are enough: restate the invoice number and amount, state the due date that has passed, and ask for a specific action with a date. Send it from the same thread as the original invoice so the client sees the history — a reminder sent as a fresh email reads like a new request.",
  },
  {
    q: "What is the best free app for payment reminders?",
    a: "SolidInvoice has a free tier that covers invoicing and reminders for a single business, and self-hosting it is free without limits if you can run a server. For most small businesses the real free option is a spreadsheet plus a saved email template — that costs nothing and works until you are sending more than roughly 20 invoices a month.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://nocodecsv.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://nocodecsv.com/blog" },
        { "@type": "ListItem", position: 3, name: "Invoice reminder software" },
      ],
    },
    {
      "@type": "Article",
      headline: "Invoice Reminder Software: What It Costs in 2026",
      description:
        "Verified prices for invoice reminder software, plus the case where a spreadsheet is the better answer.",
      datePublished: "2026-12-07",
      dateModified: "2026-12-07",
      author: { "@type": "Organization", name: "NoCodeCSV" },
      publisher: { "@type": "Organization", name: "NoCodeCSV" },
      mainEntityOfPage: "https://nocodecsv.com/blog/invoice-reminder-software",
    },
    { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

export default function Page() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <Breadcrumbs withJsonLd={false} items={[{ name: "Blog", href: "/blog" }, { name: "Invoice reminder software" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <h1 className="text-3xl md:text-4xl font-bold mb-6">
        Invoice Reminder Software: What It Actually Costs in 2026
      </h1>

      <p className="text-lg mb-6">
        <strong>
          Prices run from $0 to $59 a month, and the cheapest option is usually the accounting suite you already
          pay for.
        </strong>{" "}
        QuickBooks, Xero and Billdu all include automatic reminders; dedicated tools charge $8–$33 a month for the
        same job with fewer features. The table below lists what each one costs, checked on 7 December 2026 — and
        the section after it covers the case where none of them is worth paying for.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">The prices, checked 7 December 2026</h2>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-left">
              <th className="py-2 pr-3">Tool</th>
              <th className="py-2 pr-3">Built for</th>
              <th className="py-2 pr-3">Published price</th>
              <th className="py-2">Automatic reminders</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-3 font-medium">Billdu</td>
              <td className="py-2 pr-3">Freelancers, very small teams</td>
              <td className="py-2 pr-3">$4.99–$27.99 /mo</td>
              <td className="py-2">Yes</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-3 font-medium">SolidInvoice</td>
              <td className="py-2 pr-3">Small business, self-host option</td>
              <td className="py-2 pr-3">Free · $8 · $16 · $33 /mo</td>
              <td className="py-2">Yes</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-3 font-medium">QuickBooks Online</td>
              <td className="py-2 pr-3">Full bookkeeping</td>
              <td className="py-2 pr-3">$25.50 · $42 · $102 /mo</td>
              <td className="py-2">Yes, included</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-3 font-medium">Xero</td>
              <td className="py-2 pr-3">Full bookkeeping</td>
              <td className="py-2 pr-3">$59 /mo (Growing), $97 /mo (Established)</td>
              <td className="py-2">Yes, included</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-3 font-medium">Chaser</td>
              <td className="py-2 pr-3">Credit control add-on</td>
              <td className="py-2 pr-3">Not published — quote only</td>
              <td className="py-2">Yes, this is its only job</td>
            </tr>
            <tr className="border-b border-zinc-200">
              <td className="py-2 pr-3 font-medium">Invoiced</td>
              <td className="py-2 pr-3">B2B billing at volume</td>
              <td className="py-2 pr-3">Not published — quote only</td>
              <td className="py-2">Yes</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-zinc-600 mb-8">
        Prices are the vendors&rsquo; own published figures on 7 December 2026, before tax and excluding annual
        discounts. Where a vendor does not publish a number we say so rather than guess.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">The thing nobody selling this will tell you</h2>
      <p className="mb-4">
        A reminder tool does not get you paid. It gets your invoice seen again. The two problems look identical
        from the inside and are completely different:
      </p>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>
          <strong>Forgotten invoice.</strong> The client would have paid, they just lost it. A reminder fixes this
          in one email, and any tool works — including a saved template.
        </li>
        <li>
          <strong>Client who cannot pay.</strong> More reminders make you the person chasing money they do not
          have. No software fixes this; only payment terms do.
        </li>
      </ul>
      <p className="mb-6">
        If you cannot say which of the two you have, do not buy software yet — export your invoice list, sort by
        days overdue, and look at whether the same three names appear every month. That is a{" "}
        <Link href="/blog/check-csv-file-for-errors" className="underline">
          five-minute spreadsheet job
        </Link>
        , and it tells you more than any trial will.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">When you do not need any of this</h2>
      <p className="mb-4">
        Under roughly 20 invoices a month, a spreadsheet plus three saved emails is faster than setting up a tool,
        and costs nothing. The setup that works:
      </p>
      <ol className="list-decimal pl-6 mb-6 space-y-2">
        <li>One sheet: invoice number, client, amount, due date, days overdue.</li>
        <li>Three email templates: day 1 after due, day 7, day 14. Shorter each time.</li>
        <li>A calendar entry every Monday to sort the sheet and send the day-1 emails.</li>
      </ol>
      <p className="mb-6">
        The break-even is real: at about 20 invoices a month the Monday routine takes 40 minutes, which is when
        $8 a month for SolidInvoice starts being the cheaper option.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">What to check before you pay</h2>
      <ul className="list-disc pl-6 mb-8 space-y-2">
        <li>
          <strong>Does it send from your own domain?</strong> Reminders from a strange address get filed as spam by
          the client&rsquo;s finance team.
        </li>
        <li>
          <strong>Can you edit the wording per client?</strong> A fixed template reads like a dunning letter; a
          sentence you wrote reads like a person.
        </li>
        <li>
          <strong>Does it stop when payment arrives?</strong> Tools that keep reminding after you have been paid are
          how you lose a client you already had.
        </li>
        <li>
          <strong>Can you export the history?</strong> If you ever move, the reminder trail is evidence that you
          chased in good faith.
        </li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">Questions people actually search</h2>
      <div className="space-y-6 mb-10">
        {faqs.map((f) => (
          <div key={f.q}>
            <h3 className="font-semibold mb-2">{f.q}</h3>
            <p className="text-zinc-700">{f.a}</p>
          </div>
        ))}
      </div>

      <div className="border-t border-zinc-200 pt-6">
        <p className="text-sm text-zinc-600">
          We are testing a lighter version of this — a page that turns a pasted invoice list into a dated reminder
          schedule you can send yourself, without connecting a mailbox. It does not exist yet; when there is
          something to try it will be linked from here rather than described as if it were live.
        </p>
      </div>
    </article>
  );
}
