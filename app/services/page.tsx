import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { SectionTitle } from "@/components/SectionTitle";
import { ServiceTabs } from "@/components/ServiceTabs";
import {
  ORGANIZATION_ID,
  SERVICES,
  SITE_LOCALE,
  WEBSITE_ID,
  absoluteUrl,
  jsonLdString,
  pageMetadata,
  serviceUrl,
} from "@/lib/site";

const TITLE = "人工智慧產品與服務";
const DESCRIPTION =
  "帕亞科技提供 AI教育平台與企業級人工智慧產品，從人才培育、企業 AI 導入到醫院與工廠的 AI機器人，協助您把 AI 落實到日常工作中。";

// <title> 經 layout 的 title.template 後為「人工智慧產品與服務｜帕亞科技 PAIA TECHNOLOGY」，與 h1 對齊
export const metadata: Metadata = pageMetadata(TITLE, DESCRIPTION, "/services");

/** 服務總覽：主標題、一句簡介與三張服務卡片，每張連到各自的獨立子頁面 */
export default function ServicesPage() {
  const url = absoluteUrl("/services");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: SITE_LOCALE,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    mainEntity: {
      "@type": "ItemList",
      name: TITLE,
      itemListElement: SERVICES.map((svc, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          "@id": absoluteUrl(`${serviceUrl(svc.id)}#service`),
          name: svc.title,
          description: svc.desc,
          category: svc.pillar,
          url: absoluteUrl(serviceUrl(svc.id)),
          provider: { "@id": ORGANIZATION_ID },
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <Breadcrumbs items={[{ name: "服務項目" }]} />
      <article className="container section">
        <ServiceTabs />

        <header className="page-header">
          <SectionTitle as="h1" zh={TITLE} en="AI PRODUCTS & SERVICES" align="left" />
          <p className="page-desc">{DESCRIPTION}</p>
        </header>

        <div className="service-grid service-grid--overview">
          {SERVICES.map((svc, i) => (
            <article key={svc.id} id={svc.id} className="service-card">
              <span className="service-card__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="service-card__title">{svc.title}</h2>
              <p className="service-card__desc">{svc.desc}</p>
              <Link className="text-link" href={serviceUrl(svc.id)}>
                深入了解
                <span className="screen-reader-text">：{svc.title}</span>
                <Icon name="arrow" size={18} />
              </Link>
            </article>
          ))}
        </div>

        <p className="service-list__more">
          想了解哪一項人工智慧產品或 AI教育平台方案適合您？歡迎<Link href="/contact">聯絡我們</Link>。
        </p>
      </article>
    </>
  );
}
