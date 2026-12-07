import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/photo";
import { notFound } from "next/navigation";
import { PageHero, SupportBlock } from "@/components/blocks";
import { getSite } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { galleries } = await getSite();
  return galleries.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { galleries } = await getSite();
  const { slug } = await params;
  const g = galleries.find((x) => x.slug === slug);
  return { title: g ? `${g.title} · Gae Sugu` : "Gae Sugu" };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function GalleryPage({ params }: Props) {
  const { getPhoto, galleries } = await getSite();
  const { slug } = await params;
  const gallery = galleries.find((g) => g.slug === slug);
  if (!gallery) notFound();
  const listHref = gallery.kind === "photo-essay" ? "/photography/photo-essays" : "/photography/galleries";

  return (
    <>
      <PageHero
        eyebrow={gallery.kind === "photo-essay" ? "Photo essay" : "Gallery"}
        title={gallery.title}
        intro={`${gallery.county}. [A short introduction: where these photos were taken, and who is in them.]`}
        crumbs={[
          { label: "Photography", href: "/photography" },
          { label: gallery.kind === "photo-essay" ? "Photo Essays" : "Galleries", href: listHref },
          { label: gallery.title },
        ]}
      />
      <section className="sec ground-paper">
        <div className="wrap stack stack--xl">
          <div className="gallery">
            {gallery.photos.length > 0
              ? gallery.photos.map((id, i) => (
                  <figure key={`${id}-${i}`} className="gallery__item" data-reveal>
                    <Photo id={id} className="shard" sizes="(max-width: 700px) 100vw, 420px" style={{ background: "var(--sand)" }} />
                    <figcaption className="t-mono t-small t-muted">
                      Plate {pad(i + 1)} · {getPhoto(id)?.alt}
                    </figcaption>
                  </figure>
                ))
              : [...gallery.colors, ...gallery.colors].slice(0, 8).map((c, i) => (
                  <figure key={i} className="gallery__item" data-reveal>
                    <div className="shard" style={{ background: "var(--sand)" }} />
                    <figcaption className="t-mono t-small t-muted">[Plate {pad(i + 1)}: caption, name, place]</figcaption>
                  </figure>
                ))}
          </div>
          <Link href={listHref} className="link-arrow">
            Back to all
          </Link>
        </div>
      </section>
      <SupportBlock />
    </>
  );
}
