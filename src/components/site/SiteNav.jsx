"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { useSiteSettings } from "@/components/SiteSettingsContext";
import { dirOf } from "@/lib/i18n/config";
import {
  ArrowRight,
  ArrowUpRight,
  X,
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
    const onDown = (e) =>
      shellRef.current &&
      !shellRef.current.contains(e.target) &&
      !e.target.closest?.("#site-nav-panel") &&
      setOpen(false);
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

        <MobileDrawer open={open} onClose={() => setOpen(false)} activeHref={activeHref} />
      </div>
    </header>
  );
}

/* ---------------- Mobile drawer ----------------
   Slides in from the side (the end side: right, or left in RTL) over a
   dimmed page. Links stagger in large and numbered; preferences and the
   quote button sit at the bottom. Rendered into <body> so no transformed
   ancestor can trap its fixed position. Page scroll is paused while open. */
const drawerSpring = { type: "spring", stiffness: 300, damping: 34, mass: 0.9 };

function MobileDrawer({ open, onClose, activeHref }) {
  const { t, locale } = useI18n();
  const settings = useSiteSettings();
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef(null);
  const rtl = dirOf(locale) === "rtl";
  const off = rtl ? "-100%" : "100%";

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const f = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 200);
    return () => {
      clearTimeout(f);
      lenis?.start();
      document.documentElement.style.overflow = prev;
    };
  }, [open, lenis]);

  if (!mounted) return null;

  const list = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.055, delayChildren: reduce ? 0 : 0.12 } },
  };
  const item = {
    hidden: { opacity: 0, x: reduce ? 0 : rtl ? -40 : 40 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 380, damping: 30 } },
  };

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div key="drawer" className="fixed inset-0 z-[80] xl:hidden" dir={rtl ? "rtl" : "ltr"}>
          <motion.button
            type="button"
            aria-label={t("nav.menuClose")}
            tabIndex={-1}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 cursor-default bg-black/60"
          />
          <motion.aside
            id="site-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ x: reduce ? 0 : off, opacity: reduce ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: reduce ? 0 : off, opacity: reduce ? 0 : 1, transition: { duration: 0.32, ease: [0.55, 0, 0.75, 0] } }}
            transition={drawerSpring}
            className="absolute inset-y-0 end-0 flex w-[min(88vw,400px)] flex-col overflow-hidden rounded-s-[30px] border-s border-white/10 bg-[#0c0b10] text-white shadow-[0_0_80px_rgba(0,0,0,0.6)]"
            style={{ willChange: "transform" }}
          >
            {/* lavender light in the corner */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 end-[-30%] h-72 w-[90%] rounded-full"
              style={{ background: "radial-gradient(closest-side, rgba(212,203,255,0.18), transparent)" }}
            />

            <div className="relative flex items-center justify-between px-6 pb-2 pt-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Menu</span>
              <motion.button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t("nav.menuClose")}
                initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 24, delay: 0.1 }}
                whileTap={{ scale: 0.9 }}
                className="grid h-11 w-11 place-items-center rounded-full bg-white/[0.06] text-white outline-none ring-1 ring-white/10 focus-visible:ring-2 focus-visible:ring-[#d4cbff]"
              >
                <X className="h-5 w-5" aria-hidden />
              </motion.button>
            </div>

            <nav aria-label="Main" className="relative flex-1 overflow-y-auto px-4 pt-4" data-lenis-prevent>
              <motion.ul variants={list} initial="hidden" animate="show">
                {LINKS.map(({ href, key }, i) => {
                  const active = href === activeHref;
                  return (
                    <motion.li key={href} variants={item} className="border-b border-white/[0.06]">
                      <Link
                        href={href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-center gap-4 rounded-2xl px-2 py-4 outline-none focus-visible:ring-2 focus-visible:ring-[#d4cbff]"
                      >
                        <span className="w-6 font-mono text-[11px] text-white/35">{String(i + 1).padStart(2, "0")}</span>
                        <span
                          className={`flex-1 font-[family-name:var(--font-heading)] text-[clamp(28px,8.5vw,38px)] font-semibold leading-none tracking-[-0.03em] transition-[color,transform] duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${
                            active ? "text-[#d4cbff]" : "text-white/85 group-hover:text-white"
                          }`}
                        >
                          {t(`nav.${key}`)}
                        </span>
                        {active ? (
                          <motion.span layoutId="drawer-dot" className="h-2 w-2 rounded-full bg-[#d4cbff]" />
                        ) : (
                          <ArrowUpRight className="h-5 w-5 text-white/25 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white rtl:-scale-x-100" aria-hidden />
                        )}
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30, delay: reduce ? 0 : 0.35 }}
              className="relative space-y-4 px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-4"
            >
              <Link
                href="/#contact-form"
                onClick={onClose}
                className="group flex items-center justify-between rounded-full bg-[#d4cbff] py-2 pe-2 ps-6 text-[15px] font-semibold text-[#140f30] outline-none transition-transform active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-white"
              >
                {t("nav.talk")}
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#140f30] text-[#d4cbff] transition-transform duration-300 group-hover:rotate-[-45deg] rtl:group-hover:rotate-45">
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
                </span>
              </Link>
              {settings?.contact_email ? (
                <a href={`mailto:${settings.contact_email}`} className="block text-center text-[13px] text-white/50 outline-none hover:text-white focus-visible:underline">
                  {settings.contact_email}
                </a>
              ) : null}
              <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                <MobilePrefs />
              </div>
            </motion.div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body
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
