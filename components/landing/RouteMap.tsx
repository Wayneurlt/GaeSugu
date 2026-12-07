import { COUNTRIES, MAP_HEIGHT, MAP_VIEW, MAP_WIDTH, project } from "./africa-map";
import s from "./landing.module.css";

/** Where each region's name sits on the map, by latitude and longitude. Unknown regions get no label. */
const LABELS: Record<string, { lat: number; lon: number; lines?: string[] }> = {
  "north-africa": { lat: 24.5, lon: 11 },
  "west-africa": { lat: 15, lon: -5 },
  "central-africa": { lat: -2, lon: 21 },
  "southern-africa": { lat: -24.5, lon: 22 },
  "indian-ocean-islands": { lat: -27.5, lon: 47.5 },
};

const KAJIADO = { lat: -1.85, lon: 36.78 };
const WESTERN_KENYA = { lat: 0.28, lon: 34.75 };
const KENYA_NEIGHBOURS = ["800", "834", "706", "231", "728", "Somaliland"];

/** The inset that enlarges Kenya, drawn over the empty South Atlantic. */
const INSET = { x: 18, y: 404, w: 214, h: 244, k: 2.15 };
const KENYA_CENTRE = project(0.15, 37.9);

const toInset = ([x, y]: [number, number]): [number, number] => [
  INSET.x + INSET.w / 2 + (x - KENYA_CENTRE[0]) * INSET.k,
  INSET.y + 22 + (INSET.h - 22) / 2 + (y - KENYA_CENTRE[1]) * INSET.k,
];

