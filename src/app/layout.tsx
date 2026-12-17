import type { Metadata, Viewport } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "sonner";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AdsenseScript } from "@/components/ads/adsense-script";
import { POST_DATES } from "@/lib/related-posts";
import "./globals.css";

/**
 * 站点级 dateModified(2026-10-15,GEO 审计修复):
 * 取内容注册表里最新一篇指南的日期 —— 真实、自动前移、与"内容何时更新"一致。
 * 若注册表为空则回退到一个固定日期,绝不编造"今天"。
 */
const latestGuideDate =
  Object.values(POST_DATES).filter(Boolean).sort().at(-1) ?? "2026-01-01";

export const metadata: Metadata = {
  metadataBase: new URL("https://nocodecsv.com"),
  title: "NoCodeCSV — Chat with Your CSV & Excel Files Using AI",
  description:
    "Upload any CSV or Excel file and ask questions in plain English. Get instant charts, insights, and data summaries. Free to start — no coding needed.",
  keywords: [
    "AI CSV analyzer", "AI Excel tool", "data analysis AI",
    "free CSV analysis", "AI data insights", "chat with CSV",
    "nocode csv", "no code data analysis",
  ],
  // Icons: app/icon.png + app/apple-icon.png are picked up by the App Router;
  // the manifest carries the Android/PWA sizes (added 2026-09-27).
  manifest: "/site.webmanifest",
  // C16: 摘要/预览控制 —— 允许完整摘要与大幅图片预览
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "NoCodeCSV — AI Data Analysis, No Coding",
    description: "Upload CSV/Excel and ask questions in plain English. Free to start.",
    type: "website",
    url: "https://nocodecsv.com/",
    siteName: "NoCodeCSV",
    locale: "en_US",
    images: [
      {
        url: "https://nocodecsv.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "NoCodeCSV — Chat with your CSV & Excel files using AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NoCodeCSV — AI Data Analysis, No Coding",
    description: "Upload CSV/Excel and ask questions in plain English. Free to start.",
    images: ["https://nocodecsv.com/og-image.png"],
  },
};

// Mobile browser chrome colour — matches the brand's deep navy (2026-09-27).
export const viewport: Viewport = {
  themeColor: "#0E1A2B",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "NoCodeCSV",
    url: "https://nocodecsv.com/",
    logo: "https://nocodecsv.com/og-image.png",
    description:
      "NoCodeCSV is a free AI-powered platform for analyzing CSV and Excel files through natural-language chat.",
    email: "contact@nocodecsv.com",
    // TODO(sameAs): 补真实社交/权威主页（X、LinkedIn、Product Hunt 等）
    // 没有账号前不填，避免写入不实信息
  };
  // C12: 站点级 WebSite 实体（所有页面共享）
  const webSiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "NoCodeCSV",
    url: "https://nocodecsv.com/",
    inLanguage: "en",
    publisher: { "@type": "Organization", name: "NoCodeCSV" },
    // 2026-10-15:GEO 审计(本机 scripts/geo_audit.py,照 Sorank 免费工具公开的评分表复刻)
    // 发现站点级 schema 里【没有任何机器可读日期】,该项直接 0 分 —— 而 AI 引擎判断
    // "这内容还新不新"恰恰靠 datePublished / dateModified。
    // 用内容注册表里【最新一篇文章】的日期当 dateModified:它是真实的内容更新日,
    // 且随新文章自动前移,不需要手工维护,也不会因为重部署就跳到"今天"。
    dateModified: latestGuideDate,
  };
  return (
    <ClerkProvider
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      signInFallbackRedirectUrl="/dashboard"
      signUpFallbackRedirectUrl="/dashboard"
    >
      <html lang="en">
        <body className="antialiased bg-white text-zinc-900 min-h-screen flex flex-col">
          <TooltipProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <Toaster position="top-center" richColors />
            {/* AdSense 脚本(自动广告模式下只需这一行;手动单元时再在各页放 <AdSense slot=.../>) */}
            <AdsenseScript />
            {/* Vercel Web Analytics: 只在 Vercel 项目里启用后才会真正上报 */}
            <Analytics />
            {/* Cloudflare Web Analytics(免 cookie): 由 CF 账号 RUM 站点提供 token,
                nocodecsv 托管在 Vercel(非 CF zone),zone 级自动注入不生效,故手动挂。
                2026-10-13 夜班 U33② */}
            <Script
              src="https://static.cloudflareinsights.com/beacon.min.js"
              data-cf-beacon='{"token": "0874fd6c348649f895fff4681a6874b5"}'
              strategy="afterInteractive"
            />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
            />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
            />
          </TooltipProvider>
      {/* 2026-12-17 GA4(她让五站共用 G-S17JV593N7;按 hostname 维度可分站看) */}
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-S17JV593N7" />
      <script
        dangerouslySetInnerHTML={{
          __html:
            "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-S17JV593N7');",
        }}
      />
        <script src="https://geocheckly.com/track.js" defer />
        </body>
      </html>
    </ClerkProvider>
  );
}
