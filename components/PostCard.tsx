import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

/** 文章卡片（首頁最新消息、文章專欄、相關文章共用） */
export function PostCard({
  post,
  heading: Heading = "h2",
}: {
  post: PostMeta;
  heading?: "h2" | "h3";
}) {
  const href = `/articles/${post.slug}`;
  return (
    <article className="card">
      <Link className="card__thumb" href={href} tabIndex={-1} aria-hidden="true">
        <span className="card__placeholder" />
      </Link>
      <div className="card__body">
        <p className="card__meta">
          <span className="tag">文章專欄</span>
          <time dateTime={post.publishedAt}>{post.publishedAt}</time>
        </p>
        <Heading className="card__title">
          <Link href={href}>{post.title}</Link>
        </Heading>
        <p className="card__excerpt">{post.description}</p>
      </div>
    </article>
  );
}
