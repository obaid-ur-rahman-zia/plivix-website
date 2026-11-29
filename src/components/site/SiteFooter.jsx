import Link from "next/link";
import Image from "next/image";

const COLS = [
  {
    title: "Services",
    links: [
      { label: "Custom software", href: "/#services" },
      { label: "AI systems", href: "/#services" },
      { label: "Plivix ERP", href: "/#erp" },
      { label: "Pricing", href: "/#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Process", href: "/#process" },
      { label: "Internships", href: "/internships" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/plivix" },
      { label: "Instagram", href: "https://www.instagram.com/plivix_tech/" },
      { label: "X", href: "https://x.com/plivix_tech" },
      { label: "Upwork", href: "https://www.upwork.com/agencies/1999368918152387209/" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-ink">
      <div className="mx-auto max-w-[1360px] px-5 pb-10 pt-16 md:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <Image src="/images/logo/plivix-dark-theme.png" alt="Plivix" width={1032} height={439} className="h-8 w-auto" />
            <p className="mt-5 text-[15px] leading-relaxed text-mut">
              Software that runs your business. Registered in Bangladesh, working from Bangladesh and Pakistan with clients worldwide.
            </p>
            <div className="mt-6 flex flex-col gap-1 text-[15px]">
              <a href="mailto:contact@plivix-tech.com" className="text-fg hover:text-blue-soft">contact@plivix-tech.com</a>
              <a href="tel:+923706014905" className="text-mut hover:text-fg">+92 370 6014905</a>
              <a href="tel:+8801641682637" className="text-mut hover:text-fg">+880 1641 682637</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="text-[13px] uppercase tracking-[0.14em] text-mut">{c.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5 text-[15px]">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.href.startsWith("http") ? (
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-fg/85 hover:text-fg">{l.label}</a>
                      ) : (
                        <Link href={l.href} className="text-fg/85 hover:text-fg">{l.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/5 pt-6 text-[13px] text-mut sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Plivix Technologies. All rights reserved.</p>
          <p>Bangladesh · Pakistan · Worldwide</p>
        </div>
      </div>
    </footer>
  );
}
