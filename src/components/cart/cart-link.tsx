"use client";

import Link from "next/link";
import { useT } from "@/i18n/client";
import { useCart } from "./cart-provider";

export function CartLink() {
  const t = useT();
  const { lines } = useCart();
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);
  return (
    <Link href="/cart" data-cart-target className="relative flex min-h-11 items-center gap-1 rounded-card px-2 hover:text-lime">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M3 4h2.2l2.3 11.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L19.6 8H6.1" />
        <circle cx="9.5" cy="20" r="1.4" />
        <circle cx="17" cy="20" r="1.4" />
      </svg>
      <span className="sr-only">{t.cart}</span>
      {count > 0 && (
        <span className="grid min-w-5 place-items-center rounded-full bg-lime px-1.5 font-tech text-xs font-bold leading-5 text-ink">{count}</span>
      )}
    </Link>
  );
}
