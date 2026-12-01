"use client";

import ThemedBeam from "@/components/effects/ThemedBeam";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "@/lib/scroll/useScrollTriggerSync";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useI18n } from "@/components/I18nProvider";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });
const Threads = dynamic(() => import("@/components/bits/Threads"), { ssr: false });

// Thread colours follow the theme: logo indigo on light, logo lavender on dark.
const THREAD_COLOR = { light: [0.17, 0.13, 0.4], dark: [0.83, 0.8, 1] };


/**
 * Hero — a single-viewport section (100svh).
 *
 * Previously the hero was 200svh with a sticky pin-zone. That caused two
 * problems the user was hitting:
 *   1. A large "extra space" block after the visible hero.
 *   2. Occasional blank-screen flashes while smooth-scrolling (the sticky
 *      child + fixed canvas + Lenis transforms fought each other on mobile).
 *
 * The new layout is a plain 100svh section. The 3D canvas is absolutely
 * positioned within it, and camera progress is driven directly by the page's
 * scrollY normalized over one viewport — giving us the same camera animation
 * without any sticky/pinning machinery.
 */
export default function Hero() {
  const { t } = useI18n();
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const progressRef = useRef(0);
  const [isMobile, setIsMobile] = useState(false);
  const { resolved: theme } = useTheme();

  useEffect(() => {
    const mq = () => setIsMobile(window.innerWidth < 768);
    mq();
    window.addEventListener("resize", mq, { passive: true });
    return () => window.removeEventListener("resize", mq);
  }, []);

  /* Scroll progress: 0 at top of page, 1 after one viewport of scroll. */
  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 1;
      const p = Math.max(0, Math.min(1, window.scrollY / vh));
      progressRef.current = p;

      if (contentRef.current) {
        contentRef.current.style.opacity = `${Math.max(0.0, 1 - p * 1.2)}`;
        contentRef.current.style.transform = `translateY(${p * -40}px)`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* Entrance animation. */
  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.set(".hero-line", { yPercent: 110 });
      gsap.set("[data-fade]", { opacity: 0, y: 16 });

      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.2 });
      tl.to(".hero-line", { yPercent: 0, duration: 1.05, stagger: 0.07 }).to(
        "[data-fade]",
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.06 },
        "-=0.65"
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero relative w-full isolate overflow-hidden select-none"
      style={{ height: "100svh", minHeight: "min(100svh, 640px)" }}
    >
      {/* ───── BACKDROP ───── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hero-bg-dark" />
      {/* <div aria-hidden className="pointer-events-none absolute inset-0 hero-bg-light" /> */}
      {/* <div aria-hidden className="pointer-events-none absolute inset-0 hero-chroma-bleed" /> */}

      {/* Moving threads: sweep in from the top left and pass beneath the logo */}
      <div aria-hidden className="pointer-events-none absolute left-[-31%] top-[-4%] z-0 h-[133%] w-[125%]">
        <Threads
          color={THREAD_COLOR[theme === "light" ? "light" : "dark"]}
          amplitude={0.7}
          distance={0.08}
          angle={-42}
          lineCount={isMobile ? 40 : 70}
          speed={0.8}
          opacity={theme === "light" ? 0.3 : 0.35}
        />
      </div>

      {/* 3D scene: right column on desktop; on phones a full-width block under the buttons */}
      <div
        aria-hidden
        className="pointer-events-auto z-[1] absolute bottom-0 left-0 w-full h-[34svh] sm:h-[32vh] md:h-[38vh] lg:bottom-auto lg:top-0 lg:left-auto lg:right-0 lg:h-full lg:w-[min(50%,620px)]"
      >
        <HeroCanvas progressRef={progressRef} theme={theme} isMobile={isMobile} />
      </div>

      {/* Grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-[0.12]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          backgroundSize: "180px 180px",
        }}
      />

      {/* Feather into next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 md:h-40"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, var(--color-bg) 100%)",
        }}
      />

      {/* ───── CONTENT ───── */}
      <div
        ref={contentRef}
        className="absolute inset-0 z-[3] grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 container-edge pt-[4.5rem] sm:pt-20 md:pt-24 pb-[34svh] sm:pb-[32vh] md:pb-[38vh] lg:pb-10 will-change-[transform,opacity]"
      >
        <div className="lg:col-span-7 flex flex-col min-w-0 min-h-0 relative max-lg:gap-5">
          {/* Availability pill */}
          <div data-fade className="flex shrink-0">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-line-strong)] bg-[var(--color-bg-elev)]/60 backdrop-blur-md px-3.5 py-1.5 font-mono text-[11px] tracking-[0.04em] uppercase text-[var(--color-fg-muted)]">
              <span className="hidden sm:inline">{t("hero.pill")}</span>
              <span className="sm:hidden">{t("hero.pillShort")}</span>
            </span>
          </div>

          {/* Headline — on mobile: no flex-1 grow so CTAs/chips never compress into each other */}
          <div className="flex flex-col justify-start lg:justify-center gap-4 sm:gap-5 md:gap-6 py-2 sm:py-4 md:py-6 min-h-0 max-lg:flex-none lg:flex-1">
            <h1 className="font-display font-semibold text-[var(--color-fg)] tracking-[-0.035em] text-[clamp(2rem,min(5.6vw,9.5svh),4.75rem)] flex flex-col gap-[0.12em] shrink-0 [line-height:1.02]">
              <span className="block overflow-hidden py-[0.04em] [line-height:inherit]">
                <span className="hero-line block [line-height:inherit]">{t("hero.line1")}</span>
              </span>
              <span className="block overflow-hidden py-[0.04em] [line-height:inherit]">
                <span className="hero-line block [line-height:inherit]">
                  <span className="inline font-bold rounded-none bg-[var(--color-accent)] px-[0.12em] py-[0.04em] text-[var(--color-on-accent)]">
                    {t("hero.hl")}
                  </span>{" "}
                  <span className="text-[var(--color-fg)]">{t("hero.line2")}</span>
                </span>
              </span>
            </h1>

            <p
              data-fade
              className="max-w-[52ch] shrink-0 text-sm md:text-base lg:text-lg leading-relaxed text-[var(--color-fg-muted)]"
            >
              {t("hero.sub")}
            </p>

            <div
              data-fade
              className="flex flex-col max-lg:w-full max-lg:gap-3 sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 md:gap-4 max-lg:relative max-lg:z-[1]"
            >
              <ThemedBeam size="pulse-inner" className="w-full sm:w-auto rounded-full">
              <Link
                href="/contact"
                data-cursor="hover"
                className="group inline-flex w-full sm:w-auto justify-center items-center gap-2.5 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] px-5 md:px-6 py-3 md:py-3.5 text-sm font-medium transition-all hover:bg-[var(--color-accent-hover)] hover:shadow-[0_8px_30px_color-mix(in_oklab,var(--color-accent)_45%,transparent)]"
              >
                {t("common.getQuote")}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              </ThemedBeam>
              <Link
                href="/portfolio"
                data-cursor="hover"
                className="group inline-flex w-full sm:w-auto justify-center items-center gap-2.5 rounded-full border border-[var(--color-line-strong)] text-[var(--color-fg)] px-5 md:px-6 py-3 md:py-3.5 text-sm font-medium hover:border-[var(--color-fg)] transition-colors"
              >
                {t("common.seeWork")}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>

        </div>
        <div className="hidden lg:block lg:col-span-5" aria-hidden />
      </div>
    </section>
  );
}
