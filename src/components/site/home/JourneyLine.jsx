"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * One continuous lavender line across the Process and Founder sections.
 * It falls in from the top, loops once, snakes through every step icon,
 * leaves the Process band, swings across the Founder section and becomes
 * the lanyard the ID badge hangs from, then runs off the edge.
 *
 * Built in real pixels from measured anchors ([data-anchor] step icons and
 * the badge's [data-rope-anchor]), drawn with a scrubbed dash offset; a
 * glowing tip rides the end of the drawn part. Transform/paint only.
 */

/*
 * Every joint is smooth: each step is entered from straight above and left
 * straight below (vertical tangents), so the line never runs sideways past a
 * step's text and there are no kinks. The single loop sits in the empty
 * space above the first step, on the far side from the heading.
 */
function build(pts, pivot, splitY, w, h, wide) {
  if (!pts.length || !pivot) return "";
  const [x0, y0] = pts[0];
  let d;

  if (wide) {
    const lx = w * 0.72; // loop centre
    const ly = y0 - 150;
    const r = 52;
    const sx = w * 0.9;
    d = `M ${sx} ${ly - 320}`;
    // fall in, curling into the bottom of the loop heading left
    d += ` C ${sx} ${ly - 120}, ${lx + r * 1.6} ${ly + r}, ${lx} ${ly + r}`;
    // the loop: bottom -> left -> top -> right -> bottom (circle-ish, smooth)
    const k = r * 0.5523;
    d += ` C ${lx - k} ${ly + r}, ${lx - r} ${ly + k}, ${lx - r} ${ly}`;
    d += ` C ${lx - r} ${ly - k}, ${lx - k} ${ly - r}, ${lx} ${ly - r}`;
    d += ` C ${lx + k} ${ly - r}, ${lx + r} ${ly - k}, ${lx + r} ${ly}`;
    d += ` C ${lx + r} ${ly + k}, ${lx + k} ${ly + r}, ${lx} ${ly + r}`;
    // glide left above the first step's text, then drop into the first step
    d += ` C ${lx - r * 2.5} ${ly + r}, ${x0} ${ly + r * 0.2}, ${x0} ${y0}`;
  } else {
    d = `M ${x0} ${y0 - 260} L ${x0} ${y0}`;
  }

  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1];
    const [bx, by] = pts[i];
    const k = (by - ay) * 0.55;
    d += ` C ${ax} ${ay + k}, ${bx} ${by - k}, ${bx} ${by}`;
  }

  // Out of the Process band and down into the particle mark, where it ends:
  // the mark's dots burst out of this point.
  const [lx2, ly2] = pts[pts.length - 1];
  const [px, py] = pivot;
  const k = (py - ly2) * 0.5;
  if (wide) {
    // one wide S-swing through the open space, arriving straight down
    const mx = (lx2 + px) / 2 - w * 0.18;
    const my = splitY + 30;
    d += ` C ${lx2} ${ly2 + k * 0.7}, ${mx + w * 0.12} ${my - 80}, ${mx} ${my}`;
    d += ` C ${mx - w * 0.1} ${my + 70}, ${px} ${py - 200}, ${px} ${py}`;
  } else {
    d += ` C ${lx2} ${ly2 + k}, ${px} ${py - k}, ${px} ${py}`;
  }
  return d;
}

export default function JourneyLine({ children }) {
  const wrap = useRef(null);
  const svg = useRef(null);
  const [geo, setGeo] = useState(null);

  const measure = useCallback(() => {
    const box = wrap.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    const rel = (el) => {
      const a = el.getBoundingClientRect();
      return [a.left + a.width / 2 - r.left, a.top + a.height / 2 - r.top];
    };
    const pts = gsap.utils.toArray("[data-anchor]", box).map(rel);
    const pivotEl = box.querySelector("[data-rope-anchor]");
    const band = box.querySelector("#process");
    if (!pivotEl || !band || !pts.length) return;
    const split = band.getBoundingClientRect().bottom - r.top;
    const wide = r.width >= 720;
    setGeo({ d: build(pts, rel(pivotEl), split, r.width, r.height, wide), w: r.width, h: r.height });
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(() => measure());
    if (wrap.current) ro.observe(wrap.current);
    document.fonts?.ready?.then(measure);
    return () => ro.disconnect();
  }, [measure]);

  useGSAP(
    () => {
      const el = svg.current;
      if (!el || !geo?.d) return;
      const paths = gsap.utils.toArray("[data-line]", el);
      const tip = el.querySelector("[data-tip]");
      const len = paths[0].getTotalLength();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      paths.forEach((p) => {
        p.style.strokeDasharray = `${len} ${len}`;
        p.style.strokeDashoffset = reduce ? "0" : `${len}`;
      });
      if (reduce) {
        gsap.set(tip, { autoAlpha: 0 });
        return;
      }
      const state = { p: 0 };
      const place = () => {
        const pt = paths[0].getPointAtLength(len * state.p);
        tip.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
        tip.style.opacity = state.p > 0.002 ? "1" : "0";
      };
      place();
      gsap.to(state, {
        p: 1,
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top 45%",
          endTrigger: wrap.current.querySelector("[data-rope-anchor]"),
          end: "center 45%",
          scrub: 0.45,
        },
        onUpdate: () => {
          const off = len * (1 - state.p);
          paths.forEach((p) => (p.style.strokeDashoffset = `${off}`));
          place();
        },
      });
    },
    { scope: wrap, dependencies: [geo?.d], revertOnUpdate: true }
  );

  return (
    <div ref={wrap} className="relative overflow-x-clip">
      {children}
      {geo?.d ? (
        <svg
          ref={svg}
          aria-hidden
          width={geo.w}
          height={geo.h}
          viewBox={`0 0 ${geo.w} ${geo.h}`}
          className="pointer-events-none absolute left-0 top-0 z-[1] overflow-visible"
        >
          <defs>
            <radialGradient id="plx-tip">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.35" stopColor="#e6defe" stopOpacity="0.9" />
              <stop offset="1" stopColor="#c8bcff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path data-line d={geo.d} fill="none" stroke="#c8bcff" strokeOpacity="0.12" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          <path data-line d={geo.d} fill="none" stroke="#c8bcff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path data-line d={geo.d} fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <g data-tip style={{ opacity: 0 }}>
            <circle r="18" fill="url(#plx-tip)" />
            <circle r="4.5" fill="#ffffff" />
          </g>
        </svg>
      ) : null}
    </div>
  );
}
