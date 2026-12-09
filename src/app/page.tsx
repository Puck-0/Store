import Link from "next/link";
import { EventBanners } from "@/components/store/event-banners";
import { ProductGrid } from "@/components/store/product-grid";
import { getT } from "@/i18n/server";
import { getCatalog, getLiveEvents } from "@/lib/catalog";

export default async function Home({ searchParams }: PageProps<"/">) {
  const t = await getT();
  const [{ error }, events, { products, failed }] = await Promise.all([searchParams, getLiveEvents(), getCatalog()]);
  const sections = [
    { title: t.newArrivals, items: products.slice(0, 4), href: "/products" },
    { title: t.onSale, items: products.filter((p) => p.discount_percent > 0).slice(0, 4), href: "/products?sale=1" },
  ];

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 p-4 sm:p-8">
      {error === "auth" && (
        <p role="alert" className="text-red-500">
          {t.signInFailed}
        </p>
      )}
      <EventBanners events={events} />
      {failed && <p role="alert" className="text-red-500">{t.loadFailed}</p>}
      {sections.map(
        (section) =>
          section.items.length > 0 && (
            <section key={section.title} className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-xl font-bold">{section.title}</h2>
                <Link href={section.href} className="underline">
                  {t.viewAll}
                </Link>
              </div>
              <ProductGrid products={section.items} />
            </section>
          ),
      )}
    </main>
  );
}
