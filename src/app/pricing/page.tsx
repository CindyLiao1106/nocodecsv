import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Banknote, Mail } from "lucide-react";
import { PRICING, PAYPAL_URL, XTRANSFER } from "@/lib/payment";
import { SubscribeButton } from "@/components/subscribe-button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing — Free AI CSV Analysis, Pro $15/mo | NoCodeCSV",
  description: "Start free with 3 analyses per day. Upgrade to Pro ($15/mo) for unlimited use, or Business ($49/mo) for teams. Cancel anytime.",
  alternates: { canonical: "https://nocodecsv.com/pricing" },
  openGraph: {
    images: [{ url: "https://nocodecsv.com/og-image.png", width: 1200, height: 630, alt: "NoCodeCSV" }],
    title: "Pricing — Free AI CSV Analysis, Pro $15/mo | NoCodeCSV",
    description: "Start free with 3 analyses per day. Upgrade to Pro or Business for unlimited AI data analysis.",
    type: "website",
    url: "https://nocodecsv.com/pricing",
    siteName: "NoCodeCSV",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing — Free AI CSV Analysis, Pro $15/mo | NoCodeCSV",
    description: "Start free with 3 analyses per day. Upgrade to Pro or Business for unlimited AI data analysis.",
  },
};

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    badge: null,
    features: ["3 analyses per day", "Up to 5MB files", "CSV & Excel support", "Charts & visualizations", "Export as CSV"],
    cta: "Get Started Free",
    href: "/dashboard",
    highlight: false,
    paypal: false,
  },
  {
    name: PRICING.pro.name,
    price: PRICING.pro.price,
    period: PRICING.pro.period,
    badge: "Most Popular",
    features: PRICING.pro.features,
    cta: `Subscribe — ${PRICING.pro.price}/mo`,
    href: "",
    highlight: true,
    paypal: true,
    paypalHref: PAYPAL_URL.pro,
  },
  {
    name: PRICING.business.name,
    price: PRICING.business.price,
    period: PRICING.business.period,
    badge: null,
    features: PRICING.business.features,
    cta: `Subscribe — ${PRICING.business.price}/mo`,
    href: "",
    highlight: false,
    paypal: true,
    paypalHref: PAYPAL_URL.business,
  },
];

/**
 * FAQ(2026-10-17 加,补薄页)。
 * 口径全部来自站上既有事实:免费 3 次/天(lib/quota DAILY_FREE_LIMIT)、格式见上传组件、
 * 取消与退款照 /terms 第 4/5 条、企业电汇见下方 XTransfer 区块 —— 没有新增任何承诺。
 */
const FAQS = [
  {
    q: "Do I need an account to try it?",
    a: "No. The free tier works without signing up: open the dashboard, drop in a file, ask a question. You only meet a checkout when you want the daily cap removed.",
  },
  {
    q: "What exactly counts as one analysis?",
    a: "One question about one file. Asking a second question about the same file is a second analysis, because the model reads your data again. The free tier allows 3 analyses per day and resets the next day.",
  },
  {
    q: "Which file formats are supported?",
    a: "CSV, TSV and Excel workbooks (.xlsx and .xls). Pro also accepts JSON. Files are parsed in your browser, so nothing is uploaded as a file attachment.",
  },
  {
    q: "Is my data stored or used to train anything?",
    a: "No dataset is kept. Your file is read on your device, only the text needed for the answer is sent for analysis, and nothing is retained afterwards as a profile of you. The terms of use set out the same position.",
  },
  {
    q: "Can I cancel, and what happens to the rest of the month?",
    a: "You can cancel at any time. Cancellation takes effect at the end of the current billing period and there are no partial refunds for the unused part of a period.",
  },
  {
    q: "What if it turns out not to be useful?",
    a: "A refund requested within 7 days of payment is refunded in full; requests after that are handled case by case. Both points are written into the terms of use rather than left to a support conversation.",
  },
  {
    q: "Do you invoice companies, or only take cards?",
    a: "Both. Subscriptions go through PayPal checkout, and companies can pay by USD wire transfer through XTransfer with a formal invoice for your accounting — the enterprise block below explains how to ask.",
  },
];

