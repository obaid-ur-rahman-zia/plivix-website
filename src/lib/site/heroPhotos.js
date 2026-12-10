import { readdir } from "node:fs/promises";
import path from "node:path";
import { getHomeContent } from "@/lib/supabase/queries";

/**
 * Home page photos: the list set in the CMS (Home page → Images) when there
 * is one, otherwise the files in public/images/hero sorted by name. Used by
 * the hero strip, service previews, process cards and the footer strip.
 * Server only.
 */
export async function getHeroPhotos() {
  const { media } = await getHomeContent();
  if (media.hero.length) return media.hero;
  try {
    const dir = path.join(process.cwd(), "public", "images", "hero");
    const files = await readdir(dir);
    return files
      .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => `/images/hero/${f}`);
  } catch {
    return [];
  }
}

/** Showcase screen image: the CMS one, else the first file in public/images/showcase. */
export async function getShowcaseImage() {
  const { media } = await getHomeContent();
  if (media.showcase) return media.showcase;
  try {
    const dir = path.join(process.cwd(), "public", "images", "showcase");
    const files = (await readdir(dir)).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f)).sort();
    return files.length ? `/images/showcase/${files[0]}` : null;
  } catch {
    return null;
  }
}
