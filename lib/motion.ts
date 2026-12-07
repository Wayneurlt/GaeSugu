"use client";

/**
 * The one place GSAP is set up, and the motion vocabulary every animation uses.
 * Import gsap and its plugins from here, never from "gsap" directly, so plugins
 * are always registered and the whole site moves with the same timing.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

/** Easings. "settle" is the house curve: quick to start, long soft landing, like a piece set down. */
export const ease = {
  settle: "expo.out",
  drift: "power2.out",
  lift: "power3.inOut",
  land: "back.out(1.6)",
} as const;

/** Durations in seconds. */
export const duration = {
  quick: 0.35,
  base: 0.8,
  slow: 1.2,
  story: 1.6,
} as const;

export const stagger = {
  tight: 0.06,
  base: 0.12,
  loose: 0.2,
} as const;

/** How far revealed elements travel, in px. Small: things settle, they do not fly. */
export const travel = 28;

/** Media queries shared by gsap.matchMedia() calls. */
export const media = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
  wide: "(min-width: 900px)",
  narrow: "(max-width: 899px)",
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
