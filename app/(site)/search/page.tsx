import type { Metadata } from "next";
import { ArticleGrid, PageHero, SecHead, TagGrid } from "@/components/blocks";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Search · Gae Sugu",
  description: "Search stories, topics and sections across the archive.",
};

/** Matches whole words or word starts, so "owl" finds owls but not "knowledge". */
const matches = (q: string, ...fields: string[]) => {
  const word = new RegExp(`\\b${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i");
  return fields.some((f) => word.test(f));
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { articles, categories } = await getSite();
  const query = ((await searchParams).q ?? "").trim();
  const q = query.toLowerCase();
  const foundArticles = q ? articles.filter((a) => matches(q, a.title, a.excerpt)) : [];
  const foundTopics = q
    ? categories.flatMap((c) =>
        [{ href: `/${c.slug}`, label: c.label, intro: c.intro, matched: matches(q, c.label, c.intro) }]
          .concat(c.topics.map((t) => ({ href: `/${c.slug}/${t.slug}`, label: t.label, intro: t.intro, matched: matches(q, t.label, t.intro) })))
          .filter((x) => x.matched),
      )
    : [];

  return (
    <>
      <PageHero eyebrow="Search the archive" title="Search" hand="find a piece" crumbs={[{ label: "Search" }]} />
      <section className="sec ground-paper">
        <div className="wrap stack stack--xl">
          <form action="/search" className="search-inline" role="search" style={{ maxWidth: 820 }}>
            <label htmlFor="q" className="sr-only">
              Search the archive
            </label>
            <input id="q" name="q" type="search" defaultValue={query} placeholder="Owls, rainmakers, Kajiado…" autoFocus style={{ fontSize: "var(--step-3)", fontFamily: "var(--font-display), serif" }} />
            <button type="submit">SEARCH →</button>
          </form>

          {q && (
            <>
              <p className="t-mono t-muted">
                {foundTopics.length + foundArticles.length} pieces found for “{query}”
              </p>
              {foundTopics.length > 0 && (
                <div>
                  <SecHead num={1} title="Sections" />
                  <TagGrid items={foundTopics.map((t) => ({ title: t.label, text: t.intro, href: t.href }))} />
                </div>
              )}
              <div>
                <SecHead num={foundTopics.length > 0 ? 2 : 1} title="Stories" />
                <ArticleGrid items={foundArticles} empty={`Nothing yet for “${query}”. Try another word.`} />
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
