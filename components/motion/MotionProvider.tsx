"use client";

import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { useEffect } from "react";
import { duration, ease, gsap, media, ScrollTrigger, SplitText, stagger, travel } from "@/lib/motion";

/**
 * Site-wide motion: smooth scrolling and attribute-driven scroll effects.
 * Server-rendered markup opts in with attributes; no client code per page.
 *
 *   data-reveal           rise and fade in (default)
 *   data-reveal="fade"    fade only
 *   data-reveal="clip"    wipe up from the bottom edge, for photos
 *   data-split            headings: lines rise out of a mask, one by one
 *   data-parallax="0.15"  drift against the scroll; the number is the strength
 *   data-grow="x" | "y"   a line or bar that draws itself as it scrolls through
 *
 * Content is only hidden when the inline gate in app/layout.tsx has added
 * `js-motion` to <html>: never for reduced motion, and taken away again if
 * this provider has not started within a few seconds.
 */
export default function MotionProvider() {
  const pathname = usePathname();

  // Smooth scrolling, driven by GSAP's ticker so ScrollTrigger and Lenis share one clock.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");
    // If the visitor turns on reduced motion mid-visit, show everything that was waiting to animate.
    const reduced = window.matchMedia(media.reduced);
    const onReduce = () => reduced.matches && root.classList.remove("js-motion");
    reduced.addEventListener("change", onReduce);
    if (!window.matchMedia(media.motion).matches) return () => reduced.removeEventListener("change", onReduce);

    const lenis = new Lenis({ anchors: true, lerp: 0.12 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;

    // Late-loading fonts change line heights, so measure again once they are in.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      reduced.removeEventListener("change", onReduce);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // Scroll effects, rebuilt for each page.
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js-motion")) return;
    let alive = true;
    const ctx = gsap.context(() => {});

    const build = () => {
      if (!alive) return;
      ctx.add(() => {
        const main = document.querySelector("main");
        if (!main) return;
        const all = <T extends Element = HTMLElement>(sel: string) => Array.from(main.querySelectorAll<T & HTMLElement>(sel));

        // Reveals, batched so things entering together stagger together.
        ScrollTrigger.batch(all("[data-reveal]:not(.is-revealed)"), {
          start: "top 97%",
          once: true,
          onEnter: (batch) => {
            const els = batch as HTMLElement[];
            const kind = (el: HTMLElement) => el.dataset.reveal;
            gsap.fromTo(
              els,
              {
                autoAlpha: 0,
                y: (_i: number, el: HTMLElement) => (kind(el) === "fade" || kind(el) === "clip" ? 0 : travel),
                clipPath: (_i: number, el: HTMLElement) =>
                  kind(el) === "clip" ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 0% 0%)",
              },
              {
                autoAlpha: 1,
                y: 0,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: duration.slow,
                ease: ease.settle,
                stagger: stagger.base,
                overwrite: true,
                onComplete: () => {
                  els.forEach((el) => el.classList.add("is-revealed"));
                  gsap.set(els, { clearProps: "transform,clipPath,visibility,opacity" });
                },
              },
            );
          },
        });

        // Split headings: each line rises out of its own mask.
        all("[data-split]:not(.is-split)").forEach((el) => {
          const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line" });
          el.classList.add("is-split");
          gsap.from(split.lines, {
            yPercent: 110,
            duration: duration.story,
            ease: ease.settle,
            stagger: stagger.base,
            scrollTrigger: { trigger: el, start: "top 95%", once: true },
          });
        });

        // Parallax drift.
        all("[data-parallax]").forEach((el) => {
          const strength = Number(el.dataset.parallax) || 0.15;
          gsap.fromTo(
            el,
            { yPercent: -strength * 50 },
            {
              yPercent: strength * 50,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        // Lines that draw themselves.
        all("[data-grow]").forEach((el) => {
          const axis = el.dataset.grow === "y" ? "scaleY" : "scaleX";
          gsap.fromTo(
            el,
            { [axis]: 0 },
            { [axis]: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 45%", scrub: 0.6 } },
          );
        });
      });
      ScrollTrigger.refresh();
    };

    // Split lines only once the real fonts are in, so they break where they will finally break.
    const id = requestAnimationFrame(() => document.fonts.ready.then(build));
    return () => {
      alive = false;
      cancelAnimationFrame(id);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
