"use client";

import MetalAccent from "@/components/effects/MetalAccent";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/components/I18nProvider";
import { HoverImagePreviewLayer, useHoverImagePreview } from "@/components/HoverImagePreview";

const ALL = "__all__";

export default function ServicesPageClient({ services = [] }) {
  const { t } = useI18n();
  const { active: hoverImage, bind: bindHoverImage, clear: clearHoverImage } = useHoverImagePreview();
  const categories = useMemo(() => {
    const set = new Set(services.map((s) => s.category));
    return [ALL, ...Array.from(set)];
  }, [services]);

  const [active, setActive] = useState(ALL);

  const visible = useMemo(() => {
    if (active === ALL) return services;
    return services.filter((s) => s.category === active);
  }, [services, active]);

  return (
    <div className="section-gradient pt-32 md:pt-40">
      {/* Header */}
      <section className="container-edge pb-16 md:pb-24">
        <div className="eyebrow mb-6 flex items-center gap-3">
          <span className="w-8 h-px bg-[var(--color-fg-muted)]" />
          <span>{t("pages.services.eyebrow")}</span>
        </div>
        <h1 className="heading-xl text-[var(--color-fg)] max-w-[18ch]">
          {t("pages.services.h1a")} <MetalAccent>{t("pages.services.h1b")}</MetalAccent>.
        </h1>
        <p className="mt-10 max-w-[56ch] text-lg text-[var(--color-fg-muted)] leading-relaxed">
          {t("pages.services.lead")}
        </p>

        <div className="mt-12 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              data-cursor="hover"
              onClick={() => setActive(c)}
              className={`px-4 py-2 text-sm rounded-full border transition-colors ${
                active === c
                  ? "bg-[var(--color-fg)] text-[var(--color-bg)] border-[var(--color-fg)]"
                  : "border-[var(--color-line-strong)] text-[var(--color-fg)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              }`}
            >
              {c === ALL ? t("pages.services.all") : c}
            </button>
          ))}
        </div>
      </section>

      <section className="section-gradient-alt container-edge pb-32 md:pb-48 relative">
        <HoverImagePreviewLayer active={hoverImage} onClear={clearHoverImage} />
        {visible.map((s, i) => {
          const img = s.image_url || s.thumbnail_url;
          return (
          <article
            key={s.slug}
            id={s.slug}
            className="scroll-mt-32 grid grid-cols-12 gap-6 md:gap-10 border-t border-[var(--color-line)] py-12 md:py-20"
            {...(img ? bindHoverImage(img) : {})}
          >
            <div className="col-span-12 md:col-span-2 flex md:flex-col items-baseline gap-4 md:gap-2 eyebrow text-[var(--color-fg-muted)]">
              <span className="text-[var(--color-accent)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{s.category}</span>
            </div>
            <div className="col-span-12 md:col-span-10 flex flex-col gap-6">
              <h2 className="font-display text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.98] tracking-[-0.03em] text-[var(--color-fg)]">
                {s.title}
                <span className="text-[var(--color-fg-muted)] italic"> — {s.tagline}</span>
              </h2>
              <p className="max-w-[64ch] text-[var(--color-fg-muted)] text-lg leading-relaxed">
                {s.description}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2 max-w-[68ch] border-t border-[var(--color-line)] pt-6 mt-2">
                {s.features?.map((f) => (
                  <div
                    key={f}
                    className="flex items-start gap-2 text-sm text-[var(--color-fg)]"
                  >
                    <span className="text-[var(--color-accent)] mt-1">—</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-2 font-mono text-xs text-[var(--color-fg-muted)] mt-2">
                {s.tech_stack?.map((t) => (
                  <span
                    key={t}
                    className="border border-[var(--color-line)] rounded-full px-3 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="pt-4">
                <Link
                  href={`/contact?service=${encodeURIComponent(s.slug)}`}
                  data-cursor="hover"
                  className="eyebrow underline-grow text-[var(--color-fg)]"
                >
                  {t("pages.services.discuss")} →
                </Link>
              </div>
            </div>
          </article>
          );
        })}
        <div className="border-t border-[var(--color-line)]" />
      </section>
    </div>
  );
}
