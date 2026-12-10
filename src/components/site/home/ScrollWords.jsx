"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useI18n } from "@/components/I18nProvider";
import { SECTION_X } from "../ui";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * A statement whose words light up one by one as you scroll through it.
 * Words animate opacity only (composited), scrubbed to scroll.
 */

function words(text, locale) {
  // Chinese has no spaces: light it up character by character instead.
  if (locale === "zh") return Array.from(text);
  return text.split(/(\s+)/).filter((w) => w.length);
}

export default function ScrollWords() {
  const { t, locale } = useI18n();
  const root = useRef(null);

  useGSAP(
    () => {
      const ws = gsap.utils.toArray("[data-w]", root.current);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ws,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.12,
            scrollTrigger: { trigger: root.current, start: "top 78%", end: "bottom 45%", scrub: 0.5 },
          }
        );
      });
    },
    { scope: root, dependencies: [locale] }
  );

  const parts = [
    ...words(t("revealV2.before"), locale).map((w) => [w, false]),
    ...words(t("revealV2.hl"), locale).map((w) => [w, true]),
    ...words(t("revealV2.after"), locale).map((w) => [w, false]),
  ];

  return (
    <section ref={root} className={`${SECTION_X} py-[clamp(72px,11vw,160px)]`}>
      <p className="mx-auto max-w-[980px] text-center text-[clamp(26px,3.6vw,50px)] font-semibold leading-[1.22] tracking-[-0.03em]">
        {parts.map(([w, hl], n) =>
          /^\s+$/.test(w) ? (
            w
          ) : (
            <span key={n} data-w className={hl ? "text-[var(--color-accent)]" : "text-[var(--color-fg)]"}>
              {w}
            </span>
          )
        )}
      </p>
    </section>
  );
}
