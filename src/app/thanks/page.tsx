import Link from "next/link";
import { Check } from "lucide-react";
import { PRICING } from "@/lib/payment";

export const metadata = {
  title: "Payment received — NoCodeCSV",
  description: "What happens next after your subscription payment.",
  robots: { index: false, follow: false },
};

export default function ThanksPage() {
  return (
    <main className="mx-auto max-w-xl px-6 py-20">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50">
        <Check className="h-6 w-6 text-emerald-600" />
      </div>

      <h1 className="mt-6 text-3xl font-bold tracking-tight">Payment received</h1>
      <p className="mt-3 text-zinc-600">
        Thanks — {PRICING.pro.name} unlocks unlimited analyses. Here is exactly what happens now, so nothing is a
        surprise.
      </p>

      <ol className="mt-8 space-y-4 text-sm text-zinc-700">
        <li className="rounded-lg border border-zinc-200 p-4">
          <strong className="block text-zinc-900">1. PayPal sends you a receipt</strong>
          Check the email you paid with. That receipt is also your proof of purchase.
        </li>
        <li className="rounded-lg border border-zinc-200 p-4">
          <strong className="block text-zinc-900">2. Your account is upgraded automatically</strong>
          Usually within a minute. Sign in with the same email and the daily limit is gone — no code to paste.
        </li>
        <li className="rounded-lg border border-zinc-200 p-4">
          <strong className="block text-zinc-900">3. If it has not unlocked after 10 minutes</strong>
          Email us from the address you paid with and we will set it manually. Include the PayPal transaction ID.
          <a href="mailto:cindyliao1106@gmail.com" className="ml-1 underline hover:text-zinc-900">
            cindyliao1106@gmail.com
          </a>
        </li>
      </ol>

      <div className="mt-8 rounded-lg bg-zinc-50 p-4 text-sm text-zinc-600">
        <p className="font-medium text-zinc-900">Cancel or change plan anytime</p>
        <p className="mt-1">
          Subscriptions are managed in your PayPal account under “Payments” → “Automatic payments”. No cancellation fee,
          and you keep access until the end of the paid period.
        </p>
      </div>

      <div className="mt-8 flex gap-4 text-sm">
        <Link href="/dashboard" className="rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700">
          Start analysing
        </Link>
        <Link href="/pricing" className="rounded-lg border border-zinc-300 px-4 py-2.5 font-semibold hover:bg-zinc-50">
          Compare plans
        </Link>
      </div>
    </main>
  );
}
