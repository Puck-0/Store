import { GoogleSignIn } from "@/components/google-sign-in";

/** Shown to visitors who are not signed in on pages that need an account. */
export function SignInPanel({ next, title, text, as: Heading = "h1" }: { next: string; title: string; text?: string; as?: "h1" | "h2" }) {
  return (
    <div className="flex max-w-xl flex-col items-start gap-4 bg-surface p-6 sm:p-10">
      <Heading className="display text-4xl italic sm:text-5xl">{title}</Heading>
      {text && <p className="text-muted">{text}</p>}
      <GoogleSignIn next={next} className="btn-primary" />
    </div>
  );
}
