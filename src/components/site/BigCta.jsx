"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

export default function BigCta() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["15%", "-40%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink pb-24 pt-10 md:pb-32">
      <motion.p
        aria-hidden="true"
        style={{ x }}
        className="whitespace-nowrap text-[26vw] font-medium leading-[0.85] tracking-[-0.07em] text-fg"
      >
        Let&apos;s talk <span className="text-blue-bright">·</span> Let&apos;s talk
      </motion.p>
      <div className="mx-auto mt-10 flex max-w-[1360px] flex-col items-start gap-8 px-5 md:flex-row md:items-end md:justify-between md:px-10">
        <p className="font-script text-[44px] leading-none text-blue-soft md:text-[60px]">about your project</p>
        <div className="max-w-md">
          <p className="text-[18px] leading-relaxed text-mut">
            Tell us how your business runs today. We reply within one business day with a plan and one fixed price.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full border border-blue-bright/60 bg-blue px-7 py-4 text-[16px] font-medium text-white transition-transform hover:-translate-y-0.5">
              Start a project
            </Link>
            <a href="https://wa.me/923706014905" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-7 py-4 text-[16px] text-fg hover:border-white/40">
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
