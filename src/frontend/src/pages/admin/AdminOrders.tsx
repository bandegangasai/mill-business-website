import { useState } from "react";
import { Badge } from "../../components/ui/badge";
import {
  ORDER_STATUSES,
  type Order,
  getOrders,
  updateOrderStatus,
} from "../../data/orders";

const STATUS_COLORS: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-700",
  Confirmed: "bg-blue-100 text-blue-700",
  Processing: "bg-purple-100 text-purple-700",
  Shipped: "bg-indigo-100 text-indigo-700",
  Delivered: "bg-green-100 text-green-700",
};

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>(() => getOrders());

  const handleStatusChange = (orderId: string, status: Order["status"]) => {
    updateOrderStatus(orderId, status);
    setOrders(getOrders());
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-[oklch(0.22_0.05_38)] mb-6">
        Orders
      </h1>

      {orders.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-[oklch(0.9_0.03_75)]">
          <p className="text-[oklch(0.6_0.05_55)] text-lg">No orders yet</p>
          <p className="text-[oklch(0.7_0.04_65)] text-sm mt-1">
            Orders will appear here once customers place them
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order, idx) => (
            <div
              key={order.id}
              data-ocid={`orders.item.${idx + 1}`}
              className="bg-white rounded-xl p-5 shadow-sm border border-[oklch(0.9_0.03_75)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-bold text-[oklch(0.22_0.05_38)]">
                      {order.id}
                    </p>
                    <Badge
                      className={`${STATUS_COLORS[order.status]} border-0 text-xs`}
                    >
                      {order.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-[oklch(0.4_0.05_50)]">
                    {order.customerName} · {order.customerPhone}
                  </p>
                  <p className="text-xs text-[oklch(0.6_0.05_55)] mt-0.5">
                    {new Date(order.createdAt).toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-bold text-[oklch(0.42_0.15_45)]">
                    ₹{order.totalINR.toLocaleString("en-IN")}
                  </p>
                  <select
                    data-ocid={`orders.status_select.${idx + 1}`}
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(
                        order.id,
                        e.target.value as Order["status"],
                      )
                    }
                    className="text-sm rounded-lg border border-[oklch(0.88_0.04_75)] px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-[oklch(0.62_0.2_50)]"
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="border-t border-[oklch(0.93_0.02_75)] pt-3">
                <p className="text-xs font-medium text-[oklch(0.55_0.05_55)] mb-2">
                  Items:
                </p>
                <div className="flex flex-wrap gap-2">
                  {order.items.map((item) => (
                    <span
                      key={`${item.productId}-${item.variantLabel}`}
                      className="bg-[oklch(0.95_0.03_75)] text-[oklch(0.4_0.05_50)] text-xs px-2.5 py-1 rounded-full"
                    >
                      {item.productName} ×{item.quantity} ({item.variantLabel})
                    </span>
                  ))}
                </div>
                <p className="text-xs text-[oklch(0.6_0.05_55)] mt-2">
                  📍 {order.customerAddress}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
