import Header from "@/components/SiteHeader";
import { Footer } from "@/components/blocks";
import MotionProvider from "@/components/motion/MotionProvider";
import { getSite } from "@/lib/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { links, menu } = await getSite();
  const socials = [
    { label: "Instagram", href: links.instagram },
    { label: "TikTok", href: links.tiktok },
    { label: "YouTube", href: links.youtube },
  ];
  return (
    <>
      <MotionProvider />
      <Header links={menu.links} supportLabel={menu.supportButton} coffeeHref={links.buyMeACoffee} socials={socials} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
