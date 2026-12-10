import Link from "next/link";
import { ProductGrid } from "@/components/store/product-grid";
import { getT } from "@/i18n/server";
import { getCatalog } from "@/lib/catalog";
import { filterCatalog, readQuery } from "@/lib/catalog-filter";
import { getSettings } from "@/lib/settings";

export default async function ProductsPage({ searchParams }: PageProps<"/products">) {
  const t = await getT();
  const settings = await getSettings();
  const query = readQuery(await searchParams);
  const { products, failed } = await getCatalog();
  const results = filterCatalog(products, query);
  const sizes = [...new Set([...settings.sizes, ...products.flatMap((p) => p.product_colors.flatMap((c) => c.variants.map((v) => v.size)))])]
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-4 p-4 sm:p-8">
      <h1 className="text-2xl font-bold">{t.products}</h1>

      {/* A plain GET form: the filters live in the address and can be shared. */}
      <form key={JSON.stringify(query)} action="/products" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <input
          name="q"
          type="search"
          aria-label={t.search}
          placeholder={t.searchPlaceholder}
          defaultValue={query.q}
          className="field col-span-2 mt-0! sm:col-span-4"
        />
        <select name="size" aria-label={t.size} defaultValue={query.size} className="field mt-0!">
          <option value="">{t.allSizes}</option>
          {sizes.map((size) => (
            <option key={size}>{size}</option>
          ))}
        </select>
        <select name="sort" aria-label="Sort" defaultValue={query.sort} className="field mt-0!">
          <option value="newest">{t.sortNewest}</option>
          <option value="price-up">{t.sortPriceUp}</option>
          <option value="price-down">{t.sortPriceDown}</option>
        </select>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="sale" value="1" defaultChecked={query.sale} />
          {t.saleOnly}
        </label>
        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary">
            {t.apply}
          </button>
          <Link href="/products" className="underline">
            {t.clear}
          </Link>
        </div>
      </form>

      {failed && <p role="alert" className="text-red-500">{t.loadFailed}</p>}
      {!failed && !results.length && <p>{t.noResults}</p>}
      <ProductGrid products={results} />
    </main>
  );
}
