import Link from "next/link";
import { absoluteUrl, jsonLdString } from "@/lib/site";

export type Crumb = { name: string; href?: string };

/** 麵包屑（含 BreadcrumbList 結構化資料）；第一層固定是「首頁」 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ name: "首頁", href: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      ...(c.href && { item: absoluteUrl(c.href) }),
    })),
  };

  return (
    <nav className="breadcrumbs" aria-label="麵包屑">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <ol>
        {all.map((c, i) => (
          <li key={`${c.name}-${i}`}>
            {c.href && i < all.length - 1 ? (
              <Link href={c.href}>{c.name}</Link>
            ) : (
              <span aria-current="page">{c.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
