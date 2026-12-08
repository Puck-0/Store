"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function GoogleSignIn({ next = "/" }: { next?: string }) {
  const [failed, setFailed] = useState(false);

  async function signIn() {
    setFailed(false);
    const { error } = await createClient().auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    if (error) setFailed(true);
  }

  return (
    <>
      <button type="button" onClick={signIn} className="rounded border px-4 py-2 font-medium">
        Sign in with Google
      </button>
      {failed && <span role="alert">Sign-in failed. Try again.</span>}
    </>
  );
}
