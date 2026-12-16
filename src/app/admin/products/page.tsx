import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/admin/icons";
import { adminUi } from "@/i18n/admin-ui";
import { getLocale, getT } from "@/i18n/server";
import { requireAdminPage } from "@/lib/admin-access";
import { getMoney } from "@/lib/settings";
import { createClient } from "@/lib/supabase/server";
import type { Product, ProductColor } from "@/lib/types";

type Row = Product & { product_colors: ProductColor[] };

export default async function ProductsPage({ searchParams }: PageProps<"/admin/products">) {
  await requireAdminPage();
  const { a } = await getT();
  const ui = adminUi[await getLocale()];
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
  const stockOf = (p: Row) => p.product_colors.flatMap((c) => c.variants).reduce((sum, v) => sum + v.stock, 0);
  const match: Record<string, (p: Row) => boolean> = { published: (p) => p.is_published, hidden: (p) => !p.is_published, low: (p) => stockOf(p) <= 3 };
  const products = all.filter(
    (p) => (!q || `${p.name} ${p.category ?? ""}`.toLowerCase().includes(q)) && (match[status]?.(p) ?? true),
  );
  const tab = (value: string, label: string) => (
    <Link key={value} href={value ? `/admin/products?status=${value}` : "/admin/products"} aria-current={status === value} className="chip">
      {label} <span className="tech">{all.filter(match[value] ?? (() => true)).length}</span>
    </Link>
  );

  return (
    <main className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="display text-4xl">{a.productsTitle}</h1>
        <Link href="/admin/products/new" className="btn-primary gap-2"><Icon name="plus" />{a.newProduct}</Link>
      </div>
      <form action="/admin/products" className="relative">
        {status && <input type="hidden" name="status" value={status} />}
        <Icon name="search" className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input name="q" type="search" defaultValue={q} aria-label={ui.search} placeholder={ui.search} className="min-h-12 w-full rounded-full border border-line bg-surface ps-12 pe-4 focus:border-accent" />
      </form>
      <div className="flex flex-wrap gap-2">
        {tab("", a.filterAll)}
        {tab("published", a.published)}
        {tab("hidden", a.hidden)}
        {tab("low", ui.lowOnly)}
      </div>

      {error && <p role="alert" className="text-danger">{a.productsLoadFailed}</p>}
      {!error && !products.length && <p className="rounded-2xl border border-dashed border-line p-10 text-center text-muted">{a.noProducts}</p>}

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
        {products.map((p) => {
          const image = p.product_colors.flatMap((c) => c.images)[0];
          const stock = stockOf(p);
          return (
            <li key={p.id}>
              <Link href={`/admin/products/${p.id}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent">
                <span className="relative grid aspect-square place-items-center bg-background text-muted">
                  {image ? <Image src={image} alt="" fill sizes="(min-width: 80rem) 260px, 50vw" className="object-contain p-3 transition-transform group-hover:-rotate-6 group-hover:scale-110" /> : <Icon name="products" className="size-12" />}
                  <span className={`absolute start-2 top-2 rounded-full px-2 py-1 text-[0.65rem] font-extrabold ${p.is_published ? "bg-success text-white" : "bg-ink text-chalk"}`}>{p.is_published ? a.published : a.hidden}</span>
                  {p.is_featured && <span title={a.fFeatured} className="absolute end-3 top-2 text-lg text-orange">★</span>}
                </span>
                <span className="flex flex-1 flex-col gap-2 p-3">
                  <span className="font-heading text-sm font-extrabold">{p.name}</span>
                  <span className="flex gap-1">
                    {p.product_colors.map((c) => <span key={c.id} title={c.name} className="size-4 rounded-full border border-ink/20" style={{ background: c.hex }} />)}
                  </span>
                  <span className="mt-auto flex flex-wrap items-baseline justify-between gap-1">
                    <span className="font-heading font-extrabold">{money(Math.round(p.price_cents * (1 - p.discount_percent / 100)))}</span>
                    {p.discount_percent > 0 && <span className="text-xs font-bold text-sale">-{p.discount_percent}%</span>}
                  </span>
                  <span className={`rounded-full px-2 py-1 text-center text-xs font-semibold ${stock === 0 ? "bg-danger text-white" : stock <= 3 ? "bg-orange text-ink" : "bg-foreground/5"}`}>{a.stock(stock)}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
