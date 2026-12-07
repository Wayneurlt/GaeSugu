import type { Metadata } from "next";
import { NewsletterBlock, PageHero, SecHead, TopicChips } from "@/components/blocks";
import { GalleryGrid, PhotoOfTheWeek } from "@/components/photo";
import { getSite } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { getCategory } = await getSite();
  return { title: "Photography · Gae Sugu", description: getCategory("photography")?.intro };
}

export default async function PhotographyPage() {
  const { galleries, getCategory } = await getSite();
  const category = getCategory("photography")!;
  return (
    <>
      <PageHero
        eyebrow="Plates & essays"
        title={category.label}
        hand={category.tagline}
        intro={category.intro}
        crumbs={[{ label: category.label }]}
      />
      <section className="sec--tight ground-paper">
        <div className="wrap">
          <TopicChips base="/photography" topics={category.topics} />
        </div>
      </section>
      <PhotoOfTheWeek />
      <section className="sec ground-paper">
        <div className="wrap">
          <SecHead num={2} title="Galleries & photo essays" hand="the pieces, as we find them" />
          <GalleryGrid items={galleries} />
        </div>
      </section>
      <NewsletterBlock />
    </>
  );
}
