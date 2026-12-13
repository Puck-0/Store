/**
 * Provisional wordmark. The final AS monogram is still being designed: replace this single
 * component (and src/app/icon.*) when it is approved.
 */
export function Logo({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span className={`flex max-w-full items-center gap-2 ${className}`}>
      <svg width="26" height="22" viewBox="0 0 26 22" aria-hidden className="shrink-0">
        <polygon points="0,22 9,0 16,0 25,22 19.5,22 12.5,5.5 5.5,22" fill="currentColor" />
        <polygon points="9,0 26,0 22,6 9,6" fill="var(--blue)" />
      </svg>
      <span className="display brand min-w-0 truncate pe-1 text-base italic min-[400px]:text-lg sm:text-[1.7rem]">{name}</span>
    </span>
  );
}
