import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/blocks";
import Photo from "@/components/photo";
import s from "@/components/landing/landing.module.css";
import p from "@/components/landing/pages.module.css";
import { getSite } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { getCategory } = await getSite();
  const category = getCategory("photography")!;
  return { title: `${category.label} · Gae Sugu`, description: category.intro };
}

const kindLabel = (kind: string) => (kind === "photo-essay" ? "Photo essay" : "Gallery");

/** Photography: the photo of the week as a large plate, then every gallery and photo essay. */
export default async function PhotographyPage() {
  const { getCategory, galleries, photoOfTheWeek, pastWeeks, photographyContribute, getPhoto } = await getSite();
  const category = getCategory("photography")!;
  const [first, ...others] = galleries;

  return (
    <>
      <PageHero title={category.label} hand={category.tagline} intro={category.intro} photos={category.heroPhotos} />

      <div className={s.landing}>
        {/* ============ Photo of the week ============ */}
        <section className={`${s.sec} ${s.dark} ${s.plate}`}>
          <div className="wrap">
            <header className={s.secHead}>
              <div>
                <h2 className={s.h2} data-reveal>
                  Photo of the week
                </h2>
              </div>
            </header>

            <figure className={s.plateFigure} data-reveal="clip">
              <Photo id={photoOfTheWeek.photo} className={s.platePhoto} sizes="(max-width: 1320px) 100vw, 1270px" priority />
              <figcaption className={s.plateCaption}>
                <span className={s.plateTitle}>{photoOfTheWeek.title}</span>
                <span>
                  {photoOfTheWeek.text} <b>{photoOfTheWeek.county}</b>
                </span>
              </figcaption>
            </figure>

            {pastWeeks.length > 0 && (
              <div className={p.past}>
                <span className={p.pastLabel}>Past weeks</span>
                <div className={s.film}>
                  <ul>
                    {pastWeeks.map((id, i) => (
                      <li key={`${id}-${i}`} data-reveal>
                        <span className={p.pastFrame} title={getPhoto(id)?.alt}>
                          <Photo id={id} decorative className={s.frame} sizes="220px" />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ============ Galleries ============ */}
        <section id="galleries" className={`${s.sec} ${p.galleries}`}>
          <div className="wrap">
            <header className={s.secHead}>
              <div>
                <h2 className={s.h2} data-reveal>
                  Galleries &amp; photo essays
                </h2>
                <p className={p.hand} data-reveal>
                  the pieces, as we find them
                </p>
              </div>
            </header>

            {first && (
              <Link href={`/photography/gallery/${first.slug}`} className={p.feature} data-reveal>
                <span className={p.featureMain}>
                  <Photo id={first.photos[0]} decorative className={p.fill} sizes="(max-width: 900px) 100vw, 60vw" />
                </span>
                <span className={p.featureSide}>
                  <Photo id={first.photos[1]} decorative className={p.fill} sizes="(max-width: 900px) 50vw, 25vw" />
                  <Photo id={first.photos[2]} decorative className={p.fill} sizes="(max-width: 900px) 50vw, 25vw" />
                </span>
                <span className={p.featureBody}>
                  <span className={p.kicker}>
                    {kindLabel(first.kind)} · {first.photos.length} photographs
                  </span>
                  <span className={p.featureTitle}>{first.title}</span>
                  <span className={p.county}>{first.county}</span>
                  <span className={s.arrow}>Open the gallery</span>
                </span>
              </Link>
            )}

            <ul className={p.albums}>
              {others.map((g) => (
                <li key={g.slug} data-reveal>
                  <Link href={`/photography/gallery/${g.slug}`} className={p.album}>
                    <span className={p.albumStack}>
                      <Photo id={g.photos[0]} decorative className={p.fill} sizes="(max-width: 700px) 100vw, 33vw" />
                      <span className={p.albumThumbs}>
                        <Photo id={g.photos[1]} decorative className={p.fill} sizes="120px" />
                        <Photo id={g.photos[2]} decorative className={p.fill} sizes="120px" />
                        <span className={p.more}>+{Math.max(0, g.photos.length - 3)}</span>
                      </span>
                    </span>
                    <span className={p.kicker}>
                      {kindLabel(g.kind)} · {g.photos.length} photographs
                    </span>
                    <span className={p.albumTitle}>{g.title}</span>
                    <span className={p.county}>{g.county}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ Send us your photos ============ */}
        <section className={`${s.sec} ${s.join}`}>
          <div className={`wrap ${p.cta}`}>
            <h2 className={s.joinTitle} data-reveal>
              {photographyContribute.title}
            </h2>
            <div className={p.ctaSide}>
              <p className={s.joinText} data-reveal>
                {photographyContribute.text}
              </p>
              <Link href="/contact?topic=work" className={`${s.btn} ${s.btnInk}`} data-reveal>
                {photographyContribute.button}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
