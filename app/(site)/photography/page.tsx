import type { Metadata } from "next";
import { PageHero, SecHead } from "@/components/blocks";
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
        photos={category.heroPhotos}
      />
      <PhotoOfTheWeek />
      <section className="sec ground-paper">
        <div className="wrap">
          <SecHead num={2} title="Galleries & photo essays" hand="the pieces, as we find them" />
          <GalleryGrid items={galleries} />
        </div>
      </section>
    </>
  );
}
