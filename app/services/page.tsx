import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionTitle } from "@/components/SectionTitle";
import { SERVICES, absoluteUrl, jsonLdString, pageMetadata } from "@/lib/site";

const TITLE = "人工智慧產品與服務";
const DESCRIPTION =
  "帕亞科技以兩大主軸提供人工智慧產品與服務：AI教育平台（PAIA Arena 人工智慧競賽系統、學校與企業 AI 實作教學），以及企業級人工智慧產品（AI 解決方案與顧問、為醫院與工廠客製化的 AI 機器人）。";

// <title> 經 layout 的 title.template 後為「人工智慧產品與服務｜帕亞科技 PAIA TECHNOLOGY」，與 h1 對齊
export const metadata: Metadata = pageMetadata(TITLE, DESCRIPTION, "/services");

/** 兩大主軸：AI教育平台、人工智慧產品；各自對應的服務項目 */
const PILLARS = [
  {
    id: "ai-education-platform",
    title: "AI教育平台",
    en: "AI EDUCATION PLATFORM",
    intro:
      "帕亞科技的 AI教育平台以 PAIA Arena 人工智慧競賽系統為核心，提供線上題目、練習環境與競賽活動，並為學校與企業提供 AI 實作教學。學習者在真實題目中動手做，把 AI 知識轉化為能實際運用的能力。",
    serviceIds: ["paia-platform"],
  },
  {
    id: "ai-products",
    title: "人工智慧產品",
    en: "AI PRODUCTS",
    intro:
      "帕亞科技開發企業級人工智慧產品：依企業流程與資料現況規劃建置的 AI 應用軟體與網頁，以及為醫院與工廠客製化開發的 AI 機器人。從需求釐清、規劃、建置到上線維護，全程陪伴導入。",
    serviceIds: ["ai-solutions", "ai-robot"],
  },
] as const;

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": SERVICES.map((svc) => {
      const pillar = PILLARS.find((p) =>
        (p.serviceIds as readonly string[]).includes(svc.id),
      );
      return {
        "@type": "Service",
        "@id": absoluteUrl(`/services#${svc.id}`),
        name: svc.title,
        description: svc.desc,
        category: pillar?.title,
        audience: { "@type": "Audience", audienceType: svc.audience },
        provider: { "@id": absoluteUrl("/#organization") },
        url: absoluteUrl(`/services#${svc.id}`),
      };
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <Breadcrumbs items={[{ name: TITLE }]} />
      <article className="container section page-article">
        <header className="page-header">
          <SectionTitle as="h1" zh={TITLE} en="AI PRODUCTS & SERVICES" align="left" />
          <p className="page-desc">{DESCRIPTION}</p>
        </header>

        {PILLARS.map((pillar) => (
          <section
            key={pillar.id}
            id={pillar.id}
            className="service-pillar"
            aria-labelledby={`${pillar.id}-title`}
          >
            <SectionTitle id={`${pillar.id}-title`} zh={pillar.title} en={pillar.en} align="left" />
            <p className="service-pillar__intro">{pillar.intro}</p>
            <div className="service-list">
              {SERVICES.map((svc, i) => {
                // 編號沿用 SERVICES 的順序；只顯示屬於這個主軸的服務
                if (!(pillar.serviceIds as readonly string[]).includes(svc.id)) return null;
                return (
                  <section key={svc.id} id={svc.id} className="service-card service-card--wide">
                    <span className="service-card__num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="service-card__title">{svc.title}</h3>
                    <p className="service-card__desc">{svc.desc}</p>
                    <dl className="service-facts">
                      <dt>適合</dt>
                      <dd>{svc.audience}</dd>
                      <dt>內容</dt>
                      <dd>{svc.scope}</dd>
                    </dl>
                  </section>
                );
              })}
            </div>
          </section>
        ))}

        <p className="service-list__more">
          想了解哪一項人工智慧產品或 AI教育平台方案適合您？歡迎<Link href="/contact">聯絡我們</Link>。
        </p>
      </article>
    </>
  );
}
