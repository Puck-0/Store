import Link from "next/link";
import { DemoNote } from "@/components/demo-note";
import { FeeCalculator } from "@/components/pages/shipping-widgets";
import { BoxIcon, ConfirmIcon, HomeIcon, RefundIcon, TruckIcon, WriteIcon } from "@/components/pages/ship-icons";
import { InView } from "@/components/ui/in-view";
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

/** A dashed route; the parcel rides along it and the dots march toward it. */
function Route() {
  const d = "M12 96 C 120 96, 140 24, 250 24 S 400 100, 470 60 S 560 30, 588 30";
  return (
    <svg aria-hidden viewBox="0 0 620 120" className="w-full max-w-3xl text-ink" fill="none">
      <path d={d} stroke="currentColor" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" className="route-dash" />
      <circle cx="12" cy="96" r="9" fill="currentColor" />
      <circle cx="12" cy="96" r="9" fill="none" stroke="var(--lime)" strokeWidth="3">
        <animate attributeName="r" values="9;22" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0" dur="2s" repeatCount="indefinite" />
      </circle>
      <g>
        <rect x="-22" y="-22" width="44" height="44" fill="var(--lime)" stroke="currentColor" strokeWidth="3" />
        <path d="M-22 -7h44M-6 -22v15" stroke="currentColor" strokeWidth="3" />
        <animateMotion dur="7s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.8;1" calcMode="linear" path={d} />
      </g>
    </svg>
  );
}

const journeyIcons = [ConfirmIcon, BoxIcon, TruckIcon, HomeIcon];
const returnIcons = [WriteIcon, BoxIcon, RefundIcon];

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
        <ul className="flex flex-wrap gap-3">
          {[
            { v: `${money(freeFrom)}+`, l: c.free, tone: "bg-lime" },
            { v: c.journey[3].d.replace(/^\D*/, "") || c.journey[3].d, l: c.journey[3].h, tone: "bg-surface" },
            { v: c.window, l: c.retTitle, tone: "bg-orange" },
          ].map((x) => (
            <li key={x.l} className={`flex items-baseline gap-2 border-2 border-ink px-4 py-2 shadow-[0.25rem_0.25rem_0_0_var(--ink)] transition-transform hover:-translate-y-0.5 ${x.tone}`}>
              <span className="display text-2xl">{x.v}</span>
              <span className="font-heading text-xs font-extrabold">{x.l}</span>
            </li>
          ))}
        </ul>
        <Route />
        <DemoNote />
      </div>

      {/* Shipping */}
      <section aria-labelledby="ship" className="border-y border-line bg-surface">
        <div className="container-page flex flex-col gap-12 py-12 sm:py-16">
          <h2 id="ship" className="section-title">{c.shipTitle}</h2>

          <InView as="ol" className="flow grid gap-0 md:grid-cols-4">
            {c.journey.map((s, i) => {
              const Icon = journeyIcons[i] ?? BoxIcon;
              const last = i === c.journey.length - 1;
              return (
                <li key={s.h} style={{ "--i": i } as React.CSSProperties} className="relative flex min-h-24 flex-col gap-1 pb-8 ps-16 md:min-h-0 md:pb-0 md:ps-0 md:pt-16">
                  {!last && <span aria-hidden className="flow-seg absolute start-[1.3rem] top-11 bottom-0 w-0.5 bg-ink md:bottom-auto md:start-11 md:top-[1.3rem] md:h-0.5 md:w-[calc(100%-2.75rem)]" />}
                  <span aria-hidden className={`flow-node ${last ? "flow-last bg-lime" : "bg-surface"} absolute start-0 top-0 grid size-11 place-items-center border-2 border-ink`}>
                    <Icon size={22} />
                  </span>
                  <div className="flow-txt flex flex-col gap-1 md:pe-6">
                    <span className="tech text-sm text-blue">{s.d}</span>
                    <h3 className="font-heading text-xl font-extrabold">{s.h}</h3>
                    <p className="leading-relaxed text-muted">{s.p}</p>
                  </div>
                </li>
              );
            })}
          </InView>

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
              <FeeCalculator shippingCents={settings.shippingCents} freeFromCents={freeFrom} copy={{ ...c.calc, free: c.free }} />
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-sm font-extrabold">{c.countriesTitle}</h3>
              <InView as="ul" className="pop-in flex flex-wrap gap-2">
                {countries.map((k, i) => (
                  <li key={k.code} style={{ "--i": i } as React.CSSProperties} className="flex min-h-10 cursor-default items-center gap-2 border border-ink bg-surface px-3 text-sm font-semibold transition-colors hover:bg-lime">
                    <span className="tech border-e border-ink pe-2 text-xs text-blue">{k.code}</span>
                    {k.name}
                  </li>
                ))}
              </InView>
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
            <InView threshold={0.6} className="ruler relative">
              <div aria-hidden className="flex h-12 items-end gap-[2px] sm:gap-1">
                {Array.from({ length: 31 }, (_, d) => (
                  <span key={d} style={{ "--i": d } as React.CSSProperties} className={`tick flex-1 ${d % 5 === 0 ? "h-full" : "h-1/2"} ${d === 0 || d === 30 ? "bg-lime" : "bg-frame-fg/60"}`} />
                ))}
              </div>
              <span aria-hidden className="sweep pointer-events-none absolute -top-1 bottom-0 w-1 -translate-x-1/2 bg-orange rtl:translate-x-1/2" />
            </InView>
            <div className="tech flex justify-between text-xs text-frame-muted">
              <span>{c.day0}</span>
              <span>{c.day30}</span>
            </div>
          </div>

          <InView as="ol" className="pop-in grid gap-px bg-white/15 md:grid-cols-3">
            {c.steps.map((s, i) => {
              const Icon = returnIcons[i] ?? BoxIcon;
              return (
                <li key={s.h} style={{ "--i": i * 3 } as React.CSSProperties} className="group flex flex-col gap-3 bg-frame p-6 transition-colors hover:bg-white/5">
                  <span aria-hidden className="grid size-11 place-items-center border-2 border-lime text-lime transition-colors group-hover:bg-lime group-hover:text-ink"><Icon size={22} /></span>
                  <h3 className="font-heading text-lg font-extrabold">{s.h}</h3>
                  <p className="leading-relaxed text-frame-muted">{s.p}</p>
                </li>
              );
            })}
          </InView>

          <div className="grid gap-px bg-white/15 md:grid-cols-2">
            <div className="flex flex-col gap-4 bg-frame p-6">
              <h3 className="font-heading text-sm font-extrabold text-lime">{c.okTitle}</h3>
              <InView as="ul" className="pop-in flex flex-col gap-2">
                {c.ok.map((t, i) => (
                  <li key={t} style={{ "--i": i + 2 } as React.CSSProperties} className="flex gap-3"><span aria-hidden className="font-extrabold text-lime">✓</span>{t}</li>
                ))}
              </InView>
            </div>
            <div className="flex flex-col gap-4 bg-frame p-6">
              <h3 className="font-heading text-sm font-extrabold text-orange">{c.noTitle}</h3>
              <InView as="ul" className="pop-in flex flex-col gap-2">
                {c.no.map((t, i) => (
                  <li key={t} style={{ "--i": i + 2 } as React.CSSProperties} className="flex gap-3 text-frame-muted"><span aria-hidden className="font-extrabold text-orange">✕</span>{t}</li>
                ))}
              </InView>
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
