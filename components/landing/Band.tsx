import { useId } from "react";
import s from "./landing.module.css";

/**
 * A strip of bogolan (mud-cloth) marks: ruled edges, diamonds and dot-crosses.
 * Used as a seam between sections. Colour comes from `currentColor`.
 */
export default function Band({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={`${s.band} ${className}`} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <defs>
        <pattern id={`bogolan-${id}`} width="36" height="26" patternUnits="userSpaceOnUse">
          <path d="M0 2.5H36M0 23.5H36" stroke="currentColor" strokeWidth="1" />
          <path d="M9 7l5.5 6L9 19l-5.5-6z" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="9" cy="13" r="1.3" fill="currentColor" />
          <g fill="currentColor">
            <circle cx="27" cy="8.5" r="1.4" />
            <circle cx="27" cy="17.5" r="1.4" />
            <circle cx="22.5" cy="13" r="1.4" />
            <circle cx="31.5" cy="13" r="1.4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#bogolan-${id})`} />
    </svg>
  );
}
