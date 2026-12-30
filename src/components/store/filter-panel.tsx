import Link from "next/link";
import { getT } from "@/i18n/server";
import { logoData } from "@/lib/brand-logos";
import type { CatalogQuery } from "@/lib/catalog-filter";
import type { Brand } from "@/lib/types";
import { BrandPeekChip } from "./brand-peek";

type Props = { query: CatalogQuery; sizes: string[]; colors: { name: string; hex: string }[]; categories: string[]; brands?: Brand[] };

const chip =
  "chip peer-checked:border-ink peer-checked:bg-ink peer-checked:text-chalk peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent cursor-pointer";
const legend = "mb-3 font-heading text-xs font-extrabold uppercase tracking-[0.18em]";

/** The filter form: plain GET fields, so the result lives in the URL and works without JavaScript. */
export async function FilterPanel({ query, sizes, colors, categories, brands = [] }: Props) {
  const t = await getT();
  return (
    <form action="/products" className="flex flex-col gap-7">
      <input type="hidden" name="sort" value={query.sort} />
      <label className="block">
        <span className={legend}>{t.search}</span>
        <input name="q" type="search" defaultValue={query.q} placeholder={t.searchPlaceholder} className="field" />
      </label>

      {categories.length > 0 && (
        <fieldset>
          <legend className={legend}>{t.categoryLabel}</legend>
          <div className="flex flex-wrap gap-2">
            {["", ...categories].map((c) => {
              const brand = c ? brands.find((b) => b.name.toLowerCase() === c.toLowerCase()) : undefined;
              return (
                <label key={c}>
                  <input type="radio" name="category" value={c} defaultChecked={query.category === c} className="peer sr-only" />
                  {brand ? (
                    <BrandPeekChip brand={{ name: brand.name, logo: logoData(brand) }} className={chip}>
                      {c}
                    </BrandPeekChip>
                  ) : (
                    <span className={chip}>{c || t.quickAll}</span>
                  )}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend className={legend}>{t.size}</legend>
        <div className="flex flex-wrap gap-2">
          {["", ...sizes].map((s) => (
            <label key={s}>
              <input type="radio" name="size" value={s} defaultChecked={query.size === s} className="peer sr-only" />
              <span className={`${chip} ${s ? "tech min-w-12 justify-center" : ""}`}>{s || t.quickAll}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {colors.length > 0 && (
        <fieldset>
          <legend className={legend}>{t.color}</legend>
          <div className="flex flex-wrap gap-3">
            <label>
              <input type="radio" name="color" value="" defaultChecked={!query.color} className="peer sr-only" />
              <span className={chip}>{t.quickAll}</span>
            </label>
            {colors.map((c) => (
              <label key={c.name} title={c.name}>
                <input type="radio" name="color" value={c.name} defaultChecked={query.color === c.name} className="peer sr-only" />
                <span
                  className="block size-9 cursor-pointer rounded-full border border-black/20 peer-checked:ring-2 peer-checked:ring-accent peer-checked:ring-offset-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent"
                  style={{ background: c.hex }}
                >
                  <span className="sr-only">{c.name}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <label className="block">
        <span className={legend}>{t.maxPrice}</span>
        <input name="max" type="number" min="1" step="1" inputMode="numeric" defaultValue={query.max ?? ""} className="field tech" />
      </label>

      <fieldset className="flex flex-col gap-3">
        <label className="flex min-h-11 items-center gap-3 font-medium">
          <input type="checkbox" name="sale" value="1" defaultChecked={query.sale} className="size-5 accent-accent" />
          {t.saleOnly}
        </label>
        <label className="flex min-h-11 items-center gap-3 font-medium">
          <input type="checkbox" name="instock" value="1" defaultChecked={query.instock} className="size-5 accent-accent" />
          {t.inStockOnly}
        </label>
      </fieldset>

      <div className="sticky bottom-0 -mx-4 flex gap-3 border-t border-line bg-surface p-4 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0">
        <button type="submit" className="btn-primary flex-1">
          {t.showResults}
        </button>
        <Link href="/products" className="btn-outline">
          {t.clear}
        </Link>
      </div>
    </form>
  );
}
