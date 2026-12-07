import Link from "next/link";
import Header from "@/components/SiteHeader";
import { Footer } from "@/components/blocks";
import { getSite } from "@/lib/site";

export default async function NotFound() {
  const { links, menu } = await getSite();
  const socials = [
    { label: "Instagram", href: links.instagram },
    { label: "TikTok", href: links.tiktok },
    { label: "YouTube", href: links.youtube },
  ];
  return (
    <>
      <Header links={menu.links} supportLabel={menu.supportButton} coffeeHref={links.buyMeACoffee} socials={socials} />
      <main id="main">
        <section className="sec ground-sand contours" data-header="light" style={{ minHeight: "70svh", display: "grid", alignItems: "center" }}>
          <div className="wrap wrap--mid stack stack--l" style={{ alignItems: "center", textAlign: "center" }}>
            <h1 className="t-display-xl">
              This piece hasn’t been <em>found yet.</em>
            </h1>
            <p className="t-lead t-muted t-measure">It may have moved, or it is a piece we have not picked up yet.</p>
            <div className="row" style={{ justifyContent: "center" }}>
              <Link href="/" className="btn btn--solid">
                Back home
              </Link>
              <Link href="/stories" className="btn btn--ghost">
                Browse the stories
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
