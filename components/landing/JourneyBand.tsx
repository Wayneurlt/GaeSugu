import s from "@/components/landing/landing.module.css";
import a from "@/components/landing/about.module.css";
import { getSite } from "@/lib/site";

/** The journey, one place at a time: a timeline on deep green (About and Explore). */
export default async function JourneyBand({ id = "journey" }: { id?: string }) {
  const { journey, journeyIntro } = await getSite();
  return (
    <section id={id} className={`${s.sec} ${a.journey}`}>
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
  );
}
