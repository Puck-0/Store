import type { Metadata } from "next";
import { CartProvider } from "@/components/cart/cart-provider";
import { LocaleProvider } from "@/i18n/client";
import { getLocale } from "@/i18n/server";
import { Header } from "@/components/header";
import { store } from "@/config/store";
import { getProfile } from "@/lib/auth";
import "./globals.css";

export const metadata: Metadata = {
  title: store.name,
  description: store.description,
};

// Layout stays left-to-right in every language, including Arabic.
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const userId = (await getProfile())?.id ?? null;
  const locale = await getLocale();

  return (
    <html lang={locale} dir="ltr">
      <body className="antialiased">
        <LocaleProvider value={locale}>
          <CartProvider key={userId ?? "guest"} userId={userId}>
            <Header />
            {children}
          </CartProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
