import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm, PageHero, SecHead, TagGrid } from "@/components/blocks";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contribute · Gae Sugu",
  description: "Photographers, writers, researchers and knowledge-holders: share a story or photograph with us.",
};

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ContributePage() {
  const { ethics, pages } = await getSite();
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title={pages.contribute.title}
        hand={pages.contribute.hand}
        intro={pages.contribute.intro}
        crumbs={[{ label: "Contribute" }]}
      />

      <section className="sec ground-paper">
        <div className="wrap">
          <SecHead num={1} title={pages.contribute.wantedTitle} />
          <TagGrid items={pages.contribute.wanted.map((w) => ({ title: w.title, text: w.text }))} min={240} />
        </div>
      </section>

      <section className="sec ground-forest">
        <div className="wrap">
          <SecHead
            num={2}
            title={pages.contribute.ethicsTitle}
            action={
              <Link href="/about#ethics" className="link-arrow">
                Our ethics
              </Link>
            }
          />
          <ol className="index-list">
            {ethics.map((e, i) => (
              <li key={e.kicker} data-reveal>
                <div>
                  <span className="index-list__num">{pad(i + 1)}</span>
                  <span className="stack stack--xs">
                    <span className="t-h3">{e.kicker.charAt(0) + e.kicker.slice(1).toLowerCase()}</span>
                    <span className="t-muted">{e.text}</span>
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="submit" className="sec ground-paper">
        <div className="wrap">
          <SecHead num={3} title="Send us your work" hand="we read everything" />
          <div className="split-2" style={{ alignItems: "start", gridTemplateColumns: "minmax(0, 7fr) minmax(0, 4fr)" }}>
            <div data-reveal>
              <ContactForm
                topic="work"
                extra={
                  <label className="field">
                    Link to your work (optional)
                    <input type="url" name="link" placeholder="Google Drive, Dropbox, a website…" />
                  </label>
                }
              />
            </div>
            <aside className="tag" data-reveal>
              <span className="t-mono">{pages.contribute.creditTitle}</span>
              <span className="card__text">{pages.contribute.creditText}</span>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
