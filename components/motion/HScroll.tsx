"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, media, useGSAP } from "@/lib/motion";

/**
 * A section whose cards travel sideways as you scroll down. On wide screens with
 * motion it pins and converts vertical scroll into horizontal travel; elsewhere
 * it is a plain swipeable row with scroll snap, so nothing depends on JavaScript.
 */
export default function HScroll({
  head,
  children,
  className = "",
  style,
  label,
}: {
  head: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  label: string;
}) {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = section.current!;
      const scroller = el.querySelector<HTMLElement>(".hscroll")!;
      const track = el.querySelector<HTMLElement>(".hscroll__track")!;
      const mm = gsap.matchMedia();
      mm.add(`${media.motion} and ${media.wide}`, () => {
        scroller.classList.add("is-pinned");
        const distance = () => Math.max(0, track.scrollWidth - scroller.clientWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        return () => scroller.classList.remove("is-pinned");
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} className={className} style={style}>
      {head}
      <div className="hscroll" role="region" aria-label={label} tabIndex={0}>
        <div className="hscroll__track">{children}</div>
      </div>
    </section>
  );
}
