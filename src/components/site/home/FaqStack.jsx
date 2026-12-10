"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Plus } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { Eyebrow, revealIn, SECTION_X, WRAP } from "../ui";

gsap.registerPlugin(useGSAP);

/**
 * FAQ as stacked folder tabs. Each question is a card with a dark tab on
 * top; the open one shows its answer (grid-rows height transition, no
 * layout thrash from JS).
 */

export default function FaqStack({ faqs = [] }) {
  const { t, locale } = useI18n();
  const root = useRef(null);
  const [open, setOpen] = useState(0);

  useGSAP(() => revealIn(root.current, { stagger: 0.05 }), { scope: root, dependencies: [locale] });

  if (!faqs.length) return null;

  return (
    <section ref={root} className={`${SECTION_X} py-[clamp(56px,8vw,120px)]`}>
      <div className={`${WRAP} grid gap-10 md:grid-cols-[0.8fr_1.2fr]`}>
        <div className="md:sticky md:top-28 md:self-start">
          <Eyebrow>{t("faqV2.eyebrow")}</Eyebrow>
          <h2 className="mt-4 text-[clamp(32px,4.2vw,56px)] font-semibold leading-[1.03] tracking-[-0.04em]">
            <span data-reveal className="block">{t("faqV2.title1")}</span>
            <span data-reveal className="block">{t("faqV2.title2")}</span>
          </h2>
          <p data-reveal className="mt-5 max-w-[340px] text-[14.5px] leading-relaxed text-[var(--color-fg-muted)]">
            {t("faqV2.lead")}
          </p>
        </div>

        <ol className="space-y-3">
          {faqs.slice(0, 6).map((f, n) => {
            const on = open === n;
            const id = `faq-${n}`;
            return (
              <li key={n} data-reveal className="relative pt-3">
                {/* folder tab */}
                <span aria-hidden className="absolute start-0 top-0 h-6 w-[46%] rounded-t-[14px] bg-[#0c0c0e] [[data-theme=dark]_&]:bg-[#2a2a31]" />
                <span aria-hidden className="absolute inset-x-0 top-3 h-4 rounded-t-[16px] bg-[#0c0c0e] [[data-theme=dark]_&]:bg-[#2a2a31]" />
                <div className="relative rounded-[18px] border border-[var(--color-line)] bg-[var(--color-bg-elev)]">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={id}
                      onClick={() => setOpen(on ? -1 : n)}
                      className="flex w-full items-center gap-4 px-5 py-5 text-start outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-[18px]"
                    >
                      <span className="text-[clamp(18px,1.6vw,22px)] font-semibold tabular-nums text-[var(--color-fg-subtle)]">
                        {String(n + 1).padStart(2, "0")}
                      </span>
                      <span dir="auto" className="flex-1 text-start text-[clamp(15px,1.3vw,17px)] font-medium">{f.question}</span>
                      <span
                        aria-hidden
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          on ? "plx-glassbtn rotate-45" : "plx-glassbtn-ink text-white"
                        }`}
                      >
                        <Plus className="h-4 w-4" strokeWidth={2.2} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={id}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="min-h-0 overflow-hidden" inert={!on}>
                      <p dir="auto" className="px-5 pb-6 ps-[calc(1.25rem+2.6em)] text-[14.5px] leading-relaxed text-[var(--color-fg-muted)]">{f.answer}</p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
