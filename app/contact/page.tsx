import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactList } from "@/components/ContactList";
import { SectionTitle } from "@/components/SectionTitle";
import { COMPANY, pageMetadata } from "@/lib/site";

const DESCRIPTION = `聯絡帕亞科技：線上諮詢表單、電話 ${COMPANY.phone}、電子郵件 ${COMPANY.email}，我們會在 ${COMPANY.replyDays} 個工作天內回覆。`;

export const metadata: Metadata = pageMetadata("聯絡我們", DESCRIPTION, "/contact");

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "聯絡我們" }]} />
      <article className="container section page-article page-contact">
        <header className="page-header">
          <SectionTitle as="h1" zh="聯絡我們" en="CONTACT" align="left" />
        </header>
        <div className="contact-layout">
          <div className="contact-layout__info">
            <div className="entry-content">
              <p>
                歡迎填寫線上諮詢表單，或直接來電、來信。請簡單描述您的需求，我們會安排合適的同仁與您聯繫。
              </p>
            </div>
            <h2 className="h3">聯絡資訊</h2>
            <ContactList className="contact-list contact-list--page" />
          </div>
          <div className="contact-layout__form" id="contact-form">
            <h2 className="h3">線上諮詢表單</h2>
            <p>
              請點下方按鈕填寫線上諮詢表單，我們會在 {COMPANY.replyDays} 個工作天內回覆。
            </p>
            <p>
              <a className="btn" href={COMPANY.formUrl} target="_blank" rel="noopener">
                填寫線上諮詢表單
                <span className="screen-reader-text">（另開新分頁）</span>
              </a>
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
