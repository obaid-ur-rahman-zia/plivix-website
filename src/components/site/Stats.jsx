"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Heading } from "./ui";

const STATS = [
  { value: 42, suffix: "+", label: "production systems shipped" },
  { value: 11, suffix: "", label: "countries of clients" },
  { value: 18, suffix: "", label: "AI workflows in production" },
  { value: 97, suffix: "", label: "average Lighthouse score" },
];

function Count({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - start) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {n}
      {suffix && <span className="text-flare">{suffix}</span>}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <Heading label="in numbers">Shipped, not promised.</Heading>
        <div className="relative mt-16 grid grid-cols-2 border-l border-t border-white/10 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="relative border-b border-r border-white/10 px-5 py-10 md:px-8 md:py-14">
              <span aria-hidden="true" className="absolute -left-[5px] -top-[5px] text-[10px] leading-none text-blue-soft">+</span>
              <div className="text-[56px] font-light leading-none tracking-[-0.04em] text-fg md:text-[88px]">
                <Count to={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-4 text-[14px] text-mut md:text-[15px]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
