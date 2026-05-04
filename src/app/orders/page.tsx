import { readOrders } from "@/lib/orders-store";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const orders = (await readOrders()).slice().reverse();

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900">Orders</h1>
        <p className="text-stone-600 mt-1">Live feed of incoming orders</p>
      </header>

      {orders.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-2xl p-12 text-center">
          <p className="text-stone-500">
            No orders yet. Place an order from the menu to see it appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <article
              key={o.id}
              className="bg-white border border-stone-200 rounded-2xl p-5"
            >
              <div className="flex items-start justify-between mb-3 gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-stone-500">{o.id}</p>
                  <p className="font-semibold text-stone-900 mt-1">{o.customer.name}</p>
                  <p className="text-sm text-stone-600">{o.customer.phone}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-2xl font-bold text-stone-900">
                    ${o.total.toFixed(2)}
                  </p>
                  <p className="text-xs text-stone-500 mt-1">
                    {new Date(o.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              <p className="text-sm text-stone-700 mb-3">
                <span className="text-stone-500">Deliver to:</span> {o.customer.address}
              </p>
              {o.customer.notes && (
                <p className="text-sm text-stone-600 italic mb-3">
                  &ldquo;{o.customer.notes}&rdquo;
                </p>
              )}
              <ul className="border-t border-stone-100 pt-3 space-y-1">
                {o.items.map((it, i) => (
                  <li key={i} className="flex justify-between text-sm">
                    <span>
                      <span className="text-stone-500">{it.quantity}×</span> {it.name}
                    </span>
                    <span className="text-stone-700">
                      ${(it.price * it.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
