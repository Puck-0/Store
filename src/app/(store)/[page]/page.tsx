import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AboutPage } from "@/components/about/about-page";
import { ContactLinks } from "@/components/contact-links";
import { DemoNote } from "@/components/demo-note";
import { SizeGuidePage } from "@/components/size-guide/size-guide-page";
import { TestCard } from "@/components/test-card";
import { store } from "@/config/store";
import { getLocale, getT } from "@/i18n/server";
import { infoPages, infoSlugs, testCardLabels, type InfoSlug } from "@/i18n/info-pages";

export const dynamicParams = false;
export const generateStaticParams = () => infoSlugs.map((page) => ({ page }));

const isSlug = (v: string): v is InfoSlug => (infoSlugs as readonly string[]).includes(v);

export async function generateMetadata({ params }: PageProps<"/[page]">): Promise<Metadata> {
  const { page } = await params;
  return isSlug(page) ? { title: infoPages[await getLocale()][page].title } : {};
}

// About, shipping & returns, size guide, FAQ, contact, privacy and terms: one template, text in src/i18n/info-pages.ts.
export default async function InfoPage({ params }: PageProps<"/[page]">) {
  const { page: slug } = await params;
  if (!isSlug(slug)) notFound();
  const locale = await getLocale();
  const t = await getT();
  const page = infoPages[locale][slug];

  if (slug === "about") return <AboutPage page={page} locale={locale} />;
  if (slug === "size-guide") return <SizeGuidePage page={page} locale={locale} />;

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

      {slug === "contact" && <ContactLinks locale={locale} />}
      {slug === "shipping-returns" && (
        <Link href="/size-guide" className="underline">
          {t.sizeGuide}
        </Link>
      )}
    </main>
  );
}
