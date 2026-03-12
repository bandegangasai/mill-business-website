import { AlertTriangle, Package, ShoppingBag, TrendingUp } from "lucide-react";
import { getSalesSummary } from "../../data/orders";
import { getProducts } from "../../data/products";

export function AdminDashboard() {
  const summary = getSalesSummary();
  const products = getProducts();
  const lowStock = products.filter((p) => p.stockKg < 20);

  const statuses = [
    "Pending",
    "Confirmed",
    "Processing",
    "Shipped",
    "Delivered",
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-[oklch(0.22_0.05_38)] mb-8">
        Sales Dashboard
      </h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          {
            icon: <ShoppingBag className="w-5 h-5" />,
            label: "Total Orders",
            value: summary.totalOrders,
            color: "bg-[oklch(0.62_0.2_50)]",
          },
          {
            icon: <TrendingUp className="w-5 h-5" />,
            label: "Total Revenue",
            value: `₹${summary.totalRevenue.toLocaleString("en-IN")}`,
            color: "bg-[oklch(0.5_0.15_145)]",
          },
          {
            icon: <Package className="w-5 h-5" />,
            label: "Active Products",
            value: products.filter((p) => p.isActive).length,
            color: "bg-[oklch(0.5_0.18_240)]",
          },
          {
            icon: <AlertTriangle className="w-5 h-5" />,
            label: "Low Stock",
            value: lowStock.length,
            color: "bg-[oklch(0.62_0.22_30)]",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl p-5 shadow-sm border border-[oklch(0.9_0.03_75)]"
          >
            <div
              className={`w-9 h-9 rounded-lg ${stat.color} flex items-center justify-center text-white mb-3`}
            >
              {stat.icon}
            </div>
            <p className="text-2xl font-bold text-[oklch(0.22_0.05_38)]">
              {stat.value}
            </p>
            <p className="text-xs text-[oklch(0.55_0.05_55)] mt-0.5">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Orders by Status */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-[oklch(0.9_0.03_75)]">
          <h2 className="font-semibold text-[oklch(0.28_0.05_40)] mb-4">
            Orders by Status
          </h2>
          {summary.totalOrders === 0 ? (
            <p className="text-[oklch(0.6_0.05_55)] text-sm">No orders yet</p>
          ) : (
            <div className="space-y-3">
              {statuses.map((status) => {
                const count = summary.statusCounts[status] || 0;
                const pct =
                  summary.totalOrders > 0
                    ? (count / summary.totalOrders) * 100
                    : 0;
                return (
                  <div key={status}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-[oklch(0.4_0.05_50)]">
                        {status}
                      </span>
                      <span className="font-medium">{count}</span>
                    </div>
                    <div className="h-2 bg-[oklch(0.93_0.03_75)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[oklch(0.62_0.2_50)] rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-[oklch(0.9_0.03_75)]">
          <h2 className="font-semibold text-[oklch(0.28_0.05_40)] mb-4">
            Top Products
          </h2>
          {summary.topProducts.length === 0 ? (
            <p className="text-[oklch(0.6_0.05_55)] text-sm">
              No sales data yet
            </p>
          ) : (
            <div className="space-y-3">
              {summary.topProducts.map(([name, qty]) => (
                <div key={name} className="flex items-center justify-between">
                  <span className="text-sm text-[oklch(0.4_0.05_50)] truncate">
                    {name}
                  </span>
                  <span className="text-sm font-semibold text-[oklch(0.45_0.15_45)] ml-2">
                    {qty} units
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Low Stock Warning */}
      {lowStock.length > 0 && (
        <div className="mt-6 bg-orange-50 border border-orange-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-orange-600" />
            <p className="font-semibold text-orange-800 text-sm">
              Low Stock Alert
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {lowStock.map((p) => (
              <span
                key={p.id}
                className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full"
              >
                {p.name} ({p.stockKg} kg left)
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
