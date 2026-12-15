import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

// Storefront pages get the shop header and footer; the admin dashboard has its own shell.
export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
