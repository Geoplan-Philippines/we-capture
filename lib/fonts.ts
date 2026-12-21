import { Archivo, Great_Vibes } from "next/font/google";

/**
 * Archivo with its width axis: normal width for interface text, expanded
 * (font-stretch 125%) for display type and the countdown. The frame
 * compositor draws the theme line with the same family.
 */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

/**
 * Script for the christmas headline, on screen and on the frame. Not
 * preloaded, so events with the standard look never download it.
 */
export const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "block",
  preload: false,
});
