"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Oversized words that slide sideways as you scroll.
export default function Marquee() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["10%", "-55%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-50%", "5%"]);

  return (
    <section ref={ref} aria-label="Custom software, AI systems and Plivix ERP" className="overflow-hidden bg-ink py-10 md:py-16">
      <motion.p
        aria-hidden="true"
        style={{ x: x1 }}
        className="whitespace-nowrap text-[18vw] font-medium leading-[0.9] tracking-[-0.06em] text-fg md:text-[13vw]"
      >
        Custom software <span className="text-blue-bright">·</span> AI systems <span className="text-blue-bright">·</span>
      </motion.p>
      <motion.p
        aria-hidden="true"
        style={{ x: x2, WebkitTextStroke: "1px rgba(212,203,255,0.55)" }}
        className="whitespace-nowrap text-[18vw] font-light leading-[0.9] tracking-[-0.06em] text-transparent md:text-[13vw]"
      >
        and our own <span className="text-blue-bright" style={{ WebkitTextStroke: "0" }}>Plivix ERP</span>{" "}
        <span className="text-flare" style={{ WebkitTextStroke: "0" }}>·</span>
      </motion.p>
    </section>
  );
}
