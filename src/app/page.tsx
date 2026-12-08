import { store } from "@/config/store";

export default async function Home({ searchParams }: PageProps<"/">) {
  const { error } = await searchParams;

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-bold">{store.name}</h1>
      {error === "auth" && (
        <p role="alert" className="mt-2">
          Sign-in failed. Please try again.
        </p>
      )}
      <p className="mt-2">Phase 2: Google sign-in.</p>
    </main>
  );
}
