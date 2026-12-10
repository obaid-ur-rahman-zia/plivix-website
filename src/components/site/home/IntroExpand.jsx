"use client";

import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import { useI18n } from "@/components/I18nProvider";

/**
 * Page intro: one of the work images grows to fill the screen while
 * "Plivix / Technologies" split apart. Scroll-linked (never blocks the
 * page), so smooth scrolling keeps working.
 */
export default function IntroExpand({ photos = [] }) {
  const { t } = useI18n();
  if (photos.length < 2) return null;
  const media = photos[Math.min(4, photos.length - 1)];
  const bg = photos[photos.length - 1];
  return (
    <ScrollExpandMedia
      scrollLinked
      mediaType="image"
      mediaSrc={media}
      bgImageSrc={bg}
      title="Plivix Technologies"
      date={t("brandV2.left")}
      scrollToExpand={t("common.scroll")}
      accentClass="text-[#d4cbff]"
    />
  );
}
