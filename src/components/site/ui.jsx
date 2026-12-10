"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Small mono label with a dot, used above section titles. */
export function Eyebrow({ children, className = "", dark = false }) {
  return (
    <p
      data-reveal
      className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] ${
        dark ? "text-white/55" : "text-[var(--color-fg-muted)]"
      } ${className}`}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
      {children}
    </p>
  );
}

/** Lavender glass call to action: label pill + arrow disc. */
export function CtaPair({ href, children, className = "" }) {
  return (
    <Link href={href} className={`group inline-flex h-12 items-center gap-1 outline-none ${className}`}>
      <span className="plx-glassbtn flex h-full items-center rounded-full px-6 text-[14px] font-semibold group-focus-visible:ring-2 group-focus-visible:ring-[var(--color-fg)]">
        {children}
      </span>
      <span aria-hidden className="plx-glassbtn flex aspect-square h-full items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
        <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-45 rtl:-scale-x-100" strokeWidth={2} />
      </span>
    </Link>
  );
}

/** Plain text link with an arrow. */
export function TextLink({ href, children, className = "" }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-[14px] font-semibold outline-none focus-visible:underline ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" strokeWidth={2} aria-hidden />
    </Link>
  );
}

/**
 * Fade-and-rise every [data-reveal] inside `scope` when it scrolls into view.
 * Transform + opacity only (cheap to composite). Call inside useGSAP.
 */
export function revealIn(scope, { start = "top 82%", stagger = 0.07 } = {}) {
  const els = gsap.utils.toArray("[data-reveal]", scope);
  if (!els.length) return;
  gsap.set(els, { y: 28, autoAlpha: 0 });
  ScrollTrigger.batch(els, {
    start,
    once: true,
    onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out", stagger, overwrite: true }),
  });
}

export const SECTION_X = "px-[clamp(20px,5vw,72px)]";
export const WRAP = "mx-auto max-w-[1240px]";

/**
 * Grow a large card from smaller to full size as it scrolls in (the video's
 * "scale up" cards). Scrubbed, transform only. Call inside useGSAP.
 */
export function scaleUp(el, { from = 0.84 } = {}) {
  if (!el) return;
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.fromTo(
      el,
      { scale: from, y: 40 },
      { scale: 1, y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 98%", end: "top 30%", scrub: 0.5 } }
    );
    const inner = el.querySelectorAll("[data-inner]");
    if (inner.length)
      gsap.fromTo(inner, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: 0.08, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "top 35%", scrub: 0.5 } });
  });
}
