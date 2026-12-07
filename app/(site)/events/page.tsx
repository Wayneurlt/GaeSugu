import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { EventList, NewsletterBlock, PageHero, SecHead, TopicChips } from "@/components/blocks";
import { getSite } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { getCategory } = await getSite();
  return { title: "Events · Gae Sugu", description: getCategory("events")?.intro };
}

export default async function EventsPage() {
  const { events, pages, getCategory } = await getSite();
  const category = getCategory("events")!;
  return (
    <>
      <PageHero
        eyebrow="Gather with us"
        title={category.label}
        hand={category.tagline}
        intro={category.intro}
        crumbs={[{ label: category.label }]}
      />
      <section className="sec ground-forest" style={{ "--ticket-ground": "var(--forest)" } as CSSProperties}>
        <div className="wrap wrap--mid stack stack--xl">
          <TopicChips base="/events" topics={category.topics} />
          <EventList items={events} />
        </div>
      </section>
      <section className="sec ground-paper">
        <div className="wrap split-2">
          <SecHead num={2} title={pages.events.partnerTitle} />
          <div className="stack">
            <p className="t-lead t-muted" data-reveal>
              {pages.events.partnerText}
            </p>
            <Link href="/contact?topic=partner" className="btn btn--solid" style={{ alignSelf: "flex-start" }} data-reveal>
              Get in touch
            </Link>
          </div>
        </div>
      </section>
      <NewsletterBlock />
    </>
  );
}
