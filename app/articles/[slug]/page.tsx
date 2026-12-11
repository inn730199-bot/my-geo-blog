import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentProps } from "react";
import remarkGfm from "remark-gfm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PostCard } from "@/components/PostCard";
import {
  getAllPosts,
  getPostBySlug,
  getPostSlugs,
  type PersonInfo,
  type Post,
} from "@/lib/posts";
import {
  SITE_NAME,
  SITE_LOCALE,
  absoluteUrl,
  jsonLdString,
  organizationJsonLd,
} from "@/lib/site";
import { createIdGenerator, extractToc, nodeText, type TocItem } from "@/lib/toc";

// 純靜態輸出：只產生 generateStaticParams 回傳的文章，其餘路徑一律 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/articles/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const url = `/articles/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    authors: [{ name: post.author.name, url: post.author.url }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      siteName: SITE_NAME,
      locale: SITE_LOCALE.replace("-", "_"),
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
    },
    twitter: {
      card: "summary",
      title: post.title,
      description: post.description,
    },
  };
}

/* ---------- JSON-LD ---------- */

function personNode(person: PersonInfo, id: string) {
  return {
    "@type": "Person",
    "@id": id,
    name: person.name,
    ...(person.jobTitle && { jobTitle: person.jobTitle }),
    ...(person.url && { url: person.url }),
    ...(person.sameAs?.length && { sameAs: person.sameAs }),
  };
}

function buildJsonLd(post: Post) {
  const pageUrl = absoluteUrl(`/articles/${post.slug}`);
  const authorId = `${pageUrl}#author`;
  const reviewerId = `${pageUrl}#reviewer`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: post.title,
      description: post.description,
      inLanguage: SITE_LOCALE,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      url: pageUrl,
      author: { "@id": authorId },
      publisher: { "@id": absoluteUrl("/#organization") },
    },
    personNode(post.author, authorId),
    organizationJsonLd(),
  ];

  if (post.reviewer) {
    graph.push(personNode(post.reviewer, reviewerId));
  }

  if (post.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      url: pageUrl,
      inLanguage: SITE_LOCALE,
      // 審閱者掛在 WebPage（FAQPage 是 WebPage 的子類型）的 reviewedBy 屬性上
      ...(post.reviewer && {
        reviewedBy: { "@id": reviewerId },
        lastReviewed: post.updatedAt,
      }),
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/* ---------- Page ---------- */

function formatDate(date: string) {
  return new Date(date).toLocaleDateString(SITE_LOCALE, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** 文章目錄（h2 為第一層、h3 縮排） */
function Toc({ items }: { items: TocItem[] }) {
  return (
    <details className="toc" open>
      <summary className="toc__title">文章目錄</summary>
      <ol>
        {items.map((item) => (
          <li key={item.id} className={item.level === 3 ? "toc__sub" : undefined}>
            <a href={`#${item.id}`}>{item.text}</a>
          </li>
        ))}
      </ol>
    </details>
  );
}

export default async function BlogPostPage({
  params,
}: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = buildJsonLd(post);
  const toc = extractToc(post.content);
  const hasToc = toc.length >= 2;
  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  // h2、h3 加上與目錄相同的錨點 id
  const nextId = createIdGenerator();
  const mdxComponents = {
    h2: (props: ComponentProps<"h2">) => (
      <h2 {...props} id={nextId(nodeText(props.children))} />
    ),
    h3: (props: ComponentProps<"h3">) => (
      <h3 {...props} id={nextId(nodeText(props.children))} />
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />

      <Breadcrumbs
        items={[{ name: "文章專欄", href: "/articles" }, { name: post.title }]}
      />

      <article className="single-post container section">
        <header className="single-post__header">
          <p className="single-post__cats">
            <Link className="tag" href="/articles">
              文章專欄
            </Link>
          </p>
          <h1 className="single-post__title">{post.title}</h1>
          <p className="single-post__desc">{post.description}</p>
          <ul className="post-meta">
            <li>
              作者：
              <a href="#author">
                {post.author.name}
                {post.author.jobTitle && `（${post.author.jobTitle}）`}
              </a>
            </li>
            {post.reviewer && (
              <li>
                審閱：{post.reviewer.name}
                {post.reviewer.jobTitle && `（${post.reviewer.jobTitle}）`}
              </li>
            )}
            <li>
              發布：<time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </li>
            <li>
              更新：<time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
            </li>
          </ul>
        </header>

        <div className={`single-post__layout${hasToc ? " has-toc" : ""}`}>
          {hasToc && (
            <aside className="single-post__toc" aria-label="文章目錄">
              <Toc items={toc} />
            </aside>
          )}

          <div className="single-post__body">
            <div className="entry-content">
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
              />
            </div>

            {post.faqs.length > 0 && (
              <section className="post-faq" aria-labelledby="faq-title">
                <h2 id="faq-title">常見問題</h2>
                {post.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </section>
            )}

            <section className="related-services" aria-labelledby="related-services-title">
              <h2 id="related-services-title" className="h3">
                需要協助導入 AI 嗎？
              </h2>
              <p>
                帕亞科技提供 AI 競賽平台、AI 解決方案與顧問、AI 機器人等服務，歡迎了解。
              </p>
              <p className="related-services__actions">
                <Link className="btn btn--small" href="/services">
                  查看服務項目
                </Link>
                <Link className="btn btn--small btn--ghost" href="/contact">
                  聯絡我們
                </Link>
              </p>
            </section>

            <aside className="author-box" id="author" aria-label="作者簡介">
              <span className="author-box__avatar" aria-hidden="true">
                {post.author.name.slice(0, 1)}
              </span>
              <div>
                <p className="author-box__name">
                  {post.author.url ? (
                    <a href={post.author.url} rel="author">
                      {post.author.name}
                    </a>
                  ) : (
                    post.author.name
                  )}
                </p>
                <p className="author-box__bio">
                  {post.author.jobTitle ?? "作者"}
                  {post.reviewer &&
                    `・本文經 ${post.reviewer.name}${
                      post.reviewer.jobTitle ? `（${post.reviewer.jobTitle}）` : ""
                    }審閱`}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <div className="container section section--related">
          <section className="related-posts" aria-labelledby="related-posts-title">
            <h2 id="related-posts-title">相關文章</h2>
            <div className="card-grid">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} heading="h3" />
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
