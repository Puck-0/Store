import type { Metadata } from "next";
import { CartProvider } from "@/components/cart/cart-provider";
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

  return (
    <html lang={store.defaultLocale} dir="ltr">
      <body className="antialiased">
        <CartProvider key={userId ?? "guest"} userId={userId}>
          <Header />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
