export type Theme = { accent: string; highlight: string; dark: string; light: string; signal: string };

export const defaultTheme: Theme = { accent: "#405ce8", highlight: "#c5d94b", dark: "#101114", light: "#eae9e2", signal: "#f07835" };
export const themeKeys = Object.keys(defaultTheme) as (keyof Theme)[];

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
/** Text color for buttons painted with the accent. */
export const textOn = (hex: string) => (contrast(hex, "#ffffff") >= contrast(hex, "#000000") ? "#ffffff" : "#000000");

const HEX = /^#[0-9a-f]{6}$/i;

/** Only full hex colors pass: these values are written into a style tag. */
export const isTheme = (v: unknown): v is Theme => !!v && themeKeys.every((k) => HEX.test(String((v as Theme)[k])));

/** Reads a saved theme. Themes saved before `signal` existed keep their colors and get the default signal. */
export const parseTheme = (v: unknown): Theme | null => {
  if (!v || typeof v !== "object") return null;
  const t = { ...defaultTheme, ...(v as object) };
  return isTheme(t) ? t : null;
};

export const readable = (t: Theme) =>
  contrast(t.dark, t.light) >= 7 && luminance(t.dark) < luminance(t.light) && contrast(t.highlight, t.dark) >= 4.5 && contrast(t.signal, t.dark) >= 3;

/** Signal color darkened until it reads as text on the light background (sale prices, warnings). */
const saleText = (signal: string, light: string) => {
  const mix = (k: number) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(signal.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
  for (let k = 1; k > 0.2; k -= 0.05) if (contrast(mix(k), light) >= 4.5) return mix(k);
  return "#000000";
};

export const themeCss = (t: Theme) =>
  `html:root{--blue:${t.accent};--lime:${t.highlight};--orange:${t.signal};--sale:${saleText(t.signal, t.light)};--ink:${t.dark};--chalk:${t.light};--accent-ink:${textOn(t.accent)};--accent-hover:color-mix(in srgb,${t.accent} 80%,#000);--line:color-mix(in srgb,${t.light} 88%,${t.dark})}`;
