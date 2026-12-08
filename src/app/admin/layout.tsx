import Link from "next/link";
import { notFound } from "next/navigation";
import { getProfile } from "@/lib/auth";

// Server-side guard. The database (RLS) enforces the same rule on every write.
// Pages and server actions under /admin must still check the role themselves.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile();
  if (profile?.role !== "admin") notFound();

  return (
    <div className="mx-auto max-w-3xl p-4 sm:p-8">
      <nav className="mb-6 flex flex-wrap gap-4 border-b pb-3">
        <Link href="/admin">Overview</Link>
        <Link href="/admin/products">Products</Link>
        <Link href="/admin/coupons">Coupons</Link>
        <Link href="/admin/events">Events</Link>
      </nav>
      {children}
    </div>
  );
}
