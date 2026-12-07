import Link from "next/link";
import Header from "@/components/Header";
import { Footer } from "@/components/blocks";
import { getSite } from "@/lib/site";

export default async function NotFound() {
  const { navSections, links } = await getSite();
  return (
    <>
      <Header sections={navSections} coffeeHref={links.buyMeACoffee} />
      <main id="main">
        <section className="sec ground-sand contours" style={{ minHeight: "70svh", display: "grid", alignItems: "center" }}>
          <div className="wrap wrap--mid stack stack--l" style={{ alignItems: "center", textAlign: "center" }}>
            <span className="acc">
              <b>Error 404</b> A missing piece
            </span>
            <h1 className="t-display-xl">
              This piece hasn’t been <em>found yet.</em>
            </h1>
            <p className="t-lead t-muted t-measure">It may have moved, or it is a piece we have not picked up yet.</p>
            <div className="row" style={{ justifyContent: "center" }}>
              <Link href="/" className="btn btn--solid">
                Back home
              </Link>
              <Link href="/search" className="btn btn--ghost">
                Search the archive
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
