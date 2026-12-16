export type Theme = { accent: string; highlight: string; dark: string; light: string };

export const defaultTheme: Theme = { accent: "#405ce8", highlight: "#c5d94b", dark: "#101114", light: "#eae9e2" };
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

/** Only full hex colors pass: these values are written into a style tag. */
export const isTheme = (v: unknown): v is Theme => !!v && themeKeys.every((k) => /^#[0-9a-f]{6}$/i.test(String((v as Theme)[k])));
export const readable = (t: Theme) => contrast(t.dark, t.light) >= 7 && luminance(t.dark) < luminance(t.light) && contrast(t.highlight, t.dark) >= 4.5;

export const themeCss = (t: Theme) =>
  `html:root{--blue:${t.accent};--lime:${t.highlight};--ink:${t.dark};--chalk:${t.light};--accent-ink:${textOn(t.accent)};--accent-hover:color-mix(in srgb,${t.accent} 80%,#000);--line:color-mix(in srgb,${t.light} 88%,${t.dark})}`;
