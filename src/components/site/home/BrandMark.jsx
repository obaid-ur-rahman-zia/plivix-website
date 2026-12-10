"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useI18n } from "@/components/I18nProvider";
import { revealIn, SECTION_X, WRAP } from "../ui";
import ParticleMark from "./ParticleMark";

gsap.registerPlugin(useGSAP);

/**
 * The particle Plivix mark. The journey line from the Process section ends
 * at [data-rope-anchor] above the mark, and the dots burst out of that point
 * to form the "P". Move the pointer over it to scatter the dots.
 */
export default function BrandMark() {
  const { t, locale } = useI18n();
  const root = useRef(null);
  const anchor = useRef(null);

  useGSAP(() => revealIn(root.current), { scope: root, dependencies: [locale] });

  // "Progress through Logic, Innovation through Vision." -> two lines at the comma
  const raw = t("pages.about.brand.motto") || "";
  const cut = raw.search(/[,،，]/);
  const motto = cut > 0 ? [raw.slice(0, cut + 1).trim(), raw.slice(cut + 1).trim()] : [raw];
  const parts = t("pages.about.brand.parts");

  return (
    <section ref={root} className={`relative ${SECTION_X} pt-[clamp(120px,14vw,200px)] pb-[clamp(56px,7vw,100px)]`}>
      <div className={`relative z-[2] ${WRAP} flex flex-col items-center text-center`}>
        <div className="relative h-[min(56vh,520px)] w-[min(56vh,520px)]">
          {/* where the line lands, just above the mark's top edge */}
          <span ref={anchor} data-rope-anchor aria-hidden className="absolute left-1/2 top-[3%] h-0 w-0" />
          <ParticleMark originRef={anchor} className="h-full w-full" />
        </div>
        <p data-reveal className="mt-10 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-fg-subtle)]">
          <span aria-hidden className="h-px w-10 bg-[var(--color-line-strong)]" />
          Plivix Technologies
          <span aria-hidden className="h-px w-10 bg-[var(--color-line-strong)]" />
        </p>
        <h2 className="mt-6 max-w-[16ch] text-balance text-[clamp(36px,5.2vw,76px)] font-medium leading-[1.02] tracking-[-0.045em] text-[var(--color-fg)] md:max-w-none">
          <span data-reveal className="block">{motto[0]}</span>
          {motto[1] ? (
            <span data-reveal className="block text-[var(--color-accent)]">
              {motto[1]}
            </span>
          ) : null}
        </h2>
        {Array.isArray(parts) ? (
          <dl data-reveal className="mt-12 grid w-full max-w-[720px] gap-px overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-line)] text-start sm:grid-cols-2">
            {parts.map((p) => (
              <div key={p.k} className="bg-[var(--color-bg)] p-6">
                <dt className="flex items-baseline gap-3">
                  <span className="font-mono text-[13px] font-semibold tracking-[0.12em] text-[var(--color-accent)]">{p.k}</span>
                  <span className="text-[15px] font-medium text-[var(--color-fg)]">{p.t}</span>
                </dt>
                <dd className="mt-2 text-[14px] leading-relaxed text-[var(--color-fg-muted)]">{p.d}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}