/** A gentle arc between two map points, bowed to one side. */
function arc([x1, y1]: [number, number], [x2, y2]: [number, number], bow = 0.22) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${(mx - dy * bow).toFixed(1)} ${(my + dx * bow).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

const r = (n: number) => Math.round(n * 10) / 10;

export default function RouteMap({ regions, homeName }: { regions: { slug: string; name: string }[]; homeName: string }) {
  const picks = new Set(regions.map((x) => x.slug));
  const home = project(KAJIADO.lat, KAJIADO.lon);
  const kenyaBox = { x: project(5.2, 33.6)[0], y: project(5.2, 33.6)[1], x2: project(-4.9, 42.1)[0], y2: project(-4.9, 42.1)[1] };

  const graticule = [];
  for (let lon = -10; lon < MAP_VIEW.east; lon += 10) {
    const [x] = project(0, lon);
    graticule.push(<path key={`lon${lon}`} d={`M${x} 0V${MAP_HEIGHT}`} />);
  }
  for (let lat = 30; lat > MAP_VIEW.south; lat -= 10) {
    if (lat === 0) continue;
    const [, y] = project(lat, 0);
    graticule.push(<path key={`lat${lat}`} d={`M0 ${y}H${MAP_WIDTH}`} />);
  }

  const [, equatorY] = project(0, 0);
  const [, cancerY] = project(23.44, 0);
  const [, capricornY] = project(-23.44, 0);

  const kajiadoIn = toInset(home);
  const westIn = toInset(project(WESTERN_KENYA.lat, WESTERN_KENYA.lon));
  const kmPerPx = 111.2 / (MAP_VIEW.scale * INSET.k);
  const insetBar = 200 / kmPerPx;
  const mainBar = 1000 / (111.2 / MAP_VIEW.scale);

  return (
    <svg
      className={s.map}
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      role="img"
      aria-label={`Map of Africa. Our first expedition is in ${homeName}, starting in Kajiado and travelling on to western Kenya. Regions still to come: ${regions.map((x) => x.name).join(", ")}.`}
    >
      <defs>
        <clipPath id="inset-clip">
          <rect x={INSET.x} y={INSET.y + 22} width={INSET.w} height={INSET.h - 22} />
        </clipPath>
      </defs>

      <g className={s.mapGrid}>{graticule}</g>
      <g className={s.mapLines}>
        <path d={`M0 ${equatorY}H${MAP_WIDTH}`} className={s.mapEquator} />
        <path d={`M0 ${cancerY}H${MAP_WIDTH}`} />
        <path d={`M0 ${capricornY}H${MAP_WIDTH}`} />
      </g>
      <g className={s.mapLineLabels}>
        <text x={MAP_WIDTH - 8} y={equatorY - 5} textAnchor="end">Equator</text>
        <text x={MAP_WIDTH - 8} y={cancerY - 5} textAnchor="end" className={s.minor}>Tropic of Cancer</text>
        <text x={8} y={capricornY - 5} className={s.minor}>Tropic of Capricorn</text>
      </g>

      <g className={s.countries}>
        {COUNTRIES.map((c) => (
          <path
            key={c.id}
            id={`land-${c.id}`}
            d={c.d}
            data-region={c.region === "context" ? undefined : c.region}
            data-pick={picks.has(c.region) || c.region === "home" ? c.region : undefined}
            className={c.region === "context" ? s.context : c.region === "home" ? s.home : s.land}
          >
            <title>{c.name}</title>
          </path>
        ))}
      </g>

      <text className={s.ocean} x={project(-13, -9)[0]} y={project(-13, -9)[1]} textAnchor="middle">
        Atlantic Ocean
      </text>
      <text className={s.ocean} x={project(-6, 52)[0]} y={project(-6, 52)[1]} textAnchor="middle">
        Indian Ocean
      </text>

      {/* The route ahead: an arc from home to every region still to come. */}
      <g className={s.arcs}>
        {regions.map((x) => {
          const at = LABELS[x.slug];
          if (!at) return null;
          const [lx, ly] = project(at.lat, at.lon);
          return <path key={x.slug} data-region={x.slug} d={arc(home, [lx, ly + 10])} pathLength={1} />;
        })}
      </g>

      <g className={s.regionLabels}>
        {regions.map((x) => {
          const at = LABELS[x.slug];
          if (!at) return null;
          const [lx, ly] = project(at.lat, at.lon);
          const words = x.name.split(" ");
          const lines = words.length > 2 ? [words.slice(0, -1).join(" "), words[words.length - 1]] : [x.name];
          return (
            <text key={x.slug} data-region={x.slug} x={lx} y={ly} textAnchor="middle">
              {lines.map((line, i) => (
                <tspan key={i} x={lx} dy={i ? 13 : 0}>
                  {line}
                </tspan>
              ))}
            </text>
          );
        })}
      </g>

      {/* Home: Kajiado, with a box that leads to the inset. */}
      <rect className={s.kenyaBox} x={kenyaBox.x} y={kenyaBox.y} width={kenyaBox.x2 - kenyaBox.x} height={kenyaBox.y2 - kenyaBox.y} />
      <path className={s.leader} d={`M${r(kenyaBox.x)} ${r(kenyaBox.y2)}L${INSET.x + INSET.w} ${INSET.y}`} />
      <g className={s.pin} transform={`translate(${r(home[0])} ${r(home[1])})`}>
        <circle className={s.pinPulse} r="5" />
        <circle className={s.pinDot} r="4" />
      </g>

      {/* Inset: Kenya, enlarged. */}
      <g className={s.inset}>
        <rect className={s.insetFrame} x={INSET.x} y={INSET.y} width={INSET.w} height={INSET.h} />
        <text className={s.insetTitle} x={INSET.x + 10} y={INSET.y + 15}>
          Inset · {homeName}
        </text>
        <path className={s.insetRule} d={`M${INSET.x} ${INSET.y + 22}H${INSET.x + INSET.w}`} />
        <g clipPath="url(#inset-clip)">
          <g
            transform={`translate(${r(INSET.x + INSET.w / 2)} ${r(INSET.y + 22 + (INSET.h - 22) / 2)}) scale(${INSET.k}) translate(${r(-KENYA_CENTRE[0])} ${r(-KENYA_CENTRE[1])})`}
          >
            {KENYA_NEIGHBOURS.map((id) => (
              <use key={id} href={`#land-${id}`} className={s.insetNeighbour} />
            ))}
            <use href="#land-404" className={s.insetHome} />
          </g>
          <path className={s.insetRoute} d={arc(kajiadoIn, westIn, -0.35)} pathLength={1} />
          <circle className={s.insetStop} cx={r(westIn[0])} cy={r(westIn[1])} r="3.5" />
          <g transform={`translate(${r(kajiadoIn[0])} ${r(kajiadoIn[1])})`}>
            <circle className={s.pinPulse} r="5" />
            <circle className={s.pinDot} r="4.5" />
          </g>
        </g>
        <g className={s.insetLabels}>
          <text x={r(kajiadoIn[0] + 9)} y={r(kajiadoIn[1] + 4)}>Kajiado</text>
          <text x={r(kajiadoIn[0] + 9)} y={r(kajiadoIn[1] + 15)} className={s.insetNote}>First journey</text>
          <text x={r(westIn[0] + 8)} y={r(westIn[1] - 14)}>Western Kenya</text>
          <text x={r(westIn[0] + 8)} y={r(westIn[1] - 3)} className={s.insetNote}>Our roots</text>
        </g>
        <g className={s.scale} transform={`translate(${INSET.x + 10} ${INSET.y + INSET.h - 12})`}>
          <path d={`M0 0H${r(insetBar)}M0 -3V3M${r(insetBar)} -3V3`} />
          <text x={r(insetBar) + 6} y="3.5">200 km</text>
        </g>
      </g>

      {/* Scale and north. */}
      <g className={s.scale} transform={`translate(${MAP_WIDTH - 24 - r(mainBar)} ${MAP_HEIGHT - 18})`}>
        <path d={`M0 0H${r(mainBar)}M0 -3V3M${r(mainBar / 2)} -2V2M${r(mainBar)} -3V3`} />
        <text x="0" y="-8">0</text>
        <text x={r(mainBar)} y="-8" textAnchor="end">1,000 km</text>
      </g>
      <g className={s.north} transform={`translate(${MAP_WIDTH - 30} ${MAP_HEIGHT - 70})`}>
        <path d="M0 -16L6 6L0 2L-6 6Z" />
        <text y="20" textAnchor="middle">N</text>
      </g>
    </svg>
  );
}
