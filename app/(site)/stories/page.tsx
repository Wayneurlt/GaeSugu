import type { Metadata } from "next";
import Link from "next/link";
import { ArticleGrid, PageHero } from "@/components/blocks";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Stories · Gae Sugu",
  description: "Field notes, interviews and essays from across Kenya, and in time the rest of Africa.",
};

/** Matches whole words or word starts, so "owl" finds owls but not "knowledge". */
const matches = (q: string, ...fields: string[]) => {
  const word = new RegExp(`\\b${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i");
  return fields.some((f) => word.test(f));
};

type Props = { searchParams: Promise<{ theme?: string; q?: string }> };

/** Every story in one place: filter by theme, or search by word. */
export default async function StoriesPage({ searchParams }: Props) {
  const { articleCategories, articles, articlesFor, pages } = await getSite();
  const { theme: themeParam, q: rawQuery } = await searchParams;
  const themes = articleCategories.filter((c) => articlesFor(c.slug).length > 0);
  const theme = themes.find((c) => c.slug === themeParam);
  const query = (rawQuery ?? "").trim();

  let items = theme ? articlesFor(theme.slug) : articles;
  if (query) items = items.filter((a) => matches(query, a.title, a.excerpt, a.county, a.author));

  const hrefFor = (slug?: string) => {
    const params = new URLSearchParams();
    if (slug) params.set("theme", slug);
    if (query) params.set("q", query);
    const s = params.toString();
    return s ? `/stories?${s}` : "/stories";
  };

  return (
    <>
      <PageHero
        eyebrow="Stories"
        title={theme ? theme.label : "Stories"}
        hand={theme ? theme.tagline : pages.articles.hand}
        intro={theme ? theme.intro : pages.articles.intro}
        photos={pages.articles.heroPhotos}
      />
      <section className="sec ground-paper">
        <div className="wrap stack stack--xl">
          <div className="stories-tools">
            <nav aria-label="Themes" className="filters">
              <Link href={hrefFor()} aria-current={!theme ? "page" : undefined}>
                All
              </Link>
              {themes.map((c) => (
                <Link key={c.slug} href={hrefFor(c.slug)} aria-current={theme?.slug === c.slug ? "page" : undefined}>
                  {c.label}
                </Link>
              ))}
            </nav>
            <form action="/stories" role="search" className="stories-search">
              {theme && <input type="hidden" name="theme" value={theme.slug} />}
              <label htmlFor="stories-q" className="sr-only">
                Search stories
              </label>
              <input id="stories-q" name="q" type="search" defaultValue={query} placeholder="Search: owls, rainmakers, Kajiado…" />
              <button type="submit">Search</button>
            </form>
          </div>
          {query && (
            <p className="t-mono t-muted">
              {items.length} {items.length === 1 ? "story" : "stories"} for “{query}”
              {" · "}
              <Link href={theme ? `/stories?theme=${theme.slug}` : "/stories"} className="link-line">
                clear
              </Link>
            </p>
          )}
          <ArticleGrid items={items} empty={query ? `Nothing yet for “${query}”. Try another word.` : undefined} />
        </div>
      </section>
    </>
  );
}
