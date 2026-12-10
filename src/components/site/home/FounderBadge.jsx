"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useI18n } from "@/components/I18nProvider";
import { CtaPair, revealIn, SECTION_X, WRAP } from "../ui";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Founder intro. A lavender lanyard hangs an ID badge with the founder's
 * photo. Grab and throw it: it swings back on a damped spring. Scrolling
 * also nudges it. The physics loop only runs while the badge is on screen
 * and moving, and only writes one transform per frame.
 */

const TOOLS = ["Next.js", "React", "React Native", "Flutter", "Node.js", "Python", "PostgreSQL", "Supabase", "Figma", "OpenAI", "Docker", "Vercel", "Three.js", "Laravel"];

function SocialPills({ socials }) {
  const entries = Object.entries(socials || {}).filter(([, v]) => typeof v === "string" && v.startsWith("http"));
  if (!entries.length) return null;
  const LABEL = { linkedin: "LinkedIn", instagram: "Instagram", x: "X", tiktok: "TikTok", upwork: "Upwork", facebook: "Facebook", github: "GitHub", youtube: "YouTube" };
  return (
    <div data-reveal className="mt-7 flex flex-wrap gap-2">
      {entries.slice(0, 6).map(([k, v]) => (
        <a
          key={k}
          href={v}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[var(--color-line-strong)] px-3 py-1.5 font-mono text-[11px] text-[var(--color-fg-muted)] outline-none transition-colors hover:border-[var(--color-fg)] hover:text-[var(--color-fg)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
          {LABEL[k] || k}
        </a>
      ))}
    </div>
  );
}

function useSwing(pivotRef, badgeRef) {
  useEffect(() => {
    const badge = badgeRef.current;
    const pivot = pivotRef.current;
    if (!badge || !pivot) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const s = { a: 0, w: 0 }; // angle (deg), angular velocity (deg/s)
    let dragging = false;
    let visible = true;
    let lastA = 0;
    let lastT = 0;
    let running = false;
    let grab = 0;
    const set = gsap.quickSetter(badge, "rotation", "deg");

    const angleFromPointer = (e) => {
      const r = pivot.getBoundingClientRect();
      const dx = e.clientX - r.left;
      const dy = e.clientY - r.top;
      // CSS rotation is clockwise-positive; a badge swung to the right has
      // its bottom to the right of the pivot, i.e. a negative rotation.
      return (-Math.atan2(dx, Math.max(dy, 1)) * 180) / Math.PI;
    };

    const tick = (_t, dtMs) => {
      const dt = Math.min(dtMs, 40) / 1000;
      if (!dragging) {
        // damped spring back to hanging straight
        s.w += (-42 * s.a - 2.6 * s.w) * dt;
        s.a += s.w * dt;
      }
      set(s.a);
      if (!dragging && Math.abs(s.a) < 0.05 && Math.abs(s.w) < 0.05) stop();
      if (!visible) stop();
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      gsap.ticker.add(tick);
    };
    const stop = () => {
      if (!running) return;
      running = false;
      gsap.ticker.remove(tick);
    };

    const down = (e) => {
      dragging = true;
      badge.setPointerCapture?.(e.pointerId);
      grab = angleFromPointer(e) - s.a;
      lastA = s.a;
      lastT = performance.now();
      start();
    };
    const move = (e) => {
      if (!dragging) return;
      const now = performance.now();
      const a = gsap.utils.clamp(-70, 70, angleFromPointer(e) - grab);
      s.w = ((a - lastA) / Math.max(now - lastT, 1)) * 1000;
      s.a = a;
      lastA = a;
      lastT = now;
    };
    const up = () => {
      dragging = false;
      s.w = gsap.utils.clamp(-600, 600, s.w);
    };
    const nudge = (v) => {
      s.w += v;
      start();
    };
    const enter = () => nudge(40);

    badge.addEventListener("pointerdown", down);
    badge.addEventListener("pointermove", move);
    badge.addEventListener("pointerup", up);
    badge.addEventListener("pointercancel", up);
    badge.addEventListener("pointerenter", enter);

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) nudge(90); // swing in when it comes into view
    });
    io.observe(badge);

    // Scrolling nudges it a little (velocity sign gives direction).
    const st = ScrollTrigger.create({
      trigger: badge,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const v = self.getVelocity();
        if (Math.abs(v) > 300) nudge(gsap.utils.clamp(-30, 30, v / 120));
      },
    });

    return () => {
      stop();
      io.disconnect();
      st.kill();
      badge.removeEventListener("pointerdown", down);
      badge.removeEventListener("pointermove", move);
      badge.removeEventListener("pointerup", up);
      badge.removeEventListener("pointercancel", up);
      badge.removeEventListener("pointerenter", enter);
    };
  }, [pivotRef, badgeRef]);
}

