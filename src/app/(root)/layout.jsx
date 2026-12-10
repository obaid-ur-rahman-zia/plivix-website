import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/footer/SiteFooter";
import SiteLoader from "@/components/site/SiteLoader";
import Assistant from "@/components/site/assistant/Assistant";
import { getHeroPhotos } from "@/lib/site/heroPhotos";

export default async function RootSectionLayout({ children }) {
  const photos = await getHeroPhotos();
  return (
    <>
      <SiteLoader />
      <SiteNav />
      <main id="main">{children}</main>
      <SiteFooter photos={photos} />
      <Assistant />
    </>
  );
}
