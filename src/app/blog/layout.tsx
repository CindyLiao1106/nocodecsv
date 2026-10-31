import type { ReactNode } from "react";
import { AdsenseScript } from "@/components/ads/adsense-script";
import AdSense from "@/components/ads/adsense";
import { ADSENSE_SLOT } from "@/lib/ads";

/**
 * 博客布局（112 篇文章共用这一处广告位）。
 *
 * ★2026-10-31:Adsterra 已关停，切回 AdSense。
 *   原因:AdSense 站点审核卡在「准备中/审核有问题」;Adsterra 的 social bar / popunder
 *   属弹窗类广告,AdSense 政策禁止同页混排这类第三方广告网络 ⇒ 审核期必须全站关掉,
 *   并让 AdSense 代码在位(审核要看得到代码)。
 *
 * 组件本身带 REAL_SLOT 校验:未过审/无真单元 ID 时不渲染 <ins>,页面不留空洞;
 * 过审后同一天自动开始出广告,不用再改代码。
 * 想彻底关广告:删掉下面 <AdSense …/> 一行即可(AdsenseScript 可保留)。
 */
export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <div className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <AdSense slot={ADSENSE_SLOT} format="auto" responsive />
      </div>
      <AdsenseScript />
    </>
  );
}
