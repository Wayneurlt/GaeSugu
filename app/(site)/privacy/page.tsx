import type { Metadata } from "next";
import { PageHero } from "@/components/blocks";
import { getSite } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { pages } = await getSite();
  return { title: `${pages.privacy.title} · Gae Sugu`, description: pages.privacy.intro };
}

/** The privacy notice, linked from the program interest form. Edited in the admin under "Other pages". */
export default async function PrivacyPage() {
  const { pages } = await getSite();
  const { title, intro, sections } = pages.privacy;
  return (
    <>
      <PageHero title={title} intro={intro} />
      <section className="sec ground-paper">
        <div className="wrap">
          <div className="prose">
            {sections.map((s) => (
              <div key={s.title}>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
