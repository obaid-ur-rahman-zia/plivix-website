"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";

const STEPS = [
  { title: "Free consultation", text: "You tell us how your business runs today and where it hurts." },
  { title: "Fixed-price proposal", text: "A clear scope, timeline and one price, agreed before we start." },
  { title: "Build with regular demos", text: "You see working software every step of the way and steer as we go." },
  { title: "Launch and support", text: "We launch with you and stay on for monthly support." },
];

// Pinned section: the step changes as you scroll through it.
export default function Process() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(STEPS.length - 1, Math.floor(v * STEPS.length)));
  });

  return (
    <section id="process" ref={ref} className="relative scroll-mt-24 bg-ink" style={{ height: `${STEPS.length * 80 + 40}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1360px] gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-10">
          <div>
            <p className="font-script text-[34px] leading-none text-blue-soft md:text-[40px]">how we work</p>
            <h2 className="mt-2 text-[38px] font-medium leading-[1.04] tracking-[-0.03em] text-fg md:text-[60px]">
              One senior team. One fixed price.
            </h2>
            <ol className="mt-10 flex flex-col">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex items-center gap-5 border-t border-white/10 py-4">
                  <span className={`font-code text-[13px] transition-colors ${i === active ? "text-flare" : "text-mut"}`}>
                    0{i + 1}
                  </span>
                  <span className={`text-[18px] transition-colors md:text-[20px] ${i === active ? "text-fg" : "text-mut/60"}`}>
                    {s.title}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative flex min-h-[260px] items-center md:min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <span className="block text-[140px] font-light leading-none tracking-[-0.06em] text-blue-bright md:text-[240px]">
                  0{active + 1}
                </span>
                <p className="mt-4 max-w-md text-[22px] leading-snug text-fg md:text-[28px]">{STEPS[active].text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div aria-hidden="true" className="absolute bottom-0 left-0 h-px w-full bg-white/10">
          <motion.div className="h-px origin-left bg-blue-bright" style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </section>
  );
}
