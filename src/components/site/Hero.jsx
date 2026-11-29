"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

// Threads background from React Bits (https://reactbits.dev, MIT + Commons Clause)
const Threads = dynamic(() => import("@/components/bits/Threads"), { ssr: false });
const CodeP = dynamic(() => import("./CodeP"), { ssr: false });

const rise = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[680px] overflow-hidden bg-ink">
      {/* Threads: start at the top left and sweep down beneath the logo */}
      <div aria-hidden="true" className="absolute left-[-31%] top-[-4%] h-[133%] w-[125%]">
        <Threads
          color={[0.42, 0.35, 0.8]}
          amplitude={0.7}
          distance={0.08}
          angle={-42}
          lineCount={70}
          speed={1}
          opacity={0.6}
          enableMouseInteraction
        />
      </div>

      <CodeP className="absolute right-[-12%] top-[9%] h-[52%] w-[70%] opacity-60 sm:right-[4%] md:right-[8%] md:top-[7%] md:h-[84%] md:w-[34%] md:opacity-100" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1360px] flex-col justify-end px-5 pb-16 md:px-10 md:pb-24">
        <motion.h1
          {...rise(0.35)}
          className="max-w-[640px] text-[44px] font-medium leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl md:text-[76px]"
        >
          We build the software your company runs on.
        </motion.h1>
        <motion.p {...rise(0.5)} className="mt-6 max-w-[480px] text-lg leading-relaxed text-mut md:text-[19px]">
          ERP systems, AI automation, and web and mobile apps, designed and engineered by one senior team.
        </motion.p>
        <motion.div {...rise(0.65)} className="mt-9 flex flex-wrap gap-3">
          <Link href="/contact" className="rounded-full border border-blue-bright/60 bg-blue px-7 py-4 text-[16px] font-medium text-white transition-transform hover:-translate-y-0.5">
            Start a project
          </Link>
          <Link href="/#services" className="rounded-full border border-white/15 px-7 py-4 text-[16px] text-fg transition-colors hover:border-white/40">
            What we build
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
