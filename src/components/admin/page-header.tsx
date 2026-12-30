import { Icon, type IconName } from "./icons";

/** One header for every admin page: icon tile + title on the start side, an optional status pill on the end side. */
export function PageHeader({ icon, title, children }: { icon: IconName; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-accent-ink">
          <Icon name={icon} className="size-6" />
        </span>
        <h1 className="font-heading text-3xl font-extrabold">{title}</h1>
      </div>
      {children}
    </div>
  );
}
