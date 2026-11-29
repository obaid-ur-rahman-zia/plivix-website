import Image from "next/image";
import { Heading, Reveal } from "./ui";
import BigCta from "./BigCta";

// Add a photo path to a member once the team photos are in /public/images/team.
const TEAM = [
  { name: "Obaid Ur Rahman Zia", role: "Founder & CEO", photo: "/images/team/obaid.png" },
  { name: "Mahin Ul Huque Mridha", role: "CFO & Co-founder" },
  { name: "Rafi Qur Rahman", role: "Marketing Manager & Media Lead" },
  { name: "Hassan Shakeel", role: "Content Director" },
  { name: "Farhan Labib", role: "Cinematographer & Assistant Content Director" },
  { name: "Muhammad Kashif", role: "Junior Developer" },
  { name: "Muhammad Muneeb", role: "Development Intern", photo: "/images/team/muneeb.jpeg" },
  { name: "Saad Khalid", role: "Video Editing Intern" },
];

const initials = (n) => n.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("");

export default function AboutContent() {
  return (
    <main className="bg-ink">
      <section className="mx-auto max-w-[1360px] px-5 pb-24 pt-36 md:px-10 md:pt-48">
        <p className="font-script text-[40px] leading-none text-blue-soft">about us</p>
        <h1 className="mt-2 max-w-[1000px] text-[44px] font-medium leading-[1.02] tracking-[-0.035em] text-fg md:text-[84px]">
          A small senior team building software that runs businesses.
        </h1>
        <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-3">
          <Reveal>
            <p className="text-[13px] uppercase tracking-[0.14em] text-mut">Since</p>
            <p className="mt-2 text-[40px] font-light tracking-[-0.03em] text-fg">2022</p>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="text-[13px] uppercase tracking-[0.14em] text-mut">Where</p>
            <p className="mt-2 text-[20px] leading-snug text-fg">Registered in Bangladesh, working from Bangladesh and Pakistan, with clients in 11 countries.</p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-[13px] uppercase tracking-[0.14em] text-mut">The name</p>
            <p className="mt-2 text-[20px] leading-snug text-fg">
              <span className="text-blue-soft">PLI</span>: Progress, Logic &amp; Innovation. <span className="text-blue-soft">VIX</span>: Vision, Intelligence &amp; X.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-5 py-24 md:px-10 md:py-32">
        <Heading label="the team">The people behind Plivix.</Heading>
        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal as="li" key={m.name} delay={(i % 4) * 0.06}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-2">
                {m.photo ? (
                  <Image src={m.photo} alt={m.name} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover object-top grayscale transition duration-500 hover:grayscale-0" />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center text-[44px] font-light tracking-[-0.04em] text-blue-soft/60">
                    {initials(m.name)}
                  </span>
                )}
              </div>
              <p className="mt-4 text-[17px] font-medium text-fg">{m.name}</p>
              <p className="mt-1 text-[14px] text-mut">{m.role}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <BigCta />
    </main>
  );
}
