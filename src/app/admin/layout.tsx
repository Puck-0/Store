import { notFound } from "next/navigation";
import { getProfile } from "@/lib/auth";

// Server-side guard. The database (RLS) enforces the same rule on every write.
// Pages and server actions under /admin must still check the role themselves.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile();
  if (profile?.role !== "admin") notFound();
  return children;
}
