import { AdminSidebar } from "@/components/admin/admin-nav";
import { DemoProvider } from "@/components/admin/demo-context";
import { adminUi } from "@/i18n/admin-ui";
import { getLocale, getT } from "@/i18n/server";
import { requireAdminPage } from "@/lib/admin-access";
import { getAdminOrders } from "@/lib/orders";
import { getSettings } from "@/lib/settings";
import { createClient } from "@/lib/supabase/server";

// Server-side guard. The database (RLS) enforces the same rule on every write.
// Pages and server actions under /admin must still check access themselves.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const access = await requireAdminPage();
  const demo = access === "demo";
  const { a } = await getT();
  const ui = adminUi[await getLocale()];
  const settings = await getSettings();

  // Two numbers worth seeing from any page: orders waiting to ship, and sizes about to run out.
  const db = await createClient();
  const [{ orders }, { count: lowCount }] = await Promise.all([
    getAdminOrders(access),
    db.from("variants").select("id", { count: "exact", head: true }).lte("stock", 3),
  ]);
  const toShip = orders.filter((o) => o.status === "paid").length;

  const groups = [
    { items: [{ href: "/admin", label: a.navOverview }] },
    {
      title: a.navCatalog,
      items: [
        { href: "/admin/products", label: a.navProducts },
        { href: "/admin/inventory", label: a.navInventory, badge: { n: lowCount ?? 0, tone: "danger" as const } },
      ],
    },
    {
      title: a.navSales,
      items: [
        { href: "/admin/orders", label: a.navOrders, badge: { n: toShip, tone: "orange" as const } },
        { href: "/admin/coupons", label: a.navCoupons },
      ],
    },
    { title: a.navContent, items: [{ href: "/admin/events", label: a.navEvents }, { href: "/admin/brands", label: a.navBrands }] },
    { title: a.navSettings, items: [{ href: "/admin/settings", label: a.navSettings }] },
  ];

  return (
    <DemoProvider demo={demo}>
      <div className="flex min-h-dvh flex-1 flex-col lg:flex-row">
        <AdminSidebar groups={groups} brand={settings.name} storeLabel={a.backToStore} menuLabel={a.openMenu} jumpLabel={ui.jump} jumpHint={ui.jumpHint} />
        <div className="flex min-w-0 flex-1 flex-col">
          {demo && (
            <p role="status" className="flex flex-wrap items-center gap-2 bg-orange px-4 py-2 text-sm font-semibold text-ink sm:px-8">
              <strong className="font-heading font-extrabold uppercase tracking-wide">{a.demoBanner}</strong>
              <span className="hidden sm:inline">{a.demoText}</span>
            </p>
          )}
          <div className="mx-auto w-full max-w-6xl p-4 pb-24 sm:p-8 sm:pb-24 lg:pb-8">{children}</div>
        </div>
      </div>
    </DemoProvider>
  );
}
