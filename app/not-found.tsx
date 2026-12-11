import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "找不到頁面",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="container section error-404">
      <p className="error-404__code">404</p>
      <h1>找不到這個頁面</h1>
      <p>網址可能有誤，或頁面已經移除。您可以回到首頁，或看看下面的內容。</p>
      <p className="error-404__actions">
        <Link className="btn" href="/">
          回到首頁
        </Link>
        <Link className="btn btn--ghost" href="/articles">
          文章專欄
        </Link>
        <Link className="btn btn--ghost" href="/contact">
          聯絡我們
        </Link>
      </p>
    </div>
  );
}
