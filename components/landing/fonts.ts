import { Barlow_Condensed, Instrument_Serif } from "next/font/google";

/** Headlines: a sharp, high-contrast editorial serif. */
export const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--ff-landing-display",
  display: "swap",
});

/** Kickers, captions and map labels: a condensed sans, the voice of field notes and atlases. */
export const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--ff-landing-cond",
  display: "swap",
});

export const landingFonts = `${display.variable} ${condensed.variable}`;
