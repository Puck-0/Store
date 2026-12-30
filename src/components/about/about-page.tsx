import { ContactLinks } from "@/components/contact-links";
import { DemoNote } from "@/components/demo-note";
import { TestCard } from "@/components/test-card";
import { Reveal } from "@/components/ui/reveal";
import { store } from "@/config/store";
import type { Locale } from "@/config/store";
import { getT } from "@/i18n/server";
import { aboutCopy, testCardLabels, type InfoPage } from "@/i18n/info-pages";
import { getBrands } from "@/lib/brands";
import { getCatalog } from "@/lib/catalog";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The About page, built like the rest of the shop: a dark header with a slanted accent plate, a row of real numbers
 * (counted from the database, plus the honest "0 real orders"), the feature cards, the test card on a dark panel and a call to action.
 * The words come from src/i18n/info-pages.ts (the same page object the other info pages use).
 */
export async function AboutPage({ page, locale }: { page: InfoPage; locale: Locale }) {
  const t = await getT();
  const copy = aboutCopy[locale];
  const [{ products }, brands] = await Promise.all([getCatalog(), getBrands()]);
  const [lead, inside, payment] = page.sections;

  const stats = [
    { n: products.length, label: copy.stats.products },
    { n: brands.length, label: copy.stats.brands },
    { n: store.locales.length, label: copy.stats.languages },
    { n: 0, label: copy.stats.orders },
  ].filter((s) => s.n > 0 || s.label === copy.stats.orders);

  return (
    <main className="flex flex-col">
      {/* Header */}
      <div className="on-frame texture-grid relative overflow-hidden bg-frame text-frame-fg">
        <div aria-hidden className="absolute inset-y-0 end-0 hidden w-[26%] bg-blue [clip-path:polygon(34%_0,100%_0,100%_100%,0_100%)] md:block" />
        <div aria-hidden className="absolute inset-y-0 end-0 hidden w-[22%] bg-orange [clip-path:polygon(36%_0,100%_0,100%_100%,0_100%)] md:block" />
        <div aria-hidden className="absolute inset-y-0 end-0 hidden w-[18%] bg-lime [clip-path:polygon(38%_0,100%_0,100%_100%,0_100%)] md:block" />
        <div className="container-page relative flex flex-col gap-6 pb-14 pt-14 sm:pb-20 sm:pt-20">
          <p className="eyebrow text-lime">{copy.eyebrow}</p>
          <h1 className="display text-[clamp(3.5rem,14vw,10rem)] italic">{page.title}</h1>
          <p className="max-w-2xl text-lg text-frame-muted sm:text-xl">{page.intro}</p>
          <div className="flex flex-wrap gap-3">
            <a href={store.portfolioUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              {t.viewPortfolio} <span aria-hidden>↗</span>
            </a>
            <a href="#contact" className="btn-outline">
              {t.contact}
            </a>
          </div>
          <span className="tech inline-flex w-fit -skew-x-12 items-center gap-2 bg-lime px-3 py-1.5 text-xs font-extrabold uppercase tracking-widest text-ink">
            <span aria-hidden className="size-1.5 rounded-full bg-ink" />
            Demo store
          </span>
        </div>
      </div>

      {/* Numbers */}
      <section aria-label={copy.eyebrow} className="border-b border-line bg-surface">
        <ul className="container-page grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <li key={s.label} className={`flex flex-col gap-1 border-line px-2 py-8 sm:py-10 lg:px-6 ${i % 2 === 1 ? "border-s" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-s" : ""}`}>
              <span className="tech text-5xl font-bold leading-none text-ink sm:text-6xl">{pad(s.n)}</span>
              <span className="font-heading text-xs font-extrabold uppercase tracking-[0.16em] text-muted">{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="container-page flex flex-col gap-16 py-14 sm:gap-24 sm:py-20">
        <DemoNote />

        {/* Lead statement */}
        {lead && (
          <Reveal className="grid gap-4 md:grid-cols-[8rem_1fr] md:gap-10">
            <span aria-hidden className="tech text-5xl font-bold leading-none text-blue sm:text-7xl">01</span>
            <div className="flex max-w-3xl flex-col gap-4">
              <h2 className="section-title">{lead.h}</h2>
              {lead.p.map((p) => (
                <p key={p} className="text-lg leading-relaxed sm:text-xl">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        )}

        {/* What's inside */}
        <section className="flex flex-col gap-8">
          <Reveal className="flex max-w-3xl flex-col gap-3">
            <h2 className="section-title">{copy.featuresTitle}</h2>
            {inside && <p className="text-lg text-muted">{inside.p[0]}</p>}
          </Reveal>
          <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {copy.features.map((f, i) => (
              <li key={f.h} className="group relative flex flex-col gap-3 bg-surface p-6 transition-colors duration-200 hover:bg-ink hover:text-chalk sm:p-8">
                <span className="tech text-sm font-bold text-blue transition-colors group-hover:text-lime">{pad(i + 1)}</span>
                <h3 className="font-heading text-lg font-extrabold uppercase tracking-wide">{f.h}</h3>
                <p className="leading-relaxed text-muted transition-colors group-hover:text-chalk/75">{f.p}</p>
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-lime transition-transform duration-300 group-hover:scale-x-100" />
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* The designer: the portfolio is the main link of this page */}
      <section className="bg-surface">
        <div className="container-page grid gap-8 py-14 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal className="flex max-w-2xl flex-col gap-4">
            <p className="eyebrow text-blue">{copy.builtBy.eyebrow}</p>
            <h2 className="section-title">{copy.builtBy.title}</h2>
            <p className="text-lg leading-relaxed text-muted">{copy.builtBy.text}</p>
          </Reveal>
          <a
            href={store.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-2 border-2 border-ink bg-ink p-6 text-chalk transition-colors hover:border-blue hover:bg-blue sm:p-8"
          >
            <span className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-lime transition-colors group-hover:text-chalk">{t.viewPortfolio}</span>
            <span dir="ltr" className="display text-3xl italic sm:text-5xl">
              puck-0.github.io/AS <span aria-hidden className="inline-block transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
            </span>
          </a>
        </div>
      </section>

      {/* Test payment */}
      {payment && (
        <section className="on-frame texture-grid bg-frame text-frame-fg">
          <div className="container-page grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_minmax(0,32rem)] lg:items-center lg:gap-16">
            <div className="flex flex-col gap-4">
              <span className="tech text-5xl font-bold leading-none text-lime sm:text-7xl" aria-hidden>
                02
              </span>
              <h2 className="section-title">{payment.h}</h2>
              {payment.p.map((p) => (
                <p key={p} className="max-w-xl leading-relaxed text-frame-muted">
                  {p}
                </p>
              ))}
            </div>
            <div className="text-ink">
              <TestCard labels={testCardLabels[locale]} />
            </div>
          </div>
        </section>
      )}

      {/* Call to action: contact */}
      <section id="contact" className="scroll-mt-20 bg-lime text-ink">
        <div className="container-page flex flex-col gap-8 py-12 sm:py-16">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className="display text-4xl italic sm:text-6xl">{copy.contact.title}</h2>
            <p className="text-lg font-medium">{copy.contact.text}</p>
          </div>
          <ContactLinks locale={locale} tone="light" />
        </div>
      </section>
    </main>
  );
}
