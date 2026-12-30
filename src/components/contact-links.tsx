import { store } from "@/config/store";
import type { Locale } from "@/config/store";
import { getT } from "@/i18n/server";
import { aboutCopy } from "@/i18n/info-pages";
import { ChatIcon, MailIcon } from "@/components/contact-icons";

/** wa.me link with a ready first message in the visitor's language. */
export const whatsappUrl = (locale: Locale) => `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(aboutCopy[locale].contact.waMessage)}`;

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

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
