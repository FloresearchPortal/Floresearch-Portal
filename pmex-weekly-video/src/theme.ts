import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Floret Capitals typography (floretcapitals.com): Rubik headings, Karla body.
// Hand-lettered annotations (Kalam) are the sketch-note element of the style.
// Fonts are bundled in public/fonts so renders work offline.
const fonts: [string, string, string, string][] = [
  ["Rubik", "fonts/Rubik-normal.woff2", "400 700", "normal"],
  ["Rubik", "fonts/Rubik-italic.woff2", "500 700", "italic"],
  ["Karla", "fonts/Karla-normal.woff2", "500 800", "normal"],
  ["Kalam", "fonts/Kalam-normal.woff2", "700", "normal"],
];
fonts.forEach(([family, file, weight, style]) =>
  loadFont({ family, url: staticFile(file), weight, style, format: "woff2" }),
);

export const FONT = {
  head: "Rubik, sans-serif",
  body: "Karla, sans-serif",
  hand: "Kalam, cursive",
};

// Floret Capitals palette (floretcapitals.com global colours + logo icon).
export const COLOR = {
  paper: "#FBF8F1", // warm cream paper
  rule: "rgba(120, 90, 30, 0.05)",
  ink: "#292929", // Floret charcoal
  muted: "#6B6B6B",
  faint: "#C9C4B8",
  gold: "#F9C349", // Floret gold (tag)
  amber: "#E39E3D", // logo bars
  accent: "#C27A12", // deep amber, readable on cream: headline accent words
  arrowGrey: "#BDBDBD", // logo arrow
  // Market semantics (kept universal for traders): up / down.
  up: "#1A7F64",
  down: "#C0392B",
  tagText: "#000000",
};

export const W = 1080;
export const H = 1920;
/** Output frame rate. 60 = smoothest motion (Reels/Shorts accept 60 fps); 30 = faster renders. */
export const FPS = 60;
