// 網站基本設定：sitemap、robots、canonical 與 JSON-LD 都會用到 SITE_URL。
// 預設為 Cloudflare Workers 網域；之後若綁定自訂網域，可在建置時設定
// 環境變數 NEXT_PUBLIC_SITE_URL（例如 https://your-domain.com）覆蓋。
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://my-geo-blog.inn730199.workers.dev"
).replace(/\/$/, "");

export const SITE_NAME = "帕亞科技";
export const SITE_DESCRIPTION =
  "帕亞科技是位於台南的人工智慧公司，提供 PAIA 人工智慧競賽平台、AI 解決方案與顧問、AI 機器人等 AI 產品與服務。";
export const SITE_LOCALE = "zh-TW";

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/* =========================================================
   公司資料（沿用 Local WP「test02」paia-theme 的設定）
   頁首、頁尾、聯絡頁與結構化資料都從這裡讀取，修改一處即可。
   ========================================================= */
export const COMPANY = {
  name: "帕亞科技",
  nameEn: "PAIA Technology",
  tagline: "我們提供AI人工智慧產品與服務",
  logo: "/images/logo.png",
  postal: "701",
  city: "台南市",
  district: "東區",
  street: "勝利路85號一樓",
  phone: "06-2081464",
  /** 撥號連結與結構化資料用 */
  phoneIntl: "+886-6-2081464",
  email: "service@paia-tech.com",
  hours: "週一至週五 09:30–17:00",
  openingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  opens: "09:30",
  closes: "17:00",
  facebook: "https://www.facebook.com/profile.php?id=100095163654607",
  facebookLabel: "PAIA 人工智慧競賽平台 Facebook 專頁",
  replyDays: 2,
  formUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSevtoe7CFCYHQDK2u7U2tEW5TI6M8DCivoa8ttT81sa1R0iDw/viewform",
  arenaUrl: "https://app.paia-arena.com/zh",
  introTitle: "AI 不只是技術，更是看得到成效的工具",
  intro: [
    "帕亞科技是一家位於台南的人工智慧公司，我們提供 AI 人工智慧產品與服務。",
    "從培育人才的 PAIA 人工智慧競賽平台，到協助企業導入的 AI 應用系統，再到醫院與工廠使用的 AI 機器人，我們陪伴客戶從需求釐清、規劃、建置到上線維護。",
  ],
} as const;

export const COMPANY_ADDRESS = `${COMPANY.postal}${COMPANY.city}${COMPANY.district}${COMPANY.street}`;

/** 主選單：中文大字＋英文小字；cta = 按鈕樣式 */
export type NavItem = {
  label: string;
  en: string;
  href: string;
  cta?: "solid" | "outline";
  external?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "最新消息", en: "INFORMATION", href: "/#news" },
  { label: "關於我們", en: "ABOUT", href: "/about" },
  { label: "服務項目", en: "SERVICE", href: "/services" },
  { label: "文章專欄", en: "ARTICLES", href: "/blog" },
  { label: "常見問題", en: "FAQ", href: "/faq" },
  { label: "聯絡我們", en: "CONTACT", href: "/contact", cta: "solid" },
  {
    label: "帕亞人工智慧競賽平台",
    en: "PAIA ARENA",
    href: COMPANY.arenaUrl,
    cta: "outline",
    external: true,
  },
];

/** 服務項目（首頁卡片與服務項目頁共用） */
export const SERVICES = [
  {
    id: "paia-platform",
    title: "PAIA 人工智慧競賽平台",
    desc: "提供 AI 競賽與練習的線上環境，讓學習者在真實題目中累積實作經驗。",
    audience: "學校、教育單位、企業內訓、想自學 AI 的學習者",
    scope: "線上題目、練習環境、競賽活動與成績紀錄",
  },
  {
    id: "ai-solutions",
    title: "AI 解決方案與顧問",
    desc: "依據企業的流程與資料現況，規劃並建置合適的 AI 應用軟體與網頁。",
    audience: "想導入 AI 但不確定從哪裡開始的企業",
    scope: "需求訪談、資料盤點、系統規劃、軟體與網頁建置、上線後維護",
  },
  {
    id: "ai-robot",
    title: "AI 機器人",
    desc: "依據醫院或工廠需求，開發能協助完成工作項目的 AI 機器人。",
    audience: "醫院、工廠等需要減輕人力負擔的場域",
    scope: "現場需求評估、機器人功能設計、開發、測試與導入",
  },
] as const;

