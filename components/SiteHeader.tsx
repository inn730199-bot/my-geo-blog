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
  // 手機版子選單（服務項目）是否展開；同樣以 pathname 為鍵，換頁後自動收合
  const [subOpenOn, setSubOpenOn] = useState<string | null>(null);
  const subOpen = subOpenOn === pathname;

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
                item.children && "menu-item-has-children",
                item.children && subOpen && "is-sub-open",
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
                  {item.children && (
                    <>
                      {/* 手機版：點擊展開子選單；桌機版以滑鼠懸停或鍵盤聚焦顯示 */}
                      <button
                        className="sub-toggle"
                        type="button"
                        aria-expanded={subOpen}
                        aria-controls="sub-menu-services"
                        onClick={() => setSubOpenOn(subOpen ? null : pathname)}
                      >
                        <Icon name="chevronRight" size={18} />
                        <span className="screen-reader-text">
                          {subOpen ? "收合" : "展開"}{item.label}子選單
                        </span>
                      </button>
                      <ul className="sub-menu" id="sub-menu-services">
                        {item.children.map((child, i) => {
                          const active = pathname === child.href;
                          return (
                            <li
                              key={child.href}
                              className={active ? "current-menu-item" : undefined}
                            >
                              <Link
                                href={child.href}
                                aria-current={active ? "page" : undefined}
                                // 點擊後移除焦點，避免換頁後下拉選單因 :focus-within 停留展開
                                onClick={(e) => e.currentTarget.blur()}
                              >
                                <span className="sub-menu__num" aria-hidden="true">
                                  {i + 1}.
                                </span>
                                {child.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </>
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
