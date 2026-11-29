import Services from "@/components/site/Services";
import Process from "@/components/site/Process";
import Pricing from "@/components/site/Pricing";
import BigCta from "@/components/site/BigCta";

export const metadata = {
  title: "Services | Plivix Technologies",
  description: "Custom software, AI systems and Plivix ERP, built by one senior team for one fixed price.",
};

export default function ServicesPage() {
  return (
    <main className="pt-16">
      <Services />
      <Process />
      <Pricing />
      <BigCta />
    </main>
  );
}
