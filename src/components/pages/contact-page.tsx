import { DemoNote } from "@/components/demo-note";
import { ContactBuilder } from "@/components/pages/contact-builder";
import { store } from "@/config/store";
import type { Locale } from "@/config/store";
import { contactCopy } from "@/i18n/page-copy";
import type { InfoPage } from "@/i18n/info-pages";

const TO_NAME = "AbdElSalame Selimane";

/** Bar widths for the label's barcode, derived from the e-mail so it is stable between renders (purely decorative). */
const barcode = (text: string) => Array.from({ length: 44 }, (_, i) => 1 + ((text.charCodeAt(i % text.length) + i * 7) % 4));

/**
 * Contact as a shoe-box shipping label. The page is dark so the white label is the only bright object: the headline sits
 * beside it, the label is the form (from / to / service / contents / note) and its tear-off strip holds the send buttons.
 */
export function ContactPage({ page, locale }: { page: InfoPage; locale: Locale }) {
  const c = contactCopy[locale];
  return (
    <main className="flex flex-col">
      <div className="on-frame texture-grid overflow-hidden bg-frame text-frame-fg">
        <div className="container-page grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="flex flex-col gap-6">
            <p className="font-heading text-sm font-extrabold text-lime">{c.eyebrow}</p>
            <h1 className="display text-[clamp(3.5rem,11vw,9rem)] italic">{c.title}</h1>
            <p className="max-w-md text-lg text-frame-muted">{c.lead}</p>
            <p className="flex items-center gap-3 text-sm font-semibold">
              <span aria-hidden className="badge-dot size-2.5 rounded-full bg-lime" />
              {c.note}
            </p>
          </div>
          <ContactBuilder copy={c.b} email={store.contactEmail} whatsapp={store.whatsapp} whatsappDisplay={store.whatsappDisplay} portfolio={store.portfolioUrl} name={TO_NAME} bars={barcode(store.contactEmail)} />
        </div>
      </div>

      <div className="container-page flex flex-col gap-6 py-10 sm:py-14">
        <DemoNote />
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          {page.sections.map((s) => (
            <section key={s.h} className="flex flex-col gap-2 border-s-4 border-blue ps-5">
              <h2 className="font-heading text-lg font-extrabold">{s.h}</h2>
              {s.p.map((p) => (
                <p key={p} className="leading-relaxed text-muted">{p}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
