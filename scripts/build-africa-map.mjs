/**
 * Builds the Africa map used on the home page from Natural Earth country
 * borders (world-atlas, 1:50m).
 *
 *   node scripts/build-africa-map.mjs [path/to/countries-50m.json]
 *
 * Without a path it downloads the data from jsDelivr. Writes
 * components/landing/africa-map.ts: one SVG path per country, tagged with the
 * region it belongs to on our route, plus the projection used, so markers can
 * be placed by latitude and longitude. Neighbouring countries outside Africa
 * are kept as faint context land, the way an atlas draws them.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const SOURCE = "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json";

/** The map window, in degrees, and the drawing scale in pixels per degree. */
const VIEW = { west: -20, east: 60, north: 38, south: -36, scale: 9 };

/** ISO 3166-1 numeric codes, grouped by the region slugs used in content/explore.json. */
const REGIONS = {
  "north-africa": ["012", "818", "434", "504", "729", "788", "732"],
  "west-africa": ["204", "854", "132", "384", "270", "288", "324", "624", "430", "466", "478", "562", "566", "686", "694", "768"],
  "central-africa": ["024", "120", "140", "148", "178", "180", "226", "266", "678"],
  "east-africa": ["108", "262", "232", "231", "646", "706", "728", "834", "800"],
  "southern-africa": ["072", "426", "516", "710", "748", "454", "508", "894", "716"],
  "indian-ocean-islands": ["450", "480", "174", "690"],
  home: ["404"],
};
const NAMED = { Somaliland: "east-africa" };

const regionOf = new Map(Object.entries(REGIONS).flatMap(([r, ids]) => ids.map((id) => [id, r])));

const raw = process.argv[2] ? readFileSync(process.argv[2], "utf8") : await (await fetch(SOURCE)).text();
const topo = JSON.parse(raw);
const { scale: [kx, ky], translate: [tx, ty] } = topo.transform;

// Decode the delta-encoded, quantised arcs into longitude/latitude pairs.
const arcs = topo.arcs.map((arc) => {
  let x = 0;
  let y = 0;
  return arc.map(([dx, dy]) => {
    x += dx;
    y += dy;
    return [x * kx + tx, y * ky + ty];
  });
});
const arcPoints = (i) => (i < 0 ? [...arcs[~i]].reverse() : arcs[i]);
const ringPoints = (ring) => ring.flatMap((i, n) => (n ? arcPoints(i).slice(1) : arcPoints(i)));

const project = ([lon, lat]) => [(lon - VIEW.west) * VIEW.scale, (VIEW.north - lat) * VIEW.scale];
const width = (VIEW.east - VIEW.west) * VIEW.scale;
const height = (VIEW.north - VIEW.south) * VIEW.scale;

/** Clips a projected ring to the map window plus a small margin (Sutherland–Hodgman). */
function clip(pts) {
  const m = 6;
  const edges = [
    (p) => p[0] >= -m,
    (p) => p[0] <= width + m,
    (p) => p[1] >= -m,
    (p) => p[1] <= height + m,
  ];
  const cut = [
    (a, b) => [-m, a[1] + ((b[1] - a[1]) * (-m - a[0])) / (b[0] - a[0])],
    (a, b) => [width + m, a[1] + ((b[1] - a[1]) * (width + m - a[0])) / (b[0] - a[0])],
    (a, b) => [a[0] + ((b[0] - a[0]) * (-m - a[1])) / (b[1] - a[1]), -m],
    (a, b) => [a[0] + ((b[0] - a[0]) * (height + m - a[1])) / (b[1] - a[1]), height + m],
  ];
  let out = pts;
  edges.forEach((inside, e) => {
    const input = out;
    out = [];
    input.forEach((cur, i) => {
      const prev = input[(i + input.length - 1) % input.length];
      if (inside(cur)) {
        if (!inside(prev)) out.push(cut[e](prev, cur));
        out.push(cur);
      } else if (inside(prev)) out.push(cut[e](prev, cur));
    });
  });
  return out;
}

/** Projects and clips a ring, drops points within a pixel of the last one, and skips specks. */
function ringPath(ring) {
  const pts = [];
  for (const p of clip(ringPoints(ring).map(project))) {
    const last = pts[pts.length - 1];
    if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) >= 1.6) pts.push(p);
  }
  if (pts.length < 4) return "";
  let area = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    area += x1 * y2 - x2 * y1;
  }
  if (Math.abs(area / 2) < 2) return "";
  // Whole pixels, written as relative moves: an eighth of a degree is finer than the eye can see here.
  const ints = pts.map(([x, y]) => [Math.round(x), Math.round(y)]);
  let d = `M${ints[0][0]} ${ints[0][1]}l`;
  for (let i = 1; i < ints.length; i++) {
    const dx = ints[i][0] - ints[i - 1][0];
    const dy = ints[i][1] - ints[i - 1][1];
    if (dx || dy) d += `${i > 1 && dx >= 0 ? " " : ""}${dx}${dy >= 0 ? " " : ""}${dy}`;
  }
  return `${d}z`;
}

const inView = (polys) =>
  polys.some((poly) =>
    ringPoints(poly[0]).some(([lon, lat]) => lon >= VIEW.west - 2 && lon <= VIEW.east + 2 && lat <= VIEW.north + 2 && lat >= VIEW.south - 2),
  );

const countries = [];
for (const g of topo.objects.countries.geometries) {
  const polys = g.type === "Polygon" ? [g.arcs] : g.type === "MultiPolygon" ? g.arcs : [];
  if (!polys.length || !inView(polys)) continue;
  const region = regionOf.get(g.id) ?? NAMED[g.properties.name] ?? "context";
  const d = polys.flatMap((poly) => poly.map(ringPath)).join("");
  if (d) countries.push({ id: g.id ?? g.properties.name, name: g.properties.name, region, d });
}
// Context land first, so Africa draws on top of it.
countries.sort((a, b) => Number(b.region === "context") - Number(a.region === "context"));

const out = `// Generated by scripts/build-africa-map.mjs from Natural Earth (public domain). Do not edit by hand.

/** Map window in degrees and drawing scale in pixels per degree (equirectangular). */
export const MAP_VIEW = ${JSON.stringify(VIEW)} as const;
export const MAP_WIDTH = ${width};
export const MAP_HEIGHT = ${height};

/** Longitude/latitude to map pixels. */
export const project = (lat: number, lon: number): [number, number] => [
  (lon - MAP_VIEW.west) * MAP_VIEW.scale,
  (MAP_VIEW.north - lat) * MAP_VIEW.scale,
];

export type MapCountry = { id: string; name: string; region: string; d: string };

export const COUNTRIES: MapCountry[] = ${JSON.stringify(countries)};
`;

const target = fileURLToPath(new URL("../components/landing/africa-map.ts", import.meta.url));
writeFileSync(target, out);
const africa = countries.filter((c) => c.region !== "context").length;
console.log(`Wrote ${target}: ${africa} African countries, ${countries.length - africa} context, ${(out.length / 1024).toFixed(1)} KB`);
