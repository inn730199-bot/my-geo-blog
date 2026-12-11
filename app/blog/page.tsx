import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PostCard } from "@/components/PostCard";
import { SectionTitle } from "@/components/SectionTitle";
import { getAllPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/site";

const DESCRIPTION = "帕亞科技整理的 AI 應用、SEO 與生成式引擎最佳化（GEO）實務文章。";

export const metadata: Metadata = pageMetadata("文章專欄", DESCRIPTION, "/blog");

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <>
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
