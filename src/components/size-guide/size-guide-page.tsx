import Link from "next/link";
import { DemoNote } from "@/components/demo-note";
import { Reveal } from "@/components/ui/reveal";
import type { Locale } from "@/config/store";
import { getT } from "@/i18n/server";
import { sizeChart, sizeGuideCopy, type InfoPage } from "@/i18n/info-pages";
import { FootDiagram, StepMark, StepMeasure, StepSetUp, StepStand } from "./illustrations";
import { SizeChart } from "./size-chart";

const pad = (n: number) => String(n).padStart(2, "0");
const stepArt = [StepSetUp, StepStand, StepMark, StepMeasure];

/**
 * The Size guide page, built like the About page: a dark header with a drawing of what is measured, four illustrated
 * steps, the size finder with the table, a few tips and a closing call to action.
 * The words come from src/i18n/info-pages.ts (title and intro from the page object, the rest from sizeGuideCopy).
 */
export async function SizeGuidePage({ page, locale }: { page: InfoPage; locale: Locale }) {
  const t = await getT();
  const copy = sizeGuideCopy[locale];

  return (
    <main className="flex flex-col overflow-x-clip">
      {/* Header */}
      <div className="on-frame texture-grid relative overflow-hidden bg-frame text-frame-fg">
        <div aria-hidden className="absolute inset-y-0 end-0 hidden w-[30%] bg-blue [clip-path:polygon(34%_0,100%_0,100%_100%,0_100%)] md:block" />
        <div aria-hidden className="absolute inset-y-0 end-0 hidden w-[24%] bg-lime [clip-path:polygon(36%_0,100%_0,100%_100%,0_100%)] md:block" />
        <div className="container-page relative grid items-center gap-10 pb-14 pt-14 sm:pb-20 sm:pt-20 grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,17rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <p className="eyebrow text-lime">{copy.eyebrow}</p>
            <h1 className="display text-[clamp(3.5rem,13vw,9rem)] italic">{page.title}</h1>
            <p className="max-w-xl text-lg text-frame-muted sm:text-xl">{page.intro}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#chart" className="btn-primary">
                {copy.chartTitle}
              </a>
              <a href="#steps" className="btn-outline">
                {copy.stepsTitle}
              </a>
            </div>
          </div>
          <figure className="hidden -rotate-2 flex-col gap-3 bg-surface p-5 text-ink shadow-[0.5rem_0.5rem_0_0_var(--ink)] md:flex">
            <FootDiagram />
            <figcaption className="border-t border-line pt-3 text-sm text-muted">{copy.diagramCaption}</figcaption>
          </figure>
        </div>
      </div>

      <div className="container-page flex flex-col gap-16 py-14 sm:gap-24 sm:py-20">
        <DemoNote />

        {/* Steps */}
        <section id="steps" className="flex scroll-mt-20 flex-col gap-8">
          <Reveal className="flex max-w-3xl flex-col gap-3">
            <h2 className="section-title">{copy.stepsTitle}</h2>
            <p className="text-lg text-muted md:hidden">{copy.diagramCaption}</p>
          </Reveal>
          <ol className="grid grid-cols-1 gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {copy.steps.map((s, i) => {
              const Art = stepArt[i];
              return (
                <Reveal as="li" key={s.h} className="group relative flex flex-col bg-surface">
                  <div className="overflow-hidden border-b border-line">
                    <div className="transition-transform duration-300 group-hover:scale-105">{Art && <Art />}</div>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
                    <span className="tech text-sm font-bold text-blue">{pad(i + 1)}</span>
                    <h3 className="font-heading text-lg font-extrabold uppercase tracking-wide">{s.h}</h3>
                    <p className="leading-relaxed text-muted">{s.p}</p>
                  </div>
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-lime transition-transform duration-300 group-hover:scale-x-100" />
                </Reveal>
              );
            })}
          </ol>
        </section>

        {/* Size finder and table */}
        <section id="chart" className="flex scroll-mt-20 flex-col gap-8">
          <Reveal className="flex max-w-3xl flex-col gap-3">
            <h2 className="section-title">{copy.chartTitle}</h2>
            <p className="text-lg text-muted">{copy.chartIntro}</p>
          </Reveal>
          <SizeChart rows={sizeChart} copy={copy} />
        </section>

        {/* Tips */}
        <section className="flex flex-col gap-8">
          <Reveal>
            <h2 className="section-title">{copy.tipsTitle}</h2>
          </Reveal>
          <ul className="grid grid-cols-1 gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {copy.tips.map((tip, i) => (
              <li key={tip.h} className="group relative flex flex-col gap-3 bg-surface p-6 transition-colors duration-200 hover:bg-ink hover:text-chalk sm:p-8">
                <span className="tech text-sm font-bold text-blue transition-colors group-hover:text-lime">{pad(i + 1)}</span>
                <h3 className="font-heading text-lg font-extrabold uppercase tracking-wide">{tip.h}</h3>
                <p className="leading-relaxed text-muted transition-colors group-hover:text-chalk/75">{tip.p}</p>
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-lime transition-transform duration-300 group-hover:scale-x-100" />
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Call to action */}
      <section className="bg-lime text-ink">
        <div className="container-page flex flex-col gap-8 py-12 sm:py-16">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className="display text-4xl italic sm:text-6xl">{copy.cta.title}</h2>
            <p className="text-lg font-medium">{copy.cta.text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/products" className="btn-primary">
              {t.shopAll}
            </Link>
            <Link href="/shipping-returns" className="btn-outline">
              {t.shippingReturns}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
