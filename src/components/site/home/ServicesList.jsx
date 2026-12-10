"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { Eyebrow, revealIn, SECTION_X, WRAP } from "../ui";

gsap.registerPlugin(useGSAP);

/**
 * Services as numbered rows. The active row (hover / focus) darkens its
 * title, shows a small preview image beside it and fills its arrow disc;
 * the other rows dim. A pill follows the pointer over the active title.
 */

function parseList(v) {
  if (Array.isArray(v)) return v;
  try {
    const a = JSON.parse(v || "[]");
    return Array.isArray(a) ? a : [];
  } catch {
    return [];
  }
}

export default function ServicesList({ services = [], previews = [] }) {
  const { t, locale } = useI18n();
  const root = useRef(null);
  const [active, setActive] = useState(-1);
  const also = t("marquee");

  useGSAP(() => revealIn(root.current), { scope: root, dependencies: [locale] });

  if (!services.length) return null;

  return (
    <section ref={root} id="services" className={`relative ${SECTION_X} py-[clamp(64px,9vw,128px)]`}>
      <div className={WRAP}>
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Eyebrow>{t("servicesV2.eyebrow")}</Eyebrow>
            <h2 className="mt-4 text-[clamp(32px,4.2vw,56px)] font-semibold leading-[1.03] tracking-[-0.04em]">
              <span data-reveal className="block">{t("servicesV2.title1")}</span>
              <span data-reveal className="block">{t("servicesV2.title2")}</span>
            </h2>
          </div>
          <p data-reveal className="max-w-[420px] text-[15px] leading-relaxed text-[var(--color-fg-muted)] md:justify-self-end">
            {t("servicesV2.lead")}
          </p>
        </div>

        <ul className="mt-[clamp(32px,5vw,64px)] border-t border-[var(--color-line)]" onMouseLeave={() => setActive(-1)}>
          {services.map((s, i) => {
            const on = active === i;
            const dim = active !== -1 && !on;
            const tags = parseList(s.tech_stack).slice(0, 4);
            const img = s.thumbnail_url || s.image_url || previews[i % Math.max(previews.length, 1)];
            return (
              <li key={s.slug} data-reveal className="border-b border-[var(--color-line)]">
                <div
                  tabIndex={0}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(-1)}
                  className="group grid grid-cols-[2.2rem_1fr_auto] items-center gap-x-4 py-[clamp(18px,2.4vw,30px)] outline-none md:grid-cols-[2.6rem_minmax(0,1.1fr)_minmax(0,1fr)_auto] md:gap-x-8"
                >
                  <span className="self-start pt-2 font-mono text-[11px] text-[var(--color-fg-subtle)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="relative flex min-w-0 items-center gap-5">
                    <span className="min-w-0">
                      <span
                        className={`block text-balance text-[clamp(22px,2.4vw,36px)] font-semibold leading-tight tracking-[-0.03em] transition-[color,opacity] duration-300 ${
                          on ? "text-[var(--color-fg)]" : dim ? "text-[var(--color-fg)] opacity-35" : "text-[var(--color-fg)] opacity-70"
                        }`}
                      >
                        {s.title}
                      </span>
                      <span className="mt-1 block truncate text-[13px] text-[var(--color-fg-muted)]">{s.category}</span>
                    </span>
                    {img ? (
                      <span
                        aria-hidden
                        className={`relative hidden aspect-[4/3] w-[clamp(84px,9vw,128px)] shrink-0 overflow-hidden rounded-[6px] bg-[var(--color-bg-soft)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:block ${
                          on ? "scale-100 opacity-100" : "scale-90 opacity-0"
                        }`}
                      >
                        <Image src={img} alt="" fill sizes="128px" className="object-cover" />
                      </span>
                    ) : null}
                  </span>

                  <span className={`hidden min-w-0 transition-opacity duration-300 md:block ${dim ? "opacity-40" : ""}`}>
                    <span dir="auto" className="block text-[14px] leading-relaxed text-[var(--color-fg-muted)]">{s.tagline || s.description}</span>
                    {tags.length ? (
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        {tags.map((tg) => (
                          <span key={tg} className="rounded-full border border-[var(--color-line)] px-2.5 py-1 text-[11px] text-[var(--color-fg-muted)]">
                            {tg}
                          </span>
                        ))}
                      </span>
                    ) : null}
                  </span>

                  <span
                    aria-hidden
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                      on
                        ? "plx-glassbtn-ink border-transparent text-white"
                        : "border-[var(--color-line-strong)] text-[var(--color-fg)]"
                    }`}
                  >
                    <ArrowUpRight
                      className={`h-[18px] w-[18px] transition-transform duration-300 rtl:-scale-x-100 ${on ? "rotate-45" : ""}`}
                      strokeWidth={1.8}
                    />
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        {Array.isArray(also) ? (
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">{t("servicesV2.also")}</span>
            {also.map((x) => (
              <span key={x} className="font-mono text-[12px] text-[var(--color-fg-muted)]">
                {x}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
