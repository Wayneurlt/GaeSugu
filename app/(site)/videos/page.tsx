import type { Metadata } from "next";
import Photo from "@/components/photo";
import { NewsletterBlock, PageHero } from "@/components/blocks";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Videos · Gae Sugu",
  description: "Interviews and films from the road, on YouTube.",
};

export default async function VideosPage() {
  const { links, pages } = await getSite();
  return (
    <>
      <PageHero
        eyebrow="Films & interviews"
        title={pages.videos.title}
        hand={pages.videos.hand}
        intro={pages.videos.intro}
        crumbs={[{ label: "Videos" }]}
      />
      <section className="sec ground-night">
        <div className="wrap stack stack--xl">
          <div className="grid grid--l">
            {pages.videos.items.map((v, i) => (
              <a key={i} href={v.href} className="card" data-reveal>
                <div className={`card__photo shard ${["", "shard--b", "shard--c"][i % 3]}`} style={{ aspectRatio: "16 / 9" }}>
                  <Photo id={v.photo} decorative sizes="(max-width: 700px) 100vw, 640px" style={{ position: "absolute", inset: 0, background: "var(--olive)" }} />
                  <span className="play" aria-hidden="true">
                    <span>▶</span>
                  </span>
                </div>
                <span className="card__meta">
                  <b>YouTube</b>
                  <span>Reel {String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="card__title">{v.title}</span>
              </a>
            ))}
          </div>
          <a href={links.youtube} className="btn btn--sun" style={{ alignSelf: "flex-start" }}>
            Subscribe on YouTube
          </a>
        </div>
      </section>
      <NewsletterBlock />
    </>
  );
}
