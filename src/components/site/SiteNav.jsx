"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Check,
  ChevronDown,
  Globe,
  House,
  Layers,
  Mail,
  Monitor,
  Moon,
  Sun,
  Users,
} from "lucide-react";
import { useI18n } from "../I18nProvider";
import { useTheme } from "../theme/ThemeProvider";

/**
 * SiteNav — "gooey" segmented navigation.
 *
 * The bar is several dark capsules of different heights (logo disc, links,
 * language, call to action) that melt into each other through soft necks.
 * The melt comes from an SVG goo filter (blur + alpha threshold) applied to
 * a background-only layer; the text and buttons sit on a separate layer
 * above it, so they stay sharp.
 *
 * Plivix colours: dark ink capsules, white active pill, lavender CTA.
 */

const INK = "var(--color-nav-ink, #0c0c0e)";
const ACCENT = "#d4cbff";
const ACCENT_HOVER = "#ebe4ff";
const ON_ACCENT = "#0f0a1a";

// Home page sections, plus the separate Team page.
const LINKS = [
  { href: "/", key: "home", Icon: House },
  { href: "/#work", key: "work", Icon: Briefcase },
  { href: "/#services", key: "services", Icon: Layers },
  { href: "/team", key: "team", Icon: Users },
  { href: "/#contact", key: "contact", Icon: Mail },
];
const SECTION_IDS = ["work", "services", "contact"];

