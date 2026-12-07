"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, media, useGSAP } from "@/lib/motion";
import t from "./horizon-curtain.module.css";

/** The first page load is never covered: the curtain only plays between pages. */
let firstLoad = true;

/**
 * Page transition: dawn. On arriving at a new page, a gold horizon draws
 * across a dark screen, the sun's rim lifts above it, and the night splits
 * open, up and down, onto the page. About a second; skipped for reduced motion.
 */
export default function HorizonCurtain() {
  const ref = useRef<HTMLDivElement>(null);
  // Never on the server or during the first hydration: a full page load is a first load.
  const [show] = useState(() => typeof window !== "undefined" && !firstLoad);
  useEffect(() => {
    firstLoad = false;
  }, []);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (!window.matchMedia(media.motion).matches) {
        el.style.display = "none";
        return;
      }
      const q = gsap.utils.selector(el);
      gsap
        .timeline({ onComplete: () => void (el.style.display = "none") })
        .fromTo(q(`.${t.line}`), { scaleX: 0 }, { scaleX: 1, duration: 0.38, ease: "power3.out" })
        .fromTo(q(`.${t.sun}`), { yPercent: 100 }, { yPercent: 38, duration: 0.42, ease: "power2.out" }, 0.08)
        .fromTo(q(`.${t.rays}`), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.42, ease: "power2.out" }, 0.12)
        .to(q(`.${t.top}`), { yPercent: -100, duration: 0.75, ease: "expo.inOut" }, 0.42)
        .to(q(`.${t.bottom}`), { yPercent: 100, duration: 0.75, ease: "expo.inOut" }, 0.42)
        .to(q(`.${t.line}`), { opacity: 0, duration: 0.3 }, 0.5);
    },
    { scope: ref },
  );

  if (!show) return null;
  return (
    <div ref={ref} className={t.curtain} aria-hidden="true">
      <div className={t.top}>
        <div className={t.rays} />
        <div className={t.sun} />
      </div>
      <div className={t.bottom} />
      <div className={t.line} />
    </div>
  );
}
