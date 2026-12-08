import type { ReactNode } from "react";
import Photo from "@/components/photo";
import s from "@/components/landing/landing.module.css";
import { getSite } from "@/lib/site";

/** Each mosaic column holds this many photos (shown twice, so the drift can loop). */
const PER_COLUMN = 3;
const COLUMNS = 4;

/** A small, stable number from a string, so each page starts the library at a different photo. */
function seedOf(text: string) {
  let n = 0;
  for (const ch of text) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
  return n;
}

/**
 * A page cover in the style of the home page: columns of photos behind a dark
 * scrim, running up behind the transparent header. Unlike the home page the
 * photos stay still. The chosen photos come first; the library tops it up.
 */
export default async function Cover({
  photos = [],
  seed = "",
  size = "page",
  labelledBy,
  className = "",
  children,
}: {
  photos?: string[];
  /** Any text unique to the page; picks where in the library the top-up starts. */
  seed?: string;
  /** "full" fills the screen like the home page; "page" is a shorter page header. */
  size?: "full" | "page";
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  const { photoList } = await getSite();
  const ids = photoList.map((p) => p.id);
  const start = ids.length ? seedOf(seed) % ids.length : 0;
  const library = [...ids.slice(start), ...ids.slice(0, start)];
  const pool = [...new Set([...photos.filter(Boolean), ...library])].slice(0, PER_COLUMN * COLUMNS);
  const columns = Array.from({ length: COLUMNS }, (_, c) => pool.filter((_, i) => i % COLUMNS === c));

  return (
    <section
      className={`${s.landing} ${s.hero} ${s.still} ${size === "page" ? s.heroPage : ""} ${className}`}
      aria-labelledby={labelledBy}
      data-landing
    >
      <div className={s.mosaic} aria-hidden="true">
        {columns.map((col, c) => (
          <div key={c} className={s.column}>
            <div className={s.track}>
              {col.map((id, i) => (
                <Photo key={`${id}-${i}`} id={id} decorative priority={i === 0 && c < 2} className={s.tile} sizes="(max-width: 600px) 50vw, (max-width: 900px) 34vw, 25vw" />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={s.scrim} aria-hidden="true" />
      <div className={`wrap ${s.heroInner}`}>{children}</div>
    </section>
  );
}
