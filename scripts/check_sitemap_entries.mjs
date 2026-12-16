#!/usr/bin/env node
// 闸门:任何 src/app/blog/<slug>/page.tsx 必须出现在 src/app/sitemap.ts 里,否则构建失败。
// 起因(2026-11-20 N236):sitemap.ts 是手写静态表,6 篇新文章漏登记 ⇒ GSC 判 "URL is unknown to Google",
// 于是「新文章 0 曝光」被误判成「词太挤」。
// 反向测试:--self-test 注入一个假 slug,必须退出码 1。
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BLOG = path.join(ROOT, "src", "app", "blog");
const SM = path.join(ROOT, "src", "app", "sitemap.ts");

const src = fs.readFileSync(SM, "utf8");
const listed = new Map();
for (const m of src.matchAll(/url:\s*`\$\{BASE_URL\}\/blog\/([^`$]+)`/g)) {
  const slug = m[1].replace(/\/$/, "");
  listed.set(slug, (listed.get(slug) || 0) + 1);
}

const dirs = fs
  .readdirSync(BLOG, { withFileTypes: true })
  .filter((d) => d.isDirectory() && fs.existsSync(path.join(BLOG, d.name, "page.tsx")))
  .map((d) => d.name);

const missing = dirs.filter((d) => !listed.has(d));
const dups = [...listed.entries()].filter(([, n]) => n > 1).map(([s]) => s);
const stale = [...listed.keys()].filter((s) => !dirs.includes(s));

if (process.argv.includes("--self-test")) missing.push("__self_test_fake_slug__");

console.log(
  `sitemap 闸门: 目录 ${dirs.length} 篇 | sitemap 登记 ${listed.size} 条 | 缺漏 ${missing.length} | 重复 ${dups.length} | 指向不存在目录 ${stale.length}`
);
for (const m of missing) console.log("  MISSING /blog/" + m);
for (const d of dups) console.log("  DUP     /blog/" + d);
for (const s of stale) console.log("  STALE   /blog/" + s + " (目录不存在)");

if (missing.length || dups.length || stale.length) process.exit(1);
console.log("✅ 全覆盖,无重复");
