import { adminUi } from "@/i18n/admin-ui";
import { getLocale, getT } from "@/i18n/server";
import { getBrands } from "@/lib/brands";
import { getSettings } from "@/lib/settings";
import { createClient } from "@/lib/supabase/server";
import { Icon, type IconName } from "./icons";
import { LangTabs, PriceTag } from "./product-ui";
import { SpecsEditor } from "./specs-editor";
import type { Product } from "@/lib/types";

export async function ProductFields({ product }: { product?: Product }) {
  const { a } = await getT();
  const { currency } = await getSettings();
  // Categories already used, to suggest while typing (empty if the database has no category column yet).
  const db = await createClient();
  const { data: used } = await db.from("products").select("category");
  const brandNames = (await getBrands()).map((b) => b.name);
  const categories = [...new Set([...brandNames, ...(used ?? []).map((r) => (r as { category?: string | null }).category).filter((c): c is string => Boolean(c))])].sort();
  const ui = adminUi[await getLocale()];
  const price = product ? (product.price_cents / 100).toFixed(2) : "";
  const box = "flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5";
  const head = (icon: IconName, text: string) => (
    <h2 className="flex items-center gap-3 font-heading text-base font-extrabold">
      <span className="grid size-10 place-items-center rounded-full bg-accent text-accent-ink"><Icon name={icon} /></span>
      {text}
    </h2>
  );
  const toggle = (name: string, text: string, on?: boolean) => (
    <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3">
      {text}
      <input name={name} type="checkbox" role="switch" defaultChecked={on} className="switch" />
    </label>
  );
  return (
    <>
      <PriceTag currency={currency} label={ui.preview} name={product?.name ?? ""} category={product?.category ?? ""} price={price} discount={String(product?.discount_percent ?? 0)} />
      <section className={box}>
      {head("products", ui.basics)}
      <label>
        {a.fName}
        <input name="name" required maxLength={120} defaultValue={product?.name} className="field" />
      </label>
      <label>
        {a.fCategory}
        <input name="category" list="product-categories" maxLength={40} defaultValue={product?.category ?? ""} className="field" />
        <datalist id="product-categories">
          {categories.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </label>
      </section>
      <section className={box}>
      {head("coupons", ui.pricing)}
      <div className="grid grid-cols-2 gap-3">
        <label>
          {a.fPrice(currency)}
          <input
            name="price"
            required
            inputMode="decimal"
            defaultValue={product ? (product.price_cents / 100).toFixed(2) : ""}
            className="field"
          />
        </label>
        <label>
          {a.fDiscount}
          <input
            name="discount"
            type="number"
            min={0}
            max={90}
            defaultValue={product?.discount_percent ?? 0}
            className="field"
          />
        </label>
      </div>
      </section>
      <section className={box}>
      {head("events", ui.story)}
      <LangTabs tabs={[
        { code: "en", label: a.fDescEn, value: product?.description_en ?? "", required: true },
        { code: "fr", label: a.fDescFr, value: product?.description_fr ?? "" },
        { code: "ar", label: a.fDescAr, value: product?.description_ar ?? "" },
      ]} />
      <SpecsEditor initial={product?.specs ?? []} />
      </section>
      <section className={box}>
      {head("check", ui.visibility)}
      {toggle("is_published", a.fPublished, product?.is_published)}
      {toggle("is_featured", a.fFeatured, product?.is_featured)}
      </section>
    </>
  );
}
