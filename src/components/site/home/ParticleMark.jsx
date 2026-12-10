"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * The Plivix "P" mark drawn as dots on a 2D canvas.
 *
 * The logo PNG is sampled on a grid; every opaque cell becomes a dot with a
 * home position. When the mark first comes into view the dots burst out of
 * `originRef` (where the journey line ends) and spring into the shape. After
 * that they breathe, scatter away from the pointer and re-form.
 *
 * Plain canvas (no WebGL), transparent, and the loop only runs while the
 * mark is on screen.
 */

const SRC = "/images/logo/logo-light-theme.png";

export default function ParticleMark({ className = "", originRef }) {
  const wrap = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const box = wrap.current;
    if (!el || !box) return;
    const ctx = el.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dots = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let color = "#2c2167";
    let visible = false;
    let started = false;
    let running = false;
    let t = 0;
    const mouse = { x: -1e4, y: -1e4, on: false };
    const img = new Image();

    const readColor = () => {
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      color = dark ? "#d4cbff" : "#2c2167";
    };

    const origin = () => {
      const o = originRef?.current;
      const r = el.getBoundingClientRect();
      if (!o) return [w / 2, -40];
      const a = o.getBoundingClientRect();
      return [a.left + a.width / 2 - r.left, a.top + a.height / 2 - r.top];
    };

    const build = () => {
      if (!img.complete || !img.naturalWidth) return;
      const r = box.getBoundingClientRect();
      w = r.width;
      h = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;

      const ar = img.naturalWidth / img.naturalHeight;
      let mh = h * 0.94;
      let mw = mh * ar;
      if (mw > w * 0.94) {
        mw = w * 0.94;
        mh = mw / ar;
      }
      const ox = (w - mw) / 2;
      const oy = (h - mh) / 2;
      const step = w < 360 ? 5 : 6;
      const cols = Math.max(1, Math.floor(mw / step));
      const rows = Math.max(1, Math.floor(mh / step));
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const o = off.getContext("2d");
      o.drawImage(img, 0, 0, cols, rows);
      const data = o.getImageData(0, 0, cols, rows).data;

      const prev = dots;
      dots = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (data[(y * cols + x) * 4 + 3] < 128) continue;
          const hx = ox + x * step + (Math.random() - 0.5) * 1.2;
          const hy = oy + y * step + (Math.random() - 0.5) * 1.2;
          const old = prev[dots.length];
          dots.push({
            hx,
            hy,
            x: old ? old.x : hx,
            y: old ? old.y : hy,
            vx: 0,
            vy: 0,
            r: 0.9 + Math.random() * 1.2,
            p: Math.random() * Math.PI * 2,
          });
        }
      }
      if (!started) draw(); // static frame until it bursts in
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      ctx.globalAlpha = started ? 0.85 : 0;
      for (const d of dots) ctx.fillRect(d.x - d.r, d.y - d.r, d.r * 2, d.r * 2);
    };

    let calm = 0;
    const tick = (_time, dt) => {
      t += dt / 1000;
      const k = Math.min(dt / 16.7, 3);
      let moving = false;
      const R = Math.max(80, w * 0.18);
      const R2 = R * R;
      for (const d of dots) {
        const tx = d.hx;
        const ty = d.hy;
        let ax = (tx - d.x) * 0.05;
        let ay = (ty - d.y) * 0.05;
        if (mouse.on) {
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const dd = dx * dx + dy * dy;
          if (dd < R2 && dd > 0.01) {
            const dist = Math.sqrt(dd);
            const f = (1 - dist / R) * 3.4;
            ax += (dx / dist) * f;
            ay += (dy / dist) * f;
          }
        }
        d.vx = (d.vx + ax * k) * Math.pow(0.86, k);
        d.vy = (d.vy + ay * k) * Math.pow(0.86, k);
        d.x += d.vx * k;
        d.y += d.vy * k;
        if (Math.abs(d.vx) + Math.abs(d.vy) > 0.05) moving = true;
      }
      draw();
      // nothing moving and no pointer nearby: stop until something changes
      calm = moving || mouse.on ? 0 : calm + 1;
      if (calm > 30) stop();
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

    const burst = () => {
      if (started) return;
      started = true;
      if (reduce) return draw();
      const [sx, sy] = origin();
      for (const d of dots) {
        const a = Math.random() * Math.PI * 2;
        const s = Math.random() * 40;
        d.x = sx + Math.cos(a) * s;
        d.y = sy + Math.sin(a) * s;
        d.vx = Math.cos(a) * (4 + Math.random() * 10);
        d.vy = Math.sin(a) * (4 + Math.random() * 10);
      }
      start();
    };

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = mouse.x > -120 && mouse.y > -120 && mouse.x < r.width + 120 && mouse.y < r.height + 120;
      if (mouse.on && visible && started) start();
    };

    readColor();
    const mo = new MutationObserver(() => {
      readColor();
      if (!running) draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const ro = new ResizeObserver(build);
    ro.observe(box);
    const io = new IntersectionObserver(
      ([en]) => {
        visible = en.isIntersecting;
        if (visible) {
          if (!started) burst();
          else start();
        } else stop();
      },
      { threshold: 0.35 }
    );

    img.onload = () => {
      build();
      io.observe(box);
    };
    img.src = SRC;
    if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      stop();
      mo.disconnect();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [originRef]);

  return (
    <div ref={wrap} aria-hidden className={className}>
      <canvas ref={canvas} className="block" />
    </div>
  );
}
