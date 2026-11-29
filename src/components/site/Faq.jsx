"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heading } from "./ui";

const QA = [
  { q: "How much will my project cost?", a: "Websites start from $1,500, web and mobile apps from $6,000 and Plivix ERP from $12,000. After a free consultation we send one fixed price, agreed before any work starts." },
  { q: "Do you work with clients outside Bangladesh and Pakistan?", a: "Yes. We have clients in 11 countries and work comfortably across time zones." },
  { q: "Can Plivix ERP be set up for my industry?", a: "Yes. It has ready modules for real estate, hospitals, manufacturing, CRM, schools and monitoring, and we set it up around how your business already works." },
  { q: "What happens after launch?", a: "We stay on for monthly support, from $150 a month, covering fixes, updates and small improvements." },
  { q: "How do we get started?", a: "Tell us about your project through the contact form. We reply within one business day to book a free consultation." },
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-ink py-28 md:py-40">
      <div className="mx-auto grid max-w-[1360px] gap-12 px-5 md:grid-cols-[1fr_1.4fr] md:px-10">
        <Heading label="questions">Answers, before you ask.</Heading>
        <ul className="border-t border-white/10">
          {QA.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-white/10">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left text-[18px] text-fg md:text-[20px]"
                >
                  {item.q}
                  <span aria-hidden="true" className={`text-2xl text-blue-soft transition-transform ${isOpen ? "rotate-45" : ""}`}>+</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-6 text-[16px] leading-relaxed text-mut">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
