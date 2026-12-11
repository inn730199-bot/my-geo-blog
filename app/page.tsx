import type { Metadata } from "next";
import Link from "next/link";
import { ContactList } from "@/components/ContactList";
import { HeroSlider } from "@/components/HeroSlider";
import { Icon } from "@/components/Icon";
import { PostCard } from "@/components/PostCard";
import { SectionTitle } from "@/components/SectionTitle";
import { getAllPosts } from "@/lib/posts";
import {
  COMPANY,
  COMPANY_FAQS,
  HERO_SLIDES,
  HOME_H1,
  HOME_TITLE,
  ORGANIZATION_ID,
  SERVICES,
  SITE_DESCRIPTION,
  SITE_LOCALE,
  WEBSITE_ID,
  absoluteUrl,
  jsonLdString,
  serviceUrl,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/site";

// 首頁標題不套用內頁的 title.template；keywords 由 layout 提供
export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

/** 首頁：幻燈片（含全頁唯一 h1）→ 公司介紹 → 服務項目 → 最新消息 → 聯絡我們 */
export default function Home() {
  const posts = getAllPosts();
  const latest = posts.slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      websiteJsonLd(),
      {
        "@type": "WebPage",
        "@id": absoluteUrl("/#webpage"),
        url: absoluteUrl("/"),
        name: HOME_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: SITE_LOCALE,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
        primaryImageOfPage: { "@id": absoluteUrl("/#logo") },
        // 首頁精選的最新文章（完整列表在 /articles）
        mainEntity: {
          "@type": "ItemList",
          name: "最新消息",
          itemListElement: latest.map((post, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/articles/${post.slug}`),
            name: post.title,
          })),
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />

      <HeroSlider
        slides={HERO_SLIDES}
        heading={HOME_H1}
      />

      <section className="section home-intro" id="about" aria-labelledby="home-about-title">
        <div className="container home-intro__inner">
          <div className="home-intro__head">
            <p className="eyebrow" lang="en">
              ABOUT US
            </p>
            <h2 id="home-about-title" className="home-intro__title">
              {COMPANY.name}
              <span>{COMPANY.tagline}</span>
            </h2>
          </div>
          <div className="home-intro__body">
            <p className="home-intro__lead">{COMPANY.introTitle}</p>
            {COMPANY.intro.map((para) => (
              <p key={para}>{para}</p>
            ))}
            <Link className="text-link" href="/about">
              更多關於帕亞科技 <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="section section--soft home-services"
        id="services"
        aria-labelledby="home-services-title"
      >
        <div className="container">
          <SectionTitle id="home-services-title" zh="服務項目" en="SERVICE" />
          <div className="service-grid">
            {SERVICES.map((svc, i) => (
              <article key={svc.id} className="service-card">
                <span className="service-card__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="service-card__title">{svc.title}</h3>
                <p className="service-card__desc">{svc.desc}</p>
                <Link className="text-link" href={serviceUrl(svc.id)}>
                  了解更多
                  <span className="screen-reader-text">：{svc.title}</span>
                  <Icon name="arrow" size={18} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-news" id="news" aria-labelledby="home-news-title">
        <div className="container">
          <SectionTitle id="home-news-title" zh="最新消息" en="INFORMATION" />
          {latest.length > 0 ? (
            <div className="card-grid">
              {latest.map((post) => (
                <PostCard key={post.slug} post={post} heading="h3" />
              ))}
            </div>
          ) : (
            <p className="center">目前還沒有文章。</p>
          )}
          <p className="center">
            <Link className="btn btn--ghost" href="/articles">
              查看全部文章專欄
            </Link>
          </p>
        </div>
      </section>

      {/* 精選常見問題：完整問答與 FAQPage 結構化資料在獨立頁面 /faq */}
      <section
        className="section section--soft home-faq"
        id="faq"
        aria-labelledby="home-faq-title"
      >
        <div className="container home-faq__inner">
          <SectionTitle id="home-faq-title" zh="常見問題" en="FAQ" />
          <div className="entry-content home-faq__list">
            {COMPANY_FAQS.slice(0, 3).map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
          <p className="center">
            <Link className="btn btn--ghost" href="/faq">
              查看全部常見問題
            </Link>
          </p>
        </div>
      </section>

      <section
        className="section home-contact"
        id="contact"
        aria-labelledby="home-contact-title"
      >
        <div className="container home-contact__inner">
          <div>
            <SectionTitle
              id="home-contact-title"
              zh="聯絡我們"
              en="CONTACT"
              align="left"
            />
            <p>
              想了解 AI 如何協助您的團隊？歡迎與我們聯繫，我們會在{" "}
              {COMPANY.replyDays} 個工作天內回覆。
            </p>
            <p>
              <a className="btn" href={COMPANY.formUrl} target="_blank" rel="noopener">
                填寫 AI 導入諮詢表單
                <span className="screen-reader-text">（Google 表單，另開新分頁）</span>
              </a>
            </p>
          </div>
          <ContactList className="contact-list contact-list--card" />
        </div>
      </section>
    </>
  );
}
