import { GoogleSignIn } from "@/components/google-sign-in";

/** Shown to visitors who are not signed in on pages that need an account. */
export function SignInPanel({ next, title, text }: { next: string; title: string; text: string }) {
  return (
    <div className="flex max-w-xl flex-col items-start gap-4 bg-surface p-6 sm:p-10">
      <h1 className="display text-5xl italic sm:text-6xl">{title}</h1>
      <p className="text-muted">{text}</p>
      <GoogleSignIn next={next} className="btn-primary" />
    </div>
  );
}
