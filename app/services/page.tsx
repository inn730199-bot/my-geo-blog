import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionTitle } from "@/components/SectionTitle";
import { SERVICES, absoluteUrl, jsonLdString, pageMetadata } from "@/lib/site";

const DESCRIPTION =
  "帕亞科技提供三大類 AI 服務：PAIA 人工智慧競賽平台、AI 解決方案與顧問，以及為醫院與工廠打造的 AI 機器人。";

export const metadata: Metadata = pageMetadata("服務項目", DESCRIPTION, "/services");

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": SERVICES.map((svc) => ({
      "@type": "Service",
      "@id": absoluteUrl(`/services#${svc.id}`),
      name: svc.title,
      description: svc.desc,
      audience: { "@type": "Audience", audienceType: svc.audience },
      provider: { "@id": absoluteUrl("/#organization") },
      url: absoluteUrl(`/services#${svc.id}`),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <Breadcrumbs items={[{ name: "服務項目" }]} />
      <article className="container section page-article">
        <header className="page-header">
          <SectionTitle as="h1" zh="服務項目" en="SERVICE" align="left" />
          <p className="page-desc">{DESCRIPTION}</p>
        </header>

        <div className="service-list">
          {SERVICES.map((svc, i) => (
            <section key={svc.id} id={svc.id} className="service-card service-card--wide">
              <span className="service-card__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="service-card__title">{svc.title}</h2>
              <p className="service-card__desc">{svc.desc}</p>
              <dl className="service-facts">
                <dt>適合</dt>
                <dd>{svc.audience}</dd>
                <dt>內容</dt>
                <dd>{svc.scope}</dd>
              </dl>
            </section>
          ))}
        </div>

        <p className="service-list__more">
          想了解哪一項服務適合您？歡迎<Link href="/contact">聯絡我們</Link>。
        </p>
      </article>
    </>
  );
}
