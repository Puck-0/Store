import { store } from "@/config/store";
import type { Locale } from "@/config/store";
import { getT } from "@/i18n/server";
import { aboutCopy } from "@/i18n/info-pages";

/** wa.me link with a ready first message in the visitor's language. */
export const whatsappUrl = (locale: Locale) => `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(aboutCopy[locale].contact.waMessage)}`;

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 20l1.4-4.2A8 8 0 1 1 8.3 18.7L4 20z" />
      <path d="M9.2 9c.3 2.4 2.4 4.5 5 5.2l1.2-1.3-1.9-1-.9.7c-.8-.4-1.5-1.1-1.9-1.9l.7-.9-1-1.9L9.2 9z" fill="currentColor" stroke="none" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
    </svg>
  );
}

/**
 * Email, WhatsApp and portfolio buttons. `tone="light"` is for the lime band (ink buttons); `tone="default"` for the normal page.
 * Which of them to show is the caller's choice through `show`.
 */
export async function ContactLinks({ locale, tone = "default", show = ["email", "whatsapp", "portfolio"] }: { locale: Locale; tone?: "default" | "light"; show?: ("email" | "whatsapp" | "portfolio")[] }) {
  const t = await getT();
  const light = tone === "light";
  const first = show[0];
  const cls = (key: string) =>
    key === first
      ? light
        ? "inline-flex min-h-12 items-center justify-center gap-2 rounded-card bg-ink px-6 py-2 font-heading text-sm font-extrabold uppercase tracking-wider text-chalk transition-colors hover:bg-blue"
        : "btn-primary"
      : light
        ? "btn-outline border-ink hover:bg-ink hover:text-lime"
        : "btn-outline";
  return (
    <div className="flex flex-wrap gap-3">
      {show.includes("email") && (
        <a href={`mailto:${store.contactEmail}`} className={`${cls("email")} normal-case`}>
          <MailIcon />
          {store.contactEmail}
        </a>
      )}
      {show.includes("whatsapp") && (
        <a href={whatsappUrl(locale)} {...external} className={cls("whatsapp")}>
          <ChatIcon />
          WhatsApp <span dir="ltr" className="tech normal-case tracking-normal">{store.whatsappDisplay}</span>
        </a>
      )}
      {show.includes("portfolio") && (
        <a href={store.portfolioUrl} {...external} className={cls("portfolio")}>
          {t.viewPortfolio} <span aria-hidden>↗</span>
        </a>
      )}
    </div>
  );
}
