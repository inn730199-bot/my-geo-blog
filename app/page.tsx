import Link from "next/link";
import { ContactList } from "@/components/ContactList";
import { HeroSlider } from "@/components/HeroSlider";
import { Icon } from "@/components/Icon";
import { PostCard } from "@/components/PostCard";
import { SectionTitle } from "@/components/SectionTitle";
import { getAllPosts } from "@/lib/posts";
import {
  COMPANY,
  HERO_SLIDES,
  SERVICES,
  SITE_DESCRIPTION,
  SITE_LOCALE,
  SITE_NAME,
  absoluteUrl,
  jsonLdString,
  organizationJsonLd,
} from "@/lib/site";

/** 首頁：幻燈片 → 公司介紹 → 服務項目 → 最新消息 → 聯絡我們 */
export default function Home() {
  const posts = getAllPosts();
  const latest = posts.slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      {
        "@type": "Blog",
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        url: absoluteUrl("/"),
        inLanguage: SITE_LOCALE,
        publisher: { "@id": absoluteUrl("/#organization") },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: absoluteUrl(`/blog/${post.slug}`),
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          author: { "@type": "Person", name: post.author.name },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />

      <HeroSlider slides={HERO_SLIDES} />

      <section className="section home-intro" id="about" aria-labelledby="home-h1">
        <div className="container home-intro__inner">
          <div className="home-intro__head">
            <p className="eyebrow" lang="en">
              ABOUT US
            </p>
            <h1 id="home-h1" className="home-intro__title">
              {COMPANY.name}
              <span>{COMPANY.tagline}</span>
            </h1>
          </div>
          <div className="home-intro__body">
            <p className="home-intro__lead">{COMPANY.introTitle}</p>
            {COMPANY.intro.map((para) => (
              <p key={para}>{para}</p>
            ))}
            <Link className="text-link" href="/about">
              更多關於我們 <Icon name="arrow" size={18} />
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
                <Link className="text-link" href={`/services#${svc.id}`}>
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
            <Link className="btn btn--ghost" href="/blog">
              看更多文章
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
                填寫諮詢表單
                <span className="screen-reader-text">（另開新分頁）</span>
              </a>
            </p>
          </div>
          <ContactList className="contact-list contact-list--card" />
        </div>
      </section>
    </>
  );
}
