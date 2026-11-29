import Link from "next/link";
import { Heading, Reveal } from "./ui";

function CodeVisual() {
  return (
    <pre aria-hidden="true" className="font-code overflow-hidden rounded-xl border border-white/10 bg-ink p-4 text-[12px] leading-6 text-mut md:text-[13px]">
      <span className="text-blue-soft">export default</span> <span className="text-fg">function</span> App() {"{"}
      {"\n"}  <span className="text-blue-soft">const</span> orders = useOrders();
      {"\n"}  <span className="text-blue-soft">return</span> &lt;<span className="text-flare">Dashboard</span> data={"{"}orders{"}"} /&gt;;
      {"\n"}{"}"}
    </pre>
  );
}

function FlowVisual() {
  const steps = ["New invoice arrives", "AI reads and checks it", "Entered in your books"];
  return (
    <ol aria-hidden="true" className="flex flex-col gap-2">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink px-4 py-3 text-[14px] text-fg/90">
          <span className={`h-2 w-2 rounded-full ${i === 1 ? "bg-flare" : "bg-blue-bright"}`} />
          {s}
        </li>
      ))}
    </ol>
  );
}

function BarsVisual() {
  const bars = [38, 56, 47, 70, 62, 88, 80];
  return (
    <div aria-hidden="true" className="flex h-28 items-end gap-2 rounded-xl border border-white/10 bg-ink p-4">
      {bars.map((b, i) => (
        <span key={i} className={`flex-1 rounded-sm ${i === 5 ? "bg-blue-bright" : "bg-white/15"}`} style={{ height: `${b}%` }} />
      ))}
    </div>
  );
}

const CARDS = [
  {
    title: "Custom software",
    text: "Websites, web apps and iOS and Android apps, built to last.",
    visual: <CodeVisual />,
  },
  {
    title: "AI systems",
    text: "Automation that takes the repetitive work off your team, plus machine learning and data science.",
    visual: <FlowVisual />,
  },
  {
    title: "Plivix ERP",
    tag: "Our product",
    text: "One system for sales, stock, staff and accounts, ready for your industry.",
    visual: <BarsVisual />,
    href: "/#erp",
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <Heading label="what we build">Three ways we make your business run better.</Heading>
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className="group flex flex-col justify-between gap-10 rounded-2xl border border-white/10 bg-ink-2 p-6 transition-colors hover:border-blue-bright/60 md:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-[26px] font-medium tracking-[-0.02em] text-fg">{c.title}</h3>
                  {c.tag && <span className="rounded-full bg-flare px-2.5 py-0.5 text-[12px] font-medium text-ink">{c.tag}</span>}
                </div>
                <p className="mt-3 text-[16px] leading-relaxed text-mut">{c.text}</p>
              </div>
              {c.visual}
              {c.href && (
                <Link href={c.href} className="text-[15px] font-medium text-blue-soft hover:text-fg">
                  See Plivix ERP →
                </Link>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
