import type { Metadata } from "next";
import { NewsletterBlock, PageHero, SecHead, TagGrid } from "@/components/blocks";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support · Gae Sugu",
  description: "Help us keep the record. Buy us a coffee or donate.",
};

export default async function SupportPage() {
  const { links, pages } = await getSite();
  return (
    <>
      <PageHero
        eyebrow="Keep the record"
        title={pages.support.title}
        hand={pages.support.hand}
        intro={pages.support.intro}
        crumbs={[{ label: "Support" }]}
      />
      <section className="sec ground-laterite">
        <div className="wrap split-2" style={{ alignItems: "stretch" }}>
          <div className="tag" style={{ padding: "var(--space-xl) var(--space-l) var(--space-l) var(--space-xl)" }} data-reveal>
            <span className="t-mono">One-off</span>
            <h2 className="t-display">{pages.support.coffeeTitle}</h2>
            <p className="card__text">{pages.support.coffeeText}</p>
            <a href={links.buyMeACoffee} className="btn btn--solid" style={{ alignSelf: "flex-start", marginTop: "auto" }}>
              Buy us a coffee
            </a>
          </div>
          <div id="donate" className="tag" style={{ padding: "var(--space-xl) var(--space-l) var(--space-l) var(--space-xl)" }} data-reveal>
            <span className="t-mono">Any amount</span>
            <h2 className="t-display">{pages.support.donateTitle}</h2>
            <p className="card__text">{pages.support.donateText}</p>
            <a href={links.donate} className="btn btn--ghost" style={{ alignSelf: "flex-start", marginTop: "auto" }}>
              Donate
            </a>
          </div>
        </div>
      </section>
      <section className="sec ground-paper">
        <div className="wrap">
          <SecHead num={2} title={pages.support.usesTitle} hand="where every shilling goes" />
          <TagGrid items={pages.support.uses.map((u) => ({ title: u.title, text: u.text }))} min={240} />
        </div>
      </section>
      <NewsletterBlock />
    </>
  );
}
