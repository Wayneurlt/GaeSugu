import type { Metadata, Viewport } from "next";
import { EB_Garamond } from "next/font/google";
import { landingFonts } from "@/components/landing/fonts";
import "./globals.css";

// Self-hosted at build time: no request to Google from the visitor, no layout jump when fonts arrive.
// Body text: EB Garamond. Headlines (Instrument Serif) and labels (Barlow Condensed) come from landing/fonts.
const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--ff-garamond",
  display: "swap",
});

const fontVars = `${garamond.variable} ${landingFonts}`;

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
  themeColor: "#0b0b0b",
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
