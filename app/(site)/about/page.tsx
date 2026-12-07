import type { Metadata } from "next";
import { Crumbs, Founders, Journey, SecHead, SupportBlock, TagGrid, WhyNature } from "@/components/blocks";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "About · Gae Sugu",
  description: "What a gae is, why we started, and why our work is rooted in nature.",
};

export default async function AboutPage() {
  const { ethics, missionVision, pages } = await getSite();
  return (
    <>
      <section className="sec ground-night">
        <div className="wrap wrap--mid stack stack--xl">
          <Crumbs items={[{ label: "About" }]} />
          <span className="acc" data-reveal="fade">
            <b>Gae · Nº 01</b> About
          </span>
          <h1 className="t-display-xl" data-split>
            {pages.about.title}
          </h1>
          <div className="stack stack--l" style={{ maxWidth: 760, marginLeft: "auto" }}>
            {pages.about.paragraphs.map((text, i) => (
              <p key={i} className={i === 0 ? "t-h3" : "t-lead t-muted"} style={i === 0 ? { fontWeight: 400 } : undefined} data-reveal>
                {text}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section id="mission" className="sec ground-paper">
        <div className="wrap split-2" style={{ alignItems: "start" }}>
          {missionVision.map((m) => (
            <div key={m.kicker} className="stack stack--s" data-reveal>
              <span className="acc">
                <b>{m.kicker}</b>
              </span>
              <p className="t-h2 t-italic">“{m.text}”</p>
            </div>
          ))}
        </div>
      </section>

      <WhyNature num={2} />
      <div id="journey">
        <Journey num={3} />
      </div>
      <div id="founders">
        <Founders num={4} />
      </div>

      <section id="ethics" className="sec ground-cream">
        <div className="wrap">
          <SecHead num={5} title={pages.about.ethicsTitle} hand="how we work, wherever we go" />
          <TagGrid items={ethics.map((e) => ({ kicker: e.kicker, text: e.text }))} min={240} />
        </div>
      </section>
      <SupportBlock />
    </>
  );
}
