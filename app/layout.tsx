import type { Metadata, Viewport } from "next";
import { Archivo, Caveat, Cormorant_Garamond, EB_Garamond, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

// Self-hosted at build time: no request to Google from the visitor, no layout jump when fonts arrive.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--ff-cormorant",
  display: "swap",
});
const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--ff-garamond",
  display: "swap",
});
const caveat = Caveat({ subsets: ["latin"], weight: ["500", "600"], variable: "--ff-caveat", display: "swap" });
const archivo = Archivo({ subsets: ["latin"], weight: ["800"], variable: "--ff-archivo", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--ff-mono", display: "swap" });

const fontVars = [cormorant, garamond, caveat, archivo, mono].map((f) => f.variable).join(" ");

/**
 * Runs before first paint. Opts the page into scroll animation (which starts
 * some content hidden) only when the visitor has not asked for reduced motion,
 * and backs out if the motion code has not started within 4 seconds.
 */
const motionGate = `(function(){var d=document.documentElement;if(!window.matchMedia||!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('js-motion')},4000)}})();`;

export const metadata: Metadata = {
  title: "Gae Sugu",
  description:
    "Gae is a broken piece of a pot. We gather the scattered pieces of African knowledge, starting in Kenya, into a living digital archive rooted in nature.",
};

export const viewport: Viewport = {
  themeColor: "#2f3b33",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
