// 網站基本設定：部署前請在 Cloudflare Pages 的環境變數設定 NEXT_PUBLIC_SITE_URL
// （例如 https://your-domain.com），sitemap、robots、canonical 與 JSON-LD 都會用到它。
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://my-geo-blog.pages.dev"
).replace(/\/$/, "");

export const SITE_NAME = "My GEO Blog";
export const SITE_DESCRIPTION =
  "專注於 SEO 與生成式引擎最佳化（GEO）的技術部落格。";
export const SITE_LOCALE = "zh-TW";

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
