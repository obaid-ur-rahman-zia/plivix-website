import Hero from "@/components/site/hero/Hero";
import ShowcaseScroll from "@/components/site/home/ShowcaseScroll";
import SelectedWork from "@/components/site/work/SelectedWork";
import ServicesList from "@/components/site/home/ServicesList";
import ProcessLine from "@/components/site/home/ProcessLine";
import BrandMark from "@/components/site/home/BrandMark";
import Voices from "@/components/site/home/Voices";
import ScrollWords from "@/components/site/home/ScrollWords";
import CareBento from "@/components/site/home/CareBento";
import FaqStack from "@/components/site/home/FaqStack";
import FinalCta from "@/components/site/home/FinalCta";
import ContactForm from "@/components/site/home/ContactForm";
import { getAllProjects, getServices, getTestimonials, getFaqs } from "@/lib/supabase/queries";
import { getHeroPhotos, getShowcaseImage } from "@/lib/site/heroPhotos";
import { getLocale } from "@/lib/i18n/server";
import {
  localizeRows,
  PROJECT_FIELDS,
  SERVICE_FIELDS,
  TESTIMONIAL_FIELDS,
  FAQ_FIELDS,
} from "@/lib/i18n/localize";

const WORK_LIMIT = 4;

export default async function HomePage() {
  const [photos, showcase, all, services, testimonials, faqs, locale] = await Promise.all([
    getHeroPhotos(),
    getShowcaseImage(),
    getAllProjects(),
    getServices(),
    getTestimonials(),
    getFaqs(),
    getLocale(),
  ]);

  const projects = localizeRows(
    [...all]
      .filter((p) => p.cover_url || p.thumbnail_url)
      .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || (a.order_index ?? 0) - (b.order_index ?? 0))
      .slice(0, WORK_LIMIT),
    PROJECT_FIELDS,
    locale
  );

  return (
    <>
      <Hero photos={photos} />
      <ShowcaseScroll image={showcase} project={all.find((p) => p.slug === "distribution-system") || projects[0]} />
      <SelectedWork projects={projects} />
      <ServicesList services={localizeRows(services, SERVICE_FIELDS, locale)} previews={photos} />
      <ProcessLine photos={photos} />
      <BrandMark />
      <Voices testimonials={localizeRows(testimonials, TESTIMONIAL_FIELDS, locale)} />
      <ScrollWords />
      <CareBento />
      <FaqStack faqs={localizeRows(faqs, FAQ_FIELDS, locale)} />
      <FinalCta />
      <ContactForm />
    </>
  );
}
