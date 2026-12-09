import Image from "next/image";
import Link from "next/link";
import { getT } from "@/i18n/server";
import { inStock } from "@/lib/catalog-filter";
import type { CatalogProduct } from "@/lib/types";
import { Price } from "./price";

export async function ProductGrid({ products }: { products: CatalogProduct[] }) {
  const t = await getT();
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {products.map((p) => {
        const image = p.product_colors.flatMap((c) => c.images)[0];
        return (
          <li key={p.id}>
            <Link href={`/products/${p.slug}`} className="flex flex-col gap-2">
              <span className="relative block aspect-square overflow-hidden rounded-card border">
                {image && <Image src={image} alt="" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />}
                {!inStock(p) && (
                  <span className="absolute start-2 top-2 rounded bg-foreground px-2 py-1 text-xs text-background">
                    {t.soldOut}
                  </span>
                )}
              </span>
              <span className="font-medium">{p.name}</span>
              <Price cents={p.price_cents} discount={p.discount_percent} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
