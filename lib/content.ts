import { createHash } from "node:crypto";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import about from "@/content/about.json";
import articles from "@/content/articles.json";
import categories from "@/content/categories.json";
import events from "@/content/events.json";
import explore from "@/content/explore.json";
import home from "@/content/home.json";
import nav from "@/content/nav.json";
import pages from "@/content/pages.json";
import photography from "@/content/photography.json";
import photos from "@/content/photos.json";
import programs from "@/content/programs.json";
import settings from "@/content/settings.json";
import { hasDatabase, readContentRows } from "./db";

/** The files in /content: the site's starting content, used until a file is edited in the admin. */
export const contentDefaults = { about, articles, categories, events, explore, home, nav, pages, photography, photos, programs, settings };

export type Content = typeof contentDefaults;
export type ContentId = keyof Content;

export const isContentId = (id: string): id is ContentId => Object.hasOwn(contentDefaults, id);

/** Cache tag cleared whenever the admin saves, so every page shows the change on its next visit. */
export const CONTENT_TAG = "site-content";

/**
 * A fingerprint of the content files. It names the cache, so a deploy that
 * changes the files starts with a fresh cache instead of serving the last
 * deploy's content (Vercel keeps cached data across deploys).
 */
const CONTENT_VERSION = createHash("sha1").update(JSON.stringify(contentDefaults)).digest("hex").slice(0, 12);

type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
const isObject = (v: unknown): v is Record<string, Json> => typeof v === "object" && v !== null && !Array.isArray(v);

/** An empty value of the same kind: "" for text, 0 for numbers, and so on. */
function blank(v: Json): Json {
  if (typeof v === "string") return "";
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  if (Array.isArray(v)) return [];
  if (isObject(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)]));
  return null;
}

/**
 * Fits saved content to the current layout of its file: fields the site no
 * longer uses are dropped, new fields take their starting value, and anything
 * of the wrong kind falls back to the starting value. Saved text in fields that
 * still exist is kept, so older admin edits keep working after a redesign.
 */
export function fitToDefaults(saved: unknown, defaults: Json): Json {
  if (Array.isArray(defaults)) {
    if (!Array.isArray(saved)) return defaults;
    const objects = defaults.filter(isObject);
    if (defaults.length === 0 || objects.length !== defaults.length) return saved as Json[];
    // Every field seen in any starting item, with its first example.
    const template: Record<string, Json> = {};
    for (const item of objects) for (const [k, v] of Object.entries(item)) if (!(k in template)) template[k] = v;
    return saved.filter(isObject).map((item) =>
      Object.fromEntries(Object.entries(template).map(([k, example]) => [k, k in item ? fitToDefaults(item[k], example) : blank(example)])),
    );
  }
  if (isObject(defaults)) {
    if (!isObject(saved)) return defaults;
    return Object.fromEntries(Object.entries(defaults).map(([k, d]) => [k, k in saved ? fitToDefaults(saved[k], d) : d]));
  }
  if (defaults === null) return saved as Json;
  return typeof saved === typeof defaults ? (saved as Json) : defaults;
}

/** A saved content file, fitted to the current layout of that file. */
export const fitContent = <K extends ContentId>(id: K, saved: unknown): Content[K] =>
  fitToDefaults(saved, contentDefaults[id] as unknown as Json) as unknown as Content[K];

const loadFromDatabase = unstable_cache(
  async () => {
    const rows = await readContentRows();
    const fitted = Object.fromEntries(Object.entries(rows).filter(([id]) => isContentId(id)).map(([id, data]) => [id, fitContent(id as ContentId, data)]));
    return { ...contentDefaults, ...fitted } as Content;
  },
  ["site-content", CONTENT_VERSION],
  { tags: [CONTENT_TAG] },
);

/** All site content: edits from the database on top of the files in /content. */
export const loadContent = cache(async (): Promise<Content> => (hasDatabase() ? loadFromDatabase() : contentDefaults));
