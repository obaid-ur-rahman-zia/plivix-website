import Hero from "@/components/site/Hero";
import Stats from "@/components/site/Stats";
import Marquee from "@/components/site/Marquee";
import Services from "@/components/site/Services";
import Process from "@/components/site/Process";
import ErpShowcase from "@/components/site/ErpShowcase";
import Pricing from "@/components/site/Pricing";
import Faq from "@/components/site/Faq";
import BigCta from "@/components/site/BigCta";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Stats />
      <Marquee />
      <Services />
      <Process />
      <ErpShowcase />
      <Pricing />
      <Faq />
      <BigCta />
    </main>
  );
}
