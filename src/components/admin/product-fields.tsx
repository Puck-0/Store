import type { Product } from "@/lib/types";

export function ProductFields({ product }: { product?: Product }) {
  return (
    <>
      <label>
        Name (English, shown in every language)
        <input name="name" required maxLength={120} defaultValue={product?.name} className="field" />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label>
          Price (USD)
          <input
            name="price"
            required
            inputMode="decimal"
            defaultValue={product ? (product.price_cents / 100).toFixed(2) : ""}
            className="field"
          />
        </label>
        <label>
          Discount %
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
      <label>
        Description (English)
        <textarea name="description_en" required rows={3} defaultValue={product?.description_en} className="field" />
      </label>
      <label>
        Description (French, optional)
        <textarea name="description_fr" rows={3} defaultValue={product?.description_fr ?? ""} className="field" />
      </label>
      <label>
        Description (Arabic, optional)
        <textarea name="description_ar" rows={3} dir="auto" defaultValue={product?.description_ar ?? ""} className="field" />
      </label>
      <label className="flex items-center gap-2">
        <input name="is_published" type="checkbox" defaultChecked={product?.is_published} />
        Published (visible in the store)
      </label>
    </>
  );
}
