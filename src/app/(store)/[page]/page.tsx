import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutPage } from "@/components/about/about-page";
import { ContactPage } from "@/components/pages/contact-page";
import { FaqPage } from "@/components/pages/faq-page";
import { ShippingPage } from "@/components/pages/shipping-page";
import { DemoNote } from "@/components/demo-note";
import { SizeGuidePage } from "@/components/size-guide/size-guide-page";
import { TestCard } from "@/components/test-card";
import { getLocale } from "@/i18n/server";
import { infoPages, infoSlugs, testCardLabels, type InfoSlug } from "@/i18n/info-pages";

export const dynamicParams = false;
export const generateStaticParams = () => infoSlugs.map((page) => ({ page }));

const isSlug = (v: string): v is InfoSlug => (infoSlugs as readonly string[]).includes(v);

export async function generateMetadata({ params }: PageProps<"/[page]">): Promise<Metadata> {
  const { page } = await params;
  return isSlug(page) ? { title: infoPages[await getLocale()][page].title } : {};
}

// About, size guide, contact, FAQ and shipping & returns have their own designed pages; privacy and terms share this plain template. Text in src/i18n/info-pages.ts (and page-copy.ts for the designed ones).
export default async function InfoPage({ params }: PageProps<"/[page]">) {
  const { page: slug } = await params;
  if (!isSlug(slug)) notFound();
  const locale = await getLocale();
  const page = infoPages[locale][slug];

  if (slug === "about") return <AboutPage page={page} locale={locale} />;
  if (slug === "size-guide") return <SizeGuidePage page={page} locale={locale} />;
  if (slug === "contact") return <ContactPage page={page} locale={locale} />;
  if (slug === "faq") return <FaqPage page={page} locale={locale} />;
  if (slug === "shipping-returns") return <ShippingPage page={page} locale={locale} />;

  return (
    <main className="container-page flex max-w-3xl flex-col gap-8 py-10 sm:py-14">
      <header className="flex flex-col gap-3">
        <h1 className="display text-5xl italic sm:text-7xl">{page.title}</h1>
        <p className="text-lg text-muted">{page.intro}</p>
      </header>

      <DemoNote />

      {page.sections.map((s) => (
        <section key={s.h} className="flex flex-col gap-2 border-t border-line pt-5">
          <h2 className="text-xl font-bold">{s.h}</h2>
          {s.p.map((p) => (
            <p key={p} className="leading-relaxed">
              {p}
            </p>
          ))}
          {s.testCard && <TestCard labels={testCardLabels[locale]} />}
        </section>
      ))}

    </main>
  );
}
