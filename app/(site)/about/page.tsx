import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/photo";
import Cover from "@/components/landing/Cover";
import s from "@/components/landing/landing.module.css";
import a from "@/components/landing/about.module.css";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "About · Gae Sugu",
  description: "What a gae is, why we started, and why our work is rooted in nature.",
};

const pad = (n: number) => String(n).padStart(2, "0");

/** About: the same field-journal look as the home page, told as the story of Gae. */
export default async function AboutPage() {
  const { ethics, missionVision, pages, home, whyNature, whyNatureIntro, journey, journeyIntro, founders, settings, links } = await getSite();
  const about = pages.about;
  const [statement, ...rest] = about.paragraphs;

  return (
    <div className={s.landing} data-landing>
      {/* ============ Cover ============ */}
      <Cover photos={about.heroPhotos} seed="about" size="full" labelledBy="about-title">
        <div className={s.heroMain}>
          <h1 id="about-title" className={`${s.heroTitle} ${s.rise}`} style={{ "--d": "0.2s", maxWidth: "13ch" } as CSSProperties}>
            {about.title}
          </h1>
          <p className={`${s.heroDef} ${s.rise}`} style={{ "--d": "0.4s" } as CSSProperties}>
            <span>{home.hero.pronunciation}</span>, {home.hero.meaning}
          </p>
          <div className={`${s.heroActions} ${s.rise}`} style={{ "--d": "0.55s" } as CSSProperties}>
            <a href="#founders" className={`${s.btn} ${s.btnSun}`}>
              Meet the founders
            </a>
            <a href="#ethics" className={`${s.btn} ${s.btnGhost}`}>
              How we work
            </a>
          </div>
        </div>
      </Cover>

      {/* ============ Why we started ============ */}
      <section className={`${s.sec} ${s.idea}`}>
        <div className={`wrap ${s.ideaGrid}`}>
          <aside className={s.entry} data-reveal>
            <p className={s.entryWord}>
              Gae<span aria-hidden="true">.</span>
            </p>
            <p className={s.entryPron}>
              {home.hero.pronunciation} <i>noun</i>
            </p>
            <p className={s.entryMeaning}>{home.hero.meaning}.</p>
          </aside>
          <div className={s.ideaBody}>
            {statement && (
              <p className={s.statement} data-reveal>
                {statement}
              </p>
            )}
            {rest.map((text, i) => (
              <p key={i} className={s.body} data-reveal>
                {text}
              </p>
            ))}
            <Link href="/stories" className={s.arrow} data-reveal>
              Read the stories
            </Link>
          </div>
        </div>
      </section>

      {/* ============ Mission and vision ============ */}
      <section id="mission" className={`${s.sec} ${s.dark}`}>
        <div className={`wrap ${a.mv}`}>
          {missionVision.map((m) => (
            <figure key={m.kicker} className={a.mvItem} data-reveal>
              <figcaption className={a.label}>{m.kicker}</figcaption>
              <blockquote>
                <p>“{m.text}”</p>
              </blockquote>
            </figure>
          ))}
        </div>
      </section>

      {/* ============ Why nature ============ */}
      <section className={`${s.sec} ${a.nature}`}>
        <div className={`wrap ${a.natureGrid}`}>
          <div className={a.natureHead}>
            <span className={a.labelSun} data-reveal>
              {whyNatureIntro.kicker}
            </span>
            <h2 className={s.h2} data-reveal>
              {whyNatureIntro.title}
            </h2>
            <p className={s.body} data-reveal>
              {whyNatureIntro.text}
            </p>
            <p className={a.hand} data-reveal>
              {whyNatureIntro.hand}
            </p>
          </div>
          <ol className={a.natureList}>
            {whyNature.map((w, i) => (
              <li key={i} data-reveal>
                <span className={a.natureNum}>{pad(i + 1)}</span>
                <span className={a.natureTitle}>{w.title}</span>
                <span className={a.natureText}>{w.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ The journey ============ */}
      <section id="journey" className={`${s.sec} ${a.journey}`}>
        <div className="wrap">
          <header className={s.secHead}>
            <div>
              <h2 className={s.h2} data-reveal>
                {journeyIntro.title}
              </h2>
              <p className={a.hand} data-reveal>
                {journeyIntro.hand}
              </p>
            </div>
          </header>
          <ol className={a.stops}>
            {journey.map((j, i) => (
              <li key={i} className={i === 0 ? a.stopNow : undefined} data-reveal>
                <span className={a.dot} aria-hidden="true" />
                <span className={a.labelSun}>{j.stage}</span>
                <span className={a.stopPlace}>{j.place}</span>
                <span className={a.stopText}>{j.text}</span>
              </li>
            ))}
          </ol>
          <div className={a.who} data-reveal>
            <span className={a.label}>{journeyIntro.whoKicker}</span>
            <p className={a.whoList}>{journeyIntro.whoList}</p>
            <p className={a.whoText}>{journeyIntro.whoText}</p>
          </div>
        </div>
      </section>

      {/* ============ Founders ============ */}
      <section id="founders" className={`${s.sec} ${a.founders}`}>
        <div className="wrap">
          <header className={s.secHead}>
            <div>
              <h2 className={s.h2} data-reveal>
                The founders
              </h2>
              <p className={a.hand} data-reveal>
                a brother and sister on the road
              </p>
            </div>
          </header>
          <div className={a.founderList}>
            {founders.map((f, i) => (
              <article key={f.name} className={`${a.founder} ${i % 2 ? a.founderFlip : ""}`}>
                <figure className={a.founderFrame} data-reveal="clip">
                  <Photo id={f.photo} className={a.founderPhoto} sizes="(max-width: 900px) 100vw, 45vw" />
                  <span className={s.corners} aria-hidden="true" />
                </figure>
                <div className={a.founderBody}>
                  <h3 className={a.founderName} data-reveal>
                    {f.name}
                  </h3>
                  <span className={a.labelSun} data-reveal>
                    {f.role}
                  </span>
                  <p className={a.founderBio} data-reveal>
                    {f.bio}
                  </p>
                  <p className={a.founderPlace} data-reveal>
                    <span className={a.label}>Favourite place in Kenya</span>
                    [place]
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Ethics ============ */}
      <section id="ethics" className={`${s.sec} ${a.ethics}`}>
        <div className="wrap">
          <header className={s.secHead}>
            <div>
              <h2 className={s.h2} data-reveal>
                {about.ethicsTitle}
              </h2>
              <p className={a.hand} data-reveal>
                how we work, wherever we go
              </p>
            </div>
          </header>
          <ol className={a.ethicList}>
            {ethics.map((e, i) => (
              <li key={e.kicker} data-reveal>
                <span className={a.ethicNum}>{pad(i + 1)}</span>
                <span className={a.ethicTitle}>{e.kicker.charAt(0) + e.kicker.slice(1).toLowerCase()}</span>
                <p>{e.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ Join ============ */}
      <section className={`${s.sec} ${s.join}`}>
        <div className="wrap">
          <header className={s.joinHead}>
            <h2 className={s.joinTitle} data-reveal>
              {settings.supportBlock.title}
            </h2>
            <p className={s.joinText} data-reveal>
              {settings.supportBlock.text}
            </p>
            <div className={s.joinActions} data-reveal>
              <a href={links.buyMeACoffee} className={`${s.btn} ${s.btnInk}`}>
                {settings.supportBlock.coffeeButton}
              </a>
              <Link href="/support#donate" className={`${s.btn} ${s.btnLine}`}>
                {settings.supportBlock.donateButton}
              </Link>
              <Link href="/contact?topic=work" className={`${s.btn} ${s.btnLine}`}>
                Share your work
              </Link>
            </div>
          </header>
        </div>
      </section>
    </div>
  );
}