/** 首頁幻燈片 */
export type HeroSlide = {
  title: string;
  subtitle: string;
  btnText: string;
  btnHref: string;
  image: string;
  align: "left" | "center" | "right";
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    title: "在真實題目中，練出 AI 實力",
    subtitle:
      "PAIA 人工智慧競賽平台提供 AI 競賽與練習的線上環境，讓學習者累積實作經驗。",
    btnText: "認識競賽平台",
    btnHref: "/services#paia-platform",
    image: "/images/hero-slide-1.webp",
    align: "left",
  },
  {
    title: "從流程出發，導入合適的 AI",
    subtitle: "依據企業的流程與資料現況，規劃並建置 AI 應用軟體與網頁。",
    btnText: "預約諮詢",
    btnHref: "/contact",
    image: "/images/hero-slide-2.webp",
    align: "center",
  },
  {
    title: "為醫院與工廠打造 AI 機器人",
    subtitle: "依現場需求開發能協助完成工作項目的 AI 機器人。",
    btnText: "了解 AI 機器人",
    btnHref: "/services#ai-robot",
    image: "/images/hero-slide-3.webp",
    align: "right",
  },
];

/** 常見問題（常見問題頁與 FAQPage 結構化資料共用） */
export const COMPANY_FAQS = [
  {
    question: "帕亞科技提供哪些服務？",
    answer:
      "我們提供三大服務：PAIA 人工智慧競賽平台、AI 解決方案與顧問、AI 機器人。",
  },
  {
    question: "公司沒有 AI 人才，也能導入 AI 嗎？",
    answer:
      "可以。我們會先了解您的流程與資料現況，再建議合適的做法，並協助建置、教育訓練與後續維護。",
  },
  {
    question: "PAIA 人工智慧競賽平台適合誰使用？",
    answer: "適合學校、教育單位、企業內訓，以及想透過實際題目練習 AI 的學習者。",
  },
  {
    question: "AI 機器人可以用在哪些地方？",
    answer: "主要用在醫院與工廠，依現場需求開發能協助完成特定工作項目的機器人。",
  },
  {
    question: "如何開始諮詢？",
    answer: `請透過聯絡我們頁面的表單、電話或電子郵件與我們聯繫，我們會在 ${COMPANY.replyDays} 個工作天內回覆。`,
  },
];

/** Organization 結構化資料（首頁、文章 publisher 共用） */
export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: COMPANY.name,
    alternateName: COMPANY.nameEn,
    url: absoluteUrl("/"),
    logo: absoluteUrl(COMPANY.logo),
    email: COMPANY.email,
    telephone: COMPANY.phoneIntl,
    address: {
      "@type": "PostalAddress",
      postalCode: COMPANY.postal,
      addressRegion: COMPANY.city,
      addressLocality: COMPANY.district,
      streetAddress: COMPANY.street,
      addressCountry: "TW",
    },
    sameAs: [COMPANY.facebook],
  };
}

/**
 * 一般頁面的 metadata（標題、描述、canonical、Open Graph）。
 * 子頁面的 openGraph 會整個取代 layout 的設定，所以這裡補齊 siteName 與 locale。
 */
export function pageMetadata(title: string, description: string, path: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      url: path,
      title,
      description,
      siteName: SITE_NAME,
      locale: "zh_TW",
    },
  };
}

/** 把 JSON-LD 安全地放進 <script> */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
