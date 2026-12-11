/** 區塊標題：中文大字＋英文小字＋底線（對應 paia-theme 的 .section-title） */
export function SectionTitle({
  id,
  zh,
  en,
  align = "center",
  as: Tag = "h2",
}: {
  id?: string;
  zh: string;
  en: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
}) {
  return (
    <Tag
      id={id}
      className={`section-title${align === "left" ? " section-title--left" : ""}`}
    >
      <span>{zh}</span>
      <small lang="en">{en}</small>
    </Tag>
  );
}
