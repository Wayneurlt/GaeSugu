import Header from "@/components/Header";
import { Footer } from "@/components/blocks";
import MotionProvider from "@/components/motion/MotionProvider";
import { getSite } from "@/lib/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { navSections, links } = await getSite();
  return (
    <>
      <MotionProvider />
      <Header sections={navSections} coffeeHref={links.buyMeACoffee} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
