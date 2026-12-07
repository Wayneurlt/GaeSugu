"use client";

import { useEffect, useRef, useState, type FocusEvent, type ReactNode, type SyntheticEvent } from "react";

/**
 * Lights up one region at a time on the route map. Anything inside marked
 * `data-pick="<region>"` (a list entry, a country on the map) selects that
 * region on hover or focus; everything marked `data-region="<region>"` then
 * gets `data-lit`. The map itself stays server-rendered.
 */
export default function RouteLight({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    el.querySelectorAll("[data-region]").forEach((node) => node.toggleAttribute("data-lit", node.getAttribute("data-region") === active));
    if (active) el.setAttribute("data-active", active);
    else el.removeAttribute("data-active");
  }, [active]);

  const pick = (e: SyntheticEvent) => setActive((e.target as Element).closest("[data-pick]")?.getAttribute("data-pick") ?? null);
  const leave = (e: FocusEvent) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setActive(null);

  return (
    <div ref={root} className={className} onPointerOver={pick} onFocus={pick} onPointerLeave={() => setActive(null)} onBlur={leave}>
      {children}
    </div>
  );
}
