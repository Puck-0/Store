import Link from "next/link";
import { getT } from "@/i18n/server";
import { requireAdminPage } from "@/lib/admin-access";
import { createClient } from "@/lib/supabase/server";

type Row = { id: string; size: string; stock: number; product_colors: { name: string; hex: string; products: { id: string; name: string } } };

/** Read-only stock overview, lowest first. Stock is edited on each product's page. */
export default async function InventoryPage() {
  await requireAdminPage();
  const { a, soldOut } = await getT();
  const db = await createClient();
  const { data, error } = await db.from("variants").select("id, size, stock, product_colors(name, hex, products(id, name))").order("stock").limit(500);
  const rows = (data ?? []) as unknown as Row[];

  return (
    <main className="flex flex-col gap-6">
      <h1 className="text-3xl font-extrabold">{a.invTitle}</h1>
      {error && <p role="alert" className="text-danger">{a.productsLoadFailed}</p>}
      {!error && !rows.length && <p className="text-muted">{a.invEmpty}</p>}
      {rows.length > 0 && (
        <div className="overflow-x-auto border border-line bg-surface">
          <table className="w-full min-w-[32rem] text-start text-sm">
            <thead className="bg-foreground/5 font-heading text-xs font-extrabold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 text-start">{a.invProduct}</th>
                <th className="px-4 py-3 text-start">{a.invColor}</th>
                <th className="px-4 py-3 text-start">{a.invSize}</th>
                <th className="px-4 py-3 text-end">{a.invQty}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((r) => (
                <tr key={r.id} className="hover:bg-foreground/5">
                  <td className="px-4 py-2.5">
                    <Link href={`/admin/products/${r.product_colors.products.id}`} className="font-semibold hover:text-accent">
                      {r.product_colors.products.name}
                    </Link>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="inline-flex items-center gap-2">
                      <span className="size-3 rounded-full border border-black/20" style={{ background: r.product_colors.hex }} />
                      {r.product_colors.name}
                    </span>
                  </td>
                  <td className="tech px-4 py-2.5">{r.size}</td>
                  <td className="px-4 py-2.5 text-end">
                    <span className={`tech inline-block min-w-10 px-2 py-0.5 text-center ${r.stock === 0 ? "bg-danger text-white" : r.stock <= 3 ? "bg-orange text-ink" : ""}`}>{r.stock === 0 ? soldOut : r.stock}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
