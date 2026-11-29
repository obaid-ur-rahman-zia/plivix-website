import Link from "next/link";
import { Heading, Reveal } from "./ui";

const PLANS = [
  { name: "Company website", from: "$1,500", note: "Fast, modern site your team can update." },
  { name: "Web or mobile app", from: "$6,000", note: "Customer apps, portals and internal tools." },
  { name: "Plivix ERP", from: "$12,000", note: "Set up for your industry, with your data moved in.", featured: true },
  { name: "AI systems & enterprise", from: "Quote", note: "Automation, ML and larger builds, priced per project." },
];

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <Heading label="pricing">Clear starting prices.</Heading>
        <div className="mt-16 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 0.06}
              className={`flex flex-col gap-6 border-b border-r border-white/10 p-6 md:p-8 ${p.featured ? "bg-blue-bright/[0.08]" : ""}`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[18px] font-medium text-fg">{p.name}</h3>
                {p.featured && <span className="rounded-full bg-flare px-2.5 py-0.5 text-[12px] font-medium text-ink">Our product</span>}
              </div>
              <div>
                {p.from !== "Quote" && <p className="text-[13px] text-mut">from</p>}
                <p className="text-[48px] font-light leading-none tracking-[-0.04em] text-fg">{p.from}</p>
              </div>
              <p className="text-[15px] leading-relaxed text-mut">{p.note}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-4 text-[15px] text-mut sm:flex-row sm:items-center sm:justify-between">
          <p>USD, excluding hosting and licences. Monthly support from $150. One fixed price before we start.</p>
          <Link href="/contact" className="font-medium text-blue-soft hover:text-fg">Get your exact price →</Link>
        </div>
      </div>
    </section>
  );
}
