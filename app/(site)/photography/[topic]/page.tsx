import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsletterBlock, PageHero, SecHead, TopicChips } from "@/components/blocks";
import Photo, { GalleryGrid, PhotoOfTheWeek } from "@/components/photo";
import { getSite } from "@/lib/site";

type Props = { params: Promise<{ topic: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const { getCategory } = await getSite();
  return getCategory("photography")!.topics.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { getTopic } = await getSite();
  const topic = getTopic("photography", (await params).topic);
  return { title: topic ? `${topic.label} · Gae Sugu` : "Gae Sugu", description: topic?.intro };
}

export default async function PhotographyTopicPage({ params }: Props) {
  const { galleries, getCategory, getPhoto, getTopic, pastWeeks } = await getSite();
  const category = getCategory("photography")!;
  const topic = getTopic("photography", (await params).topic);
  if (!topic) notFound();

  const items =
    topic.slug === "photo-essays"
      ? galleries.filter((g) => g.kind === "photo-essay")
      : galleries.filter((g) => g.kind === "gallery");

  return (
    <>
      <PageHero
        eyebrow="Photography"
        title={topic.label}
        intro={topic.intro}
        crumbs={[{ label: category.label, href: "/photography" }, { label: topic.label }]}
      />
      <section className="sec--tight ground-paper">
        <div className="wrap">
          <TopicChips base="/photography" topics={category.topics} active={topic.slug} />
        </div>
      </section>
      {topic.slug === "photo-of-the-week" ? (
        <>
          <PhotoOfTheWeek />
          <section className="sec ground-paper">
            <div className="wrap">
              <SecHead num={2} title="Past weeks" />
              <div className="gallery">
                {pastWeeks.map((id, i) => (
                  <figure key={`${id}-${i}`} className="gallery__item" data-reveal>
                    <Photo id={id} className="shard" sizes="(max-width: 700px) 100vw, 420px" style={{ background: "var(--sand)" }} />
                    <figcaption className="t-mono t-small t-muted">
                      Week {String(i + 1).padStart(2, "0")} · {getPhoto(id)?.alt}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="sec ground-paper">
          <div className="wrap">
            <GalleryGrid items={items} />
          </div>
        </section>
      )}
      <NewsletterBlock />
    </>
  );
}
