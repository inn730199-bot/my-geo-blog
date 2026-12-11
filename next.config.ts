import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 純靜態輸出：`next build` 會產生 `out/` 資料夾，可直接部署到 Cloudflare Pages
  output: "export",

  // 靜態輸出沒有 Next.js 伺服器，無法使用內建圖片最佳化
  images: {
    unoptimized: true,
  },

  experimental: {
    agentFeedback: true,
  },

  // 注意：Next.js 16 的 Cache Components 與 Partial Prefetching
  // 目前「不支援」搭配 output: 'export'，因此必須關閉。
  // （見 node_modules/next/dist/docs/app/guides/static-exports.md）
  cacheComponents: false,
  partialPrefetching: false,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
