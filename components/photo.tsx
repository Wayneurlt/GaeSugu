import Link from "next/link";
import { type PhotoId } from "@/lib/photos";
import { type Gallery } from "@/lib/site";
import { PhotoFrame, type PhotoFrameProps } from "./photo-frame";
import { getSite } from "@/lib/site";

/** A library photo by id, cropped to fill its frame. */
export default async function Photo({ id, ...props }: Omit<PhotoFrameProps, "photo"> & { id: PhotoId | undefined }) {
  const { getPhoto } = await getSite();
  return <PhotoFrame photo={getPhoto(id)} {...props} />;
}

/** Galleries and photo essays, each shown by its first photograph. */
export function GalleryGrid({ items }: { items: Gallery[] }) {
  return (
    <div className="grid grid--l">
      {items.map((g, n) => (
        <Link key={g.slug} href={`/photography/gallery/${g.slug}`} className="card" data-reveal>
          <Photo id={g.photos[0]} decorative className="card__photo card__photo--wide" sizes="(max-width: 700px) 100vw, 600px" style={{ background: "var(--sand)" }} />
          <span className="card__meta">
            <b>{g.kind === "photo-essay" ? "Photo essay" : "Gallery"}</b>
            <span>Nº {String(n + 1).padStart(2, "0")}</span>
          </span>
          <span className="card__title">{g.title}</span>
          <span className="card__byline">
            {g.county} · {g.photos.length} plates
          </span>
        </Link>
      ))}
    </div>
  );
}

export async function PhotoOfTheWeek() {
  const { photoOfTheWeek } = await getSite();
  return (
    <section className="plate">
      <div className="plate__photo" data-parallax="0.12">
        <Photo id={photoOfTheWeek.photo} sizes="100vw" style={{ position: "absolute", inset: 0 }} />
      </div>
      <div className="wrap plate__body">
        <div className="stack">
          <span className="acc" style={{ color: "rgb(247 241 230 / 0.8)" }}>
            <b style={{ color: "var(--sunlit)" }}>Photo of the week</b> {photoOfTheWeek.county}
          </span>
          <h2 className="t-display-xl" data-split>
            {photoOfTheWeek.title}
          </h2>
        </div>
        <p className="t-lead" data-reveal>
          {photoOfTheWeek.text}
        </p>
      </div>
    </section>
  );
}
