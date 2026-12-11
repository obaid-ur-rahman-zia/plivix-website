"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useIntroDone } from "@/lib/site/intro";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { SAMPLES } from "./samples";
import Threads from "./Threads";
import Image from "next/image";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Home hero.
 *
 *  - Headline "From Idea / to <word>." where <word> is typed, held, deleted
 *    and replaced (GSAP timeline, grapheme-safe so Bengali works).
 *  - A strip of sample product mockups drifting left forever. Each card scales by
 *    its distance from the centre, so the middle card is the biggest.
 *    Hover slows the strip, drag throws it (with inertia).
 *  - On scroll the headline glitches and lifts away, and the strip rises
 *    in an arc (edges faster than the centre).
 *
 * Everything honours prefers-reduced-motion: no intro, no typing, no drift.
 */

const ACCENT = "#d4cbff";
const ON_ACCENT = "#0f0a1a";

const COPIES = 3; // the set is rendered 3x so the loop never shows a gap
const BASE_SPEED = 16; // px per second (the reference drifts slowly)

// Size falloff from the centre: the middle card is full size, cards shrink
// smoothly toward the edges. Positions are squeezed by the same curve
// (integral of the scale), so the gaps stay even instead of opening up.
const S_MAX = 1;
const S_MIN = 0.6;
const FALL = 1.6;
const scaleAt = (a, R) => S_MAX - (S_MAX - S_MIN) * Math.pow(Math.min(a / R, 1), FALL);
const squeeze = (a, R) =>
  a <= R
    ? S_MAX * a - ((S_MAX - S_MIN) * R * Math.pow(a / R, FALL + 1)) / (FALL + 1)
    : S_MAX * R - ((S_MAX - S_MIN) * R) / (FALL + 1) + S_MIN * (a - R);

