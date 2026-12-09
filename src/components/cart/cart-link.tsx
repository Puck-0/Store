"use client";

import Link from "next/link";
import { en as t } from "@/i18n/en";
import { useCart } from "./cart-provider";

export function CartLink() {
  const { lines } = useCart();
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);
  return (
    <Link href="/cart">
      {t.cart}
      {count > 0 && <span className="ms-1 rounded-full bg-foreground px-2 text-sm text-background">{count}</span>}
    </Link>
  );
}