export default function FounderBadge({ founder, team = [] }) {
  const { t, locale } = useI18n();
  const root = useRef(null);
  const nameRef = useRef(null);
  const pivot = useRef(null);
  const badge = useRef(null);
  useSwing(pivot, badge);

  useGSAP(
    () => {
      revealIn(root.current);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // name types in once
        const full = founder?.name || "";
        const chars = Array.from(full);
        const st = { n: 0 };
        if (nameRef.current) nameRef.current.textContent = "";
        gsap.to(st, {
          n: chars.length,
          duration: chars.length * 0.06,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 60%", once: true },
          onUpdate: () => nameRef.current && (nameRef.current.textContent = chars.slice(0, Math.round(st.n)).join("")),
        });
      });
    },
    { scope: root, dependencies: [locale, founder?.name] }
  );

  if (!founder) return null;
  const photo = founder.image_url || founder.thumbnail_url;
  const others = team.filter((m) => m.name !== founder.name).slice(0, 7);

  return (
    <section ref={root} id="about" className={`relative overflow-hidden ${SECTION_X} pt-[clamp(140px,16vw,230px)] pb-[clamp(56px,7vw,96px)]`}>

      <div className={`relative z-[2] ${WRAP} grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]`}>
        <div className="order-2 md:order-1">
          <p data-reveal className="flex items-center gap-2 text-[12px] text-[var(--color-fg-muted)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {t("teamV2.avail")}
          </p>
          <h2 data-reveal className="mt-4 text-[clamp(34px,4.4vw,60px)] font-semibold leading-[1.06] tracking-[-0.04em]">
            {t("teamV2.hello")}
            <br />
            {t("teamV2.im")}
            <span className="text-[var(--color-accent)]">
              <span ref={nameRef}>{founder.name}</span>
              <span aria-hidden className="ms-[0.04em] inline-block h-[0.8em] w-[0.05em] translate-y-[0.08em] bg-current motion-safe:animate-[plx-blink_1.05s_steps(1)_infinite]" />
            </span>
          </h2>
          <p data-reveal className="mt-3 text-[clamp(17px,1.5vw,21px)] font-medium text-[var(--color-fg)]">
            {founder.role}
          </p>
          <p data-reveal className="mt-4 max-w-[470px] text-[15px] leading-relaxed text-[var(--color-fg-muted)]">
            {founder.bio || t("teamV2.lead")}
          </p>
          <div data-reveal className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CtaPair href="/#contact">{t("teamV2.cta")}</CtaPair>
          </div>
          <SocialPills socials={founder.socials} />

          {others.length ? (
            <div data-reveal className="mt-8 flex items-center">
              <div className="flex -space-x-2.5 rtl:space-x-reverse">
                {others.map((m) =>
                  m.image_url ? (
                    <span key={m.name} title={`${m.name} · ${m.role}`} className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-[var(--color-bg)]">
                      <Image src={m.image_url} alt={m.name} fill sizes="36px" className="object-cover" />
                    </span>
                  ) : null
                )}
              </div>
              <span className="ms-3 text-[12.5px] text-[var(--color-fg-muted)]">+ {others.length}</span>
            </div>
          ) : null}
        </div>

        {/* Badge */}
        <div className="order-1 flex justify-center md:order-2">
          <div className="relative">
          <div ref={pivot} data-rope-anchor aria-hidden className="absolute left-1/2 top-0 h-0 w-0" />
          <div
            ref={badge}
            className="relative w-[clamp(200px,22vw,290px)] cursor-grab touch-none select-none active:cursor-grabbing"
            style={{ transformOrigin: "50% 0%" }}
          >
            {/* strap */}
            <div className="mx-auto flex h-[clamp(70px,8vw,104px)] w-9 flex-col items-center justify-end rounded-b-md bg-[#0c0c0e] pb-2">
              <span className="relative block h-5 w-5">
                <Image src="/images/logo/logo-dark-theme.png" alt="" fill sizes="20px" className="object-contain brightness-0 invert" />
              </span>
            </div>
            {/* clip */}
            <div className="mx-auto -mt-1 h-4 w-6 rounded-b-full border-[3px] border-t-0 border-[#9a9aa2]" />
            {/* card */}
            <div className="relative -mt-1 aspect-[5/7] overflow-hidden rounded-[18px] bg-[#1d1836] ring-1 ring-white/10">
              {photo ? (
                <Image src={photo} alt={founder.name} fill sizes="290px" draggable={false} className="pointer-events-none object-cover" />
              ) : null}
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(160deg,rgba(212,203,255,0.35)_0%,transparent_35%,transparent_60%,rgba(20,15,48,0.85)_100%)]" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0)_30%)] mix-blend-soft-light" />
              <span aria-hidden className="absolute left-1/2 top-3 h-2.5 w-12 -translate-x-1/2 rounded-full bg-black/40" />
              <div className="absolute inset-x-4 bottom-4 text-white">
                <p className="text-[15px] font-semibold leading-tight">{founder.name}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/70">{founder.role}</p>
              </div>
            </div>
            <span className="pointer-events-none absolute -bottom-8 left-1/2 hidden -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-fg-subtle)] [@media(pointer:fine)]:block">
              {t("teamV2.drag")}
            </span>
          </div>
          </div>
        </div>
      </div>

      {/* Tools */}
      <div className={`relative z-[2] ${WRAP} mt-[clamp(56px,7vw,96px)]`}>
        <p data-reveal className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">{t("teamV2.tools")}</p>
        <div
          data-reveal
          dir="ltr"
          className="mt-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
        >
          <div className="flex w-max gap-2.5 motion-safe:animate-[plx-marquee_38s_linear_infinite] hover:[animation-play-state:paused]">
            {[...TOOLS, ...TOOLS].map((x, i) => (
              <span key={i} aria-hidden={i >= TOOLS.length} className="whitespace-nowrap rounded-full border border-[var(--color-line)] bg-[var(--color-bg-elev)] px-4 py-2 font-mono text-[12px] text-[var(--color-fg-muted)]">
                {x}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
