import Link from "next/link";
import { DemoProvider } from "@/components/admin/demo-context";
import { requireAdminPage } from "@/lib/admin-access";

// Server-side guard. The database (RLS) enforces the same rule on every write.
// Pages and server actions under /admin must still check access themselves.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const demo = (await requireAdminPage()) === "demo";

  return (
    <DemoProvider demo={demo}>
      <div className="mx-auto max-w-3xl p-4 sm:p-8">
        {demo && (
          <p className="mb-4 rounded border border-amber-500 p-3 text-sm">
            <strong>Demo dashboard.</strong> Try any button: nothing is saved. Coupons and orders are sample data.
          </p>
        )}
        <nav className="mb-6 flex flex-wrap gap-4 border-b pb-3">
          <Link href="/admin">Overview</Link>
          <Link href="/admin/products">Products</Link>
          <Link href="/admin/coupons">Coupons</Link>
          <Link href="/admin/events">Events</Link>
          <Link href="/admin/orders">Orders</Link>
        </nav>
        {children}
      </div>
    </DemoProvider>
  );
}
