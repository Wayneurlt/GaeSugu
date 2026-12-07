"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { duration, ease, gsap, media, ScrollTrigger, SplitText, stagger, useGSAP } from "@/lib/motion";
import ShardMap from "./ShardMap";
import s from "./ShardHero.module.css";

export type ShardHeroProps = {
  title: string;
  pronunciation: string;
  meaning: string;
  /** Caption for the opening photograph, set as a field-data plate. */
  plate: string;
  explore: {
    kicker: string;
    titleFirstLine: string;
    titleItalicWord: string;
    titleRest: string;
    hand: string;
    text: string;
  };
  /** Server-rendered photos, so images stay optimised by next/image. */
  openingPhoto: ReactNode;
  mapPhoto: ReactNode;
};

/** Map units: the SVG viewBox is 760 wide. */
const MAP_W = 760;
const MAP_CENTRE = { x: 300, y: 300 };

function seeded(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Scatter = { x: number; y: number; rotation: number; scale: number };

/**
 * The home hero: "A living archive of Africa." over a photograph, then, as you
 * scroll, scattered clay shards gather into the continent and the Explore Africa
 * story takes over.
 *
 * Three modes, chosen by CSS and gsap.matchMedia together:
 *  - wide + motion: one pinned, scrubbed scene (the two halves overlap).
 *  - narrow + motion: two stacked halves; shards gather as the map scrolls in.
 *  - reduced motion or no JavaScript: two stacked halves, map already whole.
 */
export default function ShardHero(props: ShardHeroProps) {
  const { explore } = props;
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const shards = Array.from(el.querySelectorAll<SVGGElement>("[data-shard]"));
      const svg = el.querySelector<SVGSVGElement>("[data-map]")!;
      const routeMask = el.querySelector<SVGPathElement>("[data-route-mask]")!;
      const routeLength = routeMask.getTotalLength();
      const centre = (g: SVGGElement) => ({ x: Number(g.dataset.cx), y: Number(g.dataset.cy) });

      const mm = gsap.matchMedia();
      mm.add(
        { wide: `${media.motion} and ${media.wide}`, narrow: `${media.motion} and ${media.narrow}` },
        (context) => {
          const { wide } = context.conditions as { wide: boolean; narrow: boolean };
          let alive = true;
          let undo: (() => void) | void;

          // Wait for the real fonts, so lines are split where they will finally break.
          document.fonts.ready.then(() => {
            if (!alive) return;
            context.add(() => {
              undo = wide ? buildWide() : buildNarrow();
            });
            ScrollTrigger.refresh();
          });

          /** Opening: the headline rises line by line, then the shards land around it. */
          function intro() {
            const title = SplitText.create(q("[data-hero-split]"), { type: "lines", mask: "lines" });
            gsap.set(q("[data-hero-split]"), { autoAlpha: 1 });
            gsap.from(title.lines, { yPercent: 110, duration: duration.story, ease: ease.settle, stagger: stagger.base, delay: 0.1 });
            gsap.fromTo(
              q("[data-intro]"),
              { autoAlpha: 0, y: 16 },
              { autoAlpha: 1, y: 0, duration: duration.slow, ease: ease.settle, stagger: stagger.base, delay: 0.55 },
            );
          }

          function buildWide() {
            intro();

            // Where each shard waits before the scroll: anywhere on screen except over the headline
            // or too close to where it will land. Measured on every refresh, since it depends on the viewport.
            let scatter: Scatter[] | null = null;
            const measure = (): Scatter[] => {
              const W = el.clientWidth;
              const H = el.clientHeight;
              const box = el.getBoundingClientRect();
              const map = svg.getBoundingClientRect();
              const k = map.width / MAP_W;
              const mapCx = map.left - box.left + map.width / 2;
              const mapCy = map.top - box.top + map.height / 2;
              const rand = seeded(1904);
              return shards.map((g) => {
                const c = centre(g);
                let px = 0;
                let py = 0;
                for (let tries = 0; tries < 24; tries++) {
                  px = W * (0.04 + rand() * 0.92);
                  // Keep clear of the caption strip along the bottom, which sits above the header's height.
                  py = H * (0.05 + rand() * 0.7);
                  const overHeadline = px < W * 0.62 && py > H * 0.3;
                  const nearLanding = Math.hypot(px - mapCx, py - mapCy) < Math.min(W, H) * 0.22;
                  if (!overHeadline && !nearLanding) break;
                }
                return {
                  x: (px - (map.left - box.left + c.x * k)) / k,
                  y: (py - (map.top - box.top + c.y * k)) / k,
                  rotation: (rand() - 0.5) * 200,
                  scale: 0.55 + rand() * 0.35,
                };
              });
            };
            const at = (i: number) => (scatter ??= measure())[i];
            const forget = () => (scatter = null);
            ScrollTrigger.addEventListener("refreshInit", forget);

            // The shards arrive scattered, popping in one by one after the headline.
            gsap.set(q("[data-shards]"), { autoAlpha: 1 });
            gsap.from(q("[data-pop]"), {
              scale: 0,
              autoAlpha: 0,
              transformOrigin: "50% 50%",
              duration: duration.slow,
              ease: ease.land,
              stagger: { each: 0.035, from: "random" },
              delay: 0.7,
            });

            const exploreTitle = SplitText.create(q("[data-b-title]"), { type: "lines", mask: "lines" });

            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "+=230%",
                pin: true,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            // Beat 1: the photograph recedes and the headline lifts away.
            tl.to(q("[data-copy-a]"), { yPercent: -18, autoAlpha: 0, duration: 2.2, ease: "power1.in" }, 0)
              .to(q("[data-foot-a]"), { autoAlpha: 0, duration: 1 }, 0)
              .fromTo(q("[data-photo-a]"), { scale: 1 }, { scale: 1.14, duration: 6 }, 0)

              // Beat 2: the pieces gather into the continent as the lake-blue map ground comes up.
              .fromTo(
                shards,
                {
                  x: (i) => at(i).x,
                  y: (i) => at(i).y,
                  rotation: (i) => at(i).rotation,
                  scale: (i) => at(i).scale,
                  transformOrigin: "50% 50%",
                },
                { x: 0, y: 0, rotation: 0, scale: 1, duration: 3.6, ease: ease.lift, stagger: { each: 0.06, from: "random" } },
                0.5,
              )
              .fromTo(q("[data-bg-b]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.6 }, 1.6)
              .fromTo(q("[data-coast]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 5.4)

              // Beat 3: Kenya, the last piece, drops into place; the journey line draws west.
              .fromTo(
                q("[data-kenya]"),
                { autoAlpha: 0, scale: 1.9, transformOrigin: "50% 50%" },
                { autoAlpha: 1, scale: 1, duration: 1.1, ease: ease.land },
                5.9,
              )
              .fromTo(q("[data-pin]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 6.6)
              .fromTo(
                routeMask,
                { strokeDasharray: routeLength, strokeDashoffset: routeLength },
                { strokeDashoffset: 0, duration: 1.8, ease: "power1.inOut" },
                6.6,
              )
              .fromTo(q("[data-label]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7, stagger: 0.15 }, 6.9)
              .set(q("[data-b-title]"), { autoAlpha: 1 }, 6)
              .fromTo(exploreTitle.lines, { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: ease.drift, stagger: 0.18 }, 6.1)
              .fromTo(
                q("[data-b-item]"),
                { autoAlpha: 0, y: 24 },
                { autoAlpha: 1, y: 0, duration: 1, ease: ease.drift, stagger: 0.22 },
                6.6,
              )
              // A short hold, so the finished map is read before the page moves on.
              .to({}, { duration: 1.4 });

            return () => ScrollTrigger.removeEventListener("refreshInit", forget);
          }

          function buildNarrow() {
            intro();
            const rand = seeded(1904);
            const scatter = shards.map((g): Scatter => {
              const c = centre(g);
              const dx = c.x - MAP_CENTRE.x;
              const dy = c.y - MAP_CENTRE.y;
              const len = Math.hypot(dx, dy) || 1;
              const push = 220 + rand() * 220;
              return {
                x: (dx / len) * push,
                y: (dy / len) * push,
                rotation: (rand() - 0.5) * 160,
                scale: 0.6 + rand() * 0.3,
              };
            });

            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: svg, start: "top 95%", end: "center 55%", scrub: 0.6 },
            });
            tl.fromTo(
              shards,
              {
                x: (i) => scatter[i].x,
                y: (i) => scatter[i].y,
                rotation: (i) => scatter[i].rotation,
                scale: (i) => scatter[i].scale,
                autoAlpha: 0,
                transformOrigin: "50% 50%",
              },
              { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 3, ease: ease.lift, stagger: { each: 0.03, from: "random" } },
            )
              .fromTo(q("[data-coast]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 3)
              .fromTo(
                q("[data-kenya]"),
                { autoAlpha: 0, scale: 1.9, transformOrigin: "50% 50%" },
                { autoAlpha: 1, scale: 1, duration: 0.9, ease: ease.land },
                3.1,
              )
              .fromTo(
                routeMask,
                { strokeDasharray: routeLength, strokeDashoffset: routeLength },
                { strokeDashoffset: 0, duration: 1.2 },
                3.6,
              )
              .fromTo(q("[data-label]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.1 }, 3.8);

            const exploreTitle = SplitText.create(q("[data-b-title]"), { type: "lines", mask: "lines" });
            gsap
              .timeline({ scrollTrigger: { trigger: q("[data-copy-b]")[0], start: "top 80%" } })
              .from(exploreTitle.lines, { yPercent: 110, duration: duration.slow, ease: ease.settle, stagger: stagger.base })
              .from(
                q("[data-b-item]"),
                { autoAlpha: 0, y: 20, duration: duration.base, ease: ease.settle, stagger: stagger.base },
                0.2,
              );
          }

          return () => {
            alive = false;
            undo?.();
          };
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className={s.hero} aria-label="Gae: Africa, piece by piece">
      <div className={s.sceneA}>
        <div className={s.photoA} data-photo-a>
          {props.openingPhoto}
        </div>
        <div className={s.shadeA} aria-hidden="true" />
        <div className={s.copyA} data-copy-a>
          <h1 className={s.title} data-hero-split>
            {props.title}
          </h1>
          <p className={s.meaning} data-intro>
            <em>{props.pronunciation}</em>
            <span aria-hidden="true"> · </span>
            {props.meaning}
          </p>
        </div>
        <div className={s.footA} data-foot-a>
          <span className="field-data" data-intro>
            Plate I · {props.plate}
          </span>
          <span className={`field-data ${s.cue}`} data-intro aria-hidden="true">
            Scroll to gather the pieces
            <svg width="12" height="18" viewBox="0 0 12 18" aria-hidden="true">
              <path d="M6 1 V16 M1 11 L6 16 L11 11" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </span>
        </div>
      </div>

      <div id="explore" className={s.sceneB}>
        <div className={s.bgB} data-bg-b aria-hidden="true">
          {props.mapPhoto}
          <div className={s.tint} />
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true" className={s.scallop}>
            <path d="M0 40 L0 20 Q 30 0 60 20 T 120 20 T 180 20 T 240 20 T 300 20 T 360 20 T 420 20 T 480 20 T 540 20 T 600 20 T 660 20 T 720 20 T 780 20 T 840 20 T 900 20 T 960 20 T 1020 20 T 1080 20 T 1140 20 T 1200 20 T 1260 20 T 1320 20 T 1380 20 T 1440 20 L1440 40 Z" />
          </svg>
        </div>
        <div className={s.innerB}>
          <div className={s.copyB} data-copy-b>
            <span className={`field-data ${s.kicker}`} data-b-item>
              {explore.kicker}
            </span>
            <h2 className={s.exploreTitle} data-b-title>
              {explore.titleFirstLine}
              <br />
              <em>{explore.titleItalicWord}</em> {explore.titleRest}
            </h2>
            <span className={s.hand} data-b-item>
              {explore.hand}
            </span>
            <p className={s.text} data-b-item>
              {explore.text}
            </p>
            <Link href="/explore" className={s.cta} data-b-item>
              Follow the journey
            </Link>
          </div>
          <div className={s.mapWrap}>
            <ShardMap />
          </div>
        </div>
      </div>
    </section>
  );
}
