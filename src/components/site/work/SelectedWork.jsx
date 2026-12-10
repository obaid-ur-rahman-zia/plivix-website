"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Selected work — "Real products for real clients."
 *
 * Each project is a folder: three shots of the project fan out of a frosted
 * glass pocket. On scroll the shots rise out of the pocket; on hover they
 * spread further and the folder tilts toward the pointer.
 *
 * A project has one cover, so the three shots are that cover framed three
 * ways (full, left detail, right detail).
 */

// Folder pocket outline with its tab, in a 340 x 250 box (matches the
// pocket's aspect ratio, so the mask is never stretched).
const POCKET_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 250" preserveAspectRatio="none"><path d="M22 0H160C176 0 183 6 190 17L198 29C203 36 210 38 222 38H318Q340 38 340 60V228Q340 250 318 250H22Q0 250 0 228V22Q0 0 22 0Z"/></svg>'
)}")`;

const POCKET_PATH =
  "M22 0H160C176 0 183 6 190 17L198 29C203 36 210 38 222 38H318Q340 38 340 60V228Q340 250 318 250H22Q0 250 0 228V22Q0 0 22 0Z";

// Displacement map for the refraction: red = horizontal shift, green =
// vertical shift, neutral grey (no shift) in the middle, so only the rim
// bends what is behind it, like the thick edge of a glass slab.
const LENS_MAP = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 250" preserveAspectRatio="none">' +
    '<defs>' +
    '<linearGradient id="r" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient>' +
    '<linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0f0"/><stop offset="1" stop-color="#000"/></linearGradient>' +
    '<filter id="b"><feGaussianBlur stdDeviation="14"/></filter>' +
    '</defs>' +
    '<rect width="340" height="250" fill="#000"/>' +
    '<rect width="340" height="250" fill="url(#r)"/>' +
    '<rect width="340" height="250" fill="url(#g)" style="mix-blend-mode:screen"/>' +
    '<rect x="26" y="26" width="288" height="198" rx="18" fill="#808000" filter="url(#b)"/>' +
    "</svg>"
)}`;

/** SVG filter used by the glass (backdrop-filter: url(#plx-lens)). */
function LensFilter() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <filter id="plx-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage href={LENS_MAP} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="46" xChannelSelector="R" yChannelSelector="G" result="bent" />
        <feGaussianBlur in="bent" stdDeviation="0.6" />
      </filter>
    </svg>
  );
}

// Rest pose and hover pose for the left / centre / right shots.
const REST = [
  { x: "-4%", y: "8%", rotate: -9 },
  { x: "0%", y: "0%", rotate: 0 },
  { x: "4%", y: "8%", rotate: 9 },
];
const HOVER = [
  { x: "-14%", y: "-6%", rotate: -15 },
  { x: "0%", y: "-14%", rotate: 0 },
  { x: "14%", y: "-6%", rotate: 15 },
];
const FRAMING = [
  "object-left-top scale-[1.55] origin-top-left",
  "object-top",
  "object-right-top scale-[1.55] origin-top-right",
];

function splitTitle(title = "") {
  const [name, rest] = title.split(/\s+\|\s+/);
  return { name: name || title, tagline: rest || "" };
}

function Folder({ project, t }) {
  const { name, tagline } = splitTitle(project.title);
  const sub = tagline || project.category || "";
  const img = project.thumbnail_url || project.cover_url;

  return (
    <article
      data-folder
      tabIndex={0}
      aria-label={name}
      className="group relative block rounded-[28px] bg-[var(--color-bg-soft)] outline-none transition-colors duration-500 focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] [perspective:1100px]"
    >
      <div data-tilt className="relative mx-auto aspect-[340/360] w-[72%] [transform-style:preserve-3d]">
        {/* shots */}
        <div className="absolute inset-x-[9%] top-[9%] h-[40%]">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              data-shot={i}
              className={`absolute top-0 aspect-[4/3] w-[44%] overflow-hidden rounded-[10px] bg-[var(--color-bg-elev)] ring-1 ring-black/10 ${
                i === 0 ? "left-0 z-[1]" : i === 1 ? "left-[28%] z-[3] -top-[8%]" : "right-0 z-[2]"
              }`}
              style={{ transformOrigin: i === 0 ? "100% 100%" : i === 2 ? "0% 100%" : "50% 100%" }}
            >
              {img ? (
                <Image
                  src={img}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 40vw, 220px"
                  className={`object-cover ${FRAMING[i]}`}
                />
              ) : null}
            </div>
          ))}
        </div>

        {/* What sits inside the folder, seen through the glass. */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-[7%] z-[5] aspect-[340/250] overflow-hidden opacity-60 [transform:translateZ(0)] [will-change:transform]"
          style={{ WebkitMaskImage: POCKET_MASK, maskImage: POCKET_MASK, WebkitMaskSize: "100% 100%", maskSize: "100% 100%" }}
        >
          {img ? (
            <Image
              src={img}
              alt=""
              fill
              sizes="300px"
              className="origin-top scale-[2.2] object-cover object-center"
              // Refraction + light frost baked into what sits behind the glass.
              // A plain filter is rasterised once; a backdrop-filter would be
              // recomputed on every scroll frame.
              style={{ filter: "url(#plx-lens) blur(2px) saturate(1.6)" }}
            />
          ) : null}
        </div>

        {/* soft contact shadow */}
        <span
          aria-hidden
          className="absolute inset-x-[8%] -bottom-[1%] z-[6] h-[10%] rounded-[50%] bg-black/25 blur-[18px] [[data-theme=dark]_&]:bg-black/60"
        />

        {/* glass pocket */}
        <div
          className="absolute inset-x-0 bottom-[7%] z-10 aspect-[340/250] [transform:translateZ(0)] [will-change:transform]"
          style={{ WebkitMaskImage: POCKET_MASK, maskImage: POCKET_MASK, WebkitMaskSize: "100% 100%", maskSize: "100% 100%" }}
        >
          {/* tint: clearer at the top, milkier at the bottom so text reads */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.5)_55%,rgba(255,255,255,0.62)_100%)] [[data-theme=dark]_&]:bg-[linear-gradient(180deg,rgba(28,28,34,0.25)_0%,rgba(28,28,34,0.55)_55%,rgba(28,28,34,0.7)_100%)]" />
          {/* sheen */}
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.55)_0%,rgba(255,255,255,0.08)_28%,transparent_45%,transparent_78%,rgba(255,255,255,0.18)_100%)] mix-blend-soft-light" />
          {/* rim light: bright edge top-left, darker edge bottom-right */}
          <svg aria-hidden viewBox="0 0 340 250" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <defs>
              <linearGradient id={`rim-${project.slug}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
                <stop offset="0.45" stopColor="#fff" stopOpacity="0.25" />
                <stop offset="1" stopColor="#fff" stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <path d={POCKET_PATH} fill="none" stroke={`url(#rim-${project.slug})`} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <path d={POCKET_PATH} fill="none" stroke="#000" strokeOpacity="0.06" strokeWidth="6" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="relative flex h-full flex-col justify-between p-[7%] pt-[6%]">
            <div className="pr-[44%]">
              <p dir="auto" className="line-clamp-2 text-[clamp(15px,1.25vw,19px)] font-semibold leading-tight tracking-[-0.02em] text-[var(--color-fg)]">{name}</p>
              <p className="mt-0.5 truncate text-[clamp(12px,0.9vw,13.5px)] text-[var(--color-fg-muted)]">{sub}</p>
            </div>
            <div className="flex items-end justify-between">
              <span className="font-mono text-[11px] text-[var(--color-fg-muted)]">{project.year || ""}</span>
              <span
                aria-hidden
                className="flex h-[clamp(38px,3.2vw,48px)] w-[clamp(38px,3.2vw,48px)] items-center justify-center rounded-full plx-glassbtn-ink text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45"
              >
                <ArrowRight className="h-[18px] w-[18px] rtl:-scale-x-100" strokeWidth={2} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function SelectedWork({ projects = [] }) {
  const { t, locale } = useI18n();
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Header: lines rise out of a blur.
        gsap.from("[data-reveal]", {
          yPercent: 60,
          autoAlpha: 0,
          filter: "blur(8px)",
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: "top 80%" },
        });

        const off = [];
        gsap.utils.toArray("[data-folder]", root.current).forEach((card, n) => {
          const shots = gsap.utils.toArray("[data-shot]", card);
          const tilt = card.querySelector("[data-tilt]");

          // Rest pose.
          shots.forEach((s, i) => gsap.set(s, { ...REST[i], xPercent: 0 }));

          // Scroll in: folder lifts, shots climb out of the pocket.
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: "top 85%" },
            delay: (n % 2) * 0.08,
          });
          tl.from(card, { y: 60, autoAlpha: 0, duration: 1, ease: "expo.out" }).from(
            shots,
            { y: "70%", rotate: 0, duration: 1.1, ease: "back.out(1.4)", stagger: 0.07 },
            "-=0.7"
          );

          // Hover: fan out further.
          const enter = () =>
            shots.forEach((s, i) => gsap.to(s, { ...HOVER[i], duration: 0.7, ease: "back.out(1.6)", overwrite: "auto" }));
          const leave = () => {
            shots.forEach((s, i) => gsap.to(s, { ...REST[i], duration: 0.8, ease: "expo.out", overwrite: "auto" }));
            gsap.to(tilt, { rotateX: 0, rotateY: 0, duration: 0.9, ease: "expo.out" });
          };

          // Pointer tilt.
          const rx = gsap.quickTo(tilt, "rotateX", { duration: 0.6, ease: "power3" });
          const ry = gsap.quickTo(tilt, "rotateY", { duration: 0.6, ease: "power3" });
          const move = (e) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            ry(px * 10);
            rx(py * -8);
          };

          const on = [
            ["pointerenter", enter],
            ["pointerleave", leave],
            ["pointermove", move],
            ["focus", enter],
            ["blur", leave],
          ];
          on.forEach(([ev, fn]) => card.addEventListener(ev, fn));
          off.push(() => on.forEach(([ev, fn]) => card.removeEventListener(ev, fn)));
        });

        return () => off.forEach((fn) => fn());
      });
    },
    { scope: root, dependencies: [locale, projects.length], revertOnUpdate: true }
  );

  if (!projects.length) return null;

  return (
    <section ref={root} id="work" className="relative px-[clamp(20px,5vw,72px)] pb-[clamp(72px,10vw,140px)] pt-[clamp(56px,8vw,110px)]">
      <LensFilter />
      <div className="mx-auto max-w-[1240px]">
        {/* Header */}
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p data-reveal className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-fg-muted)]">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              {t("workV2.eyebrow")}
            </p>
            <h2 className="mt-4 text-[clamp(34px,4.4vw,60px)] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--color-fg)]">
              <span data-reveal className="block">{t("workV2.title1")}</span>
              <span data-reveal className="block">{t("workV2.title2")}</span>
            </h2>
          </div>
          <div className="md:justify-self-end md:pb-2">
            <p data-reveal className="max-w-[420px] text-[15px] leading-relaxed text-[var(--color-fg-muted)]">
              {t("workV2.lead")}
            </p>
          </div>
        </div>

        {/* Folders */}
        <div className="mt-[clamp(36px,5vw,64px)] grid gap-[clamp(16px,2vw,28px)] md:grid-cols-2">
          {projects.map((p) => (
            <Folder key={p.slug} project={p} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
