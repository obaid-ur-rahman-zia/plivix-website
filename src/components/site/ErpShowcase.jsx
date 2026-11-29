"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heading, Reveal } from "./ui";

const INDUSTRIES = ["Real Estate", "Hospital", "Manufacturing", "CRM", "School", "Monitoring"];
const MODULES = ["Overview", "Sales", "Inventory", "Accounts", "HR & Payroll", "Reports"];

function Dashboard() {
  const bars = [40, 55, 48, 66, 60, 78, 72, 92];
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-2 shadow-[0_60px_120px_-40px_rgba(106,90,205,0.45)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 text-[13px] text-mut">Plivix ERP</span>
      </div>
      <div className="flex">
        <ul className="hidden w-48 shrink-0 flex-col gap-1 border-r border-white/10 p-4 text-[13px] text-mut md:flex">
          {MODULES.map((m, i) => (
            <li key={m} className={`rounded-lg px-3 py-2 ${i === 0 ? "bg-blue-bright/15 text-fg" : ""}`}>{m}</li>
          ))}
        </ul>
        <div className="min-w-0 flex-1 p-4 md:p-6">
          <div className="grid grid-cols-3 gap-3">
            {[["Revenue", "$48.2k"], ["Orders", "1,284"], ["Low stock", "12 items"]].map(([k, v], i) => (
              <div key={k} className="rounded-xl bg-ink-3 p-3 md:p-4">
                <p className="text-[11px] text-mut md:text-[12px]">{k}</p>
                <p className={`mt-1 text-[18px] font-medium md:text-[24px] ${i === 2 ? "text-flare" : "text-fg"}`}>{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-xl bg-ink-3 p-4">
            <p className="text-[12px] text-mut">Monthly sales</p>
            <div className="mt-3 flex h-28 items-end gap-2 md:h-40">
              {bars.map((b, i) => (
                <span key={i} className={`flex-1 rounded-sm ${i === bars.length - 1 ? "bg-blue" : "bg-blue-bright/35"}`} style={{ height: `${b}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ErpShowcase() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [120, 0]);

  return (
    <section id="erp" className="scroll-mt-24 bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <Heading label="plivix erp" align="center">
          Your whole business, in one place.
        </Heading>
        <Reveal as="p" delay={0.1} className="mx-auto mt-6 max-w-xl text-center text-[17px] leading-relaxed text-mut">
          Stop juggling spreadsheets, paper registers and WhatsApp groups. Plivix ERP comes with ready modules for your industry.
        </Reveal>

        <div ref={ref} className="mt-16 [perspective:1600px]">
          <motion.div style={{ rotateX, scale, y }} className="mx-auto max-w-[1100px] origin-bottom">
            <Dashboard />
          </motion.div>
        </div>

        <ul className="mx-auto mt-14 flex max-w-3xl flex-wrap justify-center gap-3">
          {INDUSTRIES.map((n, i) => (
            <Reveal as="li" key={n} delay={i * 0.05} className="rounded-full border border-white/12 px-5 py-2.5 text-[15px] text-fg">
              {n}
            </Reveal>
          ))}
          <Reveal as="li" delay={0.3} className="rounded-full px-5 py-2.5 text-[15px] text-mut">and more</Reveal>
        </ul>
        <div className="mt-10 text-center">
          <Link href="/contact" className="inline-block rounded-full border border-blue-bright/60 bg-blue px-7 py-4 text-[16px] font-medium text-white transition-transform hover:-translate-y-0.5">
            Book an ERP demo
          </Link>
        </div>
      </div>
    </section>
  );
}
