import { Cormorant_Garamond, Inter } from "next/font/google";

/** Headlines: Cormorant Garamond, a tall, light Garamond with a true italic. */
export const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--ff-landing-display",
  display: "swap",
});

/** Reading text, labels, buttons and the menu: Inter, a plain, clean sans. */
export const condensed = Inter({
  subsets: ["latin"],
  variable: "--ff-landing-cond",
  display: "swap",
});

export const landingFonts = `${display.variable} ${condensed.variable}`;
