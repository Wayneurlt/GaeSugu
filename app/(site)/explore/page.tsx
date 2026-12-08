import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/blocks";
import JourneyBand from "@/components/landing/JourneyBand";
import RouteLight from "@/components/landing/RouteLight";
import RouteMap from "@/components/landing/RouteMap";
import s from "@/components/landing/landing.module.css";
import p from "@/components/landing/pages.module.css";
import Photo from "@/components/photo";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Explore Africa · Gae Sugu",
  description: "Africa, piece by piece. Our first journey starts in Kajiado, then western Kenya, then the rest of the continent.",
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Explore: the route across Africa, where we begin, the journey, and the pieces still to come. */
export default async function ExplorePage() {
  const { articlesFor, pages, regions, home, getCategory } = await getSite();
  const explore = pages.explore;
  const route = home.route;
  const [lead, ...more] = articlesFor("travel", "field-notes");

  return (
    <>
      <PageHero title={explore.title} hand={explore.hand} intro={explore.intro} photos={explore.heroPhotos} />

      <div className={s.landing}>
        {/* ============ The route ============ */}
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
                  <a href="#east-africa" data-pick="home" className={s.leg}>
                    <span className={s.legNum}>01</span>
                    <span className={s.legBody}>
                      <span className={`${s.legStatus} ${s.legLive}`}>Underway</span>
                      <span className={s.legName}>Kenya</span>
                      <span className={s.legText}>{route.homeLine}</span>
                    </span>
                  </a>
                </li>
                {regions.map((r, i) => (
                  <li key={r.slug} data-region={r.slug} data-reveal>
                    <a href={`#${r.slug}`} data-pick={r.slug} className={s.leg}>
                      <span className={s.legNum}>{pad(i + 2)}</span>
                      <span className={s.legBody}>
                        <span className={s.legStatus}>Planned</span>
                        <span className={s.legName}>{r.name}</span>
                        <span className={s.legText}>{r.text}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
            <figure className={s.mapFigure} data-reveal="fade">
              <RouteMap regions={regions} homeName="Kenya" />
              <figcaption className={s.caption}>{route.mapCaption}</figcaption>
            </figure>
          </RouteLight>
        </section>

        {/* ============ Where we begin ============ */}
        <section id="east-africa" className={`${s.sec} ${s.dark}`}>
          <div className="wrap">
            <header className={s.secHead}>
              <div>
                <h2 className={s.h2} data-reveal>
                  {explore.eastAfricaTitle}
                </h2>
              </div>
              <Link href="/stories?theme=travel" className={s.arrow}>
                All field notes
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
                    By {lead.author} · {lead.county} · {lead.minutes} min read
                  </span>
                </span>
              </Link>
            )}

            {more.length > 0 && (
              <ol className={s.cards}>
                {more.map((a) => (
                  <li key={a.slug} data-reveal>
                    <Link href={`/stories/${a.slug}`} className={s.card}>
                      <span className={s.cardFrame}>
                        <Photo id={a.photo} decorative className={s.cardPhoto} sizes="(max-width: 700px) 100vw, 25vw" />
                      </span>
                      <span className={s.cardTitle}>{a.title}</span>
                      <span className={s.byline}>
                        {a.author} · {a.minutes} min
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            )}

            <Link href="/photography/gallery/kajiado-pilot" className={`${s.arrow} ${p.after}`} data-reveal>
              See the Kajiado pilot gallery
            </Link>
          </div>
        </section>

        {/* ============ The journey ============ */}
        <JourneyBand />

        {/* ============ The rest of the pot ============ */}
        <section id="regions" className={`${s.sec} ${p.regions}`}>
          <div className="wrap">
            <header className={s.secHead}>
              <div>
                <h2 className={s.h2} data-reveal>
                  {explore.regionsTitle}
                </h2>
                <p className={p.hand} data-reveal>
                  {explore.regionsHand}
                </p>
              </div>
            </header>
            <ol className={p.pieces}>
              {regions.map((r, i) => (
                <li key={r.slug} id={r.slug} className={p.piece} data-reveal>
                  <span className={p.pieceFrame}>
                    <Photo id={r.photo} decorative className={p.fill} sizes="(max-width: 700px) 100vw, 33vw" />
                    <span className={p.pieceNum}>{pad(i + 2)}</span>
                  </span>
                  <span className={p.kicker}>Coming later</span>
                  <h3 className={p.pieceName}>{r.name}</h3>
                  <p className={p.pieceText}>{r.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ Tell us ============ */}
        <section className={`${s.sec} ${s.join}`}>
          <div className={`wrap ${p.cta}`}>
            <h2 className={s.joinTitle} data-reveal>
              {explore.ctaTitle}
            </h2>
            <div className={p.ctaSide}>
              <p className={s.joinText} data-reveal>
                {explore.ctaText}
              </p>
              <Link href="/contact?topic=visit" className={`${s.btn} ${s.btnInk}`} data-reveal>
                {explore.ctaButton}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
