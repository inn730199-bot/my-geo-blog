import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionTitle } from "@/components/SectionTitle";
import { pageMetadata } from "@/lib/site";

const DESCRIPTION =
  "帕亞科技是一家位於台南的人工智慧公司，提供 AI 競賽平台、AI 解決方案與顧問、AI 機器人等產品與服務。";

export const metadata: Metadata = pageMetadata("關於我們", DESCRIPTION, "/about");

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "關於我們" }]} />
      <article className="container section page-article">
        <header className="page-header">
          <SectionTitle as="h1" zh="關於我們" en="ABOUT" align="left" />
        </header>
        <div className="entry-content">
          <p>
            帕亞科技是一家位於台南的人工智慧公司，提供 AI 人工智慧產品與服務。我們的工作是把 AI
            技術變成看得到成效的工具：從人才培育的 AI 競賽平台，到企業導入的 AI
            應用系統，再到醫院與工廠使用的 AI 機器人。
          </p>
          <h2>我們相信的事</h2>
          <ul>
            <li>
              <strong>先理解問題，再談技術：</strong>每個專案都從現場流程與資料現況開始盤點。
            </li>
            <li>
              <strong>做得出來，也用得下去：</strong>系統要能被第一線人員順利使用，才算完成。
            </li>
            <li>
              <strong>讓更多人學會 AI：</strong>透過競賽與練習平台，讓學習者在真實題目中累積實作經驗。
            </li>
          </ul>
          <h2>服務範圍</h2>
          <p>
            我們的三大服務為 AI教育平台（PAIA 人工智慧競賽平台）、AI 解決方案與顧問、AI
            機器人。詳細內容請見<Link href="/services">服務項目</Link>。
          </p>
        </div>
      </article>
    </>
  );
}
