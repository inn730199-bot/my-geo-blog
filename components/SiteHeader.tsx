"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { useHydrated } from "@/lib/hooks";
import { COMPANY, LOGO_ALT, NAV_ITEMS, type NavItem } from "@/lib/site";

function isCurrent(item: NavItem, pathname: string) {
  if (item.external || item.href.startsWith("/#")) return false;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

/** 頁首：置中標誌、中英雙語主選單（手機版收合） */
export function SiteHeader() {
  const pathname = usePathname();
  // 記住「在哪一頁打開了選單」：換頁後 pathname 不同，選單自動收合
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (fn: (v: boolean) => boolean) =>
    setOpenOn(fn(open) ? pathname : null);
  // JavaScript 載入後才在手機版收合選單；沒有 JS 時選單直接展開，仍可瀏覽
  const hydrated = useHydrated();

  return (
    <header className={`site-header${hydrated ? " is-hydrated" : ""}`}>
      <div className="site-header__top container">
        <button
          className="nav-toggle"
          type="button"
          aria-controls="site-nav"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={22} />
          <span className="screen-reader-text">{open ? "關閉選單" : "開啟選單"}</span>
        </button>

        <div className="site-branding">
          <Link
            className="text-logo"
            href="/"
            rel="home"
            aria-label={`${COMPANY.brandName}｜回到首頁`}
          >
            <span className="text-logo__mark text-logo__mark--img">
              <Image
                className="text-logo__img"
                src={COMPANY.logo}
                alt={LOGO_ALT}
                width={800}
                height={593}
                priority
              />
            </span>
            <span className="text-logo__text">
              <span className="text-logo__name">{COMPANY.name}</span>
              <span className="text-logo__en">{COMPANY.nameEn}</span>
            </span>
          </Link>
        </div>
      </div>

      <nav
        id="site-nav"
        className={`site-nav${open ? " is-open" : ""}`}
        aria-label="主選單"
      >
        <div className="container">
          <ul className="menu">
            {NAV_ITEMS.map((item) => {
              const classes = [
                item.cta && "menu-cta",
                item.cta === "outline" && "menu-cta--outline",
                isCurrent(item, pathname) && "current-menu-item",
              ]
                .filter(Boolean)
                .join(" ");
              const inner = (
                <>
                  <span className="nav-zh">{item.label}</span>
                  <span className="nav-en" lang="en">
                    {item.en}
                  </span>
                </>
              );
              return (
                <li key={item.href} className={classes || undefined}>
                  {item.external ? (
                    <a href={item.href} target="_blank" rel="noopener">
                      {inner}
                      <span className="screen-reader-text">（另開新分頁）</span>
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={isCurrent(item, pathname) ? "page" : undefined}
                    >
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
