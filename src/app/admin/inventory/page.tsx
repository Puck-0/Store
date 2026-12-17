import { PageHeader } from "@/components/admin/page-header";
import { InventoryBoard, type StockRow as Row } from "@/components/admin/inventory-board";
import { invUi } from "@/i18n/admin-ui";
import { getLocale, getT } from "@/i18n/server";
import { requireAdminPage } from "@/lib/admin-access";
import { createClient } from "@/lib/supabase/server";

/** Read-only stock overview, lowest first. Stock is edited on each product's page. */
export default async function InventoryPage() {
  await requireAdminPage();
  const { a } = await getT();
  const db = await createClient();
  const { data, error } = await db.from("variants").select("id, size, stock, product_colors(name, hex, products(id, name))").order("stock").limit(500);
  const rows = (data ?? []) as unknown as Row[];

  return (
    <main className="flex flex-col gap-6">
      <PageHeader icon="inventory" title={a.invTitle} />
      {error && <p role="alert" className="text-danger">{a.productsLoadFailed}</p>}
      {!error && !rows.length && <p className="text-muted">{a.invEmpty}</p>}
      {rows.length > 0 && <InventoryBoard rows={rows} t={{ ...invUi[await getLocale()], size: a.invSize }} />}
    </main>
  );
}
