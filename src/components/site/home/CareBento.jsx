"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useI18n } from "@/components/I18nProvider";
import { Eyebrow, TextLink, revealIn, SECTION_X, WRAP } from "../ui";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * After launch — a plain, editorial section: a statement on the left, the
 * list of what care includes on the right (numbered rows on hairlines),
 * and the real starting price. Each hairline draws itself as its row
 * scrolls in; the price counts up once.
 */
export default function CareBento() {
  const { t, locale } = useI18n();
  const root = useRef(null);
  const rows = t("careV3.rows");

  useGSAP(
    () => {
      revealIn(root.current);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray("[data-row]", root.current).forEach((row) => {
          const line = row.querySelector("[data-hair]");
          const body = row.querySelectorAll("[data-cell]");
          gsap.set(line, { scaleX: 0 });
          gsap.set(body, { y: 18, autoAlpha: 0 });
          const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%", once: true } });
          tl.to(line, { scaleX: 1, duration: 0.9, ease: "expo.out" }).to(body, { y: 0, autoAlpha: 1, duration: 0.7, ease: "expo.out", stagger: 0.06 }, "-=0.6");
        });
        const price = root.current.querySelector("[data-price]");
        const target = parseInt((price?.textContent || "").replace(/\D/g, ""), 10);
        if (price && target) {
          const text = price.textContent;
          const o = { v: 0 };
          gsap.to(o, {
            v: target,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: { trigger: price, start: "top 85%", once: true },
            onUpdate: () => (price.textContent = text.replace(/\d+/, String(Math.round(o.v)))),
          });
        }
      });
    },
    { scope: root, dependencies: [locale] }
  );

  return (
    <section ref={root} className={`${SECTION_X} py-[clamp(64px,9vw,130px)]`}>
      <div className={`${WRAP} grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16`}>
        <div className="md:sticky md:top-28 md:self-start">
          <Eyebrow>{t("careV3.eyebrow")}</Eyebrow>
          <h2 className="mt-4 text-[clamp(34px,4.4vw,60px)] font-medium leading-[1.02] tracking-[-0.045em]">
            <span data-reveal className="block">{t("careV3.t1")}</span>
            <span data-reveal className="block text-[var(--color-fg-muted)]">{t("careV3.t2")}</span>
          </h2>
          <p data-reveal className="mt-6 max-w-[400px] text-[15.5px] leading-relaxed text-[var(--color-fg-muted)]">
            {t("careV3.lead")}
          </p>

          <div data-reveal className="mt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">{t("careV3.from")}</p>
            <p className="mt-2 flex items-baseline gap-1.5">
              <span data-price dir="ltr" className="text-[clamp(44px,5vw,68px)] font-medium leading-none tracking-[-0.05em]">
                {t("careV3.price")}
              </span>
              <span className="text-[15px] text-[var(--color-fg-muted)]">{t("careV3.per")}</span>
            </p>
          </div>
          <div data-reveal className="mt-6">
            <TextLink href="/#contact" className="text-[var(--color-accent)]">
              {t("careV3.cta")}
            </TextLink>
          </div>
        </div>

        <ol className="border-b border-[var(--color-line)]">
          {Array.isArray(rows)
            ? rows.map((r, i) => (
                <li key={i} data-row className="relative grid grid-cols-[3rem_1fr] gap-x-4 py-[clamp(20px,2.6vw,32px)] md:grid-cols-[4rem_1fr_1.1fr]">
                  <span data-hair aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-[var(--color-line-strong)] rtl:origin-right" />
                  <span data-cell className="pt-1 font-mono text-[12px] text-[var(--color-fg-subtle)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 data-cell className="text-[clamp(19px,1.7vw,24px)] font-medium leading-snug tracking-[-0.02em]">
                    {r.t}
                  </h3>
                  <p data-cell className="col-start-2 mt-1.5 text-[14.5px] leading-relaxed text-[var(--color-fg-muted)] md:col-start-3 md:mt-0">
                    {r.d}
                  </p>
                </li>
              ))
            : null}
        </ol>
      </div>
    </section>
  );
}
