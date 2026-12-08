import Link from "next/link";
import { notFound } from "next/navigation";
import { getProfile } from "@/lib/auth";

export default async function AdminPage() {
  if ((await getProfile())?.role !== "admin") notFound();

  return (
    <main>
      <h1 className="text-2xl font-bold">Admin</h1>
      <p className="mt-2">
        Manage your <Link href="/admin/products" className="underline">products</Link>,{" "}
        <Link href="/admin/coupons" className="underline">coupons</Link> and home page{" "}
        <Link href="/admin/events" className="underline">events</Link>.
      </p>
    </main>
  );
}
