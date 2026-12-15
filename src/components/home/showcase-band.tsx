import Link from "next/link";
import { store } from "@/config/store";
import { getT } from "@/i18n/server";

/**
 * Home: says plainly that this is a design showcase. A lime ticker of short phrases, then one honest paragraph.
 * Only in demo mode (config/store.ts), so a real shop built from this code never shows it.
 */
export async function ShowcaseBand() {
  if (!store.demoMode) return null;
  const t = await getT();
  const phrases = t.showcaseTicker.split("·").map((s) => s.trim()).filter(Boolean);
  const half = Array.from({ length: Math.ceil(8 / phrases.length) * phrases.length }, (_, i) => phrases[i % phrases.length]);
  const items = (hidden: boolean) =>
    half.map((p, i) => (
      <li key={`${p}-${i}`} aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-8 pe-8">
        <span className="display text-4xl italic sm:text-6xl">{p}</span>
        <span aria-hidden className="text-3xl sm:text-5xl">✦</span>
      </li>
    ));
  return (
    <section aria-label={t.showcaseTitle} className="bg-lime text-ink">
      <div className="brand-marquee border-b border-ink/20 py-5 sm:py-7">
        <ul className="brand-track" style={{ animationDuration: `${half.length * 7}s` }}>
          {items(false)}
          {items(true)}
        </ul>
      </div>
      <div className="container-page flex flex-col items-start gap-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-14">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide sm:text-2xl">{t.showcaseTitle}</h2>
          <p className="font-medium leading-relaxed">{t.showcaseText}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a href={store.portfolioUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-card bg-ink px-6 py-2 font-heading text-sm font-extrabold uppercase tracking-wider text-chalk transition-colors hover:bg-blue">
            {t.viewPortfolio} <span aria-hidden>↗</span>
          </a>
          <Link href="/about" className="btn-outline border-ink hover:bg-ink hover:text-lime">
            {t.about}
          </Link>
        </div>
      </div>
    </section>
  );
}
