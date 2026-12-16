import type { AccountCopy } from "@/i18n/account-copy";

type Props = {
  copy: AccountCopy;
  name: string;
  email: string | null;
  avatarUrl: string | null;
  sinceLabel: string | null;
  tierIndex: number;
  /** Text under the level bar: how far the next level is, or that the top is reached. */
  progressText: string;
  stats: { orders: number; items: number; spent: string; favorites: number };
};

const swatch = ["bg-lime", "bg-blue", "bg-orange", "bg-frame-fg"];

/** The dark top of My account: who you are, your level (a playful badge that grows with orders) and four numbers. */
export function AccountHero({ copy, name, email, avatarUrl, sinceLabel, tierIndex, progressText, stats }: Props) {
  const initial = (name || email || "?").trim().charAt(0).toUpperCase();
  const cells = [
    { v: String(stats.orders), l: copy.stats.orders },
    { v: String(stats.items), l: copy.stats.items },
    { v: stats.spent, l: copy.stats.spent },
    { v: String(stats.favorites), l: copy.stats.favorites },
  ];

  return (
    <section className="on-frame texture-grid bg-frame text-frame-fg">
      <div className="container-page flex flex-col gap-10 py-10 sm:py-14">
        <div className="flex items-center justify-between gap-4">
          <p className="tech flex items-center gap-2 text-xs uppercase tracking-widest text-lime sm:text-sm">
            <span aria-hidden className="size-2 bg-lime" />
            {copy.eyebrow}
          </p>
          <form action="/auth/signout" method="post">
            <button type="submit" className="btn-outline min-h-10! px-4! text-xs!">
              {copy.signOut}
            </button>
          </form>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[1fr_22rem] lg:gap-14">
          <div className="flex min-w-0 items-center gap-5 sm:gap-7">
            <div className="grid size-20 shrink-0 place-items-center overflow-hidden border-2 border-lime bg-lime text-ink shadow-[0.35rem_0.35rem_0_0_var(--blue)] sm:size-28">
              {avatarUrl ? (
                // Google profile photos come from another host; a plain img avoids configuring remote patterns for it.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatarUrl} alt="" width={112} height={112} referrerPolicy="no-referrer" className="size-full object-cover" />
              ) : (
                <span aria-hidden className="display text-5xl italic sm:text-6xl">{initial}</span>
              )}
            </div>
            <div className="flex min-w-0 flex-col gap-1">
              <h1 className="display break-words text-[clamp(2.25rem,6.5vw,4.75rem)] italic leading-[0.95]">{name}</h1>
              {email && <p className="truncate text-sm text-frame-muted sm:text-base">{email}</p>}
              {sinceLabel && (
                <p className="tech mt-1 text-xs uppercase tracking-wider text-frame-muted">
                  {copy.since} <span className="text-frame-fg">{sinceLabel}</span>
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-4 border border-lime/50 p-5">
            <div className="flex items-baseline justify-between gap-3">
              <p className="tech text-xs uppercase tracking-widest text-frame-muted">{copy.levelLabel}</p>
              <p className="display text-4xl italic text-lime">{copy.tiers[tierIndex]}</p>
            </div>
            <ol className="flex gap-1.5" aria-hidden>
              {copy.tiers.map((tier, i) => (
                <li key={tier} className="flex flex-1 flex-col gap-1.5">
                  <span className={`h-2 ${i <= tierIndex ? "bg-lime" : "bg-white/15"}`} />
                  <span className={`tech truncate text-[0.6rem] uppercase ${i === tierIndex ? "text-lime" : "text-frame-muted"}`}>{tier}</span>
                </li>
              ))}
            </ol>
            <p className="font-heading text-sm font-extrabold">{progressText}</p>
            <p className="text-xs text-frame-muted">{copy.levelNote}</p>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 lg:grid-cols-4">
          {cells.map((c, i) => (
            <div key={c.l} className="flex flex-col gap-2 bg-frame p-5 sm:p-6">
              <dt className="tech flex items-center gap-2 text-[0.7rem] uppercase tracking-wider text-frame-muted">
                <span aria-hidden className={`size-2 ${swatch[i]}`} />
                {c.l}
              </dt>
              <dd className="display truncate text-4xl tabular-nums sm:text-5xl">{c.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
