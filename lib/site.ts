// 網站基本設定：sitemap、robots、canonical 與 JSON-LD 都會用到 SITE_URL。
// 預設為 Cloudflare Workers 網域；之後若綁定自訂網域，可在建置時設定
// 環境變數 NEXT_PUBLIC_SITE_URL（例如 https://your-domain.com）覆蓋。
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://my-geo-blog.inn730199.workers.dev"
).replace(/\/$/, "");

export const SITE_NAME = "My GEO Blog";
export const SITE_DESCRIPTION =
  "專注於 SEO 與生成式引擎最佳化（GEO）的技術部落格。";
export const SITE_LOCALE = "zh-TW";

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