/** On the home page, which section is under the middle of the screen. */
function useActiveSection(enabled) {
  const [id, setId] = useState(null);
  useEffect(() => {
    if (!enabled) return setId(null);
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = window.innerHeight * 0.45;
      let cur = null;
      for (const s of SECTION_IDS) {
        const el = document.getElementById(s);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) cur = s;
      }
      setId(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);
  return id;
}

const LANGS = [
  { code: "en", short: "EN", label: "English" },
  { code: "bn", short: "বাং", label: "বাংলা" },
  { code: "ar", short: "ع", label: "العربية" },
  { code: "zh", short: "中", label: "中文" },
];

const THEMES = [
  { key: "system", Icon: Monitor },
  { key: "light", Icon: Sun },
  { key: "dark", Icon: Moon },
];

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/* ------------------------------------------------------------------ */
/* Goo layer: measures the segments and paints melted backgrounds.     */
/* ------------------------------------------------------------------ */

const GOO_PAD = 24; // room for the blur so it is not clipped

function useSegmentRects(containerRef, segmentRefs, deps) {
  const [rects, setRects] = useState(null);

  const measure = useCallback(() => {
    const box = containerRef.current;
    if (!box) return;
    const next = segmentRefs.current
      .filter(Boolean)
      .map((el) => ({
        x: el.offsetLeft,
        y: el.offsetTop,
        w: el.offsetWidth,
        h: el.offsetHeight,
      }));
    setRects(next);
  }, [containerRef, segmentRefs]);

  useLayoutEffect(() => {
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    segmentRefs.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return rects;
}

/**
 * Glass goo. The melted outline is drawn as an SVG (blobs + necks through a
 * goo filter) and used two ways:
 *   - as a CSS mask on a layer with backdrop-filter, so the glass takes the
 *     melted shape instead of a rectangle;
 *   - eroded and subtracted from itself, as a thin rim of light.
 */
function gooSvg(input, W, H, rim) {
  const rects = [...input].sort((a, b) => a.x - b.x); // RTL lays segments out right-to-left
  const shapes = [];
  rects.forEach((r) => {
    shapes.push(
      `<rect x="${r.x + GOO_PAD}" y="${r.y + GOO_PAD}" width="${r.w}" height="${r.h}" rx="${r.h / 2}"/>`
    );
  });
  rects.slice(0, -1).forEach((a, i) => {
    const b = rects[i + 1];
    if (b.x - (a.x + a.w) > 16) return; // far-apart blobs stay separate
    const neck = Math.min(a.h, b.h) * 0.42;
    const cy = (a.y + a.h / 2 + b.y + b.h / 2) / 2;
    shapes.push(
      `<rect x="${a.x + a.w - 12 + GOO_PAD}" y="${cy - neck / 2 + GOO_PAD}" width="${b.x - (a.x + a.w) + 24}" height="${neck}"/>`
    );
  });
  const goo =
    '<feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b"/>' +
    '<feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo"/>';
  const rimOps = rim
    ? '<feMorphology in="goo" operator="erode" radius="1.3" result="in"/><feComposite in="goo" in2="in" operator="out"/>'
    : "";
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
    `<filter id="f" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">${goo}${rimOps}</filter>` +
    `<g filter="url(#f)" fill="#fff">${shapes.join("")}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function GooBackground({ rects }) {
  if (!rects?.length) return null;
  const W = Math.ceil(Math.max(...rects.map((r) => r.x + r.w)) + GOO_PAD * 2);
  const H = Math.ceil(Math.max(...rects.map((r) => r.y + r.h)) + GOO_PAD * 2);
  const shape = gooSvg(rects, W, H, false);
  const rim = gooSvg(rects, W, H, true);
  const box = { left: -GOO_PAD, top: -GOO_PAD, width: W, height: H };
  const masked = {
    WebkitMaskImage: shape,
    maskImage: shape,
    WebkitMaskSize: `${W}px ${H}px`,
    maskSize: `${W}px ${H}px`,
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
  };
  return (
    <>
      {/* smoked glass */}
      <div aria-hidden className="plx-navbar pointer-events-none absolute" style={{ ...box, ...masked }} />
      {/* rim light, brighter along the top */}
      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{
          ...box,
          backgroundImage: rim,
          backgroundSize: `${W}px ${H}px`,
          opacity: 0.55,
          WebkitMaskImage: "linear-gradient(180deg,#000 0%,rgba(0,0,0,0.35) 60%,rgba(0,0,0,0.6) 100%)",
          maskImage: "linear-gradient(180deg,#000 0%,rgba(0,0,0,0.35) 60%,rgba(0,0,0,0.6) 100%)",
        }}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Language + theme dropdown                                           */
/* ------------------------------------------------------------------ */

function LangMenu({ className = "" }) {
  const { t, locale, setLocale } = useI18n();
  const { theme, setTheme, mounted } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = LANGS.find((l) => l.code === locale) ?? LANGS[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`Language: ${current.label}`}
        className="flex h-full items-center gap-1.5 rounded-full px-4 text-[13px] font-medium text-white/80 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white/70"
      >
        <Globe className="h-[15px] w-[15px]" strokeWidth={1.7} aria-hidden />
        <span lang={current.code}>{current.short}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          strokeWidth={1.8}
          aria-hidden
        />
      </button>

      <div
        className={`absolute right-1/2 top-[calc(100%+12px)] w-52 translate-x-1/2 origin-top plx-navglass rounded-2xl border border-white/[0.12] p-1.5 text-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] transition-all duration-200 ${
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        }`}
        
      >
        {LANGS.map((l) => (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            onClick={() => {
              setOpen(false);
              if (l.code !== locale) setLocale(l.code);
            }}
            className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13.5px] text-white/80 outline-none transition-colors hover:bg-white/[0.07] hover:text-white focus-visible:bg-white/[0.07]"
          >
            {l.label}
            {l.code === locale ? <Check className="h-4 w-4" style={{ color: ACCENT }} aria-hidden /> : null}
          </button>
        ))}
        <div className="mx-2 my-1.5 h-px bg-white/[0.08]" />
        <div className="flex items-center justify-between px-3 py-1.5">
          <span className="text-[12px] text-white/45">{t("theme.label")}</span>
          <div role="radiogroup" aria-label={t("theme.label")} className="flex rounded-full bg-white/[0.06] p-0.5">
            {THEMES.map(({ key, Icon }) => {
              const active = mounted && theme === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={t(`theme.${key}`)}
                  onClick={() => setTheme(key)}
                  suppressHydrationWarning
                  className={`flex h-7 w-7 items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-2 focus-visible:ring-white/70 ${
                    active ? "bg-white text-[#0c0c0e]" : "text-white/55 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Nav                                                                 */
/* ------------------------------------------------------------------ */

export default function SiteNav() {
  const { t, locale } = useI18n();
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const section = useActiveSection(pathname === "/");
  const activeHref = pathname === "/" ? (section ? `/#${section}` : "/") : LINKS.find((l) => isActive(pathname, l.href))?.href ?? null;

  // Desktop goo
  const deskRef = useRef(null);
  const deskSegs = useRef([]);
  const deskRects = useSegmentRects(deskRef, deskSegs, [locale, activeHref]);

  // Compact goo
  const mobRef = useRef(null);
  const mobSegs = useRef([]);
  const mobRects = useSegmentRects(mobRef, mobSegs, [locale, open]);

  // Sliding white pill behind the active link.
  const linksRef = useRef(null);
  const itemRefs = useRef({});
  const [pill, setPill] = useState(null);
  const placePill = useCallback(() => {
    const el = activeHref ? itemRefs.current[activeHref] : null;
    const box = linksRef.current;
    if (!el || !box) return setPill(null);
    // Measure against the list itself, so wrappers around the link can't
    // shift the result (offsetLeft is relative to the nearest positioned box).
    const r = el.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    setPill({ left: r.left - b.left, width: r.width });
  }, [activeHref]);
  useLayoutEffect(() => {
    placePill();
    if (typeof ResizeObserver === "undefined" || !linksRef.current) return;
    const ro = new ResizeObserver(placePill);
    ro.observe(linksRef.current);
    return () => ro.disconnect();
  }, [placePill, locale]);

  // Close the compact panel on navigation / Escape / outside click.
  const shellRef = useRef(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onDown = (e) => shellRef.current && !shellRef.current.contains(e.target) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // Before the first measurement each segment paints its own background,
  // so the bar is never invisible (SSR, no-JS).
  const segBg = (rects) => (rects ? undefined : INK);

  const logoDisc = (
    <Link
      href="/"
      aria-label="Plivix Technologies — home"
      className="flex h-full w-full items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/70"
    >
      <Image
        src="/images/logo/logo-dark-theme.png"
        alt=""
        width={14}
        height={26}
        priority
        // White mark on the dark capsule (the source file is lavender).
        className="h-[25px] w-auto brightness-0 invert"
      />
    </Link>
  );

  const ctaInner = (
    <Link href="/#contact-form" className="group flex h-full items-center gap-1 outline-none">
      <span
        className="plx-glassbtn flex h-full items-center rounded-full px-5 text-[13.5px] font-semibold transition-colors group-focus-visible:ring-2 group-focus-visible:ring-white"
      >
        <span className="transition-colors group-hover:opacity-90">{t("nav.talk")}</span>
      </span>
      <span
        aria-hidden
        className="plx-glassbtn flex aspect-square h-full items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5"
      >
        <ArrowRight className="h-[17px] w-[17px] transition-transform duration-300 group-hover:-rotate-45 rtl:-scale-x-100" strokeWidth={2} />
      </span>
    </Link>
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-[60] flex justify-center px-3 md:top-5">

      {/* ---------------- Desktop (xl+) ---------------- */}
      <div ref={deskRef} className="pointer-events-auto relative hidden items-center gap-1.5 text-white xl:flex">
        <GooBackground rects={deskRects} />

        {/* Logo disc */}
        <div
          ref={(el) => (deskSegs.current[0] = el)}
          className="relative h-[54px] w-[54px] rounded-full"
          style={{ background: segBg(deskRects) }}
        >
          {logoDisc}
        </div>

        {/* Links */}
        <nav
          ref={(el) => (deskSegs.current[1] = el)}
          aria-label="Main"
          className="relative h-[46px] rounded-full px-1.5"
          style={{ background: segBg(deskRects) }}
        >
          <ul ref={linksRef} className="relative flex h-full items-center">
            {pill ? (
              <span
                aria-hidden
                className="absolute top-1/2 h-[34px] -translate-y-1/2 rounded-full bg-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ left: pill.left, width: pill.width }}
              />
            ) : null}
            {LINKS.map(({ href, key, Icon }) => {
              const active = href === activeHref;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    ref={(el) => (itemRefs.current[href] = el)}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex h-[34px] items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[13.5px] font-medium outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-white/70 ${
                      active ? "text-[#0c0c0e]" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {active ? <Icon className="h-[15px] w-[15px]" strokeWidth={1.8} aria-hidden /> : null}
                    {t(`nav.${key}`)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Language */}
        <div
          ref={(el) => (deskSegs.current[2] = el)}
          className="relative h-[52px] rounded-full"
          style={{ background: segBg(deskRects) }}
        >
          <LangMenu className="h-full" />
        </div>

        {/* CTA */}
        <div
          ref={(el) => (deskSegs.current[3] = el)}
          className="relative h-[56px] rounded-full p-[6px]"
          style={{ background: segBg(deskRects) }}
        >
          {ctaInner}
        </div>
      </div>

      {/* ---------------- Compact (< xl) ---------------- */}
      <div ref={shellRef} className="pointer-events-auto relative w-full max-w-[560px] xl:hidden">
        <div ref={mobRef} className="relative flex items-center justify-between text-white">
          <GooBackground rects={mobRects} />

          <div
            ref={(el) => (mobSegs.current[0] = el)}
            className="relative h-[52px] w-[52px] rounded-full"
            style={{ background: segBg(mobRects) }}
          >
            {logoDisc}
          </div>

          {/* spacer pulls the right-hand blobs apart from the logo */}
          <div className="flex-1" />

          <div
            ref={(el) => (mobSegs.current[1] = el)}
            className="relative h-[54px] rounded-full p-[6px]"
            style={{ background: segBg(mobRects) }}
          >
            <Link href="/#contact-form" onClick={() => setOpen(false)} className="group flex h-full items-center gap-1 outline-none">
              <span
                className="plx-glassbtn hidden h-full items-center rounded-full px-4 text-[13px] font-semibold sm:flex"
              >
                {t("nav.talk")}
              </span>
              <span
                className="plx-glassbtn flex aspect-square h-full items-center justify-center rounded-full"
              >
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={2} aria-hidden />
                <span className="sr-only sm:hidden">{t("nav.talk")}</span>
              </span>
            </Link>
          </div>

          <div
            ref={(el) => (mobSegs.current[2] = el)}
            className="relative ml-1.5 h-[48px] w-[48px] rounded-full"
            style={{ background: segBg(mobRects) }}
          >
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-nav-panel"
              aria-label={open ? t("nav.menuClose") : t("nav.menuOpen")}
              className="flex h-full w-full items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <span className="relative block h-[10px] w-4">
                <span
                  className={`absolute inset-x-0 h-[1.5px] rounded bg-white transition-all duration-300 ${
                    open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute inset-x-0 h-[1.5px] rounded bg-white transition-all duration-300 ${
                    open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Panel */}
        <div
          id="site-nav-panel"
          inert={!open}
          className={`absolute inset-x-0 top-[calc(100%+10px)] origin-top plx-navglass rounded-[26px] border border-white/[0.12] p-2 text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-2 scale-[0.98] opacity-0"
          }`}
          
        >
          <nav aria-label="Main">
            <ul>
              {LINKS.map(({ href, key, Icon }) => {
                const active = href === activeHref;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-[17px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-white/70 ${
                        active ? "bg-white text-[#0c0c0e]" : "text-white/75 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden />
                      {t(`nav.${key}`)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-2 flex items-center justify-between border-t border-white/[0.08] px-2 pt-2">
            <MobilePrefs />
          </div>
        </div>
      </div>
    </header>
  );
}

function MobilePrefs() {
  const { t, locale, setLocale } = useI18n();
  const { theme, setTheme, mounted } = useTheme();
  return (
    <>
      <div role="group" aria-label="Language" className="flex rounded-full bg-white/[0.06] p-0.5">
        {LANGS.map((l) => (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={locale === l.code}
            aria-label={l.label}
            onClick={() => l.code !== locale && setLocale(l.code)}
            className={`rounded-full px-3.5 py-2 text-[13px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-white/70 ${
              locale === l.code ? "bg-white text-[#0c0c0e]" : "text-white/60 hover:text-white"
            }`}
          >
            {l.short}
          </button>
        ))}
      </div>
      <div role="radiogroup" aria-label={t("theme.label")} className="flex rounded-full bg-white/[0.06] p-0.5">
        {THEMES.map(({ key, Icon }) => {
          const active = mounted && theme === key;
          return (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={t(`theme.${key}`)}
              onClick={() => setTheme(key)}
              suppressHydrationWarning
              className={`flex h-9 w-9 items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-2 focus-visible:ring-white/70 ${
                active ? "bg-white text-[#0c0c0e]" : "text-white/55 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden />
            </button>
          );
        })}
      </div>
    </>
  );
}
