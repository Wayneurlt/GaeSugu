import type { CSSProperties } from "react";
import Link from "next/link";
import Photo from "@/components/photo";
import RouteLight from "@/components/landing/RouteLight";
import RouteMap from "@/components/landing/RouteMap";
import { landingFonts } from "@/components/landing/fonts";
import s from "@/components/landing/landing.module.css";
import { getSite } from "@/lib/site";

const pad = (n: number) => String(n).padStart(2, "0");
const unique = <T,>(list: (T | undefined)[]) => [...new Set(list.filter((x): x is T => Boolean(x)))];

/** Each mosaic column holds this many photos (shown twice, so the drift can loop). */
const PER_COLUMN = 3;
const COLUMNS = 4;

export default async function Home() {
  const site = await getSite();
  const { home, articles, regions, photoList, photoOfTheWeek, links, getCategory, getPhoto } = site;

  // Hero mosaic: the photos chosen in the admin (topped up from the library if there are too few), dealt into columns.
  const pool = unique<string>([...home.hero.mosaicPhotos, ...photoList.map((p) => p.id)]).slice(0, PER_COLUMN * COLUMNS);
  const columns = Array.from({ length: COLUMNS }, (_, c) => pool.filter((_, i) => i % COLUMNS === c));

  const [lead, ...rest] = articles;
  const shortlist = rest.slice(0, 4);
  const { hero, idea, numbers, route, stories, species, join } = home;

  const stats = [
    { value: photoList.length, label: numbers.photographs },
    { value: articles.length, label: numbers.stories },
    { value: regions.length + 1, label: numbers.regions },
    { value: numbers.countriesCount, label: numbers.countries },
  ];

  return (
    <div className={`${s.landing} ${landingFonts}`} data-landing>
      {/* ============ I. Cover ============ */}
      <section className={s.hero} aria-labelledby="hero-title">
        <div className={s.mosaic} aria-hidden="true">
          {columns.map((col, c) => (
            <div key={c} className={s.column} style={{ "--drift": `${70 + c * 9}s`, "--delay": `${-c * 13}s` } as CSSProperties}>
              <div className={`${s.track} ${c % 2 ? s.trackDown : ""}`}>
                {[...col, ...col].map((id, i) => (
                  <Photo key={`${id}-${i}`} id={id} decorative priority={i === 0} className={s.tile} sizes="(max-width: 600px) 50vw, (max-width: 900px) 34vw, 25vw" />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className={s.scrim} aria-hidden="true" />

        <div className={`wrap ${s.heroInner}`}>

          <div className={s.heroMain}>
            <h1 id="hero-title" className={`${s.heroTitle} ${s.rise}`} style={{ "--d": "0.25s" } as CSSProperties}>
              {hero.title}
            </h1>
            <p className={`${s.heroDef} ${s.rise}`} style={{ "--d": "0.45s" } as CSSProperties}>
              <span>{hero.pronunciation}</span>, {hero.meaning}
            </p>
            <div className={`${s.heroActions} ${s.rise}`} style={{ "--d": "0.6s" } as CSSProperties}>
              <a href="#dispatch" className={`${s.btn} ${s.btnSun}`}>
                {hero.beginButton}
              </a>
              <Link href="/explore" className={`${s.btn} ${s.btnGhost}`}>
                {hero.exploreButton}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ II. The idea ============ */}
      <section id="dispatch" className={`${s.sec} ${s.idea}`}>
        <div className={`wrap ${s.ideaGrid}`}>
          <aside className={s.entry} data-reveal>
            <p className={s.entryWord}>
              Gae<span aria-hidden="true">.</span>
            </p>
            <p className={s.entryPron}>
              {hero.pronunciation} <i>noun</i>
            </p>
            <p className={s.entryMeaning}>{hero.meaning}.</p>
          </aside>

          <div className={s.ideaBody}>
            {idea.paragraphs.map((text, i) =>
              i === 0 ? (
                <p key={i} className={s.statement} data-reveal>
                  {text}
                </p>
              ) : (
                <p key={i} className={s.body} data-reveal>
                  {text}
                </p>
              ),
            )}
            <p className={s.welcome} data-reveal>
              {idea.welcome} <mark>{idea.welcomeBold}</mark>
            </p>
            <Link href="/about" className={s.arrow} data-reveal>
              {idea.linkText}
            </Link>
          </div>
        </div>
      </section>

      <section className={s.tally} aria-label="The archive so far">
        <dl className={`wrap ${s.stats}`}>
          {stats.map((x) => (
            <div key={x.label} className={s.stat} data-reveal>
              <dt>{x.label}</dt>
              <dd>{pad(x.value)}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ============ III. The route ============ */}
      <section id="route" className={`${s.sec} ${s.route}`}>
        <RouteLight className={`wrap ${s.routeGrid}`}>
          <div className={s.routeText}>
            <h2 className={s.h2} data-reveal>
              {route.titleFirstLine} <em>{route.titleItalicWord}</em> {route.titleRest}
            </h2>
            <p className={s.body} data-reveal>
              {route.text}
            </p>

            <ol className={s.legs}>
              <li data-region="home" data-reveal>
                <Link href="/explore" data-pick="home" className={s.leg}>
                  <span className={s.legNum}>01</span>
                  <span className={s.legBody}>
                    <span className={`${s.legStatus} ${s.legLive}`}>Underway</span>
                    <span className={s.legName}>Kenya</span>
                    <span className={s.legText}>{route.homeLine}</span>
                  </span>
                </Link>
              </li>
              {regions.map((r, i) => (
                <li key={r.slug} data-region={r.slug} data-reveal>
                  <Link href={`/explore#${r.slug}`} data-pick={r.slug} className={s.leg}>
                    <span className={s.legNum}>{pad(i + 2)}</span>
                    <span className={s.legBody}>
                      <span className={s.legStatus}>Planned</span>
                      <span className={s.legName}>{r.name}</span>
                      <span className={s.legText}>{r.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>

          <figure className={s.mapFigure} data-reveal="fade">
            <RouteMap regions={regions} homeName="Kenya" />
            <figcaption className={s.caption}>
              {route.mapCaption}
            </figcaption>
          </figure>
        </RouteLight>
      </section>

      {/* ============ IV. Stories ============ */}
      <section id="stories" className={`${s.sec} ${s.dark}`}>
        <div className="wrap">
          <header className={s.secHead}>
            <div>
              <h2 className={s.h2} data-reveal>
                {stories.title}
              </h2>
            </div>
            <Link href="/stories" className={s.arrow}>
              {stories.linkText}
            </Link>
          </header>

          {lead && (
            <Link href={`/stories/${lead.slug}`} className={s.lead} data-reveal>
              <Photo id={lead.photo} className={s.leadPhoto} sizes="(max-width: 1320px) 100vw, 1270px" style={{ position: "absolute", inset: 0 }} />
              <span className={s.leadShade} aria-hidden="true" />
              <span className={s.leadBody}>
                <span className={s.tagSun}>{getCategory(lead.category)?.label ?? lead.category}</span>
                <span className={s.leadTitle}>{lead.title}</span>
                <span className={s.leadExcerpt}>{lead.excerpt}</span>
                <span className={s.byline}>
                  By {lead.author} · {lead.minutes} min read
                </span>
              </span>
            </Link>
          )}

          <ol className={s.cards}>
            {shortlist.map((a, i) => (
              <li key={a.slug} data-reveal>
                <Link href={`/stories/${a.slug}`} className={s.card}>
                  <span className={s.cardFrame}>
                    <Photo id={a.photo} decorative className={s.cardPhoto} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                  </span>
                  <span className={s.cardKicker}>{getCategory(a.category)?.label ?? a.category}</span>
                  <span className={s.cardTitle}>{a.title}</span>
                  <span className={s.byline}>
                    {a.author} · {a.minutes} min
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <figure className={s.quote} data-reveal>
            <blockquote>
              <p>{stories.quote}</p>
            </blockquote>
            <figcaption>{stories.quoteCaption}</figcaption>
          </figure>

          <div className={s.themes}>
            <h3 className={s.themesTitle} data-reveal>
              {stories.themesTitle}
            </h3>
            <ul>
              {stories.themes.map((c, i) => (
                <li key={`${i}-${c.title}`} data-reveal>
                  <Link href={c.href} className={s.theme}>
                    <span className={s.themeTitle}>{c.title}</span>
                    <span className={s.themeText}>{c.text}</span>
                    <span className={s.themeThumb} aria-hidden="true">
                      <Photo id={c.photo} decorative sizes="160px" style={{ position: "absolute", inset: 0 }} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ V. Field guide ============ */}
      <section id="species" className={`${s.sec} ${s.guide}`}>
        <div className={`wrap ${s.guideGrid}`}>
          <figure className={s.specimen} data-reveal="clip">
            <Photo id={species.photo} className={s.specimenPhoto} sizes="(max-width: 900px) 100vw, 50vw" />
            <span className={s.corners} aria-hidden="true" />
          </figure>

          <div className={s.guideBody}>
            <p className={s.guideIntro} data-reveal>
              {species.intro}
            </p>

            <div className={s.label} data-reveal>
              <span className={s.labelHead}>{species.cardHeading}</span>
              <p className={s.labelName}>{species.name}</p>
              <dl>
                <div>
                  <dt>Also called</dt>
                  <dd>{species.otherNames}</dd>
                </div>
                <div>
                  <dt>Field notes</dt>
                  <dd>{species.notes}</dd>
                </div>
              </dl>
              <Link href={species.href} className={s.arrow}>
                {species.linkText}
              </Link>
            </div>

            <ul className={s.trails}>
              {species.stories.map((b) => (
                <li key={`${b.title}-${b.photo}`} data-reveal>
                  <Link href={b.href} className={s.trail}>
                    <Photo id={b.photo} decorative className={s.trailPhoto} sizes="200px" />
                    <span>{b.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ VI. Photo of the week ============ */}
      <section id="plate" className={`${s.sec} ${s.dark} ${s.plate}`}>
        <div className="wrap">
          <header className={s.secHead}>
            <div>
              <h2 className={s.h2} data-reveal>
                {home.photoOfTheWeek.title}
              </h2>
            </div>
            <Link href="/photography" className={s.arrow}>
              {home.photoOfTheWeek.linkText}
            </Link>
          </header>

          <figure className={s.plateFigure} data-reveal="clip">
            <Photo id={photoOfTheWeek.photo} className={s.platePhoto} sizes="(max-width: 1320px) 100vw, 1270px" />
            <figcaption className={s.plateCaption}>
              <span className={s.plateTitle}>{photoOfTheWeek.title}</span>
              <span>
                {photoOfTheWeek.text} <b>{photoOfTheWeek.county}</b>
              </span>
            </figcaption>
          </figure>

          <div className={s.film}>
            <ul>
              {home.photoOfTheWeek.filmStrip.map((g, i) => (
                <li key={i} data-reveal>
                  <Link href={g.href} aria-label={getPhoto(g.photo)?.alt ?? "Gallery"}>
                    <Photo id={g.photo} decorative className={s.frame} sizes="220px" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ VII. Join ============ */}
      <section id="join" className={`${s.sec} ${s.join}`}>
        <div className="wrap">
          <header className={s.joinHead}>
            <h2 className={s.joinTitle} data-reveal>
              {join.title}
            </h2>
            <p className={s.joinText} data-reveal>
              {join.text}
            </p>
          </header>

          <div className={s.joinGrid}>
            <div className={s.joinCol} data-reveal>
              <h3>{join.contributeTitle}</h3>
              <p>{join.contributeText}</p>
              <Link href="/contact?topic=work" className={`${s.btn} ${s.btnInk}`}>
                {join.contributeButton}
              </Link>
            </div>

            <div className={s.joinCol} data-reveal>
              <h3>{join.fundTitle}</h3>
              <p>{join.fundText}</p>
              <div className={s.joinActions}>
                <a href={links.buyMeACoffee} className={`${s.btn} ${s.btnInk}`}>
                  {join.coffeeButton}
                </a>
                <Link href="/support#donate" className={`${s.btn} ${s.btnLine}`}>
                  {join.donateButton}
                </Link>
              </div>
            </div>

            <div className={s.joinCol} data-reveal>
              <h3>{join.aboutTitle}</h3>
              <p>{join.aboutText}</p>
              <Link href="/about" className={`${s.btn} ${s.btnLine}`}>
                {join.aboutButton}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
