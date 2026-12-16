import type { Metadata } from "next";
import Link from "next/link";

const URL_PATH = "/blog/turnitin-ai-detection";
const TITLE = "Turnitin AI Detection: How It Works and What the Score Means";
const DESC =
  "How Turnitin's AI writing detection actually works, what the percentage counts, its published false-positive rate, and why non-native English writers get flagged more often.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "turnitin ai detection",
    "turnitin ai detection accuracy",
    "turnitin ai detection false positive rate",
    "turnitin ai score meaning",
    "how does turnitin detect ai",
    "turnitin ai writing report",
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
    q: "Can I run Turnitin myself to check my own essay?",
    a: "No. Turnitin's AI writing detection is sold to institutions and runs inside their assignment workflow. There is no consumer version, and any site offering 'free Turnitin check' is either reselling a different detector under that name or harvesting your essay. We do not run Turnitin and this page cannot check your file.",
  },
  {
    q: "What does the percentage in the AI writing report actually count?",
    a: "It is the share of 'qualifying text' — long-form prose sentences — that the model judges AI-generated at its confidence threshold, not the share of the whole document. Headings, bullet lists, quotes, references, code and poetry are not qualifying text, so a document that is half a table can show a high percentage on a small amount of prose.",
  },
  {
    q: "Why does my report show an asterisk instead of a number?",
    a: "Turnitin suppresses the exact figure when the detected amount is below 20%, showing an asterisk instead. Their stated reason is that results in the 1–19% band are the least reliable and the most likely to be false positives. An asterisk does not mean zero; it means the number was too low to state.",
  },
  {
    q: "How often is Turnitin wrong?",
    a: "Turnitin's own whitepaper reports a 0.51% document-level false positive rate for its current model on a set of 719,877 pre-2019 student papers (the previous model was 0.70%). That is roughly 1 in 200 documents. Independent studies report higher rates, particularly for non-native English writers — see the section on bias below.",
  },
  {
    q: "Does Turnitin detect ChatGPT output reliably?",
    a: "Turnitin reports high detection on raw model output and lower detection on text that has been paraphrased, translated or edited heavily. Their own documentation notes accuracy improves with more text, which is why the 300-word minimum exists. Treat any single score as a signal, not a verdict.",
  },
  {
    q: "Can my instructor see that I opened the report?",
    a: "Opening the report does not notify anyone, but your instructor can see whether the report was made available to you and whether the submission was viewed. What they cannot see is which sentences you read.",
  },
  {
    q: "Does using a grammar checker get me flagged?",
    a: "Grammar correction alone rarely trips detection, because it changes surface errors rather than sentence structure. Rewriting a paragraph with a generative tool so that it reads more smoothly does change the statistical texture, and that is what the detector is measuring.",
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
    { "@type": "ListItem", position: 3, name: "Turnitin AI detection", item: `https://nocodecsv.com${URL_PATH}` },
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
        <p className="text-blue-600 font-medium">🔍 Explainer · 9 min read</p>
        <h1>Turnitin AI Detection: How It Works and What the Score Means</h1>

        <div className="not-prose my-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-[15px] text-amber-900">
          <strong>Read this first:</strong> we do not run Turnitin, we are not affiliated with Turnitin, and nothing
          on this page can check your essay. Turnitin&apos;s AI detection is sold to schools and universities and runs
          inside their assignment workflow. This page explains what happens when your institution runs it, because
          most people meet the result without ever being told how it was produced.
        </div>

        <p>
          <strong>The number in the report is not &ldquo;how much of this was written by AI&rdquo;.</strong> It is the
          share of <em>qualifying text</em> — long-form prose sentences — that a model judged AI-generated above a
          confidence threshold. Everything else follows from that one sentence, including most of the arguments
          people have with their instructors.
        </p>

        <h2>What the detector actually looks at</h2>
        <p>
          Turnitin&apos;s model does not search for a watermark. It scores the statistical texture of prose: how
          predictable each next word is given the ones before it, how uniform sentence length and clause structure
          are, how often the text reaches for the same transitional phrases. Human academic writing wobbles. Model
          output tends not to.
        </p>
        <p>Three constraints shape every result you will see:</p>
        <ul>
          <li>
            <strong>A 300-word minimum.</strong> Submissions with less prose than that return no AI percentage at all.
            Turnitin raised the floor because short samples produced unreliable verdicts. The ceiling is 30,000 words.
          </li>
          <li>
            <strong>Only &ldquo;qualifying text&rdquo; counts.</strong> Long-form prose sentences. Not poetry, not
            scripts, not code, not bullet points, not block quotes, not the reference list. A report can read
            60&nbsp;percent on a document that is mostly a table, because the table was never in the denominator.
          </li>
          <li>
            <strong>Below 20&nbsp;percent, no number is shown.</strong> You get an asterisk instead. Turnitin states
            that the 1–19&nbsp;percent band is where false positives cluster, so the exact figure is withheld. An
            asterisk is not a clean bill of health, and it is not an accusation either.
          </li>
        </ul>

        <h2>How to read the report without over-reading it</h2>
        <p>
          Treat the percentage as a <em>proportion of a subset</em>, then ask three questions in order.
        </p>
        <ol>
          <li>
            <strong>How much qualifying text was there?</strong> If the answer is &ldquo;a short introduction and a
            long appendix of tables&rdquo;, a high percentage describes very few sentences. The report shows the
            highlighted segments — read them, do not read the number.
          </li>
          <li>
            <strong>Are the highlighted sentences actually yours?</strong> Detectors flag predictable, smooth prose.
            Experienced writers who have internalised academic register produce smooth prose. So do writers working
            from a template, and so do writers who draft in another language and translate.
          </li>
          <li>
            <strong>Was the text edited by a tool?</strong> If a paragraph went through a paraphraser or a &ldquo;make
            this sound more academic&rdquo; pass, the highlight is not a glitch. That is the detector working as
            designed, and the honest conversation is about the editing, not the machine.
          </li>
        </ol>

        <h2>The false-positive numbers, kept separate</h2>
        <p>
          Two kinds of numbers get quoted in these arguments and they are not the same kind of evidence.
        </p>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-zinc-300">
                <th className="py-2 pr-3 font-semibold">Source</th>
                <th className="py-2 pr-3 font-semibold">Rate</th>
                <th className="py-2 font-semibold">What it measures</th>
              </tr>
            </thead>
            <tbody className="text-zinc-700">
              <tr className="border-b border-zinc-200">
                <td className="py-3 pr-3 font-medium text-zinc-900">Turnitin whitepaper (current model)</td>
                <td className="py-3 pr-3">0.51%</td>
                <td className="py-3">Document-level, 719,877 pre-2019 student papers written by humans</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-3 pr-3 font-medium text-zinc-900">Turnitin whitepaper (previous model)</td>
                <td className="py-3 pr-3">0.70%</td>
                <td className="py-3">Same corpus, earlier model — useful as a sanity check on drift</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-3 pr-3 font-medium text-zinc-900">Liang et al., Stanford (2023)</td>
                <td className="py-3 pr-3">61.3%</td>
                <td className="py-3">
                  TOEFL essays written by non-native English speakers, flagged as AI-generated by GPT detectors
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-3 font-medium text-zinc-900">Pindrop, ACL 2026</td>
                <td className="py-3 pr-3">direction, not a rate</td>
                <td className="py-3">Essays by English-language learners were more likely to be called machine-generated</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The 0.51&nbsp;percent figure is measured on a carefully chosen corpus and reported by the vendor. The
          61.3&nbsp;percent figure is a peer-reviewed study of a specific population under a different detector
          family. They are not contradictory — they are about different people. <strong>If you write English as a
          second language, the number that applies to you is closer to the second row than the first.</strong>
        </p>
        <p>
          That bias is not a conspiracy, it has a mechanical explanation: non-native academic writing is more
          formulaic. Taught phraseology, narrower vocabulary, repeated sentence frames. Every one of those is a
          feature the detector associates with machine text. The correct conclusion is not &ldquo;detectors are
          useless&rdquo; — it is &ldquo;a single score is not enough evidence to accuse anyone.&rdquo;
        </p>

        <h2>How to lower a flag without faking anything</h2>
        <p>
          We are not going to explain how to launder text past a detector. Humanisers are unreliable, they are a
          misconduct problem in their own right, and institutions are starting to ask for drafts precisely because
          they work badly. What actually reduces false flags is writing in a way that carries evidence of authorship:
        </p>
        <ul>
          <li>
            <strong>Keep the trail.</strong> Version history in Google Docs, Word&rsquo;s autosave, timestamps on
            notes, a photographed notebook. This is the only defence that survives a hearing, because it is
            evidence rather than argument.
          </li>
          <li>
            <strong>Write from your own notes, not from a prompt.</strong> Text generated from a blank prompt is
            uniform. Text assembled from your reading notes carries your own gaps, digressions and specific
            references — the things detectors score as human.
          </li>
          <li>
            <strong>Vary the shape of your sentences deliberately.</strong> Not as a trick: short sentences next to
            long ones is how argument actually breathes. If every paragraph is four sentences of twenty-two words,
            you have a rhythm problem whether or not a detector notices.
          </li>
          <li>
            <strong>Quote and cite concretely.</strong> Named sources, page numbers, a specific figure. Generic
            synthesis is exactly what models produce, so a page of it looks like a page of model output.
          </li>
          <li>
            <strong>Do not put your own writing through a paraphraser to &ldquo;improve&rdquo; it.</strong> That is
            the single most common way an honest draft acquires an AI flag.
          </li>
        </ul>

        <h2>If you are already flagged</h2>
        <p>
          Being flagged is not a finding of misconduct, and the report itself says so — it is one signal that a
          human is supposed to interpret. The practical sequence is: read the highlighted segments, compare them to
          your drafts, and go to the conversation with the timeline rather than with the percentage. We wrote the
          next step up in{" "}
          <Link href="/blog/falsely-accused-of-using-ai">what to do when you are accused of using AI</Link>,
          including the evidence that actually helps and the emails that do not.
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
          Sources: Turnitin&rsquo;s AI writing detection FAQ and model-architecture whitepaper (document and
          sentence false-positive tables); Liang et al., &ldquo;GPT detectors are biased against non-native English
          writers&rdquo; (2023); Pindrop, ACL 2026 study on detector bias. Figures are quoted as published; we have
          not re-run any of these tests.
        </p>
      </article>
    </>
  );
}
