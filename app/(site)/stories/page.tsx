import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/blocks";
import Photo from "@/components/photo";
import s from "@/components/landing/landing.module.css";
import p from "@/components/landing/pages.module.css";
import { getSite, type Article } from "@/lib/site";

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
  const { articleCategories, articles, articlesFor, pages, getCategory } = await getSite();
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

  // The newest story leads when nothing is filtered; otherwise every match sits in the grid.
  const showLead = !theme && !query && items.length > 1;
  const [lead, ...rest] = showLead ? items : [undefined, ...items];
  const label = (a: Article) => {
    const c = getCategory(a.category);
    return c?.topics.find((t) => t.slug === a.topic)?.label ?? c?.label ?? a.category;
  };

  return (
    <>
      <PageHero
        title={theme ? theme.label : "Stories"}
        hand={theme ? theme.tagline : pages.articles.hand}
        intro={theme ? theme.intro : pages.articles.intro}
        photos={pages.articles.heroPhotos}
      />

      <div className={s.landing}>
        <section className={`${s.sec} ${p.stories}`}>
          <div className="wrap">
            <div className={p.tools}>
              <nav aria-label="Themes" className={p.chips}>
                <Link href={hrefFor()} aria-current={!theme ? "page" : undefined}>
                  All stories
                </Link>
                {themes.map((c) => (
                  <Link key={c.slug} href={hrefFor(c.slug)} aria-current={theme?.slug === c.slug ? "page" : undefined}>
                    {c.label}
                  </Link>
                ))}
              </nav>
              <form action="/stories" role="search" className={p.search}>
                {theme && <input type="hidden" name="theme" value={theme.slug} />}
                <label htmlFor="stories-q" className="sr-only">
                  Search stories
                </label>
                <input id="stories-q" name="q" type="search" defaultValue={query} placeholder="Search owls, rainmakers, Kajiado…" />
                <button type="submit">Search</button>
              </form>
            </div>

            {(query || theme) && (
              <p className={p.count}>
                {items.length} {items.length === 1 ? "story" : "stories"}
                {query && <> for “{query}”</>}
                {" · "}
                <Link href="/stories">Show all</Link>
              </p>
            )}

            {items.length === 0 && (
              <div className={p.empty}>
                <p className={p.emptyTitle}>{query ? `Nothing yet for “${query}”.` : "The first stories are on their way."}</p>
                <p>{query ? "Try another word, or browse every story." : "Sign up below to hear when they are published."}</p>
                <Link href="/stories" className={s.arrow}>
                  Every story
                </Link>
              </div>
            )}

            {lead && (
              <Link href={`/stories/${lead.slug}`} className={`${s.lead} ${p.leadStory}`} data-reveal>
                <Photo id={lead.photo} className={s.leadPhoto} sizes="(max-width: 1320px) 100vw, 1270px" style={{ position: "absolute", inset: 0 }} priority />
                <span className={s.leadShade} aria-hidden="true" />
                <span className={s.leadBody}>
                  <span className={s.tagSun}>{label(lead)}</span>
                  <span className={s.leadTitle}>{lead.title}</span>
                  <span className={s.leadExcerpt}>{lead.excerpt}</span>
                  <span className={s.byline}>
                    By {lead.author} · {lead.county} · {lead.minutes} min read
                  </span>
                </span>
              </Link>
            )}

            {rest.length > 0 && (
              <ol className={p.storyGrid}>
                {rest.map((a) =>
                  a ? (
                    <li key={a.slug} data-reveal>
                      <Link href={`/stories/${a.slug}`} className={p.story}>
                        <span className={p.storyFrame}>
                          <Photo id={a.photo} decorative className={p.fill} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                        </span>
                        <span className={p.kicker}>{label(a)}</span>
                        <span className={p.storyTitle}>{a.title}</span>
                        <span className={p.storyText}>{a.excerpt}</span>
                        <span className={p.county}>
                          {a.author} · {a.county} · {a.minutes} min
                        </span>
                      </Link>
                    </li>
                  ) : null,
                )}
              </ol>
            )}
          </div>
        </section>

        <section className={`${s.sec} ${s.join}`}>
          <div className={`wrap ${p.cta}`}>
            <h2 className={s.joinTitle} data-reveal>
              {pages.articles.ctaTitle}
            </h2>
            <div className={p.ctaSide}>
              <p className={s.joinText} data-reveal>
                {pages.articles.ctaText}
              </p>
              <Link href="/contact?topic=story" className={`${s.btn} ${s.btnInk}`} data-reveal>
                {pages.articles.ctaButton}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
