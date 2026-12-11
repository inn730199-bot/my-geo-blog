import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PostCard } from "@/components/PostCard";
import { SectionTitle } from "@/components/SectionTitle";
import { getAllPosts } from "@/lib/posts";
import {
  ORGANIZATION_ID,
  SITE_LOCALE,
  WEBSITE_ID,
  absoluteUrl,
  jsonLdString,
  pageMetadata,
} from "@/lib/site";

const DESCRIPTION = "帕亞科技整理的 AI 應用、SEO 與生成式引擎最佳化（GEO）實務文章。";

export const metadata: Metadata = pageMetadata("文章專欄", DESCRIPTION, "/articles");

export default function ArticlesIndexPage() {
  const posts = getAllPosts();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": absoluteUrl("/articles#blog"),
    url: absoluteUrl("/articles"),
    name: "帕亞科技文章專欄",
    description: DESCRIPTION,
    inLanguage: SITE_LOCALE,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORGANIZATION_ID },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": absoluteUrl(`/articles/${post.slug}#article`),
      headline: post.title,
      description: post.description,
      url: absoluteUrl(`/articles/${post.slug}`),
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: { "@type": "Person", name: post.author.name },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <Breadcrumbs items={[{ name: "文章專欄" }]} />
      <div className="container section">
        <header className="page-header">
          <SectionTitle as="h1" zh="文章專欄" en="ARTICLES" />
          <p className="page-desc page-desc--center">{DESCRIPTION}</p>
        </header>
        <p className="list-sort">共 {posts.length} 篇・依發布日期由新到舊排列</p>
        {posts.length > 0 ? (
          <div className="card-grid">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="empty">目前還沒有文章。</p>
        )}
      </div>
    </>
  );
}
