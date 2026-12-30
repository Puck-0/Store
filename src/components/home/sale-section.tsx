import Link from "next/link";
import { getT } from "@/i18n/server";
import type { CatalogProduct } from "@/lib/types";
import { ProductGrid } from "../store/product-grid";
import { Reveal } from "../ui/reveal";
import { Countdown } from "./countdown";

/**
 * Home: the marked-down pairs. A dark band with the biggest discount as a huge numeral and, when the admin has a
 * live event that really ends, a countdown to it. Without such an event there is no timer (nothing is invented).
 */
export async function SaleSection({ products, endsAt, eventTitle }: { products: CatalogProduct[]; endsAt: string | null; eventTitle: string | null }) {
  if (!products.length) return null;
  const t = await getT();
  const top = Math.max(...products.map((p) => p.discount_percent));
  return (
    <section className="on-frame texture-grid relative overflow-hidden bg-frame text-frame-fg">
      {/* a giant outlined percent sign as a backdrop */}
      <span aria-hidden className="display pointer-events-none absolute -bottom-24 -start-10 select-none text-[28rem] italic leading-none text-transparent [-webkit-text-stroke:2px_color-mix(in_srgb,var(--orange)_18%,transparent)] max-lg:hidden">
        %
      </span>
      <div className="container-page relative grid gap-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <Reveal className="flex flex-col items-start gap-6">
          <p className="eyebrow text-orange">{t.onSale}</p>
          <h2 className="display text-[clamp(3.5rem,9vw,6.5rem)] italic text-orange">{t.saleUpTo(top)}</h2>
          <p className="max-w-sm text-frame-muted">{eventTitle ? `${eventTitle} — ${t.saleSub}` : t.saleSub}</p>
          {endsAt && (
            <div className="flex flex-col gap-3">
              <p className="font-heading text-xs font-extrabold uppercase tracking-[0.2em]">{t.saleEndsIn}</p>
              <Countdown endsAt={endsAt} labels={{ days: t.cdDays, hours: t.cdHours, min: t.cdMin, sec: t.cdSec }} />
            </div>
          )}
          <Link href="/products?sale=1" className="btn-light">
            {t.shopAll} →
          </Link>
        </Reveal>
        <Reveal>
          <ProductGrid products={products} layout="duo" />
        </Reveal>
      </div>
    </section>
  );
}
