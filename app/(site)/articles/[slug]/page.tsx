import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/photo";
import { notFound } from "next/navigation";
import { ArticleGrid, Crumbs, Prose, SecHead, SupportBlock } from "@/components/blocks";
import { getSite } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { articles } = await getSite();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { getArticle } = await getSite();
  const article = getArticle((await params).slug);
  return { title: article ? `${article.title} · Gae Sugu` : "Gae Sugu", description: article?.excerpt };
}

export default async function ArticlePage({ params }: Props) {
  const { articlesFor, getArticle, getCategory } = await getSite();
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const category = getCategory(article.category);
  const topic = category?.topics.find((t) => t.slug === article.topic);
  const related = articlesFor(article.category)
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);
  const crumbs = [
    { label: category?.label ?? "Articles", href: `/${article.category}` },
    ...(topic ? [{ label: topic.label, href: `/${article.category}/${topic.slug}` }] : []),
  ];

  return (
    <>
      <article>
        <header className="wrap wrap--mid article-head">
          <Crumbs items={crumbs} />
          <span className="acc" data-reveal="fade">
            <b>{topic?.label ?? category?.label}</b> {article.county}
          </span>
          <h1 className="article-title" data-split>
            {article.title}
          </h1>
          <p className="t-lead t-muted t-measure" data-reveal>
            {article.excerpt}
          </p>
          <span className="t-mono t-small" data-reveal>
            By {article.author} · {article.county} · {article.minutes} min read
          </span>
        </header>
        <div className="wrap">
          <figure className="stack stack--xs" data-reveal="clip">
            <Photo
              id={article.photo}
              priority
              className="article-lead shard shard--b"
              sizes="(max-width: 1320px) 100vw, 1270px"
              style={{ background: "var(--sand)" }}
            />
            <figcaption className="t-mono t-small t-muted">Plate I · {article.county}</figcaption>
          </figure>
        </div>
        <div className="wrap">
          <div className="prose">
            <Prose text={article.body} />
            {article.note && <p className="prose__note">{article.note}</p>}
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="sec ground-cream">
          <div className="wrap">
            <SecHead
              num="→"
              title={`More from ${category?.label}`}
              action={
                <Link href={`/${article.category}`} className="link-arrow">
                  View all
                </Link>
              }
            />
            <ArticleGrid items={related} />
          </div>
        </section>
      )}
      <SupportBlock />
    </>
  );
}
