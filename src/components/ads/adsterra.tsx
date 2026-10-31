"use client";

import { useEffect, useRef } from "react";

/**
 * Adsterra 广告位（2026-10-19 接入）。
 *
 * 为什么用 Adsterra 而不是 AdSense：本账号 AdSense 未过审，
 * 原来的 AdSense 单元（ca-pub-4847… / slot 6656957938）虽有真 ID，
 * 但账号没过 = 页面留白，等于白占版面。Adsterra 无需过审即可跑。
 *
 * ★纪律：
 *   · 每个位置单独传 variant，一次只上一种，方便判断哪个在赚钱
 *   · 不想看到的位 → 把 AD_ENABLED 改 false，或删掉对应 <Adsterra variant=.../>
 *   · 每个广告位都有 "Advertisement" 标注，不伪装成内容
 */
/**
 * ★2026-10-31 关停(AD_ENABLED=false):AdSense 站点审核卡在「准备中/审核有问题」。
 * Adsterra 的 social bar / popunder 属弹窗类广告,AdSense 政策禁止同页混排
 * ⇒ 审核期先全关,过了 AdSense 再决定要不要恢复(改回 true 即可)。
 */
const AD_ENABLED = false;

export const ADSTERRA_KEYS = {
  /** 728×90 横向横幅 —— 文章末尾 */
  banner728: "2461c188c60897335b25261b9e243940",
  /** 300×250 方形 —— 正文内 / 侧栏 */
  banner300: "4fb09abc0bbb901b3e884bf8763ba6dc",
  /** Social Bar（屏幕边缘浮条）—— 默认关闭，想开再单独加 <Adsterra variant="socialBar" /> */
  socialBar: "0d48cfb7bc2157c29095a1a1d10960c6",
} as const;

const SIZES: Record<string, { w: number; h: number; src: string }> = {
  banner728: { w: 728, h: 90, src: "https://bauval.org/22/" },
  banner300: { w: 300, h: 250, src: "https://bauval.org/22/" },
  socialBar: { w: 0, h: 0, src: "https://bauval.org/14/" },
};

type Variant = keyof typeof SIZES;

export default function Adsterra({
  variant = "banner728",
  label = true,
  className = "",
}: {
  variant?: Variant;
  label?: boolean;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useEffect(() => {
    if (!AD_ENABLED || done.current || !box.current) return;
    done.current = true;

    const key = ADSTERRA_KEYS[variant as keyof typeof ADSTERRA_KEYS];
    const size = SIZES[variant];
    if (!key || !size) return;

    const el = box.current;
    el.style.minHeight = size.h ? `${size.h}px` : "0";

    if (variant === "socialBar") {
      const s = document.createElement("script");
      s.src = size.src + key;
      s.async = true;
      s.setAttribute("data-cfasync", "false");
      el.appendChild(s);
      return;
    }

    // 横幅：先写 atOptions 全局，再加载 invoke 脚本
    (window as unknown as Record<string, unknown>).atOptions = {
      key,
      format: "iframe",
      height: size.h,
      width: size.w,
      params: {},
    };
    const s = document.createElement("script");
    s.src = size.src + key;
    s.async = true;
    el.appendChild(s);
  }, [variant]);

  return (
    <div className={`mx-auto w-full ${className}`}>
      {label && variant !== "socialBar" ? (
        <p className="mb-1 text-center text-[10px] uppercase tracking-[0.18em] text-neutral-400">
          Advertisement
        </p>
      ) : null}
      <div ref={box} className="flex justify-center" aria-label="advertisement" />
    </div>
  );
}
