import type { Metadata } from "next";
import Link from "next/link";
import { ArticleGrid, Crumbs, Journey, NewsletterBlock, SecHead } from "@/components/blocks";
import ShardMap from "@/components/home/ShardMap";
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
      <section className="sec ground-lake">
        <div className="wrap">
          <Crumbs items={[{ label: "Explore Africa" }]} />
          <div className="split-2">
            <div className="stack stack--l">
              <span className="acc" data-reveal="fade">
                <b>Gae · Nº 01</b> Explore Africa
              </span>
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
            <div data-reveal="fade">
              <ShardMap />
            </div>
          </div>
        </div>
      </section>

      <section id="east-africa" className="sec ground-paper">
        <div className="wrap stack stack--xl">
          <SecHead
            num={2}
            title={pages.explore.eastAfricaTitle}
            action={
              <Link href="/travel/field-notes" className="link-arrow">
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

      <NewsletterBlock />
    </>
  );
}
