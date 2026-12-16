import { BrandMark } from "@/components/store/brand-mark";
import { ActionForm } from "@/components/admin/action-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { ImageUpload } from "@/components/admin/image-upload";
import { getT } from "@/i18n/server";
import { requireAdminPage } from "@/lib/admin-access";
import { hasLogo } from "@/lib/brand-logos";
import { createClient } from "@/lib/supabase/server";
import type { Brand } from "@/lib/types";
import { deleteBrand, saveBrand, setBrandLogo } from "./actions";

export default async function BrandsPage() {
  await requireAdminPage();
  const { a } = await getT();

  const db = await createClient();
  const { data, error } = await db.from("brands").select("*").order("sort_order").order("name");
  const brands = (data ?? []) as Brand[];

  const withLogo = brands.filter((b) => hasLogo(b)).length;

  return (
    <main className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold">{a.brandsTitle}</h1>
        <p className="tech rounded-full bg-ink px-4 py-1.5 text-lg text-lime" dir="ltr">{withLogo}/{brands.length}</p>
      </div>
      <p className="max-w-prose rounded-2xl border-s-4 border-blue bg-surface p-4 text-sm text-muted">{a.brandsHelp}</p>
      {error && <p role="alert" className="text-danger">{a.brandsLoadFailed}</p>}
      {!error && brands.length === 0 && <p className="py-8 text-center text-muted">{a.brandsEmpty}</p>}

      <section className="rounded-2xl border-2 border-dashed border-blue bg-surface p-5">
        <h2 className="mb-3 text-xl font-extrabold">{a.newBrand}</h2>
        <ActionForm action={saveBrand.bind(null, null)} submit={a.createBrand} resetOnSuccess className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="flex-1">
            {a.fBrandName}
            <input name="name" required maxLength={40} className="field" />
          </label>
        </ActionForm>
      </section>

      <ul className="grid grid-cols-2 items-start gap-3 lg:grid-cols-3">
        {brands.map((b) => (
          <li key={b.id} aria-label={b.name} className="overflow-hidden rounded-2xl border border-line bg-surface has-[details[open]]:col-span-full has-[details[open]]:border-blue">
            <details className="group">
              <summary className="flex cursor-pointer list-none flex-col [&::-webkit-details-marker]:hidden">
                <span className="relative block h-28 w-full bg-white">
                  {hasLogo(b) ? (
                    <span className="absolute inset-0 p-5 text-ink">
                      <BrandMark brand={b} sizes="(max-width: 640px) 50vw, 350px" className="h-full w-full object-contain" />
                    </span>
                  ) : (
                    <span className="flex h-full flex-col items-center justify-center gap-1">
                      <span aria-hidden className="grid size-12 place-items-center rounded-full bg-ink font-heading text-xl font-extrabold uppercase text-lime">{b.name.slice(0, 1)}</span>
                      <span className="text-xs text-muted">{a.addLogo}</span>
                    </span>
                  )}
                </span>
                <span className="flex items-center justify-between gap-2 border-t border-line px-3 py-2">
                  <strong className="truncate font-heading font-extrabold">{b.name}</strong>
                  <span aria-hidden className="text-muted transition-transform group-open:rotate-180">▾</span>
                </span>
              </summary>
              <div className="flex flex-col gap-4 border-t border-line p-4">
                <ImageUpload folder={`brands/${b.id}`} save={setBrandLogo.bind(null, b.id)} label={b.logo_url ? a.replaceLogo : a.addLogo} />
                <ActionForm action={saveBrand.bind(null, b.id)} submit={a.save} className="flex flex-col gap-3">
                  <label>
                    {a.fBrandName}
                    <input name="name" required maxLength={40} defaultValue={b.name} className="field" />
                  </label>
                </ActionForm>
                <div>
                  <DeleteButton action={deleteBrand.bind(null, b.id)} confirmText={a.deleteBrandConfirm(b.name)}>
                    {a.delete}
                  </DeleteButton>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </main>
  );
}
