import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { SITE_NAME, SITE_DESCRIPTION, SITE_LOCALE, absoluteUrl } from "@/lib/site";

export default function Home() {
  const posts = getAllPosts();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: absoluteUrl("/"),
    inLanguage: SITE_LOCALE,
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: { "@type": "Person", name: post.author.name },
    })),
  };

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight">{SITE_NAME}</h1>
        <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
          {SITE_DESCRIPTION}
        </p>
      </header>

      <section aria-labelledby="posts-heading">
        <h2 id="posts-heading" className="mb-6 text-xl font-semibold">
          所有文章
        </h2>

        {posts.length === 0 ? (
          <p className="text-zinc-500">目前還沒有文章。</p>
        ) : (
          <ul className="space-y-8">
            {posts.map((post) => (
              <li key={post.slug}>
                <article>
                  <h3 className="text-2xl font-semibold leading-snug">
                    <Link href={`/blog/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                    {post.description}
                  </p>
                  <p className="mt-2 text-sm text-zinc-500">
                    <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                    {" · "}
                    {post.author.name}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
