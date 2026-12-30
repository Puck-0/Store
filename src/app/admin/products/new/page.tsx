import { ActionForm } from "@/components/admin/action-form";
import { ProductFields } from "@/components/admin/product-fields";
import { getT } from "@/i18n/server";
import { requireAdminPage } from "@/lib/admin-access";
import { createProduct } from "../actions";

export default async function NewProductPage() {
  await requireAdminPage();
  const { a } = await getT();

  return (
    <main className="mx-auto max-w-2xl">
      <h1 className="display mb-5 text-4xl">{a.newProduct}</h1>
      <ActionForm action={createProduct} submit={a.create} className="product-form flex flex-col gap-4">
        <ProductFields />
      </ActionForm>
      <p className="mt-3 text-sm opacity-70">{a.afterCreateNote}</p>
    </main>
  );
}
