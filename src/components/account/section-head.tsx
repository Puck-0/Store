/** A numbered section heading: a big outlined number, the title, and a heavy rule. `dark` is for sections on the dark desk. */
export function SectionHead({ n, id, title, dark = false, children }: { n: string; id: string; title: string; dark?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b-[3px] pb-4 ${dark ? "border-frame-fg" : "border-ink"}`} style={{ "--ac-num": dark ? "var(--lime)" : "var(--ink)" } as React.CSSProperties}>
      <div className="flex min-w-0 items-end gap-4 sm:gap-6">
        <span aria-hidden className="ac-num">
          {n}
        </span>
        <h2 id={id} className="section-title text-3xl! sm:text-5xl!">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}
