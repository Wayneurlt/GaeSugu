import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/blocks";
import { getSite } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { programsPage } = await getSite();
  return { title: `${programsPage.title} · Gae Sugu`, description: programsPage.intro };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Every program as a numbered card. Cards are added in the admin under Programs. */
export default async function ProgramsPage() {
  const { programs, programsPage } = await getSite();
  return (
    <>
      <PageHero title={programsPage.title} intro={programsPage.intro} photos={programsPage.heroPhotos} />
      <section className="sec ground-paper">
        <div className="wrap">
          <ol className="programs">
            {programs.map((p, i) => (
              <li key={p.slug} className="program" data-reveal>
                <div className="program__top">
                  <span className="program__num">{pad(i + 1)}</span>
                  {p.status && <span className="badge">{p.status}</span>}
                </div>
                <h2 className="program__title">{p.title}</h2>
                <p className="program__text">{p.summary}</p>
                <Link href={`/programs/${p.slug}`} className="btn btn--solid program__btn">
                  {p.button}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
