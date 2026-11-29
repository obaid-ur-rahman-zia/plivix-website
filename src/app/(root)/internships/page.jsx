import Link from "next/link";

export const metadata = {
  title: "Internships | Plivix Technologies",
  description: "Internships in development, design and media at Plivix Technologies.",
};

const TRACKS = [
  { name: "Development", text: "Web, mobile and AI projects alongside senior engineers." },
  { name: "Design", text: "Interfaces, brand work and product design." },
  { name: "Media", text: "Video, content and social for Plivix and our clients." },
];

export default function InternshipsPage() {
  return (
    <main className="bg-ink pb-28 pt-36 md:pt-48">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <p className="font-script text-[40px] leading-none text-blue-soft">internships</p>
        <h1 className="mt-2 max-w-[900px] text-[44px] font-medium leading-[1.02] tracking-[-0.035em] text-fg md:text-[80px]">
          Learn by shipping real software.
        </h1>
        <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-mut">
          We take on a few interns at a time and put them on real client work. Tell us which track you want and send a link to something you have made.
        </p>
        <ul className="mt-14 grid border-l border-t border-white/10 md:grid-cols-3">
          {TRACKS.map((t) => (
            <li key={t.name} className="border-b border-r border-white/10 p-6 md:p-8">
              <h2 className="text-[24px] font-medium text-fg">{t.name}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-mut">{t.text}</p>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="mt-10 inline-block rounded-full border border-blue-bright/60 bg-blue px-7 py-4 text-[16px] font-medium text-white transition-transform hover:-translate-y-0.5">
          Apply through the contact form
        </Link>
      </div>
    </main>
  );
}
