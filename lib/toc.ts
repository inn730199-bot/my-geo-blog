import { Children, isValidElement, type ReactNode } from "react";

export type TocItem = { id: string; text: string; level: 2 | 3 };

/** 標題文字 → 錨點 id（保留中文、英文與數字） */
export function slugify(text: string): string {
  return (
    text
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "") || "section"
  );
}

/** 依出現順序產生不重複的 id（與 extractToc 使用相同規則） */
export function createIdGenerator() {
  const seen = new Map<string, number>();
  return (text: string) => {
    const base = slugify(text);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return n === 0 ? base : `${base}-${n + 1}`;
  };
}

/** 去掉行內 Markdown 語法，取得標題純文字 */
function stripInlineMarkdown(s: string): string {
  return s
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .trim();
}

/** 從 Markdown/MDX 原文擷取 h2、h3 作為文章目錄（略過程式碼區塊） */
export function extractToc(markdown: string): TocItem[] {
  const nextId = createIdGenerator();
  const items: TocItem[] = [];
  let inFence = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = stripInlineMarkdown(m[2]);
    items.push({ id: nextId(text), text, level: m[1].length as 2 | 3 });
  }
  return items;
}

/** 把 React children 攤平成純文字（渲染標題時用來產生同樣的 id） */
export function nodeText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return nodeText(node.props.children);
  }
  return Children.toArray(node).map(nodeText).join("");
}
