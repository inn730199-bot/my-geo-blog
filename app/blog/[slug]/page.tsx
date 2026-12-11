import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getPostBySlug, getPostSlugs, type PersonInfo, type Post } from "@/lib/posts";
import { SITE_NAME, SITE_LOCALE, absoluteUrl } from "@/lib/site";

// 純靜態輸出：只產生 generateStaticParams 回傳的文章，其餘路徑一律 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const url = `/blog/${post.slug}`;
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
  const pageUrl = absoluteUrl(`/blog/${post.slug}`);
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
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: absoluteUrl("/"),
      },
    },
    personNode(post.author, authorId),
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

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = buildJsonLd(post);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <nav className="mb-8 text-sm">
        <Link href="/" className="text-zinc-500 hover:underline">
          ← 回到文章列表
        </Link>
      </nav>

      <article>
        <header className="mb-10 border-b border-zinc-200 pb-8 dark:border-zinc-800">
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            {post.description}
          </p>
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
            <dt>作者</dt>
            <dd>
              {post.author.name}
              {post.author.jobTitle && `（${post.author.jobTitle}）`}
            </dd>
            {post.reviewer && (
              <>
                <dt>審閱</dt>
                <dd>
                  {post.reviewer.name}
                  {post.reviewer.jobTitle && `（${post.reviewer.jobTitle}）`}
                </dd>
              </>
            )}
            <dt>發布</dt>
            <dd>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </dd>
            <dt>更新</dt>
            <dd>
              <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
            </dd>
          </dl>
        </header>

        <div className="prose-content">
          <MDXRemote
            source={post.content}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>

        {post.faqs.length > 0 && (
          <section className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800">
            <h2 className="mb-6 text-2xl font-semibold">常見問題</h2>
            <dl className="space-y-6">
              {post.faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="font-semibold">{faq.question}</dt>
                  <dd className="mt-2 text-zinc-700 dark:text-zinc-300">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </article>
    </main>
  );
}
