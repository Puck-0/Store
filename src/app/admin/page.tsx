import { notFound } from "next/navigation";
import { getProfile } from "@/lib/auth";

export default async function AdminPage() {
  if ((await getProfile())?.role !== "admin") notFound();

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-bold">Admin</h1>
      <p className="mt-2">You are signed in as an admin. The dashboard comes in phase 3.</p>
    </main>
  );
}
