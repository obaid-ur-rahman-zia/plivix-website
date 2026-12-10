"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * "plivix" drawn as a grid of square dots on a canvas. Under the pointer
 * the dots swell and turn lavender, and ease back as it moves away.
 * Runs only while visible; no work at all when the pointer is idle and
 * every dot has settled.
 */

export default function DotWordmark({ text = "plivix", className = "" }) {
  const wrap = useRef(null);
  const cv = useRef(null);

  useEffect(() => {
    const box = wrap.current;
    const el = cv.current;
    if (!box || !el) return;
    const ctx = el.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let step = 8;
    let visible = false;
    let running = false;
    const m = { x: -1e4, y: -1e4, on: false };

    const build = () => {
      const r = box.getBoundingClientRect();
      w = r.width;
      h = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      step = Math.max(5, Math.round(w / 170));

      // rasterise the word small, then sample it on the dot grid
      const cols = Math.floor(w / step);
      const rows = Math.floor(h / step);
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const o = off.getContext("2d");
      o.fillStyle = "#000";
      o.textBaseline = "alphabetic";
      let size = rows * 1.25;
      o.font = `800 ${size}px Inter, "Helvetica Neue", Arial, sans-serif`;
      const tw = o.measureText(text).width;
      if (tw > cols * 0.98) {
        size *= (cols * 0.98) / tw;
        o.font = `800 ${size}px Inter, "Helvetica Neue", Arial, sans-serif`;
      }
      const mw = o.measureText(text).width;
      o.fillText(text, (cols - mw) / 2, rows * 0.84);
      const data = o.getImageData(0, 0, cols, rows).data;
      dots = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (data[(y * cols + x) * 4 + 3] > 120) dots.push({ x: x * step + step / 2, y: y * step + step / 2, k: 0 });
        }
      }
      draw();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const base = step * 0.36;
      const R = step * 11;
      let busy = false;
      for (const d of dots) {
        let target = 0;
        if (m.on) {
          const dx = d.x - m.x;
          const dy = d.y - m.y;
          const dd = dx * dx + dy * dy;
          if (dd < R * R) target = 1 - Math.sqrt(dd) / R;
        }
        d.k += (target - d.k) * 0.16;
        if (Math.abs(target - d.k) > 0.005) busy = true;
        const s = base * (1 + d.k * 0.55);
        if (d.k > 0.04) {
          ctx.fillStyle = `rgba(212,203,255,${0.55 + d.k * 0.45})`;
        } else {
          ctx.fillStyle = "rgba(255,255,255,0.86)";
        }
        ctx.fillRect(d.x - s, d.y - s, s * 2, s * 2);
      }
      return busy;
    };

    const tick = () => {
      const busy = draw();
      if (!busy && !m.on) stop();
    };
    const start = () => {
      if (running || reduce || !visible) return;
      running = true;
      gsap.ticker.add(tick);
    };
    const stop = () => {
      if (!running) return;
      running = false;
      gsap.ticker.remove(tick);
    };

    const move = (e) => {
      const r = el.getBoundingClientRect();
      m.x = e.clientX - r.left;
      m.y = e.clientY - r.top;
      m.on = true;
      start();
    };
    const leave = () => {
      m.on = false;
      start();
    };

    const ro = new ResizeObserver(build);
    ro.observe(box);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (!visible) stop();
    });
    io.observe(box);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    document.fonts?.ready?.then(build);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [text]);

  return (
    <div ref={wrap} className={className} aria-hidden>
      <canvas ref={cv} className="block" />
    </div>
  );
}
