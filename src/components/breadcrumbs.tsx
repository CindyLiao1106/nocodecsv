import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type Crumb = { name: string; href?: string };

const SITE = "https://nocodecsv.com";

/**
 * 可见面包屑 + BreadcrumbList 结构化数据。
 * 一套数据源:items 同时驱动视觉与 JSON-LD,不会出现"看到的和声明的不一致"。
 */
export function Breadcrumbs({ items, withJsonLd = true }: { items: Crumb[]; withJsonLd?: boolean }) {
  const all: Crumb[] = [{ name: "Home", href: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.href ? { item: `${SITE}${it.href === "/" ? "" : it.href}` } : {}),
    })),
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-zinc-500">
          {all.map((it, i) => {
            const last = i === all.length - 1;
            return (
              <li key={`${it.name}-${i}`} className="flex items-center gap-1">
                {it.href && !last ? (
                  <Link href={it.href} className="hover:text-zinc-800 hover:underline">
                    {it.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-medium text-zinc-800">
                    {it.name}
                  </span>
                )}
                {!last && <ChevronRight className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
      </nav>
      {withJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
    </>
  );
}
