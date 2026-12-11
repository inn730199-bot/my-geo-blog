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

/** 主選單：中文大字＋英文小字；cta = 按鈕樣式；children = 下拉子選單 */
export type NavItem = {
  label: string;
  en: string;
  href: string;
  cta?: "solid" | "outline";
  external?: boolean;
  children?: { label: string; href: string }[];
};

/* =========================================================
   服務項目：首頁卡片、/services 總覽、三個服務子頁面、導覽列下拉選單、
   sitemap 與 Service 結構化資料都從這裡讀取。id 即子頁面網址 /services/{id}。
   ========================================================= */
export type ServiceInfo = {
  id: string;
  /** 中文名稱（子頁 h1 與 <title>） */
  title: string;
  /** 英文副標 */
  en: string;
  /** 所屬主軸 */
  pillar: "AI教育平台" | "人工智慧產品";
  /** 卡片短說明 */
  desc: string;
  /** 子頁面 meta description */
  metaDescription: string;
  /** 子頁面開頭的引言段落 */
  lead: string[];
  audience: string;
  scope: string;
  /** 服務內容重點（子頁面 h2 區塊） */
  features: { title: string; desc: string }[];
  /** 合作流程 */
  steps: { title: string; desc: string }[];
};

export const SERVICES: ServiceInfo[] = [
  {
    id: "ai-education-platform",
    title: "AI教育平台",
    en: "AI EDUCATION PLATFORM",
    pillar: "AI教育平台",
    desc: "結合 PAIA Arena 人工智慧競賽平台，提供線上題庫與 AI 實作練習環境，讓學習者在真實題目中累積實作經驗。",
    metaDescription:
      "帕亞科技的 AI教育平台以 PAIA Arena 人工智慧競賽系統為核心，提供線上題庫、AI 實作練習環境，以及校園與企業 AI 教學培訓方案，讓學習者在真實題目中練出 AI 實力。",
    lead: [
      "帕亞科技的 AI教育平台以 PAIA Arena 人工智慧競賽系統為核心，讓學習者在真實題目中動手實作，而不只是聽講。",
      "從線上題庫、AI 實作練習環境，到為學校與企業規劃的 AI 教學培訓方案，我們協助老師、講師與學習者把 AI 知識轉化為能實際運用的能力。",
    ],
    audience: "學校、教育單位、企業內訓、想自學 AI 的學習者",
    scope: "線上題庫、AI 實作練習環境、競賽活動、成績紀錄、校園與企業 AI 教學培訓",
    features: [
      {
        title: "PAIA Arena 人工智慧競賽系統",
        desc: "提供 AI 競賽與練習的線上環境，學習者可以在平台上挑戰題目、參加競賽活動，並查看自己的成績紀錄。",
      },
      {
        title: "線上題庫",
        desc: "以實際應用情境設計的 AI 題目，讓學習者從題目中理解問題、設計方法並驗證成果。",
      },
      {
        title: "AI 實作練習環境",
        desc: "在線上環境中直接動手實作與測試，減少環境設定的門檻，把時間花在學習 AI 本身。",
      },
      {
        title: "校園與企業 AI 教學培訓方案",
        desc: "協助學校與企業規劃 AI 課程、實作教學與競賽活動，依學員程度與目標調整內容，適合課堂教學與企業內訓。",
      },
    ],
    steps: [
      { title: "需求了解", desc: "了解學校或企業的教學目標、學員程度與課程時程。" },
      { title: "方案規劃", desc: "規劃適合的題目、練習內容、課程或競賽活動。" },
      { title: "教學與實作", desc: "透過 PAIA Arena 進行實作練習、課程與競賽。" },
      { title: "成果回顧", desc: "依成績紀錄與學習成果檢討，調整下一階段的內容。" },
    ],
  },
  {
    id: "ai-solutions",
    title: "AI解決方案與顧問",
    en: "AI SOLUTIONS & CONSULTING",
    pillar: "人工智慧產品",
    desc: "依據企業的流程與資料現況，規劃並建置合適的 AI 應用軟體與網頁。",
    metaDescription:
      "帕亞科技提供 AI解決方案與顧問服務：依據企業流程與資料現況，規劃並建置客製化 AI 應用軟體、進行系統整合，並提供企業 AI 導入顧問與上線後維護。",
    lead: [
      "想導入 AI，卻不確定從哪裡開始？帕亞科技從企業的實際流程與資料現況出發，找出 AI 真正能發揮效益的地方。",
      "我們規劃並建置客製化 AI 應用軟體，整合既有系統，並以顧問角色陪伴企業從需求釐清、規劃、建置到上線維護。",
    ],
    audience: "想導入 AI 但不確定從哪裡開始的企業",
    scope: "需求訪談、資料盤點、系統規劃、軟體與網頁建置、系統整合、上線後維護",
    features: [
      {
        title: "企業 AI 導入顧問",
        desc: "透過需求訪談與資料盤點，了解流程中的痛點與可用資料，提出合適的 AI 導入方向與優先順序。",
      },
      {
        title: "客製化 AI 應用軟體",
        desc: "依企業的流程需求，規劃並建置 AI 應用軟體與網頁，讓 AI 成為日常工作中實際使用的工具。",
      },
      {
        title: "系統整合",
        desc: "將 AI 功能與企業既有的系統與資料串接，減少重複作業，讓導入後的流程順暢運作。",
      },
      {
        title: "上線維護與教育訓練",
        desc: "系統上線後持續維護與調整，並協助團隊熟悉操作方式，讓 AI 長期發揮效益。",
      },
    ],
    steps: [
      { title: "需求訪談", desc: "了解企業流程、痛點與期望達成的目標。" },
      { title: "資料盤點與規劃", desc: "盤點可用資料，規劃系統架構與導入範圍。" },
      { title: "建置與整合", desc: "開發 AI 應用軟體與網頁，並與既有系統整合。" },
      { title: "上線與維護", desc: "協助上線、教育訓練，並提供後續維護。" },
    ],
  },
  {
    id: "ai-robotics",
    title: "AI機器人",
    en: "AI ROBOTICS",
    pillar: "人工智慧產品",
    desc: "依據醫院或工廠需求，開發能協助完成工作項目的 AI 機器人。",
    metaDescription:
      "帕亞科技依據醫院與工廠的現場實務需求，開發能協助執行巡檢、搬運與各類場域任務的智慧 AI機器人，提供從需求評估、功能設計、開發測試到導入的完整解決方案。",
    lead: [
      "醫院與工廠的現場，有許多重複、耗費人力的工作。帕亞科技依據現場的實務需求，開發能協助完成這些工作項目的智慧 AI機器人。",
      "從現場需求評估、機器人功能設計、開發與測試，到實際導入場域，我們與客戶一起確認機器人真正能幫上忙。",
    ],
    audience: "醫院、工廠等需要減輕人力負擔的場域",
    scope: "現場需求評估、機器人功能設計、開發、測試與導入",
    features: [
      {
        title: "巡檢任務",
        desc: "協助執行例行性的場域巡檢，減少人員反覆往返，讓人力專注在需要判斷與處理的工作。",
      },
      {
        title: "搬運任務",
        desc: "協助場域內的物品搬運，降低人員搬運的負擔與往返時間。",
      },
      {
        title: "客製化場域任務",
        desc: "依醫院或工廠的實際工作項目，設計機器人的功能與作業流程，而不是套用制式產品。",
      },
      {
        title: "測試與現場導入",
        desc: "在真實場域中測試與調整，確認機器人能穩定配合現場的作業方式後再正式導入。",
      },
    ],
    steps: [
      { title: "現場需求評估", desc: "實地了解場域環境、工作項目與人力負擔。" },
      { title: "功能設計", desc: "依需求設計機器人的功能與作業流程。" },
      { title: "開發與測試", desc: "開發機器人並在場域中測試、調整。" },
      { title: "導入與維護", desc: "正式導入現場，並提供後續支援。" },
    ],
  },
];

export function getService(id: string): ServiceInfo | undefined {
  return SERVICES.find((svc) => svc.id === id);
}

export function serviceUrl(id: string): string {
  return `/services/${id}`;
}

export const NAV_ITEMS: NavItem[] = [
  // 每個選單項目都指向可被搜尋引擎個別收錄的獨立頁面（不使用 # 錨點）
  { label: "關於我們", en: "ABOUT", href: "/about" },
  {
    label: "服務項目",
    en: "SERVICE",
    href: "/services",
    children: SERVICES.map((svc) => ({ label: svc.title, href: serviceUrl(svc.id) })),
  },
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
    btnHref: "/services/ai-education-platform",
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
    btnHref: "/services/ai-robotics",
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
          "@id": absoluteUrl(`${serviceUrl(svc.id)}#service`),
          name: svc.title,
          url: absoluteUrl(serviceUrl(svc.id)),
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
