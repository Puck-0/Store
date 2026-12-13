import { store } from "@/config/store";
import { getT } from "@/i18n/server";

/** Reminder that the store is a design showcase, shown wherever a visitor could mistake it for a real shop. */
export async function DemoNote({ className = "" }: { className?: string }) {
  if (!store.demoMode) return null;
  const t = await getT();
  return (
    <p role="note" className={`flex items-start gap-3 border-s-4 border-blue bg-blue/10 px-4 py-3 text-sm font-semibold ${className}`}>
      <span className="tech shrink-0 bg-blue px-2 py-0.5 text-xs uppercase text-white">Demo</span>
      <span>{t.demoNote}</span>
    </p>
  );
}
