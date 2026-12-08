import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import Photo from "./photo";
import { type Article } from "@/lib/site";
import { getSite } from "@/lib/site";

const pad = (n: number) => String(n).padStart(2, "0");

// ---------- Footer ----------

/** The site footer lives in its own file; re-exported here so existing imports keep working. */
export { default as Footer } from "./SiteFooter";

// ---------- Headings ----------

export function PageHero({
  eyebrow,
  title,
  intro,
  hand,
  num,
  badge,
  photos,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  hand?: string;
  /** Catalogue number shown in the label. */
  num?: number;
  /** A small label above the title, such as "Coming soon". */
  badge?: string;
  /** Up to three photos, shown as a staggered strip beside the title. */
  photos?: string[];
}) {
  const strip = (photos ?? []).filter(Boolean).slice(0, 3);
  const aside = (hand || intro) && (
    <div className="page-hero__aside">
      {hand && (
        <span className="t-hand" data-reveal>
          {hand}
        </span>
      )}
      {intro && (
        <p className="t-lead" data-reveal>
          {intro}
        </p>
      )}
    </div>
  );

  if (strip.length > 0) {
    return (
      <section className="page-hero page-hero--photos">
        <div className="wrap page-hero__split">
          <div className="page-hero__text">
            {badge && <span className="badge">{badge}</span>}
            <h1 className="page-hero__title" data-split>
              {title}
            </h1>
            {aside}
          </div>
          <div className="page-hero__strip" aria-hidden="true">
            {strip.map((id, i) => (
              <Photo key={`${i}-${id}`} id={id} className="page-hero__photo" sizes="(max-width: 860px) 60vw, 30vw" priority={i === 0} decorative />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-hero">
      <div className="wrap">
        <div className="page-hero__grid">
          <div className="stack">
            {badge && <span className="badge">{badge}</span>}
            <h1 className="page-hero__title" data-split>
              {title}
            </h1>
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}

/** Section heading: catalogue number in the margin, title and note beside it, an optional link. */
export function SecHead({
  num,
  title,
  hand,
  action,
  as: Tag = "h2",
}: {
  num: number | string;
  title: ReactNode;
  hand?: string;
  action?: ReactNode;
  as?: "h2" | "h3";
}) {
  return (
    <div className="sec-head">
      <div className="sec-head__main">
        <div className="sec-head__titles">
          <Tag className="t-h2" data-split>
            {title}
          </Tag>
          {hand && (
            <span className="t-hand" data-reveal>
              {hand}
            </span>
          )}
        </div>
        {action && <div data-reveal="fade">{action}</div>}
      </div>
    </div>
  );
}

// ---------- Cards ----------

export async function ArticleCard({ article, index }: { article: Article; index?: number }) {
  const { getCategory } = await getSite();
  const category = getCategory(article.category);
  const topic = category?.topics.find((t) => t.slug === article.topic);
  return (
    <Link href={`/stories/${article.slug}`} className="card" data-reveal>
      <Photo
        id={article.photo}
        className="card__photo shard"
        sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 420px"
        style={{ background: "var(--sand)" }}
      />
      <span className="card__meta">
        <b>{topic?.label ?? category?.label}</b>
      </span>
      <span className="card__title">{article.title}</span>
      <span className="card__text">{article.excerpt}</span>
      <span className="card__byline">
        {article.author} · {article.county} · {article.minutes} min
      </span>
    </Link>
  );
}

export function ArticleGrid({ items, empty }: { items: Article[]; empty?: string }) {
  if (items.length === 0) {
    return (
      <div className="empty" data-reveal>
        <span className="t-hand">coming soon</span>
        <p className="t-muted">
          {empty ?? "The first stories here are on their way from the road. Sign up to hear when they are published."}
        </p>
        <Link href="#newsletter" className="link-arrow">
          Get the newsletter
        </Link>
      </div>
    );
  }
  // A single story gets the full width: photo on one side, words on the other.
  return (
    <div className={items.length === 1 ? "grid grid--feature" : "grid"}>
      {items.map((a, i) => (
        <ArticleCard key={a.slug} article={a} index={i} />
      ))}
    </div>
  );
}

/** Text-only cards, as specimen tags on a string. */
export function TagGrid({
  items,
  min = 260,
}: {
  items: { kicker?: string; title?: string; text: string; href?: string; footer?: string }[];
  min?: number;
}) {
  return (
    <div className="grid" style={{ "--grid-min": `${min}px`, "--grid-gap": "var(--space-xl) var(--space-m)" } as CSSProperties}>
      {items.map((t, i) => {
        const body = (
          <>
            {t.kicker && <span className="t-mono">{t.kicker}</span>}
            {t.title && <span className="card__title">{t.title}</span>}
            <span className="card__text">{t.text}</span>
            {t.footer && <span className="t-mono t-small">{t.footer}</span>}
          </>
        );
        return t.href ? (
          <Link key={i} href={t.href} className="tag" data-reveal>
            {body}
          </Link>
        ) : (
          <div key={i} className="tag" data-reveal>
            {body}
          </div>
        );
      })}
    </div>
  );
}

// ---------- Story blocks ----------

export async function WhyNature({ num = 2 }: { num?: number }) {
  const { whyNature, whyNatureIntro } = await getSite();
  return (
    <section className="sec ground-forest">
      <div className="wrap">
        <div className="split-2" style={{ alignItems: "start" }}>
          <div className="stack sticky-col">
            <h2 className="t-display" data-split>
              {whyNatureIntro.title}
            </h2>
            <p className="t-lead t-muted" data-reveal>
              {whyNatureIntro.text}
            </p>
            <span className="t-hand" data-reveal>
              {whyNatureIntro.hand}
            </span>
          </div>
          <ol className="index-list">
            {whyNature.map((w, i) => (
              <li key={i} data-reveal>
                <div>
                  <span className="index-list__num">{pad(i + 1)}</span>
                  <span className="stack stack--xs">
                    <span className="t-h3">{w.title}</span>
                    <span className="t-muted">{w.text}</span>
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export async function Journey({ num = 3 }: { num?: number }) {
  const { journey, journeyIntro } = await getSite();
  return (
    <section className="sec ground-sand">
      <div className="wrap stack stack--xl">
        <SecHead num={num} title={journeyIntro.title} hand={journeyIntro.hand} />
        <div className="route-box">
          <span className="route__line" data-grow="x" aria-hidden="true" />
          <ol className="route">
          {journey.map((j, i) => (
            <li key={i} className={`route__stop${i === 0 ? " is-current" : ""}`} data-reveal>
              <span className="route__dot" aria-hidden="true" />
              <span className="t-mono" style={{ color: "var(--laterite)" }}>
                {j.stage}
              </span>
              <span className="t-h3">{j.place}</span>
              <span className="t-muted">{j.text}</span>
            </li>
          ))}
          </ol>
        </div>
        <div className="split-2" style={{ alignItems: "start", paddingTop: "var(--space-l)", borderTop: "1px solid var(--line)" }}>
          <div className="stack stack--s">
            <p className="t-h3 t-italic" data-reveal>
              {journeyIntro.whoList}
            </p>
            <p className="t-muted" data-reveal>
              {journeyIntro.whoText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export async function Founders({ num, title = "Our Founders" }: { num?: number; title?: string | null }) {
  const { founders } = await getSite();
  return (
    <section className="sec ground-paper">
      <div className="wrap">
        {title && num !== undefined && <SecHead num={num} title={title} hand="a brother and sister on the road" />}
        {founders.map((f, i) => (
          <div key={i} className="founder">
            <Photo
              id={f.photo}
              decorative
              className={`founder__photo shard ${i % 2 ? "shard--c" : "shard--b"}`}
              sizes="(max-width: 760px) 100vw, 420px"
              style={{ background: "var(--sand)" }}
            />
            <div className="stack">
              <span className="founder__name" data-split>
                {f.name}
              </span>
              <span className="t-mono" style={{ color: "var(--laterite)" }} data-reveal>
                {f.role}
              </span>
              <p className="t-lead" data-reveal>
                {f.bio}
              </p>
              <p className="t-muted" data-reveal>
                <em>Favourite place in Kenya:</em> [place]
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export async function SupportBlock() {
  const { links, settings } = await getSite();
  return (
    <section className="sec ground-laterite">
      <div className="wrap wrap--mid stack stack--l" style={{ alignItems: "center", textAlign: "center" }}>
        <span className="t-hand" data-reveal>
          every piece counts
        </span>
        <h2 className="t-display" data-split>
          {settings.supportBlock.title}
        </h2>
        <p className="t-lead t-measure" data-reveal>
          {settings.supportBlock.text}
        </p>
        <div className="row" style={{ justifyContent: "center" }} data-reveal>
          <a href={links.buyMeACoffee} className="btn btn--light">
            {settings.supportBlock.coffeeButton}
          </a>
          <Link href="/support#donate" className="btn btn--ghost">
            {settings.supportBlock.donateButton}
          </Link>
        </div>
      </div>
    </section>
  );
}

// ---------- Forms ----------

export const contactTopics = {
  story: "I have a story or knowledge to share",
  work: "Photographs, writing or research to submit",
  visit: "A place you should visit",
  event: "Events and schools",
  partner: "Partnerships and press",
  other: "Something else",
};

export type ContactTopic = keyof typeof contactTopics;

export function isContactTopic(value: unknown): value is ContactTopic {
  return typeof value === "string" && value in contactTopics;
}

export function ContactForm({ topic = "story", extra }: { topic?: ContactTopic; extra?: ReactNode }) {
  return (
    <form className="notebook">
      <div className="grid" style={{ "--grid-min": "240px", "--grid-gap": "var(--space-l)" } as CSSProperties}>
        <label className="field">
          Name
          <input type="text" name="name" autoComplete="name" />
        </label>
        <label className="field">
          Email
          <input type="email" name="email" autoComplete="email" />
        </label>
      </div>
      <label className="field">
        What is it about?
        <select name="topic" defaultValue={topic}>
          {Object.entries(contactTopics).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      {extra}
      <label className="field">
        Message
        <textarea name="message" rows={6} />
      </label>
      <button type="button" className="btn btn--solid" style={{ alignSelf: "flex-start" }}>
        Send it
      </button>
    </form>
  );
}

/**
 * Renders article text written in the admin. Blank lines separate paragraphs,
 * a line starting "## " is a subheading and one starting "> " is a quote.
 */
export function Prose({ text }: { text: string }) {
  const blocks = text
    .replace(/\r\n?/g, "\n")
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);
  return (
    <>
      {blocks.map((block, i) => {
        if (block.startsWith("## ")) return <h2 key={i}>{block.slice(3)}</h2>;
        if (block.startsWith("> ")) return <blockquote key={i}>{block.replace(/^> ?/gm, "")}</blockquote>;
        return <p key={i}>{block}</p>;
      })}
    </>
  );
}

