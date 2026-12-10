"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useI18n } from "@/components/I18nProvider";
import { Eyebrow, revealIn, SECTION_X, WRAP } from "../ui";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Process — "From idea to launch, step by step."
 *
 * Each step is a large card that sticks near the top of the screen; the
 * next card slides up over it while the one underneath shrinks back and
 * dims, so the steps pile up like a stack. The image inside each card
 * drifts slightly (parallax). Transform/opacity only, scrubbed to scroll.
 */

export default function ProcessLine({ photos = [] }) {
  const { t, locale } = useI18n();
  const steps = t("processV2.steps");
  const n = Array.isArray(steps) ? steps.length : 0;
  const root = useRef(null);

  useGSAP(
    () => {
      revealIn(root.current);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray("[data-card]", root.current);
        cards.forEach((card, i) => {
          const inner = card.querySelector("[data-face]");
          const img = card.querySelector("[data-img]");
          // image parallax while the card travels up
          if (img)
            gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "top top", scrub: true } });
          // once the next card arrives, this one recedes
          const next = cards[i + 1];
          if (!next) return;
          // shrink back and darken with an overlay (the card stays opaque, so
          // cards never show through each other)
          const shade = card.querySelector("[data-shade]");
          const st = { trigger: next, start: "top 85%", end: "top 20%", scrub: true };
          gsap.to(inner, { scale: 0.92, ease: "none", scrollTrigger: st });
          if (shade) gsap.to(shade, { opacity: 0.7, ease: "none", scrollTrigger: { ...st } });
        });
      });
    },
    { scope: root, dependencies: [locale, n] }
  );

  if (!n) return null;

  return (
    <section ref={root} id="process" className={`relative bg-[#140f30] text-white ${SECTION_X} pt-[clamp(72px,9vw,130px)] pb-[clamp(72px,9vw,130px)]`}>
      <div className={WRAP}>
        {/* header */}
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <Eyebrow dark>{t("processV2.eyebrow")}</Eyebrow>
            <h2 data-reveal className="mt-4 max-w-[640px] text-[clamp(34px,4.6vw,64px)] font-medium leading-[1.02] tracking-[-0.045em]">
              {t("processV2.title")}
            </h2>
            <p data-reveal className="mt-5 max-w-[440px] text-[15px] leading-relaxed text-white/55">
              {t("processV2.lead")}
            </p>
          </div>
          <div data-reveal className="flex gap-10 md:justify-self-end">
            <div>
              <p className="text-[clamp(40px,4.4vw,60px)] font-medium leading-none tracking-[-0.04em] text-[#d4cbff]">{String(n).padStart(2, "0")}</p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">{t("processV2.count")}</p>
            </div>
            <div>
              <p className="text-[clamp(40px,4.4vw,60px)] font-medium leading-none tracking-[-0.04em]">{t("processV2.weeks")}</p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">{t("processV2.total")}</p>
            </div>
          </div>
        </div>

        {/* stack */}
        <ol className="mt-[clamp(40px,6vw,80px)]">
          {steps.map((s, i) => {
            const img = photos.length ? photos[(i * 3 + 1) % photos.length] : null;
            return (
              <li
                key={i}
                data-card
                className="sticky mb-[clamp(16px,2.4vw,28px)] last:mb-0"
                style={{ top: `calc(clamp(84px, 11vh, 120px) + ${i * 14}px)` }}
              >
                <article
                  data-face
                  style={{ willChange: "transform" }}
                  className="relative grid origin-top overflow-hidden rounded-[clamp(22px,2.4vw,32px)] border border-white/[0.08] bg-[#1e1844] md:min-h-[min(62vh,520px)] md:grid-cols-[1fr_1.05fr]"
                >
                  <div className="flex flex-col p-[clamp(24px,3.4vw,52px)]">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
                      <span>
                        {t("processV2.step")} {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                      </span>
                      <span className="rounded-full border border-white/15 px-3 py-1 text-[#d4cbff]">{s.w}</span>
                    </div>
                    <div className="mt-auto pt-[clamp(32px,6vw,90px)]">
                      <p aria-hidden className="text-[clamp(64px,9vw,128px)] font-medium leading-[0.8] tracking-[-0.06em] text-white/[0.07]">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="-mt-[0.35em] text-[clamp(30px,3.6vw,52px)] font-medium leading-[1.02] tracking-[-0.04em]">{s.t}</h3>
                      <p className="mt-4 max-w-[380px] text-[15px] leading-relaxed text-white/60">{s.d}</p>
                      {Array.isArray(s.x) ? (
                        <ul className="mt-6 flex flex-wrap gap-2">
                          {s.x.map((x) => (
                            <li key={x} className="rounded-full bg-white/[0.07] px-3.5 py-1.5 text-[12.5px] text-white/80">
                              {x}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                  <div className="relative min-h-[220px] overflow-hidden md:m-3 md:min-h-0 md:rounded-[clamp(16px,1.8vw,24px)]">
                    {img ? (
                      <div data-img className="absolute -inset-y-[10%] inset-x-0" style={{ willChange: "transform" }}>
                        <Image src={img} alt="" fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
                      </div>
                    ) : null}
                    <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(20,15,48,0.55))]" />
                  </div>
                  <span data-shade aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-[#0b0820] opacity-0" />
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
