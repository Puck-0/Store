import { formatMoney } from "@/lib/money";
import { finalPrice } from "@/lib/pricing";

export function Price({ cents, discount }: { cents: number; discount: number }) {
  return (
    <span className="flex flex-wrap items-baseline gap-2">
      <span className="font-bold">{formatMoney(finalPrice(cents, discount))}</span>
      {discount > 0 && (
        <>
          <s className="text-sm opacity-60">{formatMoney(cents)}</s>
          <span className="text-sm text-sale">-{discount}%</span>
        </>
      )}
    </span>
  );
}
