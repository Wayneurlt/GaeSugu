"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./Logo";
import h from "./site-header.module.css";

type LenisLike = { stop: () => void; start: () => void };
const lenis = () => (window as Window & { __lenis?: LenisLike }).__lenis;

/** The whole site: three places to read on the left of the logo, two about us on the right. */
const LEFT = [
  { href: "/explore", label: "Explore", note: "The journey, county by county" },
  { href: "/stories", label: "Stories", note: "Field notes, interviews, essays" },
  { href: "/photography", label: "Photography", note: "Photo of the week and galleries" },
];
const RIGHT = [
  { href: "/about", label: "About", note: "Who we are and how we work" },
  { href: "/contact", label: "Contact", note: "Share a story or say hello" },
];
const ALL = [...LEFT, ...RIGHT];

type Social = { label: string; href: string };

/**
 * Site header: a light masthead with the logo in the middle. It tucks away
 * while reading down and comes back on the way up; a thin line along its foot
 * shows how far down the page you are. Narrow screens get a full-screen menu.
 */
export default function SiteHeader({ coffeeHref, socials }: { coffeeHref: string; socials: Social[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => setMenuOpen(false), [pathname]);

  // Tuck away while scrolling down, return when scrolling up; track reading progress.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        header.current?.style.setProperty("--progress", String(max > 0 ? Math.min(1, y / max) : 0));
        setScrolled(y > 8);
        if (Math.abs(y - last) > 6) setHidden(y > last && y > 240);
        last = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Full-screen menu: no page scroll, Escape closes, focus starts inside and returns after.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis()?.stop();
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      lenis()?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const navLink = (l: (typeof ALL)[number]) => (
    <li key={l.href}>
      <Link href={l.href} className={h.link} aria-current={isActive(l.href) ? "page" : undefined}>
        {l.label}
      </Link>
    </li>
  );

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header
        ref={header}
        className={[h.header, hidden && !menuOpen ? h.hidden : "", scrolled ? h.scrolled : ""].filter(Boolean).join(" ")}
      >
        <div className={`wrap ${h.bar}`}>
          <nav aria-label="Main" className={h.side}>
            <ul>{LEFT.map(navLink)}</ul>
          </nav>

          <Link href="/" aria-label="Gae, home" className={h.brand}>
            <LogoMark size={30} accent="var(--gold)" ink="var(--ink)" horizon="var(--bone)" />
            <span className={h.word}>Gae</span>
          </Link>

          <div className={`${h.side} ${h.sideEnd}`}>
            <nav aria-label="About">
              <ul>{RIGHT.map(navLink)}</ul>
            </nav>
            <Link href="/support" className={h.support}>
              Support
            </Link>
          </div>

          <button
            ref={menuButton}
            type="button"
            className={h.menuBtn}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen(true)}
          >
            Menu
            <span className={h.lines} aria-hidden="true" />
          </button>
        </div>
        <span className={h.progress} aria-hidden="true" />
      </header>

      {menuOpen && (
        <div id="site-menu" className={h.menu} role="dialog" aria-modal="true" aria-label="Main menu" data-lenis-prevent>
          <div className={`wrap ${h.menuTop}`}>
            <Link href="/" onClick={() => setMenuOpen(false)} aria-label="Gae, home" className={h.brand}>
              <LogoMark size={30} accent="var(--gold)" ink="var(--bone)" horizon="var(--ink)" />
              <span className={h.word}>Gae</span>
            </Link>
            <button
              ref={closeButton}
              type="button"
              className={h.menuBtn}
              onClick={() => {
                setMenuOpen(false);
                menuButton.current?.focus();
              }}
            >
              Close
              <span className={`${h.lines} ${h.cross}`} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Main" className={`wrap ${h.menuNav}`}>
            <ol>
              {ALL.map((l, i) => (
                <li key={l.href} style={{ "--i": i } as React.CSSProperties}>
                  <Link href={l.href} onClick={() => setMenuOpen(false)} aria-current={isActive(l.href) ? "page" : undefined}>
                    <small>{String(i + 1).padStart(2, "0")}</small>
                    <span className={h.menuLabel}>{l.label}</span>
                    <span className={h.menuNote}>{l.note}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div className={`wrap ${h.menuFoot}`}>
            <div className={h.menuActions}>
              <Link href="/support" onClick={() => setMenuOpen(false)} className={h.support}>
                Support us
              </Link>
              <a href={coffeeHref} className={h.ghost}>
                Buy us a coffee
              </a>
            </div>
            <ul className={h.socials}>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} rel="noopener">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
