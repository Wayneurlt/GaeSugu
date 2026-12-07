import type { Metadata } from "next";
import Link from "next/link";
import { ArticleGrid, NewsletterBlock, PageHero, SecHead } from "@/components/blocks";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Articles · Gae Sugu",
  description: "Field notes, interviews and essays from across Kenya.",
};

export default async function ArticlesPage() {
  const { articleCategories, articles, articlesFor, pages } = await getSite();
  const sections = articleCategories.filter((c) => articlesFor(c.slug).length > 0);
  return (
    <>
      <PageHero
        eyebrow="Stories"
        title={pages.articles.title}
        hand={pages.articles.hand}
        intro={pages.articles.intro}
        crumbs={[{ label: "Articles" }]}
      />
      <section className="sec ground-paper">
        <div className="wrap">
          <SecHead num={1} title="Latest" hand="fresh from the road" />
          <ArticleGrid items={articles} />
        </div>
      </section>
      {sections.map((c, i) => (
        <section key={c.slug} className={`sec ${i % 2 ? "ground-paper" : "ground-cream"}`}>
          <div className="wrap">
            <SecHead
              num={i + 2}
              title={c.label}
              hand={c.tagline}
              action={
                <Link href={`/${c.slug}`} className="link-arrow">
                  View all
                </Link>
              }
            />
            <ArticleGrid items={articlesFor(c.slug)} />
          </div>
        </section>
      ))}
      <NewsletterBlock />
    </>
  );
}
