"use client";

import Image from "next/image";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { useI18n } from "@/components/I18nProvider";

/**
 * A real Plivix project on a big "screen" that tilts up into place as you
 * scroll (Aceternity ContainerScroll).
 */
export default function ShowcaseScroll({ project, image }) {
  const { t } = useI18n();
  // an image in public/images/showcase wins; otherwise a project screenshot
  const img = image || project?.cover_url || project?.thumbnail_url;
  if (!img) return null;
  return (
    <section className="overflow-hidden">
      <ContainerScroll
        fit={!!image}
        titleComponent={
          <h2 className="text-[clamp(22px,2.4vw,34px)] font-medium tracking-[-0.03em] text-[var(--color-fg)]">
            {t("hero.line1")} {t("hero.hl")}
            <br />
            <span className="mt-1 block text-[clamp(44px,7vw,104px)] font-semibold leading-none tracking-[-0.05em] text-[var(--color-accent)]">
              {t("hero.line2")}
            </span>
          </h2>
        }
      >
        <Image
          src={img}
          alt={image ? "Dashboard designed by Plivix" : project?.title || "Plivix project"}
          height={image ? 896 : 720}
          width={image ? 1835 : 1400}
          sizes="(max-width: 1024px) 100vw, 1024px"
          // a dedicated showcase screenshot is shown whole (the card fits it);
          // a project cover still fills the fixed screen
          className={image ? "block h-auto w-full" : "mx-auto h-full rounded-2xl object-cover object-left-top"}
          draggable={false}
        />
      </ContainerScroll>
    </section>
  );
}
