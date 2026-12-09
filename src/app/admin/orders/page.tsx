import { ActionForm } from "@/components/admin/action-form";
import { requireAdminPage } from "@/lib/admin-access";
import { formatMoney } from "@/lib/money";
import { getAdminOrders } from "@/lib/orders";
import { setOrderStatus } from "./actions";

export default async function OrdersPage() {
  const access = await requireAdminPage();
  const { orders, failed } = await getAdminOrders(access);

  return (
    <main className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Orders</h1>
      {failed && <p role="alert" className="text-red-500">Could not load orders.</p>}
      {!failed && !orders.length && <p>No orders yet.</p>}

      <ul className="flex flex-col gap-3">
        {orders.map((o) => (
          <li key={o.id} className="rounded border p-4">
            <details>
              <summary className="cursor-pointer">
                <strong>{o.profiles?.full_name ?? o.profiles?.email}</strong> · {formatMoney(o.total_cents)} · {o.status} ·{" "}
                {new Date(o.created_at).toISOString().slice(0, 10)}
              </summary>
              <div className="mt-3 flex flex-col gap-3">
                <p className="text-sm opacity-70">{o.profiles?.email}</p>
                <ul className="text-sm">
                  {o.order_items.map((item) => (
                    <li key={item.id}>
                      {item.quantity} × {item.product_name} ({item.color_name}, {item.size}) ·{" "}
                      {formatMoney(item.unit_price_cents)}
                    </li>
                  ))}
                </ul>
                <ActionForm action={setOrderStatus.bind(null, o.id)} submit="Update status" className="flex flex-col gap-2">
                  <label>
                    Status
                    <select name="status" defaultValue={o.status} className="field">
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                      <option value="shipped">Shipped</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </label>
                </ActionForm>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </main>
  );
}
