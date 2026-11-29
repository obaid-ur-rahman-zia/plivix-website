"use client";

import { useEffect, useRef } from "react";

// The Plivix "P" mark, drawn from characters of code.
// Characters keep changing (like code being written) and move out of the cursor's way.
const LEFT = [[0, 97], [129, 175], [129, 439], [0, 365]];
const RIGHT = [[83, 0], [232, 86], [232, 323], [144, 272], [144, 232], [232, 190], [83, 107]];
const TOKENS = "{ } ; ( ) => < /> = [ ] 0 1 fn if && || . : # $ % * + - _ ? !".split(" ");

const inside = (x, y, poly) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const inP = (x, y) => inside(x, y, LEFT) || inside(x, y, RIGHT);

const DEFAULT_COLORS = ["#F1EEFF", "#D4CBFF", "#8F82E0", "#4E4484"];

export default function CodeP({ className = "", colors = DEFAULT_COLORS, flare = "#FF8A3D" }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const cv = canvasRef.current;
    const ctx = cv.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const family =
      getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains").trim() || "ui-monospace";
    let glyphs = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let mx = -1e4;
    let my = -1e4;

    const build = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const scale = Math.min(h / 440, w / 232) * 0.96;
      const ox = (w - 232 * scale) / 2;
      const oy = (h - 440 * scale) / 2;
      const step = 4.4;
      let seed = 99;
      const rnd = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      };
      glyphs = [];
      for (let gy = 0; gy < 440; gy += step * 1.05) {
        for (let gx = 0; gx < 232; gx += step) {
          const x = gx + (rnd() - 0.5) * 1.5;
          const y = gy + (rnd() - 0.5) * 1.5;
          if (!inP(x, y)) continue;
          const edge = !inP(x + 4, y) || !inP(x - 4, y) || !inP(x, y + 4) || !inP(x, y - 4);
          const b = rnd();
          const c = edge ? colors[0] : b < 0.012 ? flare : b < 0.5 ? colors[1] : b < 0.85 ? colors[2] : colors[3];
          const bx = ox + x * scale;
          const by = oy + y * scale;
          glyphs.push({
            bx, by, x: bx, y: by, c,
            s: (edge ? 11 : 7.5 + rnd() * 4) * (scale / 1.8),
            o: 0.55 + rnd() * 0.45,
            t: TOKENS[Math.floor(rnd() * TOKENS.length)],
          });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (!reduce) {
        for (let k = 0; k < 25; k++) {
          const g = glyphs[Math.floor(Math.random() * glyphs.length)];
          if (g) g.t = TOKENS[Math.floor(Math.random() * TOKENS.length)];
        }
      }
      const R = Math.max(80, w * 0.24);
      for (const g of glyphs) {
        let tx = g.bx;
        let ty = g.by;
        const dx = g.bx - mx;
        const dy = g.by - my;
        const d = Math.hypot(dx, dy);
        if (d < R) {
          const f = (1 - d / R) * R * 0.42;
          tx += (dx / (d || 1)) * f;
          ty += (dy / (d || 1)) * f;
        }
        g.x += (tx - g.x) * 0.15;
        g.y += (ty - g.y) * 0.15;
        ctx.globalAlpha = g.o;
        ctx.fillStyle = g.c;
        ctx.font = `${g.s.toFixed(1)}px ${family}, monospace`;
        ctx.fillText(g.t, g.x, g.y);
      }
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const r = cv.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const onLeave = () => {
      mx = -1e4;
      my = -1e4;
    };

    build();
    draw();
    const ro = new ResizeObserver(build);
    ro.observe(wrap);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [colors, flare]);

  return (
    <div ref={wrapRef} className={className}>
      <canvas ref={canvasRef} role="img" aria-label="The Plivix P mark built from characters of code" className="block h-full w-full" />
    </div>
  );
}
