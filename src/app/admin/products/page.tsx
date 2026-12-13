import Image from "next/image";
import Link from "next/link";
import { getT } from "@/i18n/server";
import { requireAdminPage } from "@/lib/admin-access";
import { getMoney } from "@/lib/settings";
import { createClient } from "@/lib/supabase/server";
import type { Product, ProductColor } from "@/lib/types";

type Row = Product & { product_colors: ProductColor[] };

export default async function ProductsPage({ searchParams }: PageProps<"/admin/products">) {
  await requireAdminPage();
  const { a } = await getT();
  const money = await getMoney();
  const params = await searchParams;
  const one = (k: string) => String((Array.isArray(params[k]) ? params[k][0] : params[k]) ?? "");
  const q = one("q").trim().toLowerCase().slice(0, 80);
  const status = one("status");

  const db = await createClient();
  const { data, error } = await db
    .from("products")
    .select("*, product_colors(id, name, hex, images, variants(id, size, stock))")
    .order("created_at", { ascending: false });
  const all = (data ?? []) as Row[];
  const products = all.filter(
    (p) => (!q || `${p.name} ${p.category ?? ""}`.toLowerCase().includes(q)) && (status !== "published" || p.is_published) && (status !== "hidden" || !p.is_published),
  );
  const tab = (value: string, label: string) => (
    <Link key={value} href={value ? `/admin/products?status=${value}` : "/admin/products"} aria-current={status === value} className="chip">
      {label}
    </Link>
  );

  return (
    <main className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold">{a.productsTitle}</h1>
        <Link href="/admin/products/new" className="btn-primary">{a.newProduct}</Link>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {tab("", a.filterAll)}
        {tab("published", a.published)}
        {tab("hidden", a.hidden)}
        <form action="/admin/products" className="ms-auto">
          {status && <input type="hidden" name="status" value={status} />}
          <input name="q" type="search" defaultValue={q} aria-label={a.productsTitle} placeholder="…" className="field mt-0 w-56" />
        </form>
      </div>

      {error && <p role="alert" className="text-danger">{a.productsLoadFailed}</p>}
      {!error && !products.length && <p className="text-muted">{a.noProducts}</p>}

      <ul className="divide-y divide-line border border-line bg-surface">
        {products.map((p) => {
          const image = p.product_colors.flatMap((c) => c.images)[0];
          const stock = p.product_colors.flatMap((c) => c.variants).reduce((sum, v) => sum + v.stock, 0);
          return (
            <li key={p.id}>
              <Link href={`/admin/products/${p.id}`} className="flex items-center gap-4 p-3 hover:bg-foreground/5">
                <span className="relative block size-14 shrink-0 overflow-hidden bg-background">
                  {image && <Image src={image} alt="" fill sizes="56px" className="object-contain p-1" />}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-heading font-extrabold">
                    {p.is_featured && <span title={a.fFeatured} className="me-1 text-orange">★</span>}
                    {p.name}
                  </span>
                  <span className="text-sm text-muted">
                    {p.category && <>{p.category} · </>}
                    {money(p.price_cents)}
                    {p.discount_percent > 0 && ` · -${p.discount_percent}%`}
                  </span>
                </span>
                <span className={`tech hidden w-24 text-end text-sm sm:block ${stock === 0 ? "text-danger" : stock <= 3 ? "text-sale" : ""}`}>{a.stock(stock)}</span>
                <span className={`px-2 py-1 font-heading text-[0.7rem] font-extrabold uppercase tracking-wider ${p.is_published ? "bg-success text-white" : "bg-foreground/10"}`}>{p.is_published ? a.published : a.hidden}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
