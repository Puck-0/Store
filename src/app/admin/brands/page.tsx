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

  return (
    <main className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">{a.brandsTitle}</h1>
      <p className="max-w-prose text-sm text-muted">{a.brandsHelp}</p>
      {error && <p role="alert" className="text-red-700">{a.brandsLoadFailed}</p>}
      {!error && brands.length === 0 && <p className="text-muted">{a.brandsEmpty}</p>}

      <ul className="grid gap-3 sm:grid-cols-2">
        {brands.map((b) => (
          <li key={b.id} aria-label={b.name} className="flex flex-col gap-4 rounded border p-4">
            <span className="relative block h-24 w-full overflow-hidden rounded border bg-white">
              {hasLogo(b) ? (
                <span className="absolute inset-0 p-4 text-ink">
                  <BrandMark brand={b} sizes="(max-width: 640px) 100vw, 350px" className="h-full w-full object-contain" />
                </span>
              ) : (
                <span className="flex h-full items-center justify-center font-heading text-lg font-extrabold text-muted">{b.name}</span>
              )}
            </span>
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
          </li>
        ))}
      </ul>

      <section className="rounded border border-dashed p-4">
        <h2 className="mb-3 font-bold">{a.newBrand}</h2>
        <ActionForm action={saveBrand.bind(null, null)} submit={a.createBrand} resetOnSuccess className="flex flex-col gap-3">
          <label>
            {a.fBrandName}
            <input name="name" required maxLength={40} className="field" />
          </label>
        </ActionForm>
      </section>
    </main>
  );
}
