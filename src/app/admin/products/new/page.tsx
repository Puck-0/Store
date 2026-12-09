import { ActionForm } from "@/components/admin/action-form";
import { ProductFields } from "@/components/admin/product-fields";
import { requireAdminPage } from "@/lib/admin-access";
import { createProduct } from "../actions";

export default async function NewProductPage() {
  await requireAdminPage();

  return (
    <main>
      <h1 className="mb-4 text-2xl font-bold">New product</h1>
      <ActionForm action={createProduct} submit="Create" className="flex flex-col gap-4">
        <ProductFields />
      </ActionForm>
      <p className="mt-3 text-sm opacity-70">Colors, images and sizes are added after creating it.</p>
    </main>
  );
}
