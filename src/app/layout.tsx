import type { Metadata, Viewport } from "next";
import { CartProvider } from "@/components/cart/cart-provider";
import { LocaleProvider } from "@/i18n/client";
import { getLocale } from "@/i18n/server";
import { SettingsProvider } from "@/components/settings-provider";
import { store } from "@/config/store";
import { getProfile } from "@/lib/auth";
import { getDisplay } from "@/lib/display";
import { getSettings } from "@/lib/settings";
import { getTheme } from "@/lib/theme";
import { themeCss } from "@/lib/theme-shared";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#101114",
};

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getSettings()).name, description: store.description };
}

// Layout stays left-to-right in every language, including Arabic.
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const userId = (await getProfile())?.id ?? null;
  const locale = await getLocale();
  const settings = await getSettings();
  const theme = await getTheme();
  const { display } = await getDisplay(settings.currency);

  return (
    <html lang={locale} dir="ltr" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss(theme) }} />
        {/* Marks that JS runs (enables reveal animations) and skips the hero intro after the first view of a session. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');try{if(sessionStorage.getItem('as-intro'))document.documentElement.classList.add('skip-intro')}catch(e){}" }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <LocaleProvider value={locale}>
          <SettingsProvider value={{ ...settings, display }}>
            <CartProvider key={userId ?? "guest"} userId={userId}>
              {children}
            </CartProvider>
          </SettingsProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
