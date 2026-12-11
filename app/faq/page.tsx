import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionTitle } from "@/components/SectionTitle";
import {
  COMPANY_FAQS,
  SITE_LOCALE,
  absoluteUrl,
  jsonLdString,
  pageMetadata,
} from "@/lib/site";

const DESCRIPTION = "整理客戶最常詢問帕亞科技的問題：服務內容、導入 AI 的方式與諮詢流程。";

export const metadata: Metadata = pageMetadata("常見問題", DESCRIPTION, "/faq");

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": absoluteUrl("/faq#faq"),
    url: absoluteUrl("/faq"),
    inLanguage: SITE_LOCALE,
    mainEntity: COMPANY_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <Breadcrumbs items={[{ name: "常見問題" }]} />
      <article className="container section page-article">
        <header className="page-header">
          <SectionTitle as="h1" zh="常見問題" en="FAQ" align="left" />
        </header>
        <div className="entry-content">
          <p>以下整理客戶最常詢問的問題。若沒有找到您要的答案，歡迎直接與我們聯絡。</p>
          {COMPANY_FAQS.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
          <p>
            還有其他問題？請到<Link href="/contact">聯絡我們</Link>頁面與我們聯繫。
          </p>
        </div>
      </article>
    </>
  );
}
