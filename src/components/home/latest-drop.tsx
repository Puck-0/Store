import { pick } from "@/i18n";
import { getLocale, getT } from "@/i18n/server";
import type { StoreEvent } from "@/lib/types";
import { HeroSlider } from "../store/hero-slider";

/** The admin's live events as an editorial poster slider. Renders nothing when there are none. */
export async function LatestDrop({ events }: { events: StoreEvent[] }) {
  if (!events.length) return null;
  const locale = await getLocale();
  const t = await getT();
  const slides = events.map((e) => ({
    id: e.id,
    title: pick(locale, { en: e.title_en, fr: e.title_fr, ar: e.title_ar }),
    image: e.image_url,
    href: e.link,
  }));
  return (
    <section className="container-page flex flex-col gap-8 py-16 sm:py-24">
      <h2 className="section-title">{t.latestDrop}</h2>
      <HeroSlider slides={slides} cta={t.shopNow} />
    </section>
  );
}
