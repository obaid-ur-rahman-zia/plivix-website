"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Quote } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { motion } from "motion/react";
import { Eyebrow, scaleUp, SECTION_X, WRAP } from "../ui";

gsap.registerPlugin(useGSAP);

/** Testimonials: one quote at a time on a dark card, switched by name pills. */

const initials = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export default function Voices({ testimonials = [] }) {
  const { t, locale } = useI18n();
  const root = useRef(null);
  const quoteRef = useRef(null);
  const [i, setI] = useState(0);

  useGSAP(() => scaleUp(root.current.querySelector("[data-scaleup]")), { scope: root, dependencies: [locale] });

  const show = (n) => {
    if (n === i) return;
    const el = quoteRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduce) return setI(n);
    gsap.to(el, {
      autoAlpha: 0,
      y: -12,
      duration: 0.22,
      ease: "power2.in",
      onComplete: () => {
        setI(n);
        gsap.fromTo(el, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: "expo.out" });
      },
    });
  };

  if (!testimonials.length) return null;
  const cur = testimonials[i] || testimonials[0];

  return (
    <section ref={root} className={`${SECTION_X} py-[clamp(48px,6vw,90px)]`}>
      <div className={WRAP}>
        <div
          data-scaleup
          style={{ willChange: "transform" }}
          className="relative origin-center overflow-hidden rounded-[clamp(20px,2.4vw,32px)] bg-[#0c0c0e] px-[clamp(22px,6vw,96px)] py-[clamp(48px,7vw,104px)] text-center text-white"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(212,203,255,0.12),transparent)]" />
          <div data-inner className="relative flex justify-center">
            <Eyebrow dark>{t("voicesV2.eyebrow")}</Eyebrow>
          </div>

          <div data-inner><figure ref={quoteRef} className="relative mx-auto mt-8 max-w-[860px]" aria-live="polite">
            <Quote aria-hidden className="mx-auto mb-5 h-7 w-7 text-[#d4cbff]/50" strokeWidth={1.5} />
            <blockquote dir="auto" className="text-[clamp(20px,2.4vw,32px)] font-medium leading-[1.3] tracking-[-0.02em]">{cur.quote}</blockquote>
            <figcaption dir="auto" className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
              {cur.author}
              {cur.role ? ` · ${cur.role}` : ""}
              {cur.company ? `, ${cur.company}` : ""}
            </figcaption>
          </figure></div>

          {testimonials.length > 1 ? (
            <div data-inner role="tablist" aria-label={t("voicesV2.eyebrow")} className="relative mt-9 flex flex-wrap justify-center gap-2">
              {testimonials.map((x, n) => {
                const on = n === i;
                return (
                  <button
                    key={n}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => show(n)}
                    className={`relative flex h-10 items-center gap-2 rounded-full ps-1 outline-none transition-[padding,color] duration-300 focus-visible:ring-2 focus-visible:ring-[#d4cbff] ${
                      on ? "pe-4 text-[#0c0c0e]" : "bg-white/[0.07] pe-1 text-white/70 hover:bg-white/[0.12]"
                    }`}
                  >
                    {on ? (
                      <motion.span
                        layoutId="voice-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-white"
                      />
                    ) : null}
                    <span
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold ${
                        on ? "bg-[#d4cbff] text-[#140f30]" : "bg-white/10 text-white/80"
                      }`}
                    >
                      {initials(x.author)}
                    </span>
                    <span className={on ? "relative text-[13px] font-medium" : "sr-only"}>{x.author}</span>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
