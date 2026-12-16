import type { Metadata } from "next";
import Link from "next/link";

// 隐藏页:不在 sitemap、robots 里 noindex,只作为可分享的演示/素材页
export const metadata: Metadata = {
  title: "Pixel effects — a 15-second demo",
  description: "A 15-second pixel-art animation built with pixelfx, plus the live gallery of 244 effects.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-3">Pixel effects</h1>
      <p className="text-zinc-600 mb-8">
        15-second short rendered from{" "}
        <a href="https://github.com/patch-gg/pixelfx" className="underline" rel="noopener" target="_blank">
          pixelfx
        </a>{" "}
        (244 effects, each one a small piece of code). Everything below plays in the browser — no server, no plugin.
      </p>

      <video
        className="w-full rounded-lg border border-zinc-200 mb-3"
        src="/pixelfx/pixel-short-15s.mp4"
        controls
        autoPlay
        muted
        loop
        playsInline
      />
      <p className="text-sm text-zinc-500 mb-10">
        15.0 s · 720×720 · coin collect → impact → firework. Rendered frame by frame, not screen-recorded.
      </p>

      <h2 className="text-2xl font-bold mb-3">Play all 244, live</h2>
      <p className="text-zinc-700 mb-4">
        The gallery runs the effects as canvas code and lets you change palette, mirror them and export sprite sheets.
      </p>
      <p className="mb-10">
        <a
          href="/pixelfx/gallery/"
          className="inline-block rounded-md bg-zinc-900 text-white px-5 py-3 text-sm font-medium"
        >
          Open the live gallery →
        </a>
      </p>

      <h2 className="text-2xl font-bold mb-3">Where these come from</h2>
      <p className="text-zinc-700 mb-4">
        pixelfx is MIT-licensed, by patch.gg. The method behind it is Hugo Duprez&rsquo;s: treat code as clay, look at
        the result, fix it by eye.
      </p>
      <p className="text-sm text-zinc-500">
        <Link href="/" className="underline">
          ← Back to NoCodeCSV
        </Link>
      </p>
    </main>
  );
}
