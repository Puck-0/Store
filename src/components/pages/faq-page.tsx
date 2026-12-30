import { ContactLinks } from "@/components/contact-links";
import { DemoNote } from "@/components/demo-note";
import { FaqView } from "@/components/pages/faq-view";
import { store } from "@/config/store";
import type { Locale } from "@/config/store";
import { faqCopy } from "@/i18n/page-copy";
import type { InfoPage } from "@/i18n/info-pages";

/** FAQ: the search box is the hero (lime band), then a demo notice, categories and answers, and the maker's contact links at the end. */
export function FaqPage({ page, locale }: { page: InfoPage; locale: Locale }) {
  const c = faqCopy[locale];
  const banner = store.demoMode ? (
    <div className="on-frame bg-frame text-frame-fg">
      <p role="note" className="container-page flex items-start gap-3 py-4 text-sm font-semibold sm:items-center sm:text-base">
        <span className="tech shrink-0 bg-lime px-2 py-0.5 text-xs uppercase text-ink">{c.demo.badge}</span>
        <span>{c.demo.text}</span>
      </p>
    </div>
  ) : null;

  return (
    <main className="flex min-w-0 flex-col overflow-x-clip">
      <FaqView copy={c} title={page.title} banner={banner} />
      <div className="container-page pb-10">
        <DemoNote />
      </div>
      <section className="on-frame texture-grid bg-frame text-frame-fg">
        <div className="container-page flex min-w-0 flex-col gap-6 py-12 sm:py-16">
          <h2 className="display text-4xl italic sm:text-6xl">{c.maker.title}</h2>
          <p className="max-w-2xl text-lg text-frame-muted">{c.maker.text}</p>
          <ContactLinks locale={locale} />
        </div>
      </section>
    </main>
  );
}
