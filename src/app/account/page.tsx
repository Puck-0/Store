import { GoogleSignIn } from "@/components/google-sign-in";
import { getProfile } from "@/lib/auth";

export default async function AccountPage() {
  const profile = await getProfile();

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-bold">My account</h1>
      {profile ? (
        <dl className="mt-4 space-y-2">
          <div>Name: {profile.full_name}</div>
          <div>Email: {profile.email}</div>
        </dl>
      ) : (
        <div className="mt-4">
          <GoogleSignIn next="/account" />
        </div>
      )}
    </main>
  );
}
