import type { Metadata } from "next";
import Link from "next/link";

const URL_PATH = "/blog/falsely-accused-of-using-ai";
const TITLE = "Falsely Accused of Using AI? What the Evidence Actually Shows";
const DESC =
  "What to do when an AI detector flags your own writing: which evidence survives a review, which arguments fail, and what to send your instructor first.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "falsely accused of using ai",
    "ai detector false positive",
    "ai detection false positive",
    "accused of using ai to write essay",
    "ai detection false positive neurodivergent",
    "what to do if accused of using ai",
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
    publishedTime: "2026-11-16",
    modifiedTime: "2026-11-16",
    authors: ["NoCodeCSV Team"],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const FAQ = [
  {
    q: "Is a detector flag proof that I used AI?",
    a: "No, and the reports themselves say so — they present a likelihood, not a finding. Misconduct has to be established by a human process looking at evidence about how the work was made. That is why drafts, version history and notes matter more than any argument about the percentage.",
  },
  {
    q: "What evidence actually helps?",
    a: "Anything that timestamps the work before the deadline and shows it developing: document version history, cloud autosave logs, dated note files, photographed handwritten plans, earlier drafts your instructor already saw, supervisor emails about the topic. A single timestamped intermediate draft is worth more than a page of explanation.",
  },
  {
    q: "What should I not do first?",
    a: "Do not run your essay through a second detector and send the screenshot as proof. Detectors disagree with each other routinely, so a second opinion is not exculpatory, and it signals that you think the argument is about tools rather than authorship. Do not rewrite the essay before the review either — that destroys the comparison.",
  },
  {
    q: "Why do non-native English writers get flagged more?",
    a: "Because the features detectors learn — uniform sentence length, common transitional phrases, narrow vocabulary range, formulaic structure — describe taught academic English as well as machine text. A 2023 Stanford study found 61.3% of TOEFL essays by non-native speakers were flagged as AI-generated. That is a property of the detector, not of the writers.",
  },
  {
    q: "Why do autistic and ADHD writers report this more often?",
    a: "The same mechanism, by a different route. Writing that is deliberately structured, consistent in register and low in digression scores as machine-like. Many neurodivergent writers produce exactly that on purpose, having been taught to. If this applies to you, say so explicitly and point to earlier assessed work with the same texture.",
  },
  {
    q: "Can I ask to see the full report?",
    a: "Yes, and you should. Ask which segments were flagged, which detector version produced the report, and how much qualifying text the submission had. Those three facts determine whether the percentage describes your essay or a handful of paragraphs next to a table of results.",
  },
  {
    q: "Should I get a lawyer or an ombudsman involved?",
    a: "Escalate to your institution's student advocate, ombudsperson or appeals process before anything external. Most universities have a stage between 'instructor's concern' and 'formal misconduct panel' where a written response with evidence resolves it. Escalating past that stage first usually hardens positions.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  datePublished: "2026-11-16",
  dateModified: "2026-11-16",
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
    { "@type": "ListItem", position: 3, name: "Falsely accused of using AI", item: `https://nocodecsv.com${URL_PATH}` },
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
        <p className="text-blue-600 font-medium">⚖️ Practical guide · 8 min read</p>
        <h1>Falsely Accused of Using AI? What the Evidence Actually Shows</h1>

        <p>
          <strong>You will not win this by arguing about the percentage.</strong> The percentage is a number a tool
          produced; the question your institution is actually asking is whether you wrote the work. Those are
          different questions, and only one of them can be answered with evidence you kept.
        </p>

        <h2>First: what a flag means, and what it does not</h2>
        <p>
          A detector report is one signal in a human process. It typically states that a share of your prose was
          judged machine-like at some confidence threshold — not that you used a tool. Most academic integrity
          policies require a person to establish misconduct from evidence about authorship, which is why the first
          thing to check is what your institution&rsquo;s policy actually says, not what the tool output says.
        </p>
        <p>
          If you have not read the mechanics yet,{" "}
          <Link href="/blog/turnitin-ai-detection">how Turnitin&rsquo;s AI detection works</Link> explains what the
          percentage counts and why a document that is mostly tables can show a high score on very little prose.
          That detail has ended more than a few cases on its own.
        </p>

        <h2>What actually helps, in order of weight</h2>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-zinc-300">
                <th className="py-2 pr-3 font-semibold">Evidence</th>
                <th className="py-2 pr-3 font-semibold">Why it works</th>
                <th className="py-2 font-semibold">Where to get it</th>
              </tr>
            </thead>
            <tbody className="text-zinc-700">
              <tr className="border-b border-zinc-200">
                <td className="py-3 pr-3 font-medium text-zinc-900">Document version history</td>
                <td className="py-3 pr-3">Timestamps a document developing across days, before the deadline</td>
                <td className="py-3">Google Docs File → Version history; Word autosave versions</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-3 pr-3 font-medium text-zinc-900">An earlier draft your instructor already saw</td>
                <td className="py-3 pr-3">Independent corroboration from a party with no stake in the outcome</td>
                <td className="py-3">Submission history, feedback emails, tutorial notes</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-3 pr-3 font-medium text-zinc-900">Dated notes and sources</td>
                <td className="py-3 pr-3">Shows the reading happened before the writing</td>
                <td className="py-3">Note apps with timestamps, library loan history, PDF annotations</td>
              </tr>
              <tr>
                <td className="py-3 pr-3 font-medium text-zinc-900">Your own earlier assessed work</td>
                <td className="py-3 pr-3">Same style, same texture, higher marks, no flag — establishes a baseline</td>
                <td className="py-3">Marked essays from previous modules</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>The strongest single item is a timestamped intermediate draft.</strong> Not the final file — an
          intermediate one. A file called <code>essay_v2_notes.docx</code> with a modification date eleven days
          before the deadline, containing half-formed paragraphs, does more than any statement you can write,
          because it cannot be manufactured after the fact.
        </p>

        <h2>The email that helps, and the one that does not</h2>
        <p>Two versions of the same message, and the difference is not tone — it is what each one asks for.</p>
        <div className="not-prose my-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-[14px]">
            <p className="mb-2 font-semibold text-red-800">Weaker</p>
            <p className="text-red-900">
              &ldquo;I did not use AI. The detector is wrong. I have always written like this. Please reconsider.&rdquo;
            </p>
            <p className="mt-2 text-red-800">
              Asks the instructor to accept a claim. Offers nothing they can check, and no next step.
            </p>
          </div>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-[14px]">
            <p className="mb-2 font-semibold text-emerald-800">Stronger</p>
            <p className="text-emerald-900">
              &ldquo;I would like to understand which segments were flagged. My version history shows the document
              drafted between the 3rd and the 14th, and I have notes dated from the 1st. I can bring those to a
              meeting, or submit an earlier draft if that is more useful.&rdquo;
            </p>
            <p className="mt-2 text-emerald-800">
              Asks a question, offers checkable evidence, and proposes a next step they can say yes to.
            </p>
          </div>
        </div>

        <h2>Five things not to do</h2>
        <ol>
          <li>
            <strong>Do not rewrite the essay before the review.</strong> If the flagged version has been replaced,
            nobody can compare it, and rewriting reads as concealment even when it is not.
          </li>
          <li>
            <strong>Do not submit a screenshot from another detector.</strong> Detectors disagree with each other
            constantly; a second opinion is not proof, and leading with it makes the conversation about tools.
          </li>
          <li>
            <strong>Do not run the text through a &ldquo;humaniser&rdquo;.</strong> It is unreliable, it is itself a
            misconduct risk, and if it is discovered afterwards the original problem becomes the smaller one.
          </li>
          <li>
            <strong>Do not accuse the instructor of bad faith in writing.</strong> The person in front of you is
            usually required to act on the report. Give them a reason to interpret it generously.
          </li>
          <li>
            <strong>Do not wait.</strong> Time destroys the value of timestamps. Ask for the report and state your
            case within days, while the file metadata still lines up with your story.
          </li>
        </ol>

        <h2>If the flag is real</h2>
        <p>
          Sometimes the highlight is accurate: a paragraph was paraphrased by a tool, or a section was drafted by one.
          The honest move — saying which paragraph and why — usually produces a proportionate response, because most
          policies distinguish between assistance that was disclosed and assistance that was hidden. Defending
          everything makes that distinction impossible to make in your favour.
        </p>

        <h2>Who gets hit disproportionately</h2>
        <p>
          Two groups are over-represented in false-positive reports, and both for the same mechanical reason: the
          detector scores uniformity and predictability, and both groups are taught to produce it.
        </p>
        <ul>
          <li>
            <strong>Non-native English writers.</strong> A 2023 Stanford study flagged 61.3% of TOEFL essays written
            by non-native speakers as AI-generated. Taught phraseology and narrower vocabulary range look like model
            output to a statistical detector.
          </li>
          <li>
            <strong>Autistic and ADHD writers</strong>, and anyone who writes to a strict template. Deliberate
            structure, consistent register and low digression are the features being penalised. If this is you, name
            it directly and point to earlier assessed work with the same texture — an established baseline is
            unusually persuasive because it is specific to you.
          </li>
        </ul>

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
          This is general information about how detector reports are interpreted, not legal or academic advice. Your
          institution&rsquo;s own policy and appeals procedure govern your case. Figures cited: Turnitin&rsquo;s
          published false-positive tables; Liang et al. (2023) on detector bias against non-native English writers.
        </p>
      </article>
    </>
  );
}
