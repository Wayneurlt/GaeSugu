import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InterestForm from "@/components/InterestForm";
import { PageHero, Prose } from "@/components/blocks";
import { COUNTIES, OUTSIDE_KENYA } from "@/lib/counties";
import { getSite } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { programs } = await getSite();
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { getProgram } = await getSite();
  const p = getProgram((await params).slug);
  return { title: p ? `${p.title} · Gae Sugu` : "Gae Sugu", description: p?.summary };
}

/** One program: its overview and a "Register interest" form. */
export default async function ProgramPage({ params }: Props) {
  const { getProgram, programForm } = await getSite();
  const program = getProgram((await params).slug);
  if (!program) notFound();

  return (
    <>
      <PageHero badge={program.status || undefined} title={program.title} intro={program.summary} photos={program.heroPhotos} />

      <section className="sec ground-paper">
        <div className="wrap split-7-4 program-detail">
          <div className="stack stack--l">
            <div className="prose program-overview" data-reveal>
              <Prose text={program.overview} />
            </div>
            <Link href="/programs" className="link-arrow">
              All programs
            </Link>
          </div>

          <aside id="register" className="interest" data-reveal>
            <h2 className="interest__title">{program.formTitle}</h2>
            <p className="t-muted">{program.formText}</p>
            <InterestForm program={program.slug} labels={programForm} counties={[...COUNTIES, OUTSIDE_KENYA]} />
          </aside>
        </div>
      </section>
    </>
  );
}
