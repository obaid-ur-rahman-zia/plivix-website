"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useI18n } from "@/components/I18nProvider";
import { CtaPair, TextLink, revealIn, scaleUp, SECTION_X, WRAP } from "../ui";

gsap.registerPlugin(useGSAP);

/**
 * Brand row ("Plivix ◆ Technologies", the mark spins with scroll) followed
 * by the closing call to action on a dark gridded card whose last words
 * are typed, deleted and replaced.
 */

function graphemes(text, locale) {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter(locale, { granularity: "grapheme" }).segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

export default function FinalCta() {
  const { t, locale } = useI18n();
  const root = useRef(null);
  const wordRef = useRef(null);
  const words = t("ctaV2.words");

  useGSAP(
    () => {
      revealIn(root.current);
      scaleUp(root.current.querySelector("[data-ctacard]"));
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to("[data-spin]", {
          rotate: 360,
          ease: "none",
          scrollTrigger: { trigger: root.current.querySelector("[data-brand]"), start: "top bottom", end: "bottom top", scrub: 0.6 },
        });

        if (!Array.isArray(words) || words.length < 2) return;
        const set = (s) => wordRef.current && (wordRef.current.textContent = s);
        const tw = gsap.timeline({ repeat: -1, paused: true });
        words.forEach((w, i) => {
          const cur = graphemes(w, locale);
          const next = graphemes(words[(i + 1) % words.length], locale);
          const d = { n: cur.length };
          const ty = { n: 0 };
          tw.to({}, { duration: 2 })
            .to(d, { n: 0, duration: cur.length * 0.04, ease: "none", onUpdate: () => set(cur.slice(0, Math.round(d.n)).join("")) })
            .to({}, { duration: 0.2 })
            .to(ty, { n: next.length, duration: next.length * 0.07, ease: "none", onUpdate: () => set(next.slice(0, Math.round(ty.n)).join("")) });
        });
        // only type while the card is on screen
        gsap.timeline({
          scrollTrigger: {
            trigger: root.current.querySelector("[data-ctacard]"),
            start: "top bottom",
            end: "bottom top",
            onToggle: (s) => (s.isActive ? tw.play() : tw.pause()),
          },
        });
        return () => set(words[0]);
      });
    },
    { scope: root, dependencies: [locale] }
  );

  return (
    <section ref={root} className={`${SECTION_X} pb-[clamp(40px,5vw,72px)]`}>
      <div className={WRAP}>
        {/* Brand row */}
        <div data-brand data-reveal className="flex items-center justify-between gap-[2vw] py-[clamp(24px,4vw,56px)]">
          <span className="text-[clamp(44px,9.5vw,150px)] font-bold leading-none tracking-[-0.055em]">Plivix</span>
          {/* a still lavender disc, so the spinning mark reads as turning inside it */}
          <span className="grid aspect-square w-[clamp(64px,11vw,168px)] shrink-0 place-items-center rounded-full bg-[#d4cbff]">
            <span data-spin className="relative block h-[58%] w-[34%]" style={{ willChange: "transform" }}>
              <Image src="/images/logo/logo-light-theme.png" alt="" fill sizes="62px" className="object-contain" />
            </span>
          </span>
          <span className="text-[clamp(44px,9.5vw,150px)] font-bold leading-none tracking-[-0.055em]">Tech</span>
        </div>
        <div data-reveal className="-mt-2 mb-[clamp(28px,4vw,56px)] flex justify-between font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-fg-subtle)]">
          <span>{t("brandV2.left")}</span>
          <span>{t("brandV2.right")}</span>
        </div>

        {/* CTA card */}
        <div
          id="contact"
          data-ctacard
          style={{ willChange: "transform" }}
          className="relative overflow-hidden rounded-[clamp(22px,2.6vw,36px)] bg-[#0c0c0e] px-6 [contain:paint] py-[clamp(64px,9vw,128px)] text-center text-white"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [transform:translateZ(0)] [background-image:linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] [background-size:56px_56px]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 [transform:translateZ(0)] bg-[radial-gradient(60%_70%_at_50%_100%,rgba(212,203,255,0.16),transparent)]" />
          <h2 className="relative text-[clamp(36px,6vw,88px)] font-bold uppercase leading-[0.98] tracking-[-0.045em]">
            <span className="block">{t("ctaV2.l1")}</span>
            <span className="block">
              {t("ctaV2.pre")}
              <span className="inline-block text-[#d4cbff] [will-change:transform]">
                <span ref={wordRef}>{Array.isArray(words) ? words[0] : ""}</span>
                <span aria-hidden className="ms-[0.04em] inline-block h-[0.78em] w-[0.05em] translate-y-[0.06em] bg-current motion-safe:animate-[plx-blink_1.05s_steps(1)_infinite]" />
              </span>
            </span>
          </h2>
          <p className="relative mx-auto mt-6 max-w-[440px] text-[15px] leading-relaxed text-white/60">{t("ctaV2.sub")}</p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <CtaPair href="/#contact-form">{t("ctaV2.call")}</CtaPair>
            <TextLink href="/#contact-form" className="text-white">
              {t("ctaV2.msg")}
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
