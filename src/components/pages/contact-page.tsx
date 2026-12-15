import { DemoNote } from "@/components/demo-note";
import { ContactBuilder } from "@/components/pages/contact-builder";
import { store } from "@/config/store";
import type { Locale } from "@/config/store";
import { contactCopy } from "@/i18n/page-copy";
import type { InfoPage } from "@/i18n/info-pages";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/**
 * Contact: a light "switchboard". No dark header: three big channel rows on the left (the page's one loud element is the
 * blue slab behind the headline), a message drafter on the right. The old long text sits underneath as two quiet notes.
 */
export function ContactPage({ page, locale }: { page: InfoPage; locale: Locale }) {
  const c = contactCopy[locale];
  const rows = [
    { key: "email", label: c.channels.email, value: store.contactEmail, href: `mailto:${store.contactEmail}`, props: {} },
    { key: "wa", label: c.channels.whatsapp, value: store.whatsappDisplay, href: `https://wa.me/${store.whatsapp}`, props: ext },
    { key: "port", label: c.channels.portfolio, value: "puck-0.github.io/AS", href: store.portfolioUrl, props: ext },
  ];

  return (
    <main className="flex flex-col">
      <div className="container-page grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-5 bg-blue p-6 text-white [clip-path:polygon(0_0,100%_0,calc(100%-2rem)_100%,0_100%)] sm:p-10 sm:pe-16">
            <h1 className="display text-[clamp(3.25rem,10vw,7.5rem)] italic">{c.title}</h1>
            <p className="max-w-md text-lg">{c.lead}</p>
          </div>

          <ul className="flex flex-col border-b-2 border-ink">
            {rows.map((r) => (
              <li key={r.key} className="border-t-2 border-ink">
                <a href={r.href} {...r.props} className="group flex items-center justify-between gap-4 py-5 transition-[padding,background-color] duration-200 hover:bg-lime hover:ps-4 hover:pe-4 focus-visible:bg-lime">
                  <span className="flex min-w-0 flex-col">
                    <span className="font-heading text-xs font-extrabold text-muted group-hover:text-ink">{r.label}</span>
                    <span dir="ltr" className="truncate font-heading text-xl font-extrabold sm:text-3xl">{r.value}</span>
                  </span>
                  <span aria-hidden className="tech shrink-0 text-3xl transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm font-semibold text-muted">{c.note}</p>
        </div>

        <ContactBuilder copy={c.b} email={store.contactEmail} whatsapp={store.whatsapp} />
      </div>

      <div className="container-page flex flex-col gap-6 pb-14 sm:pb-20">
        <DemoNote />
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {page.sections.map((s) => (
            <section key={s.h} className="flex flex-col gap-2 bg-surface p-6">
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
