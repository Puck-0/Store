// Small SVG marks for the shop's quick chips that are not brands (All, On sale, In stock only) and the Favorites page.
// Each entry's cut-outs (the % in the sale seal) live inside ONE path string, because evenodd only works within a path.
// Same shape as the brand logos, so the peek card in brand-peek.tsx draws them the same way.
import type { LogoData } from "./brand-logos";

export const CHIP_ICONS = {
  all: { kind: "svg", viewBox: "0 0 64 64", evenodd: false, paths: ["M11 6 h14 a5 5 0 0 1 5 5 v14 a5 5 0 0 1 -5 5 h-14 a5 5 0 0 1 -5 -5 v-14 a5 5 0 0 1 5 -5 Z", "M39 6 h14 a5 5 0 0 1 5 5 v14 a5 5 0 0 1 -5 5 h-14 a5 5 0 0 1 -5 -5 v-14 a5 5 0 0 1 5 -5 Z", "M11 34 h14 a5 5 0 0 1 5 5 v14 a5 5 0 0 1 -5 5 h-14 a5 5 0 0 1 -5 -5 v-14 a5 5 0 0 1 5 -5 Z", "M39 34 h14 a5 5 0 0 1 5 5 v14 a5 5 0 0 1 -5 5 h-14 a5 5 0 0 1 -5 -5 v-14 a5 5 0 0 1 5 -5 Z"] },
  sale: { kind: "svg", viewBox: "0 0 64 64", evenodd: true, paths: ["M32 3 L38.21 8.82 L46.5 6.89 L48.97 15.03 L57.11 17.5 L55.18 25.79 L61 32 L55.18 38.21 L57.11 46.5 L48.97 48.97 L46.5 57.11 L38.21 55.18 L32 61 L25.79 55.18 L17.5 57.11 L15.03 48.97 L6.89 46.5 L8.82 38.21 L3 32 L8.82 25.79 L6.89 17.5 L15.03 15.03 L17.5 6.89 L25.79 8.82 Z M17.8 23 a5.2 5.2 0 1 0 10.4 0 a5.2 5.2 0 1 0 -10.4 0 Z M35.8 41 a5.2 5.2 0 1 0 10.4 0 a5.2 5.2 0 1 0 -10.4 0 Z M36.5 16 L41 16 L27.5 48 L23 48 Z"] },
  stock: { kind: "svg", viewBox: "0 0 64 64", evenodd: false, paths: ["M32 8.35 L53.04 20.5 L32 32.65 L10.96 20.5 Z", "M9.79 22.52 L30.83 34.67 L30.83 58.98 L9.79 46.83 Z", "M33.17 34.67 L54.21 22.52 L54.21 46.83 L33.17 58.98 Z"] },
  heart: { kind: "svg", viewBox: "0 0 64 64", evenodd: false, paths: ["M32 58 L9.6 35.4 C2.5 28.3 2.5 16.7 9.6 9.6 C16 3.2 26 3.7 32 11.3 C38 3.7 48 3.2 54.4 9.6 C61.5 16.7 61.5 28.3 54.4 35.4 Z"] },
} satisfies Record<string, LogoData>;
