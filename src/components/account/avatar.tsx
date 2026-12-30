"use client";

import { useState } from "react";

/** The profile photo, or the first letter when there is no photo or it cannot be loaded. */
export function Avatar({ url, initial }: { url: string | null; initial: string }) {
  const [failed, setFailed] = useState(false);
  if (url && !failed) {
    return (
      // Google profile photos come from another host; a plain img avoids configuring remote patterns for it.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={url} alt="" width={112} height={112} referrerPolicy="no-referrer" onError={() => setFailed(true)}
        ref={(el) => {
          // the load may already have failed before React took over the page
          if (el?.complete && el.naturalWidth === 0) setFailed(true);
        }} className="size-full object-cover" />
    );
  }
  return <span aria-hidden className="display text-5xl italic sm:text-6xl">{initial}</span>;
}
