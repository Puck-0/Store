import type { Metadata } from "next";
import { Header } from "@/components/header";
import { store } from "@/config/store";
import "./globals.css";

export const metadata: Metadata = {
  title: store.name,
  description: store.description,
};

// Layout stays left-to-right in every language, including Arabic.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={store.defaultLocale} dir="ltr">
      <body className="antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
