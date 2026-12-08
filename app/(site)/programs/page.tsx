import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/blocks";
import Photo from "@/components/photo";
import s from "@/components/landing/landing.module.css";
import p from "@/components/landing/pages.module.css";
import { getSite } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { programsPage } = await getSite();
  return { title: `${programsPage.title} · Gae Sugu`, description: programsPage.intro };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Every program as a large feature: photos, number, status and the way in. Programs are added in the admin. */
export default async function ProgramsPage() {
  const { programs, programsPage } = await getSite();
  return (
    <>
      <PageHero title={programsPage.title} intro={programsPage.intro} photos={programsPage.heroPhotos} />

      <div className={s.landing}>
        <section className={`${s.sec} ${p.programs}`}>
          <div className={`wrap ${p.programList}`}>
            {programs.map((pr, i) => {
              const [a, b, c] = pr.heroPhotos ?? [];
              return (
                <article key={pr.slug} className={`${p.program} ${i % 2 ? p.programFlip : ""}`}>
                  <Link href={`/programs/${pr.slug}`} className={p.programPhotos} aria-label={pr.title} data-reveal="clip">
                    <span className={p.programMain}>
                      <Photo id={a} decorative className={p.fill} sizes="(max-width: 900px) 100vw, 40vw" />
                    </span>
                    <span className={p.programSide}>
                      <Photo id={b} decorative className={p.fill} sizes="(max-width: 900px) 50vw, 20vw" />
                      <Photo id={c} decorative className={p.fill} sizes="(max-width: 900px) 50vw, 20vw" />
                    </span>
                    <span className={s.corners} aria-hidden="true" />
                  </Link>

                  <div className={p.programBody}>
                    <div className={p.programTop} data-reveal>
                      <span className={p.programNum}>{pad(i + 1)}</span>
                      {pr.status && <span className={s.tagSun}>{pr.status}</span>}
                    </div>
                    <h2 className={p.programTitle} data-reveal>
                      <Link href={`/programs/${pr.slug}`}>{pr.title}</Link>
                    </h2>
                    <p className={p.programText} data-reveal>
                      {pr.summary}
                    </p>
                    <div className={p.programActions} data-reveal>
                      <Link href={`/programs/${pr.slug}#register`} className={`${s.btn} ${s.btnSun}`}>
                        {pr.button}
                      </Link>
                      <Link href={`/programs/${pr.slug}`} className={s.arrow}>
                        {programsPage.readMore}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className={`${s.sec} ${s.join}`}>
          <div className={`wrap ${p.cta}`}>
            <h2 className={s.joinTitle} data-reveal>
              {programsPage.ctaTitle}
            </h2>
            <div className={p.ctaSide}>
              <p className={s.joinText} data-reveal>
                {programsPage.ctaText}
              </p>
              <Link href="/contact" className={`${s.btn} ${s.btnInk}`} data-reveal>
                {programsPage.ctaButton}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
