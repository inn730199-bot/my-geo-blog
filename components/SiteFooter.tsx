"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ContactList } from "@/components/ContactList";
import { COMPANY, NAV_ITEMS } from "@/lib/site";

/** 頁尾：聯絡我們橫幅（首頁與聯絡頁不顯示）、公司資料、網站導覽、右側固定按鈕 */
export function SiteFooter() {
  const pathname = usePathname();
  const showCta = pathname !== "/" && pathname !== "/contact";
  const year = new Date().getFullYear();

  return (
    <>
      {showCta && (
        <section className="footer-cta" aria-labelledby="footer-cta-title">
          <div className="container footer-cta__inner">
            <div>
              <h2 id="footer-cta-title" className="footer-cta__title">
                想了解 AI 如何協助您的團隊？
              </h2>
              <p className="footer-cta__text">
                告訴我們您的需求，我們會在 {COMPANY.replyDays} 個工作天內回覆。
              </p>
            </div>
            <Link className="btn btn--light" href="/contact">
              聯絡我們
            </Link>
          </div>
        </section>
      )}

      <footer className="site-footer">
        <div className="container site-footer__grid">
          <div className="site-footer__company">
            <p className="site-footer__name">{COMPANY.name}</p>
            <p className="site-footer__tagline">{COMPANY.tagline}</p>
            <ContactList className="contact-list contact-list--footer" />
          </div>

          <nav className="site-footer__nav" aria-label="頁尾選單">
            <p className="site-footer__heading">網站導覽</p>
            <ul className="footer-menu">
              <li>
                <Link href="/">首頁</Link>
              </li>
              {NAV_ITEMS.filter((item) => !item.external).map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <a href={COMPANY.arenaUrl} target="_blank" rel="noopener">
                  帕亞人工智慧競賽平台
                  <span className="screen-reader-text">（另開新分頁）</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="site-footer__bottom">
          <div className="container">
            <p>
              &copy; {year} {COMPANY.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* 右側固定直式按鈕（手機版改為底部一排） */}
      <div className="float-cta">
        <a
          className="float-cta__btn"
          href={COMPANY.formUrl}
          target="_blank"
          rel="noopener"
        >
          <span>預約或諮詢</span>
          <span className="screen-reader-text">（另開新分頁）</span>
        </a>
        <Link className="float-cta__btn float-cta__btn--light" href="/contact">
          <span>聯絡我們</span>
        </Link>
      </div>
    </>
  );
}
