import { DemoNote } from "@/components/demo-note";
import { FaqView } from "@/components/pages/faq-view";
import type { Locale } from "@/config/store";
import { faqCopy } from "@/i18n/page-copy";
import type { InfoPage } from "@/i18n/info-pages";

/** FAQ: the search box is the hero (lime band), categories on the side, answers open in place. Built to be scanned, not read. */
export function FaqPage({ page, locale }: { page: InfoPage; locale: Locale }) {
  return (
    <main className="flex min-w-0 flex-col overflow-x-clip">
      <FaqView copy={faqCopy[locale]} title={page.title} />
      <div className="container-page pb-14 sm:pb-20">
        <DemoNote />
      </div>
    </main>
  );
}
