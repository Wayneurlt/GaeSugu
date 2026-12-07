"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { PhotoFrame } from "./photo-frame";
import type { NavSection } from "@/lib/nav";

type LenisLike = { stop: () => void; start: () => void };
const lenis = () => (window as Window & { __lenis?: LenisLike }).__lenis;

/** Short names for the bar; the full section name still heads each panel. Unknown sections keep their label. */
const SHORT: Record<string, string> = {
  "/explore": "Explore",
  "/history-culture": "Culture",
  "/animals-nature": "Nature",
  "/diaspora": "Diaspora",
  "/archive": "Archive",
  "/events": "Get involved",
  "/about": "About",
};

const pathOf = (href: string) => href.split(/[?#]/)[0];

/**
 * Site header. Wide screens: a bar of sections, each opening a panel with its
 * links and latest stories. Narrow screens: logo, search and a full-screen menu.
 * The bar tucks away while reading down and returns on the way up.
 */
export default function Header({ sections, coffeeHref }: { sections: NavSection[]; coffeeHref: string }) {
  const [panel, setPanel] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const pathname = usePathname();

  const isActive = (s: NavSection) =>
    [s.viewAllHref, ...s.links.map((l) => l.href)].some((h) => {
      const p = pathOf(h);
      return p !== "/" && (pathname === p || pathname.startsWith(`${p}/`));
    });

  // Close everything when the route changes.
  useEffect(() => {
    setPanel(null);
    setMenuOpen(false);
  }, [pathname]);

  // Tuck away while scrolling down, return when scrolling up.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        if (Math.abs(y - last) > 6) {
          const down = y > last && y > 240;
          setHidden(down);
          if (down) setPanel(null);
        }
        last = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Panels close on Escape or a click outside the header.
  useEffect(() => {
    if (panel === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    const onDown = (e: PointerEvent) => !header.current?.contains(e.target as Node) && setPanel(null);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [panel]);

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

  // Hover opens panels for mouse users, with a short delay so passing over the bar does nothing.
  const hoverOpen = (i: number) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setPanel(i), panel === null ? 140 : 0);
  };
  const hoverLeave = () => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setPanel(null), 220);
  };

  const active = panel !== null ? sections[panel] : null;

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header
        ref={header}
        className={`site-header${scrolled || panel !== null ? " is-scrolled" : ""}${hidden && panel === null && !menuOpen ? " is-hidden" : ""}`}
        onPointerLeave={hoverLeave}
        onPointerEnter={() => window.clearTimeout(hoverTimer.current)}
      >
        <div className="wrap site-header__bar">
          <Link href="/" aria-label="Gae home" className="site-header__brand">
            <Logo size={30} />
          </Link>

          <nav aria-label="Main" className="site-header__nav">
            <ul>
              {sections.map((s, i) => (
                <li key={s.viewAllHref}>
                  <button
                    type="button"
                    className={`nav-item${isActive(s) ? " is-active" : ""}`}
                    aria-expanded={panel === i}
                    aria-controls="nav-panel"
                    onClick={() => setPanel(panel === i ? null : i)}
                    onPointerEnter={hoverOpen(i)}
                  >
                    {SHORT[s.viewAllHref] ?? s.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__end">
            <Link href="/search" className="icon-link" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 26 26" aria-hidden="true">
                <circle cx="11" cy="11" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M17 17 L24 24" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </Link>
            <Link href="/support" className="btn btn--solid site-header__support">
              Support
            </Link>
            <button
              ref={menuButton}
              type="button"
              className="menu-btn"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen(true)}
            >
              Menu
              <span className="menu-btn__icon" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>

        {active && (
          <div id="nav-panel" className="nav-panel" role="region" aria-label={active.label}>
            <div className="wrap nav-panel__grid">
              <div className="stack stack--s">
                <span className="t-mono" style={{ color: "var(--laterite)" }}>
                  {String((panel ?? 0) + 1).padStart(2, "0")} / {String(sections.length).padStart(2, "0")}
                </span>
                <span className="t-h2">{active.label}</span>
                <Link href={active.viewAllHref} className="link-arrow">
                  View all
                </Link>
              </div>
              <ul className="nav-panel__links">
                {active.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
              {active.latest.length > 0 && (
                <div className="nav-panel__latest">
                  <span className="t-mono t-muted">Latest</span>
                  {active.latest.slice(0, 2).map((l, i) => (
                    <Link key={i} href={l.href} className="nav-panel__story">
                      <PhotoFrame photo={l.photo} decorative className="nav-panel__thumb" sizes="96px" style={{ background: "var(--sand)" }} />
                      <span>{l.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {menuOpen && (
        <div id="site-menu" className="menu" role="dialog" aria-modal="true" aria-label="Main menu" data-lenis-prevent>
          <div className="wrap">
            <div className="menu__top">
              <Link href="/" onClick={() => setMenuOpen(false)} aria-label="Gae home">
                <Logo size={30} color="var(--bone)" horizon="var(--ink)" />
              </Link>
              <button
                ref={closeButton}
                type="button"
                className="menu-btn"
                onClick={() => {
                  setMenuOpen(false);
                  menuButton.current?.focus();
                }}
              >
                Close
                <svg width="18" height="18" viewBox="0 0 30 30" aria-hidden="true">
                  <path d="M5 5 L25 25 M25 5 L5 25" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </button>
            </div>

            <div className="menu__body">
              <nav aria-label="Main">
                <ul className="menu__list">
                  {sections.map((s, index) => {
                    const open = openSection === index;
                    return (
                      <li key={index} className="menu__item">
                        <button
                          type="button"
                          className="menu__toggle"
                          aria-expanded={open}
                          onClick={() => setOpenSection(open ? null : index)}
                        >
                          <small>{String(index + 1).padStart(2, "0")}</small>
                          <span>{s.label}</span>
                          <span className="menu__plus" aria-hidden="true">
                            +
                          </span>
                        </button>
                        {open && (
                          <div className="menu__panel">
                            {s.links.map((c) => (
                              <Link key={c.label} href={c.href} onClick={() => setMenuOpen(false)} className="menu__link">
                                {c.label}
                              </Link>
                            ))}
                            <Link href={s.viewAllHref} onClick={() => setMenuOpen(false)} className="menu__link menu__link--all">
                              View all →
                            </Link>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <aside className="menu__aside">
                <form action="/search" role="search" className="search-inline">
                  <label htmlFor="menu-q" className="sr-only">
                    Search the archive
                  </label>
                  <input id="menu-q" name="q" type="search" placeholder="Search the archive" />
                  <button type="submit">Go</button>
                </form>
                <div className="row">
                  <a href={coffeeHref} className="btn btn--light">
                    Buy us a coffee
                  </a>
                  <Link href="/support#donate" onClick={() => setMenuOpen(false)} className="btn btn--ghost">
                    Donate
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
