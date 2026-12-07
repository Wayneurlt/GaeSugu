import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterBlock, PageHero, SecHead, TagGrid } from "@/components/blocks";
import Photo from "@/components/photo";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Artefacts · Gae Sugu",
  description: "Proper records of objects: what they are, who made them and how they are used.",
};

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ArtefactsPage() {
  const { artefacts, pages } = await getSite();
  return (
    <>
      <PageHero
        eyebrow="The Archive · Objects"
        title={pages.artefacts.title}
        hand={pages.artefacts.hand}
        intro={pages.artefacts.intro}
        crumbs={[{ label: "The Archive", href: "/archive" }, { label: "Artefacts" }]}
      />

      <section className="sec ground-paper">
        <div className="wrap">
          <SecHead num={1} title="The collection" hand="each one recorded with its keepers" />
          <div className="grid">
            {artefacts.map((a, i) => (
              <article key={a.slug} id={a.slug} className="card" data-reveal>
                <Photo id={a.photo} className="card__photo shard" sizes="(max-width: 700px) 100vw, 420px" style={{ background: "var(--sand)" }} />
                <span className="card__meta">
                  <b>Object Nº {pad(i + 1)}</b>
                  <span>{a.county}</span>
                </span>
                <h3 className="card__title">{a.name}</h3>
                <span className="card__byline">{a.community}</span>
                <p className="card__text">{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec ground-sand">
        <div className="wrap stack stack--xl">
          <SecHead num={2} title={pages.artefacts.recordTitle} />
          <TagGrid items={pages.artefacts.record.map((r) => ({ title: r.title, text: r.text }))} min={240} />
          <p className="t-lead" data-reveal>
            Do you keep an object with a story?{" "}
            <Link href="/contribute" className="link-line">
              Share it with us
            </Link>
            .
          </p>
        </div>
      </section>

      <NewsletterBlock />
    </>
  );
}
