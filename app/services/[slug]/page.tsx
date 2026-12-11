import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { SectionTitle } from "@/components/SectionTitle";
import { ServiceTabs } from "@/components/ServiceTabs";
import {
  COMPANY,
  ORGANIZATION_ID,
  SERVICES,
  SITE_LOCALE,
  WEBSITE_ID,
  absoluteUrl,
  getService,
  jsonLdString,
  pageMetadata,
  serviceUrl,
} from "@/lib/site";

// 靜態輸出：只產生 SERVICES 裡的三個子頁面，其他網址一律 404
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((svc) => ({ slug: svc.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const svc = getService(slug);
  if (!svc) return {};
  // <title> 經 layout 的 title.template 後為「{服務名稱}｜帕亞科技 PAIA TECHNOLOGY」
  return pageMetadata(svc.title, svc.metaDescription, serviceUrl(svc.id));
}

/** 服務子頁面：AI教育平台／AI解決方案與顧問／AI機器人 */
export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const svc = getService(slug);
  if (!svc) notFound();

  const url = absoluteUrl(serviceUrl(svc.id));
  const others = SERVICES.filter((s) => s.id !== svc.id);
  const isEducation = svc.id === "ai-education-platform";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: svc.title,
        alternateName: svc.en,
        description: svc.metaDescription,
        serviceType: svc.title,
        category: svc.pillar,
        url,
        provider: { "@id": ORGANIZATION_ID },
        brand: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "Taiwan" },
        audience: { "@type": "Audience", audienceType: svc.audience },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${svc.title}服務內容`,
          itemListElement: svc.features.map((f) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: f.title, description: f.desc },
          })),
        },
        ...(isEducation && { isRelatedTo: { "@type": "WebSite", name: "PAIA Arena", url: COMPANY.arenaUrl } }),
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${svc.title}｜${COMPANY.brandName}`,
        description: svc.metaDescription,
        inLanguage: SITE_LOCALE,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#service` },
        mainEntity: { "@id": `${url}#service` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <Breadcrumbs items={[{ name: "服務項目", href: "/services" }, { name: svc.title }]} />
      <article className="container section page-article service-detail">
        <ServiceTabs current={svc.id} />

        <header className="page-header">
          <p className="eyebrow">{svc.pillar}</p>
          <SectionTitle as="h1" zh={svc.title} en={svc.en} align="left" />
          {svc.lead.map((para) => (
            <p key={para} className="page-desc">
              {para}
            </p>
          ))}
        </header>

        <section className="service-detail__block" aria-labelledby="features-title">
          <h2 id="features-title">服務內容</h2>
          <div className="feature-grid">
            {svc.features.map((f) => (
              <section key={f.title} className="feature-card">
                <h3 className="feature-card__title">{f.title}</h3>
                <p>{f.desc}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="service-detail__block" aria-labelledby="audience-title">
          <h2 id="audience-title">適合對象與服務範圍</h2>
          <dl className="service-facts">
            <dt>適合</dt>
            <dd>{svc.audience}</dd>
            <dt>內容</dt>
            <dd>{svc.scope}</dd>
          </dl>
        </section>

        <section className="service-detail__block" aria-labelledby="steps-title">
          <h2 id="steps-title">合作流程</h2>
          <ol className="step-list">
            {svc.steps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <span>{step.desc}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="service-cta" aria-labelledby="cta-title">
          <h2 id="cta-title">想進一步了解{svc.title}？</h2>
          <p>
            歡迎與我們聯繫，我們會在 {COMPANY.replyDays} 個工作天內回覆。
          </p>
          <p className="service-cta__actions">
            {isEducation && (
              <a className="btn" href={COMPANY.arenaUrl} target="_blank" rel="noopener">
                前往 PAIA Arena 競賽平台
                <span className="screen-reader-text">（另開新分頁）</span>
              </a>
            )}
            <a
              className={`btn${isEducation ? " btn--ghost" : ""}`}
              href={COMPANY.formUrl}
              target="_blank"
              rel="noopener"
            >
              預約諮詢
              <span className="screen-reader-text">（Google 表單，另開新分頁）</span>
            </a>
            {!isEducation && (
              <Link className="btn btn--ghost" href="/contact">
                聯絡我們
              </Link>
            )}
          </p>
        </section>

        <nav className="service-detail__others" aria-label="其他服務">
          <h2 className="h3">其他服務</h2>
          <ul>
            {others.map((o) => (
              <li key={o.id}>
                <Link className="text-link" href={serviceUrl(o.id)}>
                  {o.title} <Icon name="arrow" size={18} />
                </Link>
              </li>
            ))}
            <li>
              <Link className="text-link" href="/services">
                服務總覽 <Icon name="arrow" size={18} />
              </Link>
            </li>
          </ul>
        </nav>
      </article>
    </>
  );
}
