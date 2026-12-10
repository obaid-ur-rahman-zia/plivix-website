"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useLoading } from "@/components/LoadingContext";
import { markIntroDone } from "@/lib/site/intro";

const SEEN_KEY = "plx_seen";
const MIN_MS = 1100; // first visit: long enough to read the logo
const MIN_MS_REPEAT = 450; // reloads in the same session: a quick beat, then the stairs
const COLS = 10; // columns of the staircase exit

/**
 * First-visit intro: the full Plivix logo on a dark screen with a thin
 * progress line. When the page is ready the logo fades and the dark screen
 * leaves as a staircase: columns slide up one after another from the left,
 * with rounded corners. Then the page's ASCII transition plays.
 * Plays on every full page load; on reloads within a session the logo
 * holds only briefly before the staircase.
 */
export default function SiteLoader() {
  const { progress, isComplete } = useLoading();
  const root = useRef(null);
  const logo = useRef(null);
  const bar = useRef(null);
  const [gone, setGone] = useState(false);
  const [skip, setSkip] = useState(false);
  const startedAt = useRef(0);
  const minMs = useRef(MIN_MS);

  useEffect(() => {
    startedAt.current = performance.now();
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(SEEN_KEY);
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen) minMs.current = MIN_MS_REPEAT;
    if (reduce) {
      setSkip(true);
      setGone(true);
      markIntroDone();
      return;
    }
  }, []);

  useEffect(() => {
    if (bar.current) gsap.to(bar.current, { scaleX: Math.min(progress, 100) / 100, duration: 0.4, ease: "power2.out" });
  }, [progress]);

  useEffect(() => {
    if (!isComplete || gone || skip || !root.current) return;
    const wait = Math.max(0, minMs.current - (performance.now() - startedAt.current)) / 1000;
    const tl = gsap.timeline({
      delay: wait,
      onComplete: () => {
        setGone(true);
        markIntroDone();
      },
    });
    const cols = root.current.querySelectorAll("[data-col]");
    tl.to(bar.current, { scaleX: 1, duration: 0.25, ease: "power2.out" })
      .to([logo.current, bar.current.parentNode], { scale: 0.92, autoAlpha: 0, duration: 0.3, ease: "power3.in" })
      // as in the video: columns lift one after another from the left,
      // quick and crisp, the page already sitting underneath
      .to(cols, { yPercent: -101, duration: 0.55, ease: "power2.in", stagger: 0.045 }, "-=0.05");
    return () => tl.kill();
  }, [isComplete, gone, skip]);

  if (gone) return null;

  return (
    <div
      ref={root}
      data-loader
      role="status"
      aria-label="Loading Plivix"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
    >
      {/* the dark screen, as columns so it can leave like a staircase */}
      <div aria-hidden className="absolute inset-0 flex">
        {Array.from({ length: COLS }, (_, i) => (
          <span
            key={i}
            data-col
            className="relative block flex-1 self-start bg-[#0c0c0e]"
            // taller than the screen by the corner radius: the rounded
            // corners sit below the bottom edge while loading (no gaps
            // showing the page) and only appear once the column lifts
            style={{
              height: "calc(100% + 24px)",
              marginInlineEnd: i < COLS - 1 ? -1 : 0,
              borderBottomLeftRadius: 18,
              borderBottomRightRadius: 18,
              willChange: "transform",
            }}
          />
        ))}
      </div>
      <div ref={logo} className="relative z-10 h-[clamp(52px,7vw,84px)] w-[clamp(122px,16.5vw,198px)]">
        <Image src="/images/logo/logo-full-dark-theme.png" alt="Plivix" fill priority sizes="200px" className="object-contain brightness-0 invert" />
      </div>
      <div className="relative z-10 mt-8 h-px w-[clamp(120px,14vw,180px)] overflow-hidden bg-white/10">
        <span ref={bar} className="block h-full w-full origin-left scale-x-0 bg-[#d4cbff]" />
      </div>
    </div>
  );
}
