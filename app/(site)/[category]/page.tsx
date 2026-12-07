import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleGrid, NewsletterBlock, PageHero, SecHead, TagGrid, TopicChips } from "@/components/blocks";
import { getSite } from "@/lib/site";

type Props = { params: Promise<{ category: string }> };

export async function generateStaticParams() {
  const { articleCategories } = await getSite();
  return articleCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { getCategory } = await getSite();
  const category = getCategory((await params).category);
  return { title: category ? `${category.label} · Gae Sugu` : "Gae Sugu", description: category?.intro };
}

export default async function CategoryPage({ params }: Props) {
  const { articlesFor, getCategory } = await getSite();
  const category = getCategory((await params).category);
  if (!category) notFound();
  const base = `/${category.slug}`;

  return (
    <>
      <PageHero
        eyebrow={category.label}
        title={category.label}
        hand={category.tagline}
        intro={category.intro}
        crumbs={[{ label: category.label }]}
      />
      <section className="sec ground-paper">
        <div className="wrap stack stack--xl">
          <TopicChips base={base} topics={category.topics} />
          <ArticleGrid items={articlesFor(category.slug)} />
        </div>
      </section>
      <section className="sec ground-sand">
        <div className="wrap">
          <SecHead num={2} title={`Explore ${category.label}`} hand="pick a thread" />
          <TagGrid
            items={category.topics.map((t) => ({
              title: t.label,
              text: t.intro,
              href: `${base}/${t.slug}`,
              footer: `${articlesFor(category.slug, t.slug).length} stories →`,
            }))}
          />
        </div>
      </section>
      <NewsletterBlock />
    </>
  );
}
