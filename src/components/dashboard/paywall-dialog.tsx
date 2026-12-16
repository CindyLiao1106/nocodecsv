"use client";

import { ArrowRight, Check, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { PAYPAL_URL, PRICING } from "@/lib/payment";

/**
 * 免额用尽时的页内付费墙。
 * v1:直接接现成的 PayPal 托管结账页(不跳站内其它页),付款后由 webhook 标记 Pro。
 * 设计依据:subscription-paywall-conversion 第 2 条(页内弹窗,不跳转)。
 */
export function PaywallDialog({
  open,
  onOpenChange,
  limit,
  scope = "daily",
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  limit?: number;
  scope?: "daily" | "guest";
}) {
  const headline =
    scope === "guest"
      ? "You've used today's free analyses."
      : `You've used today's ${limit ?? 3} free analyses.`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">{headline}</DialogTitle>
          <DialogDescription className="pt-1">
            Keep going now — no account needed, and your files still never leave the browser.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-3">
          <a
            href={PAYPAL_URL.pro}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-between rounded-lg bg-blue-600 px-4 py-3 text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            <span className="text-left">
              <span className="block text-[15px] font-semibold">
                {PRICING.pro.name} — {PRICING.pro.price}/{PRICING.pro.period}
              </span>
              <span className="block text-xs text-blue-100">Unlimited analyses · cancel anytime</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </a>

          <ul className="space-y-1.5 text-sm text-zinc-600">
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              Unlimited questions per file, up to 25MB
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              Charts and tables you can export
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              Your first 3 analyses are still free every day
            </li>
          </ul>

          <div className="flex items-center justify-between pt-1">
            <span className="flex items-center gap-3">
              <a href="/pricing" className="text-sm text-zinc-500 underline hover:text-zinc-800">
                Compare plans
              </a>
              <a href="/thanks" className="text-sm text-zinc-500 underline hover:text-zinc-800">
                Already paid?
              </a>
            </span>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm text-zinc-500 hover:text-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <X className="h-3.5 w-3.5" /> Not now
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
