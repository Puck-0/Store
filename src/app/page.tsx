import { store } from "@/config/store";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-bold">{store.name}</h1>
      <p className="mt-2">Phase 1: project foundation.</p>
    </main>
  );
}
