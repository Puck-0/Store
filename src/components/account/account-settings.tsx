import Link from "next/link";
import type { AccountCopy } from "@/i18n/account-copy";
import { Avatar } from "./avatar";
import { LanguageChips } from "./language-chips";

const icons: Record<string, React.ReactNode> = {
  shipping: <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19.500h.01M17 19.500h.01" />,
  sizeGuide: <path d="M3 15l12-12 6 6-12 12zM9 9l2 2M12 6l2 2M6 12l2 2" />,
  faq: <path d="M9.500 9a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .9-1 1.700M12 17h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />,
  contact: <path d="M4 5h16v12H8l-4 4zM8 10h8M8 13h5" />,
};

type Props = {
  copy: AccountCopy;
  name: string;
  email: string | null;
  avatarUrl: string | null;
  help: { id: string; href: string; label: string }[];
};

/** Account settings as three tiles: who is signed in, language, and where to get help. */
export function AccountSettings({ copy, name, email, avatarUrl, help }: Props) {
  const initial = (name || email || "?").trim().charAt(0).toUpperCase();
  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr_1fr]">
      <div className="on-frame texture-grid relative flex flex-col gap-5 overflow-hidden bg-frame p-6 text-frame-fg shadow-[0.5rem_0.5rem_0_0_var(--blue)] sm:p-8">
        <p className="tech flex items-center gap-2 text-xs uppercase tracking-widest text-lime">
          <span aria-hidden className="size-2 bg-lime" />
          {copy.settingsCard.account}
        </p>
        <div className="flex items-center gap-4">
          <div className="grid size-16 shrink-0 place-items-center overflow-hidden border-2 border-lime bg-lime text-ink">
            <Avatar url={avatarUrl} initial={initial} />
          </div>
          <div className="flex min-w-0 flex-col">
            <p className="truncate font-heading text-lg font-extrabold">{name}</p>
            {email && <p className="truncate text-sm text-frame-muted">{email}</p>}
          </div>
        </div>
        <p className="flex w-fit items-center gap-2 border border-white/25 px-3 py-1.5 text-xs font-semibold">
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
            <path fill="#EA4335" d="M12 10.200v3.900h5.500c-.2 1.400-1.700 4.100-5.500 4.100a6.200 6.200 0 0 1 0-12.400c1.900 0 3.100.8 3.800 1.500l2.600-2.500A9.800 9.800 0 0 0 12 2.200a9.800 9.800 0 1 0 0 19.600c5.700 0 9.400-4 9.400-9.600 0-.6-.1-1.200-.2-2z" />
          </svg>
          {copy.settingsCard.google}
        </p>
        <form action="/auth/signout" method="post" className="mt-auto">
          <button type="submit" className="btn-outline w-full">
            {copy.signOut}
          </button>
        </form>
      </div>

      <div className="flex flex-col gap-4 border-2 border-ink bg-surface p-6 sm:p-8">
        <p className="tech flex items-center gap-2 text-xs uppercase tracking-widest">
          <span aria-hidden className="size-2 bg-orange" />
          {copy.settingsCard.preferences}
        </p>
        <LanguageChips label={copy.language} />
      </div>

      <div className="flex flex-col gap-4 border-2 border-ink bg-surface p-6 sm:p-8">
        <p className="tech flex items-center gap-2 text-xs uppercase tracking-widest">
          <span aria-hidden className="size-2 bg-blue" />
          {copy.settingsCard.helpTitle}
        </p>
        <ul className="grid gap-2">
          {help.map((h) => (
            <li key={h.href}>
              <Link href={h.href} className="group flex min-h-12 items-center gap-3 border border-line px-3 text-sm font-semibold transition-all hover:border-ink hover:bg-lime/40">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
                  {icons[h.id]}
                </svg>
                <span className="min-w-0 flex-1 truncate">{h.label}</span>
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
