// 網站基本設定：sitemap、robots、canonical 與 JSON-LD 都會用到 SITE_URL。
// 預設為 Cloudflare Workers 網域；之後若綁定自訂網域，可在建置時設定
// 環境變數 NEXT_PUBLIC_SITE_URL（例如 https://your-domain.com）覆蓋。
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://my-geo-blog.inn730199.workers.dev"
).replace(/\/$/, "");

export const SITE_NAME = "帕亞科技";
/** 內頁標題後綴（title.template：%s｜帕亞科技 PAIA TECHNOLOGY） */
export const SITE_TITLE_SUFFIX = "帕亞科技 PAIA TECHNOLOGY";
/** 首頁 <title>：品牌名＋兩大核心關鍵字 */
export const HOME_TITLE = "帕亞科技 PAIA TECHNOLOGY｜AI教育平台與人工智慧產品服務";
/** 首頁頂部品牌標語（全頁唯一的 h1） */
export const HOME_H1 = "帕亞科技 PAIA TECHNOLOGY｜專業 AI教育平台與人工智慧產品服務";
export const SITE_DESCRIPTION =
  "帕亞科技（PAIA TECHNOLOGY）專注於開發企業級人工智慧產品與專業 AI教育平台，提供學校與企業 AI 實作教學、PAIA Arena 競賽系統與客製化 AI 機器人解決方案。";
/** 核心 SEO 關鍵字（全站 keywords metadata） */
/** 導覽列 Logo 圖片的 alt（含品牌與核心關鍵字） */
export const LOGO_ALT = "帕亞科技 PAIA TECHNOLOGY｜AI教育平台與人工智慧產品";
export const SITE_KEYWORDS = [
  "帕亞科技",
  "PAIA TECHNOLOGY",
  "AI教育平台",
  "人工智慧產品",
  "PAIA Arena",
];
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
  /** 中英文完整品牌名稱（結構化資料用） */
  brandName: "帕亞科技 PAIA TECHNOLOGY",
  /** 核心業務說明（Organization 結構化資料用），含三大核心關鍵字 */
  businessSummary:
    "帕亞科技（PAIA TECHNOLOGY）是位於台灣台南的人工智慧公司，以兩大主軸服務客戶：專業 AI教育平台——PAIA Arena 人工智慧競賽系統與學校、企業 AI 實作教學；以及企業級人工智慧產品——AI 解決方案與顧問服務、為醫院與工廠客製化開發的 AI 機器人，陪伴客戶從需求釐清、規劃、建置到上線維護。",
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
  // 每個選單項目都指向可被搜尋引擎個別收錄的獨立頁面（不使用 # 錨點）
  { label: "關於我們", en: "ABOUT", href: "/about" },
  { label: "服務項目", en: "SERVICE", href: "/services" },
  { label: "文章專欄", en: "ARTICLES", href: "/articles" },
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
    title: "AI教育平台",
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
  /** 背景圖；不設定時改用 background 指定的 CSS 背景 */
  image?: string;
  /** CSS 背景樣式（對應 .hero__slide--{background}） */
  background?: "navy";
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
    background: "navy",
    align: "right",
  },
];

/** 常見問題（常見問題頁與 FAQPage 結構化資料共用） */
export const COMPANY_FAQS = [
  {
    question: "帕亞科技提供哪些服務？",
    answer:
      "我們提供三大服務：AI教育平台（PAIA 人工智慧競賽平台）、AI 解決方案與顧問、AI 機器人。",
  },
  {
    question: "帕亞科技的 AI教育平台有哪些特色？",
    answer:
      "帕亞科技的 AI教育平台以 PAIA Arena 人工智慧競賽系統為核心，提供線上題目、練習環境、競賽活動與成績紀錄，讓學習者在真實題目中動手實作、累積經驗，而不只是聽講。平台適合學校、教育單位與企業內訓使用，我們也提供學校與企業的 AI 實作教學，協助老師與講師規劃課程與競賽活動。",
  },
  {
    question: "帕亞科技提供哪些人工智慧產品？",
    answer:
      "帕亞科技的人工智慧產品分為三類：一、PAIA Arena 人工智慧競賽系統，供教學與人才培育使用；二、AI 解決方案與顧問，依企業的流程與資料現況，規劃並建置 AI 應用軟體與網頁，並負責上線後維護；三、AI 機器人，依醫院或工廠的現場需求，客製化開發能協助完成工作項目的機器人。",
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

export const ORGANIZATION_ID = absoluteUrl("/#organization");
export const WEBSITE_ID = absoluteUrl("/#website");

/** Organization 結構化資料：品牌中英文名稱、官網、核心業務、聯絡方式（首頁、文章 publisher 共用） */
export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: COMPANY.name,
    alternateName: [COMPANY.nameEn.toUpperCase(), COMPANY.brandName],
    description: COMPANY.businessSummary,
    slogan: COMPANY.tagline,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      "@id": absoluteUrl("/#logo"),
      url: absoluteUrl(COMPANY.logo),
      width: 800,
      height: 593,
      caption: COMPANY.brandName,
    },
    image: { "@id": absoluteUrl("/#logo") },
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
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: COMPANY.phoneIntl,
      email: COMPANY.email,
      availableLanguage: ["zh-TW"],
      areaServed: "TW",
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: COMPANY.openingDays,
        opens: COMPANY.opens,
        closes: COMPANY.closes,
      },
    },
    areaServed: { "@type": "Country", name: "Taiwan" },
    knowsAbout: [
      "帕亞科技",
      "AI教育平台",
      "人工智慧產品",
      "PAIA Arena",
      "AI 實作教學",
      "人工智慧",
      "AI 競賽平台",
      "AI 解決方案",
      "AI 顧問",
      "AI 機器人",
      "Artificial Intelligence",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "帕亞科技服務項目",
      url: absoluteUrl("/services"),
      itemListElement: SERVICES.map((svc) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": absoluteUrl(`/services#${svc.id}`),
          name: svc.title,
          description: svc.desc,
        },
      })),
    },
    sameAs: [COMPANY.facebook],
  };
}

/** WebSite 結構化資料：網站名稱（中英文）、網址、語言與發行者 */
export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absoluteUrl("/"),
    name: COMPANY.name,
    alternateName: [COMPANY.brandName, COMPANY.nameEn.toUpperCase()],
    description: SITE_DESCRIPTION,
    inLanguage: SITE_LOCALE,
    publisher: { "@id": ORGANIZATION_ID },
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
