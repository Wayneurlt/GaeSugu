import type { Metadata } from "next";
import { ContactForm, PageHero, isContactTopic } from "@/components/blocks";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact · Gae Sugu",
  description: "Get in touch with Gae Sugu.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { links, pages } = await getSite();
  const { topic } = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Say hello"
        title={pages.contact.title}
        hand={pages.contact.hand}
        intro={pages.contact.intro}
        crumbs={[{ label: "Contact" }]}
      />
      <section className="sec ground-paper">
        <div className="wrap split-2" style={{ alignItems: "start", gridTemplateColumns: "minmax(0, 7fr) minmax(0, 4fr)" }}>
          <div data-reveal>
            <ContactForm topic={isContactTopic(topic) ? topic : undefined} />
          </div>
          <aside className="tag" data-reveal>
            <span className="t-mono">Write to us</span>
            <span className="card__title">{links.email}</span>
            <span className="t-mono" style={{ marginTop: "var(--space-m)" }}>
              Follow the road
            </span>
            <a href={links.youtube} className="link-arrow">YouTube</a>
            <a href={links.instagram} className="link-arrow">Instagram</a>
            <a href={links.tiktok} className="link-arrow">TikTok</a>
          </aside>
        </div>
      </section>
    </>
  );
}
