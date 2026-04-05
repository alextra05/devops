import { ClipboardList } from "lucide-react"
import { sampleOrders } from "@/lib/data"
import { OrderCard } from "@/components/order-card"

export default function OrdersPage() {
  const activeOrders = sampleOrders.filter((o) => o.status !== "delivered")
  const pastOrders = sampleOrders.filter((o) => o.status === "delivered")

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <h1 className="mb-8 flex items-center gap-3 text-3xl font-black text-black">
        <ClipboardList className="size-8" />
        My Orders
      </h1>

      {/* Active Orders */}
      {activeOrders.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-black text-orange-500">
            Active Orders
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        </section>
      )}

      {/* Past Orders */}
      {pastOrders.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-black text-black">Past Orders</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pastOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
