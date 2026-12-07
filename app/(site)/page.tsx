import type { CSSProperties } from "react";
import Link from "next/link";
import Photo from "@/components/photo";
import ShardHero from "@/components/home/ShardHero";
import HScroll from "@/components/motion/HScroll";
import { SecHead, TagGrid } from "@/components/blocks";
import { PhotoOfTheWeek } from "@/components/photo";
import { getSite } from "@/lib/site";

const pad = (n: number) => String(n).padStart(2, "0");

export default async function Home() {
  const { artefacts, ethics, founders, getCategory, getPhoto, home, links, missionVision, regions } = await getSite();
  const diaspora = getCategory("diaspora")?.topics ?? [];

  return (
    <>
      <ShardHero
        title={home.intro.title}
        pronunciation={home.intro.pronunciation}
        meaning={home.intro.meaning}
        plate={getPhoto(home.hero.photo)?.alt ?? ""}
        explore={home.explore}
        openingPhoto={<Photo id={home.hero.photo} priority decorative sizes="100vw" style={{ position: "absolute", inset: 0 }} />}
        mapPhoto={<Photo id={home.explore.backgroundPhoto} decorative sizes="100vw" style={{ position: "absolute", inset: 0 }} />}
      />

      {/* 01 · Karibu: why the pot is broken */}
      <section id="intro" className="sec ground-night">
        <div className="wrap stack stack--xl">
          <div className="split-2" style={{ alignItems: "start" }}>
            <div className="stack sticky-col">
              <span className="acc" data-reveal="fade">
                <b>Nº 01</b> Karibu
              </span>
              <span className="t-hand" data-reveal>
                {home.intro.welcome} {home.intro.welcomeBold}
              </span>
            </div>
            <div className="stack stack--l">
              {home.intro.paragraphs.map((text, i) => (
                <p key={i} className={i === 0 ? "t-h2" : "t-lead t-muted"} data-reveal>
                  {text}
                </p>
              ))}
              <Link href="/about" className="link-arrow" data-reveal>
                Why we started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · The rest of the pot: regions travel sideways */}
      <HScroll
        className="sec ground-sand"
        label="Regions of Africa we will visit"
        head={
          <div className="wrap">
            <SecHead
              num={2}
              title={home.regions.title}
              hand={home.regions.hand}
              action={
                <Link href="/explore" className="link-arrow">
                  Explore Africa
                </Link>
              }
            />
          </div>
        }
      >
        {regions.map((r, i) => (
          <Link key={r.slug} href={`/explore#${r.slug}`} className="card">
            <Photo
              id={r.photo}
              decorative
              className={`card__photo card__photo--wide shard ${["", "shard--b", "shard--c", "shard--d"][i % 4]}`}
              sizes="380px"
              style={{ background: "var(--sand)" }}
            />
            <span className="card__meta">
              <b>Coming later</b>
              <span>Piece {pad(i + 2)}</span>
            </span>
            <span className="card__title">{r.name}</span>
            <span className="card__text">{r.text}</span>
          </Link>
        ))}
      </HScroll>

      {/* 03 · Culture & Heritage */}
      <section id="culture" className="sec ground-paper">
        <div className="wrap">
          <SecHead
            num={3}
            title={home.culture.title}
            hand={home.culture.hand}
            action={
              <Link href="/history-culture" className="link-arrow">
                All of culture
              </Link>
            }
          />
          <div className="grid grid--s">
            {home.culture.cards.map((c, i) => (
              <Link key={i} href={c.href} className="card" data-reveal>
                <Photo id={c.photo} className="card__photo shard" sizes="(max-width: 700px) 100vw, 320px" style={{ background: "var(--sand)" }} />
                <span className="card__meta">
                  <b>Culture</b>
                  <span>Nº {pad(i + 1)}</span>
                </span>
                <span className="card__title">{c.title}</span>
                <span className="card__text">{c.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · Myth, or meaning? */}
      <section id="myths" className="sec ground-sky">
        <div className="wrap split-2" style={{ alignItems: "start" }}>
          <div className="stack sticky-col">
            <span className="acc" data-reveal="fade">
              <b>Nº 04</b> {home.myths.kicker}
            </span>
            <h2 className="t-display-xl" style={{ color: "var(--maroon)" }} data-split>
              {home.myths.title}
            </h2>
            <p className="t-lead" data-reveal>
              {home.myths.text}
            </p>
          </div>
          <div className="stack stack--l">
            <p className="t-hand" style={{ fontSize: "var(--step-3)", color: "var(--maroon)" }} data-reveal>
              {home.myths.quote}
            </p>
            <ol className="index-list">
              {home.myths.cards.map((m, i) => (
                <li key={i} data-reveal>
                  <Link href={m.href}>
                    <span className="index-list__num">{pad(i + 1)}</span>
                    <span className="stack stack--xs">
                      <span className="t-h3">{m.title}</span>
                      <span className="t-muted">{m.text}</span>
                    </span>
                    <span className="index-list__arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 05 · Who are we? */}
      <section id="identity" className="sec ground-paper">
        <div className="wrap split-2">
          <div className="shard shard--c" style={{ aspectRatio: "4 / 5", position: "relative" }}>
            <div data-parallax="0.18" style={{ position: "absolute", inset: "-10% 0" }}>
              <Photo id={home.identity.photo} sizes="(max-width: 900px) 100vw, 560px" style={{ position: "absolute", inset: 0, background: "var(--sand)" }} />
            </div>
          </div>
          <div className="stack stack--l">
            <span className="acc" data-reveal="fade">
              <b>Nº 05</b> {home.identity.kicker}
            </span>
            <h2 className="t-display t-italic" data-split>
              {home.identity.title}
            </h2>
            <p className="t-lead t-muted" data-reveal>
              {home.identity.text}
            </p>
            <span className="t-hand" style={{ fontSize: "var(--step-3)" }} data-reveal>
              — {home.identity.signature}
            </span>
            <Link href={home.identity.linkHref} className="link-arrow" data-reveal>
              {home.identity.linkText}
            </Link>
          </div>
        </div>
      </section>

      {/* 06 · Biodiversity & Conservation */}
      <section id="biodiversity" className="sec ground-forest">
        <div className="wrap stack stack--xl">
          <SecHead
            num={6}
            title={home.biodiversity.title}
            hand={home.biodiversity.hand}
            action={
              <Link href="/animals-nature" className="link-arrow">
                Animals &amp; nature
              </Link>
            }
          />
          <p className="t-h3 t-measure" style={{ fontWeight: 400 }} data-reveal>
            {home.biodiversity.text}
          </p>
          <Link href={home.biodiversity.spotlight.href} className="specimen" data-reveal>
            <Photo id={home.biodiversity.spotlight.photo} className="specimen__photo" sizes="(max-width: 860px) 100vw, 680px" style={{ background: "var(--sand)" }} />
            <div className="specimen__body">
              <div className="row row--between">
                <span className="t-mono" style={{ color: "var(--acacia)" }}>
                  {home.biodiversity.spotlight.kicker}
                </span>
                <span className="t-mono t-small">Sheet Nº 001</span>
              </div>
              <span className="t-display">{home.biodiversity.spotlight.name}</span>
              <dl>
                <dt>Names</dt>
                <dd>{home.biodiversity.spotlight.otherNames}</dd>
                <dt>Field notes</dt>
                <dd style={{ fontStyle: "normal" }}>{home.biodiversity.spotlight.text}</dd>
              </dl>
              <div className="row row--between" style={{ marginTop: "auto" }}>
                <span className="specimen__scale" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </span>
                <span className="link-arrow">Read the sheet</span>
              </div>
            </div>
          </Link>
          <div className="grid">
            {home.biodiversity.stories.map((b, i) => (
              <Link key={i} href={b.href} className="card" data-reveal>
                <Photo id={b.photo} className="card__photo card__photo--wide shard" sizes="(max-width: 900px) 100vw, 420px" style={{ background: "var(--sand)" }} />
                <span className="card__meta">
                  <b>{b.kicker}</b>
                </span>
                <span className="card__title">{b.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · Black & African Diaspora */}
      <section id="diaspora" className="sec ground-cream">
        <div className="wrap">
          <SecHead
            num={7}
            title={home.diaspora.title}
            action={
              <Link href="/diaspora" className="link-arrow">
                Find your way home
              </Link>
            }
          />
          <p className="t-lead t-muted t-measure" style={{ marginBottom: "var(--space-xl)" }} data-reveal>
            {home.diaspora.text}
          </p>
          <TagGrid items={diaspora.map((t) => ({ title: t.label, text: t.intro, href: `/diaspora/${t.slug}` }))} />
        </div>
      </section>

      {/* 08 · The Archive */}
      <section id="archive" className="sec ground-paper">
        <div className="wrap stack stack--xl">
          <SecHead num={8} title={home.archive.title} hand={home.archive.hand} />

          <div id="articles" className="stack stack--l">
            <div className="row row--between">
              <h3 className="t-h3">{home.archive.articlesTitle}</h3>
              <Link href="/articles" className="link-arrow">
                See all
              </Link>
            </div>
            <div className="grid">
              {home.archive.articles.map((a, i) => (
                <Link key={i} href={a.href} className="card" data-reveal>
                  <Photo id={a.photo} className="card__photo shard" sizes="(max-width: 900px) 100vw, 420px" style={{ background: "var(--sand)" }} />
                  <span className="card__meta">
                    <b>{a.kicker}</b>
                    <span>Nº {pad(i + 1)}</span>
                  </span>
                  <span className="card__title">{a.title}</span>
                  <span className="card__byline">{a.byline}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div id="gallery">
        <PhotoOfTheWeek />
      </div>

      <section className="sec ground-paper">
        <div className="wrap stack stack--2xl" style={{ "--stack": "var(--space-2xl)" } as CSSProperties}>
          <div className="stack stack--l">
            <div className="row row--between">
              <h3 className="t-h3">{home.archive.photographyTitle}</h3>
              <Link href="/photography" className="link-arrow">
                All photographs
              </Link>
            </div>
            <div className="grid grid--s">
              {home.archive.galleryStrip.map((g, i) => (
                <Link key={i} href={g.href} className="card" data-reveal aria-label={getPhoto(g.photo)?.alt ?? "Gallery"}>
                  <Photo id={g.photo} className="card__photo shard" sizes="(max-width: 900px) 50vw, 300px" style={{ background: "var(--sand)" }} />
                  <span className="card__byline">Plate {pad(i + 1)}</span>
                </Link>
              ))}
            </div>
          </div>

          <div id="documentaries" className="stack stack--l">
            <div className="row row--between">
              <h3 className="t-h3">{home.archive.documentariesTitle}</h3>
              <a href={links.youtube} className="link-arrow">
                {home.archive.documentariesLinkText}
              </a>
            </div>
            <div className="grid grid--l">
              {home.archive.documentaries.map((d, i) => (
                <Link key={i} href={d.href} className="card" data-reveal>
                  <div className="card__photo card__photo--wide shard shard--b" style={{ aspectRatio: "16 / 9" }}>
                    <Photo id={d.photo} sizes="(max-width: 900px) 100vw, 640px" style={{ position: "absolute", inset: 0, background: "var(--olive)" }} />
                    <span className="play" aria-hidden="true">
                      <span>▶</span>
                    </span>
                  </div>
                  <span className="card__title">{d.title}</span>
                </Link>
              ))}
            </div>
          </div>

          <div id="artefacts" className="stack stack--l">
            <div className="row row--between">
              <h3 className="t-h3">{home.archive.artefactsTitle}</h3>
              <Link href="/artefacts" className="link-arrow">
                The collection
              </Link>
            </div>
            <div className="grid grid--s">
              {artefacts.map((a, i) => (
                <Link key={a.slug} href={`/artefacts#${a.slug}`} className="card" data-reveal>
                  <Photo id={a.photo} className="card__photo shard" sizes="(max-width: 900px) 100vw, 320px" style={{ background: "var(--sand)" }} />
                  <span className="card__meta">
                    <b>Object Nº {pad(i + 1)}</b>
                  </span>
                  <span className="card__title">{a.name}</span>
                  <span className="card__byline">
                    {a.community} · {a.county}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 09 · Get involved */}
      <section id="involved" className="sec ground-forest" style={{ "--ticket-ground": "var(--forest)" } as CSSProperties}>
        <div className="wrap wrap--mid stack stack--xl">
          <SecHead num={9} title={home.involved.title} />
          <div id="events" className="stack stack--l">
            <span className="acc" data-reveal="fade">
              <b>{home.involved.eventsTitle}</b>
            </span>
            <div className="tickets">
              {home.involved.events.map((e, i) => (
                <div key={i} className="ticket" data-reveal>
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
                    <Link href={e.href} className="btn btn--solid">
                      {e.buttonText}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div id="contribute" className="row row--between" style={{ alignItems: "end", paddingTop: "var(--space-xl)", borderTop: "1px solid var(--line)" }}>
            <div className="stack stack--s">
              <h3 className="t-h2" data-split>
                {home.involved.contributeTitle}
              </h3>
              <p className="t-muted" data-reveal>
                {home.involved.contributeText}
              </p>
            </div>
            <div data-reveal>
              <Link href="/contribute" className="btn btn--sun">
                {home.involved.contributeButton}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="sec ground-sand">
        <div className="wrap wrap--mid stack stack--l" style={{ alignItems: "center", textAlign: "center" }}>
          <span className="acc" data-reveal="fade">
            <b>The monthly letter</b>
          </span>
          <h2 className="t-display" data-split>
            {home.newsletter.title}
          </h2>
          <p className="t-lead t-muted t-measure" data-reveal>
            {home.newsletter.text}
          </p>
          <form className="inline-form" data-reveal aria-label="Newsletter">
            <label htmlFor="home-email" className="sr-only">
              Email address
            </label>
            <input id="home-email" type="email" placeholder="Your email address" />
            <button type="button" className="btn btn--sun">
              {home.newsletter.button}
            </button>
          </form>
        </div>
      </section>

      {/* 10 · About */}
      <section id="about" className="sec ground-paper">
        <div className="wrap stack stack--xl">
          <SecHead
            num={10}
            title={home.about.title}
            action={
              <Link href="/about" className="link-arrow">
                Our story
              </Link>
            }
          />
          <div id="mission" className="split-2" style={{ alignItems: "start" }}>
            {missionVision.map((m) => (
              <div key={m.kicker} className="stack stack--s" data-reveal>
                <span className="acc">
                  <b>{m.kicker}</b>
                </span>
                <p className="t-h3 t-italic" style={{ fontWeight: 400 }}>
                  “{m.text}”
                </p>
              </div>
            ))}
          </div>
          <div id="founders" className="stack stack--l">
            <span className="acc" data-reveal="fade">
              <b>{home.about.foundersTitle}</b>
            </span>
            <div className="grid grid--l">
              {founders.map((f, i) => (
                <Link key={f.name} href="/founders" className="card" data-reveal style={{ display: "grid", gridTemplateColumns: "minmax(120px, 2fr) 3fr", gap: "var(--space-m)", alignItems: "center" }}>
                  <Photo id={f.photo} decorative className={`shard ${i ? "shard--c" : "shard--b"}`} sizes="200px" style={{ aspectRatio: "4 / 5", background: "var(--sand)" }} />
                  <span className="stack stack--xs">
                    <span className="t-display">{f.name}</span>
                    <span className="t-mono" style={{ color: "var(--laterite)" }}>
                      {f.role}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <div id="ethics" className="stack stack--l">
            <span className="acc" data-reveal="fade">
              <b>{home.about.ethicsTitle}</b>
            </span>
            <TagGrid items={ethics.map((e) => ({ kicker: e.kicker, text: e.text }))} min={240} />
          </div>
        </div>
      </section>

      {/* Support */}
      <section id="support" className="sec ground-laterite">
        <div className="wrap wrap--mid stack stack--l" style={{ alignItems: "center", textAlign: "center" }}>
          <span className="t-hand" data-reveal>
            every piece counts
          </span>
          <h2 className="t-display-xl" data-split>
            {home.support.title}
          </h2>
          <p className="t-lead t-measure" data-reveal>
            {home.support.text}
          </p>
          <div className="row" style={{ justifyContent: "center" }} data-reveal>
            <a href={links.buyMeACoffee} className="btn btn--light">
              {home.support.coffeeButton}
            </a>
            <Link href="/support#donate" className="btn btn--ghost">
              {home.support.donateButton}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