function graphemes(text, locale) {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter(locale, { granularity: "grapheme" }).segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

export default function Hero({ photos = [] }) {
  const { t, locale } = useI18n();
  const words = t("heroV2.words");
  const root = useRef(null);
  const headline = useRef(null);
  const line1 = useRef(null);
  const wordRef = useRef(null);
  const strip = useRef(null);
  const track = useRef(null);
  const label = useRef(null);
  const dragged = useRef(false);
  const introDone = useIntroDone();
  const played = useRef(false);

  // Real photos win when present (public/images/hero/*); mockups otherwise.
  const items = photos.length
    ? photos.map((src, i) => ({ key: src, title: "", href: "/#work", photo: src, i }))
    : SAMPLES;

  /* Entrance, once per mount, when the loader's staircase has lifted (or at
     once when it has already played, e.g. after a client-side navigation): the
     headline lines rise out of their masks, the cards rise from the centre
     outwards, then the copy and buttons. Until then everything waits hidden
     under the loader. Transform + opacity only; none for reduced motion. */
  useGSAP(
    () => {
      if (played.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = root.current;
      const lines = el.querySelectorAll("[data-line]");
      const cards = el.querySelectorAll("[data-card-in]");
      const below = el.querySelectorAll("[data-below] > *");
      const threads = el.querySelector("[data-threads]");
      if (!introDone) {
        gsap.set(lines, { yPercent: 115 });
        gsap.set(cards, { y: 90, autoAlpha: 0, scale: 0.92 });
        gsap.set(below, { yPercent: 40, autoAlpha: 0 });
        if (threads) gsap.set(threads, { autoAlpha: 0 });
        return;
      }
      played.current = true;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(lines, { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.12 }, 0.05)
        .fromTo(
          cards,
          { y: 90, autoAlpha: 0, scale: 0.92 },
          { y: 0, autoAlpha: 1, scale: 1, duration: 1.2, stagger: { amount: 0.5, from: "center" }, clearProps: "transform,opacity,visibility" },
          0.25
        )
        .fromTo(below, { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08, clearProps: "transform,opacity,visibility" }, 0.55);
      if (threads) tl.fromTo(threads, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, ease: "power2.out" }, 0.3);
    },
    { scope: root, dependencies: [introDone] }
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          const { motion } = ctx.conditions;
          const cards = gsap.utils.toArray("[data-card]", root.current);
          const inners = gsap.utils.toArray("[data-card-in]", root.current);

          /* ---------------- strip: drift, scale, drag ---------------- */
          const state = { offset: 0, speed: motion ? BASE_SPEED : 0, vel: 0, p: 0, visible: true };
          let setW = 0;
          let base = []; // [{ left, width }] for every card, relative to the track
          const measure = () => {
            const tr = track.current;
            if (!tr || !cards.length) return;
            const per = cards.length / COPIES;
            setW = cards[per].offsetLeft - cards[0].offsetLeft;
            base = cards.map((c) => ({ left: c.offsetLeft, width: c.offsetWidth, height: c.offsetHeight }));
          };
          measure();

          const tick = (_time, dt) => {
            if (!state.visible || !setW) return;
            if (!dragging) {
              state.vel *= Math.pow(0.92, dt / 16.7);
              state.offset += ((state.speed + state.vel) * dt) / 1000;
            }
            const o = ((state.offset % setW) + setW) % setW;
            const tx = -o - setW;
            track.current.style.transform = `translate3d(${tx}px,0,0)`;

            const vw = strip.current.clientWidth;
            const mid = vw / 2;
            const R = mid * 1.05; // unscaled distance at which cards reach S_MIN
            for (let i = 0; i < cards.length; i++) {
              const b = base[i];
              const u = b.left + b.width / 2 + tx - mid; // unscaled offset from centre
              const a = Math.abs(u);
              if (a > R * 1.9) continue; // far off-screen, skip the write
              const sc = scaleAt(a, R);
              const dx = Math.sign(u) * squeeze(a, R) - u;
              const d = u / mid;
              const lift = state.p * (140 + 260 * d * d);
              cards[i].style.transform = `translate3d(${dx}px,${-lift}px,0) scale(${sc})`;
              // Edge cards go soft, as in the reference.
              const blur = Math.max(0, Math.min(6, (a / R - 0.72) * 16));
              const fb = blur > 0.3 ? Math.round(blur * 2) / 2 : 0;
              if (cards[i]._blur !== fb) {
                cards[i]._blur = fb;
                cards[i].style.filter = fb ? `blur(${fb}px)` : "";
              }
            }
          };

          // Drag (pointer events; touch keeps vertical page scroll via pan-y)
          let dragging = false;
          let lastX = 0;
          let lastT = 0;
          let startX = 0;
          const el = strip.current;
          const down = (e) => {
            dragging = true;
            dragged.current = false;
            startX = lastX = e.clientX;
            lastT = performance.now();
            state.vel = 0;
          };
          const move = (e) => {
            if (label.current && e.pointerType === "mouse") {
              const r = el.getBoundingClientRect();
              labelX(e.clientX - r.left);
              labelY(e.clientY - r.top);
            }
            if (!dragging) return;
            const now = performance.now();
            const dx = e.clientX - lastX;
            state.offset -= dx;
            state.vel = gsap.utils.clamp(-2400, 2400, (-dx / Math.max(now - lastT, 1)) * 1000);
            lastX = e.clientX;
            lastT = now;
            if (Math.abs(e.clientX - startX) > 6) dragged.current = true;
          };
          const up = () => {
            dragging = false;
          };
          const enter = () => {
            gsap.to(state, { speed: motion ? 4 : 0, duration: 0.6, ease: "power2.out" });
            if (label.current) gsap.to(label.current, { autoAlpha: 1, scale: 1, duration: 0.3 });
          };
          const leave = () => {
            dragging = false;
            gsap.to(state, { speed: motion ? BASE_SPEED : 0, duration: 0.9, ease: "power2.inOut" });
            if (label.current) gsap.to(label.current, { autoAlpha: 0, scale: 0.6, duration: 0.25 });
          };
          const labelX = label.current ? gsap.quickTo(label.current, "x", { duration: 0.35, ease: "power3" }) : () => {};
          const labelY = label.current ? gsap.quickTo(label.current, "y", { duration: 0.35, ease: "power3" }) : () => {};

          el.addEventListener("pointerdown", down);
          window.addEventListener("pointermove", move);
          window.addEventListener("pointerup", up);
          window.addEventListener("pointercancel", up);
          el.addEventListener("pointerenter", enter);
          el.addEventListener("pointerleave", leave);

          const ro = new ResizeObserver(measure);
          ro.observe(track.current);
          gsap.ticker.add(tick);

          // Only animate while the hero is on screen.
          ScrollTrigger.create({
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => (state.visible = self.isActive),
          });

          /* ---------------- scroll: arc lift + headline exit ---------------- */
          if (motion) {
            // One reusable tween instead of a new one per scroll event.
            const setP = gsap.quickTo(state, "p", { duration: 0.35, ease: "power2.out" });
            ScrollTrigger.create({
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              onUpdate: (self) => setP(self.progress),
            });

            gsap.to(headline.current, {
              yPercent: -35,
              autoAlpha: 0,
              ease: "none",
              scrollTrigger: { trigger: root.current, start: "top top", end: "38% top", scrub: true },
            });

            gsap.to("[data-below]", {
              y: -60,
              ease: "none",
              scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
            });
          }

          /* The page-level ASCII transition (app/(root)/template.jsx) reveals
             the hero on load, so there is no separate intro here: a second
             intro would hide the content the transition is decoding and make
             the page blink. */
          void inners;

          /* ---------------- typewriter ---------------- */
          const setWord = (txt) => {
            if (wordRef.current) wordRef.current.textContent = txt;
          };
          if (motion && Array.isArray(words) && words.length > 1) {
            const tw = gsap.timeline({ repeat: -1, delay: 1.2 });
            words.forEach((w, i) => {
              const cur = graphemes(w, locale);
              const next = graphemes(words[(i + 1) % words.length], locale);
              const del = { n: cur.length };
              const typ = { n: 0 };
              tw.to({}, { duration: 2.1 })
                .to(del, {
                  n: 0,
                  duration: cur.length * 0.045,
                  ease: "none",
                  onUpdate: () => setWord(cur.slice(0, Math.round(del.n)).join("")),
                })
                .to({}, { duration: 0.22 })
                .to(typ, {
                  n: next.length,
                  duration: next.length * 0.085,
                  ease: "none",
                  onUpdate: () => setWord(next.slice(0, Math.round(typ.n)).join("")),
                });
            });
          }

          return () => {
            gsap.ticker.remove(tick);
            ro.disconnect();
            el.removeEventListener("pointerdown", down);
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
            window.removeEventListener("pointercancel", up);
            el.removeEventListener("pointerenter", enter);
            el.removeEventListener("pointerleave", leave);
            setWord(Array.isArray(words) ? words[0] : "");
          };
        }
      );
    },
    { scope: root, dependencies: [locale, items.length], revertOnUpdate: true }
  );

  const strip3 = Array.from({ length: COPIES }, (_, c) => items.map((p, i) => ({ ...p, key: `${c}-${i}`, i })));

  return (
    <section
      ref={root}
      className="relative flex min-h-[86svh] flex-col justify-center overflow-hidden pb-[max(20px,3vh)] pt-[max(92px,12vh)] md:min-h-[100svh] md:pb-[max(28px,4vh)]"
    >
      <h1 className="sr-only">{t("heroV2.aria")}</h1>

      {/* moving threads behind everything, fading out at the edges */}
      <Threads
        data-threads
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
          maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
        }}
      />

      {/* Headline */}
      <div
        ref={headline}
        aria-hidden
        className="relative z-10 px-5 text-center font-semibold leading-[1.02] tracking-[-0.045em] text-[var(--color-fg)] text-[clamp(40px,min(6.6vw,10.4vh),100px)]"
      >
        <span className="block overflow-hidden pb-[0.04em]">
          <span ref={line1} data-line className="block">
            {t("heroV2.line1")}
          </span>
        </span>
        <span className="block overflow-hidden pb-[0.12em]">
          <span data-line className="block whitespace-nowrap">
            {t("heroV2.prefix")}
            <span className="relative inline-block bg-[linear-gradient(90deg,transparent_0%,color-mix(in_srgb,var(--color-accent)_24%,transparent)_100%)] rtl:bg-[linear-gradient(270deg,transparent_0%,color-mix(in_srgb,var(--color-accent)_24%,transparent)_100%)] text-[var(--color-accent)]">
              <span ref={wordRef}>{Array.isArray(words) ? words[0] : ""}</span>
              <span className="ml-[0.04em] inline-block h-[0.82em] w-[0.055em] translate-y-[0.08em] bg-current align-baseline motion-safe:animate-[plx-blink_1.05s_steps(1)_infinite]" />
            </span>
            {t("heroV2.suffix")}
          </span>
        </span>
      </div>

      {/* Strip */}
      {items.length ? (
        <div
          ref={strip}
          dir="ltr"
          className="relative mt-[clamp(14px,3.2vh,40px)] h-[clamp(220px,38vh,400px)] shrink-0 cursor-grab touch-pan-y select-none active:cursor-grabbing"
          style={{
            maskImage: "linear-gradient(90deg, transparent 0%, #000 9%, #000 91%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 9%, #000 91%, transparent 100%)",
          }}
          onClickCapture={(e) => {
            if (dragged.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
        >
          <div
            ref={track}
            className="absolute left-0 top-0 flex h-full items-center gap-[clamp(6px,0.7vw,12px)] will-change-transform"
          >
            {strip3.flat().map((p) => (
              <div
                key={p.key}
                data-card
                className="relative w-[clamp(128px,min(16vw,24vh),250px)] shrink-0 origin-center will-change-transform"
                aria-hidden={p.key.startsWith("1-") ? undefined : true}
              >
                <div data-card-in>
                  <Link
                    href={p.href}
                    draggable={false}
                    tabIndex={p.key.startsWith("1-") ? 0 : -1}
                    className="group relative block aspect-[5/7] overflow-hidden rounded-[2px] outline-none [container-type:inline-size] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                    style={{ background: p.bg }}
                  >
                    {p.title ? <span className="sr-only">{p.title}</span> : null}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 text-[4.2cqw] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                    >
                      {p.photo ? (
                        <Image src={p.photo} alt="" fill draggable={false} sizes="240px" className="object-cover" />
                      ) : (
                        <p.Mock />
                      )}
                    </span>
                    {p.title ? <span className="pointer-events-none absolute inset-x-2 bottom-2 z-10 translate-y-2 truncate rounded-full bg-black/75 px-3 py-1.5 text-center text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      {p.title}
                    </span> : null}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Sub + CTAs */}
      <div data-below className="relative z-10 mx-auto mt-[clamp(14px,3.4vh,44px)] flex max-w-[560px] flex-col items-center px-5 text-center">
        <p data-fade className="text-[15px] leading-relaxed text-[var(--color-fg-muted)] md:text-[16px]">
          {t("heroV2.sub")}
        </p>
        <div data-fade className="mt-[clamp(16px,2.6vh,28px)] flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <Link href="/#contact-form" className="group flex h-12 items-center gap-1 outline-none">
            <span
              className="plx-glassbtn flex h-full items-center rounded-full px-6 text-[14px] font-semibold transition-transform duration-300 group-hover:-translate-y-0.5 group-focus-visible:ring-2 group-focus-visible:ring-[var(--color-fg)]"
            >
              {t("heroV2.cta")}
            </span>
            <span
              aria-hidden
              className="plx-glassbtn flex aspect-square h-full items-center justify-center rounded-full transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
            >
              <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-45 rtl:-scale-x-100" strokeWidth={2} />
            </span>
          </Link>
          <Link
            href="/#work"
            className="group flex items-center gap-1.5 rounded-full text-[14px] font-semibold text-[var(--color-fg)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          >
            {t("heroV2.work")}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100" strokeWidth={2} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
