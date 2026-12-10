"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * Moving threads: a bundle of thin wavy lines drifting slowly behind the
 * hero. Each line is a sum of two sine waves whose phase moves with time;
 * near the pointer the lines bend away a little.
 *
 * Plain 2D canvas, device pixel ratio capped, runs only while visible and
 * stops entirely for prefers-reduced-motion (one static frame).
 */

const LINES = 26;
const POINTS = 64; // joined with quadratic curves, so few points still look smooth

export default function Threads({ className = "", style, ...rest }) {
  const wrap = useRef(null);
  const cv = useRef(null);

  useEffect(() => {
    const box = wrap.current;
    const el = cv.current;
    if (!box || !el) return;
    const ctx = el.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let t = 0;
    let running = false;
    let dark = false;
    const m = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, on: 0, ton: 0 };

    const theme = () => {
      dark = document.documentElement.getAttribute("data-theme") === "dark";
    };

    const size = () => {
      const r = box.getBoundingClientRect();
      w = r.width;
      h = r.height;
      dpr = 1; // thin soft lines: full resolution is not worth the cost
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      draw();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      m.x += (m.tx - m.x) * 0.06;
      m.y += (m.ty - m.y) * 0.06;
      m.on += (m.ton - m.on) * 0.05;
      const mx = m.x * w;
      const my = m.y * h;
      // one bundle of threads across the full width, centred on the headline
      const base = h * 0.3;
      const amp = h * 0.07;
      const width = h * 0.2; // how far the bundle fans out in the middle
      ctx.lineWidth = 1;
      for (let i = 0; i < LINES; i++) {
        const k = i / (LINES - 1) - 0.5; // -0.5..0.5 across the bundle
        const a = (dark ? 0.32 : 0.3) * (1 - Math.abs(k) * 1.1);
        ctx.strokeStyle = dark ? `rgba(212,203,255,${a})` : `rgba(91,75,181,${a})`;
        ctx.beginPath();
        let px = 0;
        let py = 0;
        for (let p = 0; p <= POINTS; p++) {
          const u = p / POINTS;
          const x = u * w;
          // pinched at both ends, fanned out in the middle
          const fan = Math.sin(u * Math.PI);
          const wave = Math.sin(u * 4.2 + t * 0.5) * amp + Math.sin(u * 7.3 - t * 0.35) * amp * 0.35;
          const twist = Math.sin(u * 6 + t * 0.7 + k * 3) * width * 0.18;
          let y = base + wave + k * width * fan * (0.75 + 0.25 * Math.sin(t * 0.4 + u * 3)) + twist * fan;
          // threads part softly around the pointer. Gaussian falloff and a
          // smooth sign (dy / (|dy| + s)) keep every line continuous: the old
          // hard radius + Math.sign made kinks and vertical "steps".
          if (m.on > 0.01) {
            const dx = x - mx;
            const dy = y - my;
            const sx = w * 0.09;
            const sy = h * 0.16;
            const fall = Math.exp(-(dx * dx) / (2 * sx * sx) - (dy * dy) / (2 * sy * sy));
            y += (dy / (Math.abs(dy) + 24)) * fall * m.on * 26;
          }
          // curve through the midpoints: smooth, with no corners between points
          if (p === 0) ctx.moveTo(x, y);
          else ctx.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2);
          px = x;
          py = y;
        }
        ctx.lineTo(px, py);
        ctx.stroke();
      }
    };

    // slow motion: drawing every other frame (~30 fps) looks the same
    let odd = false;
    const tick = (_time, dt) => {
      t += dt / 1000;
      odd = !odd;
      if (odd) draw();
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

    const move = (e) => {
      const r = el.getBoundingClientRect();
      m.tx = (e.clientX - r.left) / r.width;
      m.ty = (e.clientY - r.top) / r.height;
      m.ton = m.tx >= 0 && m.tx <= 1 && m.ty >= 0 && m.ty <= 1 ? 1 : 0;
    };

    theme();
    const mo = new MutationObserver(() => {
      theme();
      if (!running) draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const ro = new ResizeObserver(size);
    ro.observe(box);
    const io = new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stop()));
    io.observe(box);
    if (!reduce) window.addEventListener("pointermove", move, { passive: true });

    return () => {
      stop();
      mo.disconnect();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden className={className} style={style} {...rest}>
      <canvas ref={cv} className="block" />
    </div>
  );
}