export default function PricingPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
      <Breadcrumbs items={[{ name: "Pricing" }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Simple, transparent pricing
        </h1>
        <p className="mt-3.5 text-lg text-zinc-500">
          Start free. Upgrade when you need more. Cancel anytime.
        </p>
      </div>

      {/* 定价卡片 */}
      <div className="mt-12 grid items-stretch gap-5 sm:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              "relative flex flex-col gap-0 rounded-2xl bg-white p-6 ring-0",
              plan.highlight
                ? "border-2 border-blue-600 shadow-[0_10px_30px_rgba(37,99,235,0.12)]"
                : "border border-zinc-200"
            )}
          >
            {plan.badge && (
              <Badge className="mb-3 h-auto self-start rounded-full bg-blue-600 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white uppercase">
                {plan.badge}
              </Badge>
            )}

            <div className="text-lg font-semibold text-zinc-700">{plan.name}</div>

            <div className="mt-1.5 flex items-baseline gap-1">
              <span className="text-4xl font-bold tracking-tight text-zinc-900">
                {plan.price}
              </span>
              <span className="text-sm text-zinc-400">/ {plan.period}</span>
            </div>

            <div className="my-4 border-t border-zinc-100" />

            <ul className="flex flex-col gap-2.5">
              {plan.features.map((f: string) => (
                <li key={f} className="flex items-start gap-2 text-sm text-zinc-600">
                  <Check
                    className={cn(
                      "mt-0.5 h-4 w-4 shrink-0",
                      plan.paypal ? "text-blue-600" : "text-green-600"
                    )}
                  />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              {plan.paypal ? (
                <SubscribeButton
                  href={plan.paypalHref!}
                  label={plan.cta}
                  variant={plan.highlight ? "primary" : "outline"}
                  note={
                    <>
                      Pay with{" "}
                      <strong className="font-semibold text-[#003087] italic">
                        PayPal
                      </strong>{" "}
                      · cancel anytime
                      <br />
                      <Link href="/welcome" className="underline hover:text-zinc-600">
                        After paying: activation is automatic
                      </Link>
                    </>
                  }
                />
              ) : (
                <>
                  <Link href={plan.href} className="block w-full">
                    <Button
                      variant="outline"
                      className="h-12 w-full border-zinc-300 bg-white text-[15px] text-zinc-900 hover:bg-zinc-50"
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                  <div className="mt-2.5 text-center text-xs text-zinc-400">
                    No account needed
                  </div>
                </>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* 信任条 */}
      <div className="mt-6 flex flex-wrap justify-center gap-6 text-[13px] text-zinc-500">
        <span>🔒 Secure PayPal checkout</span>
        <span>💳 No card details stored</span>
        <span>↩️ Cancel anytime</span>
      </div>

      {/* 2026-10-17 补:三个"真内容"区块(AdSense 五条闸门里 /pricing 只有 186 词,属薄页)。
          只写站上能核实的事实:一题=一次分析、免费档 3 次/天、取消与退款口径照 Terms、
          大文件为什么可能要拆(浏览器解析全文件,但送去分析的是有上限的文本)。 */}
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-base font-semibold text-zinc-900">What counts as one analysis</h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-600">
            One analysis is <strong>one question asked about one uploaded file</strong>. Follow-up questions
            about the same file count as separate analyses, because each one is a fresh read of your data.
            The free tier gives you 3 per day; Pro and Business remove the daily cap.
          </p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-600">
            You do not need an account to try it — open the dashboard, drop a file in, ask a question.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-base font-semibold text-zinc-900">How your file is handled</h2>
          <ul className="mt-2 space-y-1.5 text-[13.5px] leading-relaxed text-zinc-600">
            <li>
              <strong>Parsed in your browser.</strong> CSV, TSV and Excel sheets are read on your device, not
              uploaded as a file.
            </li>
            <li>
              <strong>Only the text needed for the answer is sent.</strong> There is a limit on how much text
              goes to the model in one request, so extremely large or very wide files may need splitting
              first — the file splitter does that in the browser.
            </li>
            <li>
              <strong>No account, no stored dataset.</strong> Nothing is kept after your session to build a
              profile or resell.
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-zinc-200 bg-white p-6">
        <h2 className="text-base font-semibold text-zinc-900">Which plan actually fits</h2>
        <div className="mt-2 grid gap-3 text-[13.5px] leading-relaxed text-zinc-600 sm:grid-cols-3">
          <p>
            <strong className="text-zinc-900">Free</strong> — a file a few times a week. One-off cleanups,
            a quick pattern check, a chart for a slide.
          </p>
          <p>
            <strong className="text-zinc-900">Pro</strong> — data is part of your day: bigger exports,
            repeated questions, and you want the chat history kept so you can pick a thread back up.
          </p>
          <p>
            <strong className="text-zinc-900">Business</strong> — several people on the same files, and you
            need the API or custom prompts rather than clicking through the dashboard.
          </p>
        </div>
      </div>

      {/* FAQ —— 可见内容与 FAQPage schema 同源(只答站上已写明的口径) */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900">Questions people ask before paying</h2>
        <div className="mt-4 divide-y divide-zinc-100 border-y border-zinc-100">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="cursor-pointer list-none text-[15px] font-medium text-zinc-900">
                {f.q}
              </summary>
              <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>

      {/* XTransfer 企业收款 */}
      <div className="mx-auto mt-9 max-w-3xl rounded-2xl border border-zinc-200 bg-white p-6">
        <div className="flex items-start gap-3.5">
          <Banknote className="mt-0.5 h-6 w-6 shrink-0 text-zinc-500" />
          <div>
            <h2 className="text-base font-semibold text-zinc-900">
              Enterprise / Wire Transfer
            </h2>
            <p className="mt-1.5 text-[13.5px] text-zinc-600">{XTRANSFER.note}</p>
            <p className="mt-1.5 text-[13.5px] text-zinc-600">
              Accepted via <strong>XTransfer</strong>: USD wire transfer, supporting
              US/UK/EU/Southeast Asia bank accounts. Formal invoices provided for
              your accounting.
            </p>
            <a
              href={`mailto:${XTRANSFER.contactEmail}`}
              className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-blue-600 hover:text-blue-700"
            >
              <Mail className="h-4 w-4" />
              Contact us for enterprise pricing
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
