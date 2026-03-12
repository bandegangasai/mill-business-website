export interface OrderItem {
  productId: string;
  productName: string;
  variantLabel: string;
  quantity: number;
  unitPriceINR: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: OrderItem[];
  totalINR: number;
  status: "Pending" | "Confirmed" | "Processing" | "Shipped" | "Delivered";
  createdAt: number;
}

const STORAGE_KEY = "mill_orders";

export const ORDER_STATUSES = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
] as const;

export function getOrders(): Order[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return [];
}

export function saveOrders(orders: Order[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

export function placeOrder(
  customerName: string,
  customerPhone: string,
  customerAddress: string,
  items: OrderItem[],
): Order {
  const order: Order = {
    id: `ORD-${Date.now()}`,
    customerName,
    customerPhone,
    customerAddress,
    items,
    totalINR: items.reduce((sum, i) => sum + i.unitPriceINR * i.quantity, 0),
    status: "Pending",
    createdAt: Date.now(),
  };
  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);
  return order;
}

export function updateOrderStatus(
  orderId: string,
  status: Order["status"],
): void {
  const orders = getOrders();
  const idx = orders.findIndex((o) => o.id === orderId);
  if (idx !== -1) {
    orders[idx].status = status;
    saveOrders(orders);
  }
}

export function getSalesSummary() {
  const orders = getOrders();
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalINR, 0);
  const statusCounts: Record<string, number> = {};
  const productSales: Record<string, number> = {};
  for (const order of orders) {
    statusCounts[order.status] = (statusCounts[order.status] || 0) + 1;
    for (const item of order.items) {
      productSales[item.productName] =
        (productSales[item.productName] || 0) + item.quantity;
    }
  }
  const topProducts = Object.entries(productSales)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  return {
    totalOrders: orders.length,
    totalRevenue,
    statusCounts,
    topProducts,
  };
}
