import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { SERVICES, absoluteUrl, serviceUrl } from "@/lib/site";

// 靜態輸出需在建置時產生 sitemap.xml
export const dynamic = "force-static";

/** 官網固定頁面 */
const STATIC_PAGES: { path: string; priority: number }[] = [
  { path: "/about", priority: 0.7 },
  { path: "/services", priority: 0.9 },
  // 三個服務子頁面（AI教育平台／AI解決方案與顧問／AI機器人）
  ...SERVICES.map((svc) => ({ path: serviceUrl(svc.id), priority: 0.9 })),
  { path: "/articles", priority: 0.8 },
  { path: "/faq", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = posts[0]?.updatedAt;
  const latestDate = latest ? new Date(latest) : new Date();

  return [
    {
      url: absoluteUrl("/"),
      lastModified: latestDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...STATIC_PAGES.map((page) => ({
      url: absoluteUrl(page.path),
      lastModified: page.path === "/articles" ? latestDate : undefined,
      changeFrequency: "monthly" as const,
      priority: page.priority,
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/articles/${post.slug}`),
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
