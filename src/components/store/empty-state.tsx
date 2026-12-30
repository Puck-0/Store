import type { ReactNode } from "react";

/**
 * An empty list (cart, favorites, no search results) as a small poster: a dark panel with the grid texture,
 * a giant outlined glyph on the far side, a headline, one line of help and the next actions.
 */
export function EmptyState({ title, text, glyph = "0", children }: { title: string; text?: string; glyph?: string; children?: ReactNode }) {
  return (
    <div className="on-frame texture-grid relative isolate flex min-h-72 flex-col items-start justify-center gap-5 overflow-hidden bg-frame p-6 text-frame-fg sm:min-h-96 sm:p-12">
      <span
        aria-hidden
        className="display pointer-events-none absolute -end-4 top-1/2 -z-10 -translate-y-1/2 select-none text-[16rem] italic leading-none text-transparent [-webkit-text-stroke:2px_color-mix(in_srgb,var(--lime)_35%,transparent)] sm:text-[26rem]"
      >
        {glyph}
      </span>
      <h2 className="display max-w-[85%] text-4xl italic sm:text-6xl">{title}</h2>
      {text && <p className="max-w-md text-frame-muted">{text}</p>}
      {children && <div className="flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}
