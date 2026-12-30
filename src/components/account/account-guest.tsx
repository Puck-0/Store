import { GoogleSignIn } from "@/components/google-sign-in";
import type { AccountCopy } from "@/i18n/account-copy";

const icons = [
  // orders: a parcel
  <path key="o" d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9" />,
  // favorites: a heart
  <path key="f" d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.500-7 10-7 10z" />,
  // size: a ruler
  <path key="s" d="M3 15l12-12 6 6-12 12zM9 9l2 2M12 6l2 2M6 12l2 2" />,
  // cart
  <path key="c" d="M3 4h2l2.500 10h10L20 7H6M9 19.500h.01M17 19.500h.01" />,
];
const tone = ["bg-lime", "bg-orange", "bg-blue text-white", "bg-frame-fg"];

/** What visitors who are not signed in see: the reasons to sign in, then the Google button. */
export function AccountGuest({ copy }: { copy: AccountCopy }) {
  return (
    <section className="on-frame texture-grid bg-frame text-frame-fg">
      <div className="container-page grid gap-10 py-12 sm:py-20 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <p className="tech flex items-center gap-2 text-xs uppercase tracking-widest text-lime sm:text-sm">
            <span aria-hidden className="size-2 bg-lime" />
            {copy.eyebrow}
          </p>
          <h1 className="display text-[clamp(2.75rem,7vw,5.5rem)] italic leading-[0.95]">{copy.guest.title}</h1>
          <p className="max-w-md text-lg text-frame-muted">{copy.guest.text}</p>
          <GoogleSignIn next="/account" className="inline-flex min-h-12 items-center justify-center gap-2 bg-lime px-6 font-heading text-sm font-extrabold uppercase tracking-wider text-ink transition-colors hover:bg-white" />
        </div>

        <ul className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
          {copy.guest.perks.map((perk, i) => (
            <li key={perk.h} className="flex flex-col gap-3 bg-frame p-6 transition-colors hover:bg-white/5">
              <span className={`grid size-11 place-items-center ${tone[i]} ${i === 3 ? "text-ink" : ""}`}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {icons[i]}
                </svg>
              </span>
              <p className="font-heading text-base font-extrabold">{perk.h}</p>
              <p className="text-sm text-frame-muted">{perk.p}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
