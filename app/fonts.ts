import { Fraunces, Urbanist } from "next/font/google";

// Aura type, self-hosted by next/font (no layout shift, no request to Google at runtime).
// Fraunces: headings, Light 300 (+ Light Italic for the quote). Variable, so we can set
// the same SOFT 0 / WONK 1 axes as Figma.
export const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

// Urbanist: everything else. 400 body, 500 nav links, 600 labels (as in Figma).
// Loaded as the variable font (all weights in one file). Don't list fixed weights:
// for those, Google sometimes returns file links without an extension, which makes
// next/font fail the build at random.
export const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
});
