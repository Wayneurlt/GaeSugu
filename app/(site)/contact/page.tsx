import type { Metadata } from "next";
import { ContactForm, PageHero, isContactTopic } from "@/components/blocks";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact · Gae Sugu",
  description: "Share a story, send us your photographs or writing, suggest a place, or just say hello.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { links, pages } = await getSite();
  const { topic } = await searchParams;
  return (
    <>
      <PageHero eyebrow="Say hello" title={pages.contact.title} hand={pages.contact.hand} intro={pages.contact.intro} photos={pages.contact.heroPhotos} />
      <section className="sec ground-paper">
        <div className="wrap split-7-4">
          <div data-reveal>
            <ContactForm
              topic={isContactTopic(topic) ? topic : undefined}
              extra={
                <label className="field">
                  Link to your work (optional)
                  <input type="url" name="link" placeholder="Google Drive, Dropbox, a website…" />
                </label>
              }
            />
          </div>
          <aside className="stack stack--l" data-reveal>
            <div className="tag">
              <span className="t-mono">Write to us</span>
              <span className="card__title">{links.email}</span>
              <span className="t-mono" style={{ marginTop: "var(--space-m)" }}>
                Follow the road
              </span>
              <a href={links.youtube} className="link-arrow">YouTube</a>
              <a href={links.instagram} className="link-arrow">Instagram</a>
              <a href={links.tiktok} className="link-arrow">TikTok</a>
            </div>
            <div className="tag">
              <span className="t-mono">{pages.contribute.creditTitle}</span>
              <span className="card__text">{pages.contribute.creditText}</span>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
