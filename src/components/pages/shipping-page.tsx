import Link from "next/link";
import { DemoNote } from "@/components/demo-note";
import type { Locale } from "@/config/store";
import { shipCopy } from "@/i18n/page-copy";
import type { InfoPage } from "@/i18n/info-pages";
import { getDisplayMoney, getSettings } from "@/lib/settings";

function countryName(code: string, locale: Locale) {
  try {
    return new Intl.DisplayNames([locale], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

/** A dashed route with a parcel, drawn behind the title. */
function Route() {
  return (
    <svg aria-hidden viewBox="0 0 600 120" className="w-full max-w-xl text-ink" fill="none">
      <path d="M12 96 C 120 96, 140 24, 250 24 S 400 100, 470 60 S 560 30, 588 30" stroke="currentColor" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
      <circle cx="12" cy="96" r="9" fill="currentColor" />
      <g transform="translate(560 6)">
        <rect width="44" height="44" fill="var(--lime)" stroke="currentColor" strokeWidth="3" />
        <path d="M0 15h44M16 0v15" stroke="currentColor" strokeWidth="3" />
      </g>
    </svg>
  );
}

/**
 * Shipping & returns: one page, two moods. Shipping is a light parcel journey plus the real fee and country list from the
 * settings; Returns is a dark panel built around a 30-day ruler. Nothing here is numbered: the journey is a timeline and
 * the ruler is a scale, so each shows its own kind of information.
 */
export async function ShippingPage({ page, locale }: { page: InfoPage; locale: Locale }) {
  const c = shipCopy[locale];
  const settings = await getSettings();
  const money = await getDisplayMoney();
  const countries = settings.shippingCountries.map((code) => ({ code, name: countryName(code, locale) }));
  const freeFrom = settings.freeShippingFromCents;

  return (
    <main className="flex flex-col">
      <div className="container-page flex flex-col gap-6 pb-10 pt-12 sm:pt-16">
        <p className="font-heading text-sm font-extrabold text-blue">{c.eyebrow}</p>
        <h1 className="display text-[clamp(3rem,10vw,8rem)] italic">{page.title}</h1>
        <p className="max-w-xl text-lg text-muted">{page.intro}</p>
        <Route />
        <DemoNote />
      </div>

      {/* Shipping */}
      <section aria-labelledby="ship" className="border-y border-line bg-surface">
        <div className="container-page flex flex-col gap-12 py-12 sm:py-16">
          <h2 id="ship" className="section-title">{c.shipTitle}</h2>

          <ol className="grid gap-0 md:grid-cols-4">
            {c.journey.map((s, i) => (
              <li key={s.h} className="relative flex gap-4 pb-8 ps-8 md:flex-col md:gap-3 md:pb-0 md:ps-0 md:pt-8">
                <span aria-hidden className="absolute start-[0.55rem] top-3 h-full w-0.5 bg-ink md:start-0 md:top-[0.55rem] md:h-0.5 md:w-full" />
                <span aria-hidden className={`absolute start-0 top-1 size-[1.15rem] border-2 border-ink md:top-0 ${i === c.journey.length - 1 ? "bg-lime" : "bg-surface"}`} />
                <div className="flex flex-col gap-1 md:pe-6">
                  <span className="tech text-sm text-blue">{s.d}</span>
                  <h3 className="font-heading text-xl font-extrabold">{s.h}</h3>
                  <p className="leading-relaxed text-muted">{s.p}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-sm font-extrabold">{c.feeTitle}</h3>
              <div className="grid grid-cols-2 border-2 border-ink">
                <div className="flex flex-col gap-1 p-5">
                  <span className="text-sm font-semibold text-muted">{c.under.replace("{amount}", money(freeFrom))}</span>
                  <span className="tech text-3xl sm:text-4xl">{money(settings.shippingCents)}</span>
                  <span className="text-sm font-semibold">{c.flat}</span>
                </div>
                <div className="flex flex-col gap-1 bg-lime p-5 [clip-path:polygon(1.5rem_0,100%_0,100%_100%,0_100%)] ps-9">
                  <span className="text-sm font-semibold">{c.from.replace("{amount}", money(freeFrom))}</span>
                  <span className="display text-4xl sm:text-5xl">{c.free}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-sm font-extrabold">{c.countriesTitle}</h3>
              <ul className="flex flex-wrap gap-2">
                {countries.map((k) => (
                  <li key={k.code} className="flex min-h-10 items-center gap-2 border border-ink px-3 text-sm font-semibold">
                    <span className="tech text-xs text-blue">{k.code}</span>
                    {k.name}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted">{c.countriesNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Returns */}
      <section aria-labelledby="ret" className="on-frame texture-grid bg-frame text-frame-fg">
        <div className="container-page flex flex-col gap-12 py-12 sm:py-16">
          <h2 id="ret" className="section-title">{c.retTitle}</h2>

          <div className="flex flex-col gap-5">
            <p className="flex flex-wrap items-baseline gap-x-4">
              <span className="display text-[clamp(4rem,12vw,9rem)] text-lime">{c.window}</span>
              <span className="text-lg text-frame-muted">{c.windowText}</span>
            </p>
            <div aria-hidden className="flex h-10 items-end gap-[2px] sm:gap-1">
              {Array.from({ length: 31 }, (_, d) => (
                <span key={d} className={`flex-1 ${d % 5 === 0 ? "h-full" : "h-1/2"} ${d === 0 || d === 30 ? "bg-lime" : "bg-frame-fg/60"}`} />
              ))}
            </div>
            <div className="tech flex justify-between text-xs text-frame-muted">
              <span>{c.day0}</span>
              <span>{c.day30}</span>
            </div>
          </div>

          <ol className="grid gap-px bg-white/15 md:grid-cols-3">
            {c.steps.map((s) => (
              <li key={s.h} className="flex flex-col gap-2 bg-frame p-6">
                <h3 className="font-heading text-lg font-extrabold">{s.h}</h3>
                <p className="leading-relaxed text-frame-muted">{s.p}</p>
              </li>
            ))}
          </ol>

          <div className="grid gap-px bg-white/15 md:grid-cols-2">
            <div className="flex flex-col gap-4 bg-frame p-6">
              <h3 className="font-heading text-sm font-extrabold text-lime">{c.okTitle}</h3>
              <ul className="flex flex-col gap-2">
                {c.ok.map((t) => (
                  <li key={t} className="flex gap-3"><span aria-hidden className="font-extrabold text-lime">✓</span>{t}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4 bg-frame p-6">
              <h3 className="font-heading text-sm font-extrabold text-orange">{c.noTitle}</h3>
              <ul className="flex flex-col gap-2">
                {c.no.map((t) => (
                  <li key={t} className="flex gap-3 text-frame-muted"><span aria-hidden className="font-extrabold text-orange">✕</span>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/size-guide" className="btn-primary">{c.ctaSize}</Link>
            <Link href="/contact" className="btn-outline">{c.ctaContact}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
