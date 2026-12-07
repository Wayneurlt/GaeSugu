import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import Photo from "./photo";
import { type Article, type GaeEvent, type Topic } from "@/lib/site";
import { getSite } from "@/lib/site";

const pad = (n: number) => String(n).padStart(2, "0");

// ---------- Footer ----------

/** "GAE", cracked like a pot and set back together. */
function CrackedWord() {
  return (
    <svg viewBox="0 0 1000 250" className="footer__word" role="img" aria-label="Gae">
      <text
        x="500"
        y="228"
        textAnchor="middle"
        fill="currentColor"
        style={{ fontFamily: "var(--font-display), serif", fontWeight: 500, fontSize: 300, letterSpacing: "0.12em" }}
      >
        GAE
      </text>
      <g fill="none" stroke="var(--night)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M150 20 L210 90 L190 140 L260 190 L240 250" />
        <path d="M210 90 L300 110" />
        <path d="M430 0 L470 70 L440 120 L520 160 L500 250" />
        <path d="M470 70 L560 60" />
        <path d="M720 10 L700 80 L760 130 L730 180 L790 250" />
        <path d="M760 130 L850 120" />
      </g>
    </svg>
  );
}

export async function Footer() {
  const { links, settings } = await getSite();
  return (
    <footer id="contact" className="footer ground-night contours">
      <div className="wrap">
        <div className="footer__top">
          <div className="stack">
            <span className="acc">
              <b>Karibu</b> nyumbani
            </span>
            <p className="t-h2">
              Every story we keep is <em>one more piece</em> of the pot.
            </p>
            <form className="inline-form" aria-label="Newsletter">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input id="footer-email" type="email" placeholder="Your email, for the monthly letter" />
              <button type="button" className="btn btn--sun">
                {settings.newsletterBlock.button}
              </button>
            </form>
          </div>
          <nav aria-label="Footer" className="footer__cols">
            <div className="stack stack--s">
              <span className="field-data" style={{ color: "var(--sunlit)" }}>
                Explore
              </span>
              <ul>
                <li><Link href="/explore">Explore Africa</Link></li>
                <li><Link href="/history-culture">Culture &amp; Heritage</Link></li>
                <li><Link href="/animals-nature">Animals &amp; Nature</Link></li>
                <li><Link href="/diaspora">Diaspora</Link></li>
              </ul>
            </div>
            <div className="stack stack--s">
              <span className="field-data" style={{ color: "var(--sunlit)" }}>
                The archive
              </span>
              <ul>
                <li><Link href="/archive">The Archive</Link></li>
                <li><Link href="/articles">Stories</Link></li>
                <li><Link href="/photography">Photography</Link></li>
                <li><Link href="/videos">Videos</Link></li>
                <li><Link href="/artefacts">Artefacts</Link></li>
              </ul>
            </div>
            <div className="stack stack--s">
              <span className="field-data" style={{ color: "var(--sunlit)" }}>
                Take part
              </span>
              <ul>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/founders">Founders</Link></li>
                <li><Link href="/events">Events</Link></li>
                <li><Link href="/contribute">Contribute</Link></li>
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="/support">Support</Link></li>
              </ul>
            </div>
            <div className="stack stack--s">
              <span className="field-data" style={{ color: "var(--sunlit)" }}>
                Follow
              </span>
              <ul>
                <li><a href={links.instagram}>Instagram</a></li>
                <li><a href={links.tiktok}>TikTok</a></li>
                <li><a href={links.youtube}>YouTube</a></li>
              </ul>
            </div>
          </nav>
        </div>
        <CrackedWord />
        <div className="footer__bottom field-data" style={{ opacity: 0.7 }}>
          <span>{settings.footer.note}</span>
          <span>A living archive · Kenya → Africa</span>
        </div>
      </div>
    </footer>
  );
}

// ---------- Headings ----------

