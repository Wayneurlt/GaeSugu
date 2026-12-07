import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleGrid, NewsletterBlock, PageHero, TopicChips } from "@/components/blocks";
import { getSite } from "@/lib/site";

type Props = { params: Promise<{ category: string; topic: string }> };

export async function generateStaticParams() {
  const { articleCategories } = await getSite();
  return articleCategories.flatMap((c) => c.topics.map((t) => ({ category: c.slug, topic: t.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { getTopic } = await getSite();
  const { category, topic } = await params;
  const t = getTopic(category, topic);
  return { title: t ? `${t.label} · Gae Sugu` : "Gae Sugu", description: t?.intro };
}

export default async function TopicPage({ params }: Props) {
  const { articlesFor, getCategory, getTopic } = await getSite();
  const { category: categorySlug, topic: topicSlug } = await params;
  const category = getCategory(categorySlug);
  const topic = getTopic(categorySlug, topicSlug);
  if (!category || !topic) notFound();

  return (
    <>
      <PageHero
        eyebrow={category.label}
        title={topic.label}
        intro={topic.intro}
        crumbs={[{ label: category.label, href: `/${category.slug}` }, { label: topic.label }]}
      />
      <section className="sec ground-paper">
        <div className="wrap stack stack--xl">
          <TopicChips base={`/${category.slug}`} topics={category.topics} active={topic.slug} />
          <ArticleGrid items={articlesFor(category.slug, topic.slug)} />
        </div>
      </section>
      <NewsletterBlock />
    </>
  );
}
