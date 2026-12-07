"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, media, useGSAP } from "@/lib/motion";

/** The first page load is never covered: the curtain only plays between pages. */
let firstLoad = true;

/** Shards that tile the screen, left to right; drawn in a 100 × 100 box stretched to fit. */
const PIECES = [
  { d: "M0 0 L22 0 L18 38 L26 70 L16 100 L0 100 Z", fill: "#1a1a17" },
  { d: "M22 0 L44 0 L48 30 L40 62 L46 100 L16 100 L26 70 L18 38 Z", fill: "#1a1a17" },
  { d: "M44 0 L63 0 L58 44 L66 78 L60 100 L46 100 L40 62 L48 30 Z", fill: "#1a1a17" },
  { d: "M63 0 L84 0 L80 34 L88 66 L82 100 L60 100 L66 78 L58 44 Z", fill: "#1a1a17" },
  { d: "M84 0 L100 0 L100 100 L82 100 L88 66 L80 34 Z", fill: "#1a1a17" },
];

/**
 * Page transition: on arriving at a new page, clay shards that cover the screen
 * fall away one by one, revealing it. Skipped for reduced motion.
 */
export default function ShardCurtain() {
  const ref = useRef<SVGSVGElement>(null);
  // Never on the server or during the first hydration: a full page load is a first load.
  const [show] = useState(() => typeof window !== "undefined" && !firstLoad);
  useEffect(() => {
    firstLoad = false;
  }, []);

  useGSAP(
    () => {
      const svg = ref.current;
      if (!svg) return;
      if (!window.matchMedia(media.motion).matches) {
        svg.style.display = "none";
        return;
      }
      gsap.to(svg.querySelectorAll("path"), {
        yPercent: 115,
        rotation: () => gsap.utils.random(-14, 14),
        transformOrigin: "50% 0%",
        duration: 0.9,
        ease: "power3.in",
        stagger: { each: 0.06, from: "random" },
        delay: 0.05,
        onComplete: () => {
          svg.style.display = "none";
        },
      });
    },
    { scope: ref },
  );

  if (!show) return null;
  return (
    <svg ref={ref} className="curtain" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {PIECES.map((p, i) => (
        <path key={i} d={p.d} fill={p.fill} stroke="#f3eee4" strokeWidth="0.2" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
