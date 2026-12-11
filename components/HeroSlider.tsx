"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { useHydrated, usePrefersReducedMotion } from "@/lib/hooks";
import type { HeroSlide } from "@/lib/site";

const INTERVAL = 6000;

/** 首頁幻燈片（滿版 16:6、淡入淡出；所有文字都在靜態 HTML 中，對 SEO 友善） */
export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  // null = 使用者還沒按過暫停鍵：偏好減少動態效果的使用者預設暫停
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [hovering, setHovering] = useState(false);
  const ready = useHydrated();
  const reducedMotion = usePrefersReducedMotion();
  const paused = userPaused ?? reducedMotion;
  const setPaused = (fn: (p: boolean) => boolean) => setUserPaused(fn(paused));

  const go = useCallback(
    (next: number) => setIndex((next + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    if (paused || hovering || slides.length < 2) return;
    const id = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, paused, hovering, go, slides.length]);

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="精選介紹"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <div className="hero__track">
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            className={`hero__slide hero__slide--${slide.align} hero__slide--light${
              i === index ? " is-active" : ""
            }`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}`}
            aria-hidden={i !== index}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- 靜態輸出，直接使用原圖 */}
            <img
              className="hero__img"
              src={slide.image}
              alt=""
              width={1920}
              height={720}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : undefined}
            />
            <div className="hero__content">
              <div className="hero__inner">
                {/* 用 p 而非 h2：讓頁面第一個標題維持是公司介紹的 h1 */}
                <p className="hero__title">{slide.title}</p>
                <p className="hero__subtitle">{slide.subtitle}</p>
                <Link
                  className="btn hero__btn"
                  href={slide.btnHref}
                  tabIndex={i === index ? undefined : -1}
                >
                  {slide.btnText}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {ready && slides.length > 1 && (
        <>
          <button
            type="button"
            className="hero__arrow hero__arrow--prev"
            onClick={() => go(index - 1)}
          >
            <Icon name="chevronLeft" size={22} />
            <span className="screen-reader-text">上一張</span>
          </button>
          <button
            type="button"
            className="hero__arrow hero__arrow--next"
            onClick={() => go(index + 1)}
          >
            <Icon name="chevronRight" size={22} />
            <span className="screen-reader-text">下一張</span>
          </button>
          <div className="hero__controls">
            <div className="hero__dots">
              {slides.map((slide, i) => (
                <button
                  key={slide.title}
                  type="button"
                  className={`hero__dot${i === index ? " is-active" : ""}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                >
                  <span className="screen-reader-text">第 {i + 1} 張</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="hero__pause"
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
            >
              <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
              <span className="screen-reader-text">
                {paused ? "繼續輪播" : "暫停輪播"}
              </span>
            </button>
          </div>
        </>
      )}
    </section>
  );
}
