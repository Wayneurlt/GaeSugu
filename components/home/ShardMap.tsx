import { AFRICA_PATH, SHARDS } from "./africa-shards";
import s from "./ShardHero.module.css";

const MADAGASCAR =
  "M554.4 400 L563.2 428 L552 464 L537.6 504 L520 508 L509.6 488 L512 464 L514.4 436 L536 416 Z";
const KENYA =
  "M448 268.4 L464.8 275.2 L476 276.8 L486.4 270.4 L495.2 272 L488 281.6 L488 311.2 L492.8 317.6 L487.2 322.4 L480.8 329.6 L477.6 336.4 L473.6 341.6 L460.8 328 L432 312 L431.6 303.2 L436.8 295.2 L439.2 284 L431.2 270.4 L441.6 264.8 L447.2 267.2 Z";
const ROUTE = "M438 305 C 380 330, 320 300, 270 250 S 140 190, 70 205";

/** Palette values; SVG presentation attributes cannot read CSS variables. */
const BONE = "#F3EEE4";
const INK = "#1A1A17";
const LATERITE = "#9C3D27";
const SEAM = BONE;
/** Shards are laterite at three strengths, so the pot reads as one fired clay. */
const TONES = [1, 0.84, 0.68];

/**
 * Africa as a reassembled pot: clay shards clipped to the coastline, Kenya as
 * the sunlit piece where the journey begins. Renders fully assembled, so it reads
 * correctly with no JavaScript; ShardHero scatters and gathers the pieces.
 */
export default function ShardMap() {
  return (
    <svg
      viewBox="0 0 760 600"
      role="img"
      aria-label="Map of Africa pieced together from clay shards, with Kenya highlighted as where Gae begins, and a dotted line showing the journey ahead across the continent"
      className={s.map}
      data-map
    >
      <defs>
        <clipPath id="gae-hero-coast">
          <path d={AFRICA_PATH} />
        </clipPath>
        {/* Incised lines, like the decoration scratched into a pot before firing. */}
        <pattern id="gae-hero-incise" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <path d="M0 6 H12" stroke={INK} strokeWidth="1" />
        </pattern>
        <mask id="gae-hero-route-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="760" height="600">
          <path d={ROUTE} fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" data-route-mask />
        </mask>
      </defs>

      <g data-shards className={s.shards}>
        {SHARDS.map((shard, i) => (
          <g key={i} data-shard data-cx={shard.cx} data-cy={shard.cy}>
            <g data-pop>
              <g clipPath="url(#gae-hero-coast)">
                <polygon points={shard.points} fill={LATERITE} fillOpacity={TONES[i % TONES.length]} />
                <polygon points={shard.points} fill="url(#gae-hero-incise)" opacity="0.1" />
                <polygon points={shard.points} fill="none" stroke={SEAM} strokeWidth="1.6" strokeLinejoin="round" strokeOpacity="0.9" />
              </g>
            </g>
          </g>
        ))}
        <g data-shard data-cx="537" data-cy="458">
          <g data-pop>
            <path d={MADAGASCAR} fill={LATERITE} fillOpacity={0.84} stroke={SEAM} strokeWidth="1.6" strokeLinejoin="round" />
          </g>
        </g>
      </g>

      <path d={AFRICA_PATH} fill="none" stroke={BONE} strokeWidth="3" strokeLinejoin="round" data-coast />

      <path d={KENYA} fill={BONE} stroke={BONE} strokeWidth="2" strokeLinejoin="round" data-kenya />

      <path
        d={ROUTE}
        fill="none"
        stroke={BONE}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="2 9"
        mask="url(#gae-hero-route-mask)"
      />

      <g data-pin>
        <circle cx="454" cy="318" r="6" fill={BONE} stroke={LATERITE} strokeWidth="2.5" />
        <circle cx="454" cy="318" r="14" fill="none" stroke={BONE} strokeWidth="1.5" className={s.pulse} />
      </g>

      <g className={s.labels}>
        <g data-label>
          <path d="M496 300 L600 300" stroke={BONE} strokeWidth="1.5" />
          <text x="608" y="292" className={s.labelDisplay} fontWeight="600" fontSize="34">
            Kenya
          </text>
          <text x="608" y="316" className={s.labelMono} fontSize="12" letterSpacing="2">
            WHERE WE BEGIN
          </text>
          <text x="608" y="340" className={s.labelDisplay} fontSize="20">
            Kajiado, our pilot
          </text>
          <text x="608" y="364" className={s.labelDisplay} fontSize="20">
            then western Kenya
          </text>
        </g>
        <g data-label className={s.regionLabels}>
          <text x="220" y="110" fontSize="24">North Africa</text>
          <text x="70" y="230" fontSize="22">West Africa</text>
          <text x="268" y="345" fontSize="22">Central Africa</text>
          <text x="420" y="225" fontSize="20">East Africa</text>
          <text x="310" y="505" fontSize="22">Southern Africa</text>
          <text x="580" y="470" fontSize="18">Indian Ocean</text>
          <text x="580" y="490" fontSize="18">Islands</text>
        </g>
        <text data-label x="150" y="285" className={s.labelHand} fontSize="24" transform="rotate(-6 150 285)">
          the journey ahead
        </text>
        <g data-label>
          <g transform="translate(60 470)" stroke={BONE} fill="none" strokeWidth="1.5">
            <circle r="26" strokeOpacity="0.6" />
            <path d="M0 -38 L5 0 L0 38 L-5 0 Z" fill={BONE} fillOpacity="0.9" />
            <path d="M-38 0 L0 -4 L38 0 L0 4 Z" fillOpacity="0.5" fill={BONE} />
          </g>
          <text x="56" y="420" className={s.labelMono} fontSize="12" letterSpacing="2">
            N
          </text>
        </g>
        <g data-label fill="none" stroke={BONE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M560 120 Q566 112 572 120 Q578 112 584 120" />
          <path d="M594 100 Q598 95 602 100 Q606 95 610 100" />
          <path d="M610 132 Q613 128 616 132 Q619 128 622 132" />
        </g>
      </g>
    </svg>
  );
}
