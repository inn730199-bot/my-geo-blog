import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type PersonInfo = {
  name: string;
  url?: string;
  jobTitle?: string;
  /** 社群或個人頁面連結，用於 schema.org 的 sameAs */
  sameAs?: string[];
};

export type Faq = {
  question: string;
  answer: string;
};

export type PostFrontmatter = {
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  author: PersonInfo;
  reviewer?: PersonInfo;
  faqs: Faq[];
};

export type PostMeta = PostFrontmatter & { slug: string };
export type Post = PostMeta & { content: string };

/** YAML 未加引號的日期會被解析成 Date，這裡統一轉成 YYYY-MM-DD 字串 */
function toDateString(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? "");
}

/** frontmatter 的人物可以寫字串或物件，這裡統一成物件 */
function toPerson(value: unknown): PersonInfo | undefined {
  if (!value) return undefined;
  if (typeof value === "string") return { name: value };
  return value as PersonInfo;
}

function readPostFile(fileName: string): Post {
  const slug = fileName.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    content,
    title: String(data.title),
    description: String(data.description ?? ""),
    publishedAt: toDateString(data.publishedAt),
    updatedAt: toDateString(data.updatedAt ?? data.publishedAt),
    author: toPerson(data.author) ?? { name: "Unknown" },
    reviewer: toPerson(data.reviewer),
    faqs: Array.isArray(data.faqs) ? (data.faqs as Faq[]) : [],
  };
}

function getPostFileNames(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs.readdirSync(POSTS_DIR).filter((f) => /\.mdx?$/.test(f));
}

/** 所有文章（依發布日期新到舊），不含正文 */
export function getAllPosts(): PostMeta[] {
  return getPostFileNames()
    .map((f): PostMeta => {
      const post: Partial<Post> = readPostFile(f);
      delete post.content;
      return post as PostMeta;
    })
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getPostSlugs(): string[] {
  return getPostFileNames().map((f) => f.replace(/\.mdx?$/, ""));
}

export function getPostBySlug(slug: string): Post | null {
  const fileName = getPostFileNames().find(
    (f) => f.replace(/\.mdx?$/, "") === slug,
  );
  return fileName ? readPostFile(fileName) : null;
}
