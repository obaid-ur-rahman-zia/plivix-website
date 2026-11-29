"use client";

import { motion } from "framer-motion";

export function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

// Section heading: a small handwritten label over a plain, tight headline.
export function Heading({ label, children, className = "", align = "left" }) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-[760px] ${className}`}>
      {label && (
        <Reveal as="p" className="font-script text-[34px] leading-none text-blue-soft md:text-[40px]">
          {label}
        </Reveal>
      )}
      <Reveal as="h2" delay={0.05} className="mt-2 text-[38px] font-medium leading-[1.04] tracking-[-0.03em] text-fg md:text-[60px]">
        {children}
      </Reveal>
    </div>
  );
}
