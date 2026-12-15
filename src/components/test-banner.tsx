import { TestCard } from "@/components/test-card";
import { getLocale, getT } from "@/i18n/server";
import { testCardLabels } from "@/i18n/info-pages";
import { isTestPayments } from "@/lib/payments";

/** Shown around checkout while payments are in test mode, so a test is never mistaken for a purchase. */
export async function TestBanner({ showCard = false }: { showCard?: boolean }) {
  if (!isTestPayments()) return null;
  const t = await getT();
  const locale = showCard ? await getLocale() : null;
  const banner = (
    <p role="note" className="flex items-center gap-3 border-s-4 border-orange bg-orange/15 px-4 py-3 text-sm font-semibold">
      <span className="tech bg-orange px-2 py-0.5 text-xs uppercase text-ink">Test</span>
      {t.testBanner}
    </p>
  );
  if (!locale) return banner;
  return (
    <div className="flex flex-col gap-3">
      {banner}
      <TestCard labels={testCardLabels[locale]} />
    </div>
  );
}