type Crumb = { label: string; href?: string };

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <Link href="/">Home</Link>
      {items.map((c) => (
        <span key={c.label} style={{ display: "contents" }}>
          <span aria-hidden="true">/</span>
          {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  hand,
  crumbs,
  num,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  hand?: string;
  crumbs?: Crumb[];
  /** Catalogue number shown in the label. */
  num?: number;
}) {
  return (
    <section className="page-hero">
      <div className="wrap">
        {crumbs && <Crumbs items={crumbs} />}
        <div className="page-hero__grid">
          <div className="stack">
            <span className="acc" data-reveal="fade">
              <b>Gae · Nº {pad(num ?? 1)}</b> {eyebrow ?? crumbs?.at(-1)?.label ?? ""}
            </span>
            <h1 className="page-hero__title" data-split>
              {title}
            </h1>
          </div>
          {(hand || intro) && (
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
          )}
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
      <span className="sec-head__num" data-reveal="fade">
        Nº {typeof num === "number" ? pad(num) : num}
      </span>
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

export function TopicChips({ base, topics, active }: { base: string; topics: Topic[]; active?: string }) {
  return (
    <nav aria-label="Topics" className="filters">
      <Link href={base} aria-current={!active ? "page" : undefined}>
        All
      </Link>
      {topics.map((t) => (
        <Link key={t.slug} href={`${base}/${t.slug}`} aria-current={active === t.slug ? "page" : undefined}>
          {t.label}
        </Link>
      ))}
    </nav>
  );
}

// ---------- Cards ----------

export async function ArticleCard({ article, index }: { article: Article; index?: number }) {
  const { getCategory } = await getSite();
  const category = getCategory(article.category);
  const topic = category?.topics.find((t) => t.slug === article.topic);
  return (
    <Link href={`/articles/${article.slug}`} className="card" data-reveal>
      <Photo
        id={article.photo}
        className="card__photo shard"
        sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 420px"
        style={{ background: "var(--sand)" }}
      />
      <span className="card__meta">
        <b>{topic?.label ?? category?.label}</b>
        {index !== undefined && <span>Nº {pad(index + 1)}</span>}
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
        <Link href="/newsletter" className="link-arrow">
          Get the newsletter
        </Link>
      </div>
    );
  }
  return (
    <div className="grid">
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
            <span className="t-mono">{t.kicker ?? `Nº ${pad(i + 1)}`}</span>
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

export function EventList({ items }: { items: GaeEvent[] }) {
  return (
    <div className="tickets">
      {items.map((e) => (
        <div key={e.slug} className="ticket" data-reveal>
          <div className="ticket__date">
            <span className="ticket__day">{e.day}</span>
            <span className="ticket__month">{e.month}</span>
          </div>
          <div className="ticket__body">
            <span className="t-mono" style={{ color: "var(--laterite)" }}>
              {e.kicker}
            </span>
            <span className="card__title">{e.title}</span>
            <span className="t-muted">{e.meta}</span>
          </div>
          <div className="ticket__stub">
            <Link href="/contact?topic=event" className="btn btn--solid">
              {e.cta}
            </Link>
          </div>
        </div>
      ))}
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
            <span className="acc" data-reveal="fade">
              <b>Nº {pad(num)}</b> {whyNatureIntro.kicker}
            </span>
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
          <span className="acc" data-reveal="fade">
            <b>{journeyIntro.whoKicker}</b>
          </span>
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
              <span className="acc" data-reveal="fade">
                <b>Founder Nº {pad(i + 1)}</b>
              </span>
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

export async function NewsletterBlock() {
  const { settings } = await getSite();
  return (
    <section className="sec ground-lake">
      <div className="wrap wrap--mid stack stack--l" style={{ alignItems: "center", textAlign: "center" }}>
        <span className="acc" data-reveal="fade">
          <b>The monthly letter</b>
        </span>
        <h2 className="t-display" data-split>
          Stories from home, <em>in your inbox.</em>
        </h2>
        <p className="t-lead t-muted t-measure" data-reveal>
          {settings.newsletterBlock.text}
        </p>
        <form className="inline-form" data-reveal aria-label="Newsletter">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input id="newsletter-email" type="email" placeholder="Your email address" />
          <button type="button" className="btn btn--sun">
            {settings.newsletterBlock.button}
          </button>
        </form>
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

