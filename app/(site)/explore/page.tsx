import type { Metadata } from "next";
import Link from "next/link";
import { ArticleGrid, Journey, SecHead } from "@/components/blocks";
import RouteLight from "@/components/landing/RouteLight";
import RouteMap from "@/components/landing/RouteMap";
import landing from "@/components/landing/landing.module.css";
import Photo from "@/components/photo";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Explore Africa · Gae Sugu",
  description: "Africa, piece by piece. Our first journey starts in Kajiado, then western Kenya, then the rest of the continent.",
};

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ExplorePage() {
  const { articlesFor, pages, regions } = await getSite();
  return (
    <>
      <section className="sec ground-sand" data-header="light">
        <div className="wrap">
          <RouteLight className={`split-2 ${landing.mapScope}`}>
            <div className="stack stack--l">
              <h1 className="t-display-xl" data-split>
                {pages.explore.title}
              </h1>
              <span className="t-hand" data-reveal>
                {pages.explore.hand}
              </span>
              <p className="t-lead t-muted" data-reveal>
                {pages.explore.intro}
              </p>
            </div>
            <figure data-reveal="fade" className="stack stack--s">
              <RouteMap regions={regions} homeName="Kenya" />
              <figcaption className="t-mono t-small t-muted">
                Our first journey begins in Kajiado. Hover a region to see the road ahead. Borders: Natural Earth.
              </figcaption>
            </figure>
          </RouteLight>
        </div>
      </section>

      <section id="east-africa" className="sec ground-paper">
        <div className="wrap stack stack--xl">
          <SecHead
            num={2}
            title={pages.explore.eastAfricaTitle}
            action={
              <Link href="/stories?theme=travel" className="link-arrow">
                All field notes
              </Link>
            }
          />
          <ArticleGrid items={articlesFor("travel", "field-notes")} />
          <Link href="/photography/gallery/kajiado-pilot" className="link-arrow" data-reveal>
            See the Kajiado pilot gallery
          </Link>
        </div>
      </section>

      <Journey num={3} />

      <section id="regions" className="sec ground-paper">
        <div className="wrap stack stack--xl">
          <SecHead num={4} title={pages.explore.regionsTitle} hand={pages.explore.regionsHand} />
          <div className="grid">
            {regions.map((r, i) => (
              <div key={r.slug} id={r.slug} className="card" data-reveal>
                <Photo id={r.photo} decorative className="card__photo card__photo--wide shard" sizes="(max-width: 700px) 100vw, 420px" style={{ background: "var(--sand)" }} />
                <span className="card__meta">
                  <b>Coming later</b>
                  <span>Piece {pad(i + 2)}</span>
                </span>
                <h3 className="card__title">{r.name}</h3>
                <span className="card__text">{r.text}</span>
              </div>
            ))}
          </div>
          <p className="t-lead" data-reveal>
            Know a community we should visit?{" "}
            <Link href="/contact?topic=visit" className="link-line">
              Tell us
            </Link>
            .
          </p>
        </div>
      </section>

    </>
  );
}
