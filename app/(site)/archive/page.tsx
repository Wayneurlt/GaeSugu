import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/photo";
import { NewsletterBlock, PageHero, SecHead } from "@/components/blocks";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Archive · Gae Sugu",
  description: "A living digital archive of African knowledge: voices, photographs, journals, artefacts and indigenous knowledge.",
};

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ArchivePage() {
  const { journey, pages } = await getSite();
  return (
    <>
      <PageHero
        eyebrow="The Archive"
        title={pages.archive.title}
        hand={pages.archive.hand}
        intro={pages.archive.intro}
        crumbs={[{ label: "The Archive" }]}
      />

      <section className="sec ground-paper">
        <div className="wrap">
          <SecHead num={1} title="Collections" hand="every piece we have picked up so far" />
          <div className="grid">
            {pages.archive.collections.map((c, i) => (
              <Link key={i} href={c.href} className="card" data-reveal>
                <Photo id={c.photo} className="card__photo shard" sizes="(max-width: 700px) 100vw, 420px" style={{ background: "var(--sand)" }} />
                <span className="card__meta">
                  <b>Collection</b>
                  <span>Nº {pad(i + 1)}</span>
                </span>
                <span className="card__title">{c.title}</span>
                <span className="card__text">{c.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec ground-sand">
        <div className="wrap">
          <SecHead num={2} title="Browse by place" hand="county by county" />
          <ol className="index-list">
            {journey.map((j, i) => (
              <li key={j.place} data-reveal>
                <div>
                  <span className="index-list__num">{pad(i + 1)}</span>
                  <span className="stack stack--xs">
                    <span className="t-h3">{j.place}</span>
                    <span className="t-muted">{i === 0 ? "The first records are being added now." : "Not yet visited."}</span>
                  </span>
                  <span className="t-mono t-small" style={{ color: "var(--laterite)" }}>
                    {j.stage}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec ground-paper">
        <div className="wrap split-2">
          <div className="stack">
            <span className="acc" data-reveal="fade">
              <b>Nº 03</b> Add to the pot
            </span>
            <h2 className="t-display" data-split>
              {pages.archive.addTitle}
            </h2>
          </div>
          <div className="stack">
            <p className="t-lead t-muted" data-reveal>
              {pages.archive.addText}
            </p>
            <Link href="/contribute" className="btn btn--solid" style={{ alignSelf: "flex-start" }} data-reveal>
              Contact us
            </Link>
          </div>
        </div>
      </section>
      <NewsletterBlock />
    </>
  );
}
