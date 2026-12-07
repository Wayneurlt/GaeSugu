import Link from "next/link";
import Band from "@/components/landing/Band";
import { LogoMark } from "./Logo";
import { getSite } from "@/lib/site";
import f from "./site-footer.module.css";

const PAGES = [
  { label: "Explore", href: "/explore" },
  { label: "Stories", href: "/stories" },
  { label: "Photography", href: "/photography" },
];
const US = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Support", href: "/support" },
];

/** Site footer: the monthly letter, the pages, and where to follow us. */
export default async function SiteFooter() {
  const { links, settings } = await getSite();
  const follow = [
    { label: "Instagram", href: links.instagram },
    { label: "TikTok", href: links.tiktok },
    { label: "YouTube", href: links.youtube },
  ];

  return (
    <footer className={f.footer}>
      <Band className={f.band} />

      <div className={`wrap ${f.letter}`}>
        <div className={f.letterHead}>
          <h2 className={f.title}>
            Stories from home, <em>in your inbox.</em>
          </h2>
        </div>
        <div className={f.letterForm}>
          <p>{settings.newsletterBlock.text}</p>
          <form id="newsletter" className={f.signup} aria-label="Newsletter">
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input id="footer-email" type="email" placeholder="Your email address" autoComplete="email" />
            <button type="button">{settings.newsletterBlock.button}</button>
          </form>
        </div>
      </div>

      <div className={`wrap ${f.mid}`}>
        <div className={f.about}>
          <LogoMark size={44} accent="var(--gold)" ink="var(--olive)" horizon="var(--olive)" />
          <p>
            <em>Gae</em> is a broken piece of a pot. We are gathering the scattered pieces of African knowledge, starting at
            home in Kenya.
          </p>
        </div>
        <nav aria-label="Footer" className={f.cols}>
          <div>
            <span className={f.colHead}>Read</span>
            <ul>
              {PAGES.map((p) => (
                <li key={p.href}>
                  <Link href={p.href}>{p.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className={f.colHead}>Gae Sugu</span>
            <ul>
              {US.map((p) => (
                <li key={p.href}>
                  <Link href={p.href}>{p.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className={f.colHead}>Follow</span>
            <ul>
              {follow.map((p) => (
                <li key={p.label}>
                  <a href={p.href} rel="noopener">
                    {p.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      <div className={f.bottom}>
        <div className={`wrap ${f.bottomRow}`}>
          <span>{settings.footer.note}</span>
          <a href="#main" className={f.toTop}>
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
