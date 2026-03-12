import { useNavigate } from "@tanstack/react-router";
import { CheckCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { placeOrder } from "../data/orders";

export function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderId, setOrderId] = useState<string | null>(null);

  if (items.length === 0 && !orderId) {
    navigate({ to: "/cart" });
    return null;
  }

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = t("checkout.nameRequired");
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.replace(/\s/g, "")))
      errs.phone = t("checkout.phoneRequired");
    if (!form.address.trim() || form.address.trim().length < 10)
      errs.address = t("checkout.addressRequired");
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    const order = placeOrder(
      form.name,
      form.phone,
      form.address,
      items.map((i) => ({
        productId: i.productId,
        productName: i.productName,
        variantLabel: i.variantLabel,
        quantity: i.quantity,
        unitPriceINR: i.unitPriceINR,
        imageUrl: i.imageUrl,
      })),
    );
    clearCart();
    setOrderId(order.id);
  };

  if (orderId) {
    return (
      <div className="min-h-screen bg-[oklch(0.97_0.02_80)] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-sm border border-[oklch(0.9_0.03_75)]">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-9 h-9 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-[oklch(0.22_0.05_38)] mb-2">
            {t("checkout.orderPlaced")}
          </h2>
          <p className="text-[oklch(0.5_0.05_55)] mb-4">
            {t("checkout.thankYou")}
          </p>
          <div className="bg-[oklch(0.97_0.03_78)] rounded-lg p-3 mb-6">
            <p className="text-xs text-[oklch(0.6_0.05_55)] mb-1">
              {t("checkout.orderId")}
            </p>
            <p className="font-bold text-[oklch(0.35_0.12_45)] text-lg">
              {orderId}
            </p>
          </div>
          <Button
            className="w-full bg-[oklch(0.62_0.2_50)] text-white border-0"
            onClick={() => navigate({ to: "/products" })}
          >
            {t("checkout.continueShopping")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[oklch(0.97_0.02_80)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-3xl font-bold text-[oklch(0.22_0.05_38)] mb-8">
          {t("checkout.title")}
        </h1>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-[oklch(0.9_0.03_75)]">
            <h2 className="font-bold text-lg text-[oklch(0.25_0.05_38)] mb-5">
              {t("checkout.deliveryDetails")}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label
                  htmlFor="name"
                  className="text-sm font-medium text-[oklch(0.4_0.05_50)]"
                >
                  {t("checkout.fullName")}
                </Label>
                <Input
                  id="name"
                  data-ocid="checkout.name_input"
                  placeholder="Ramesh Kumar"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={`mt-1 ${errors.name ? "border-red-400" : ""}`}
                />
                {errors.name && (
                  <p
                    data-ocid="checkout.name_error"
                    className="text-red-500 text-xs mt-1"
                  >
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <Label
                  htmlFor="phone"
                  className="text-sm font-medium text-[oklch(0.4_0.05_50)]"
                >
                  {t("checkout.phone")}
                </Label>
                <Input
                  id="phone"
                  data-ocid="checkout.phone_input"
                  placeholder="9876543210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={`mt-1 ${errors.phone ? "border-red-400" : ""}`}
                />
                {errors.phone && (
                  <p
                    data-ocid="checkout.phone_error"
                    className="text-red-500 text-xs mt-1"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>
              <div>
                <Label
                  htmlFor="address"
                  className="text-sm font-medium text-[oklch(0.4_0.05_50)]"
                >
                  {t("checkout.address")}
                </Label>
                <textarea
                  id="address"
                  data-ocid="checkout.address_input"
                  placeholder="House No, Street, Area, City, State, PIN"
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  rows={3}
                  className={`mt-1 w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[oklch(0.62_0.2_50)] ${
                    errors.address
                      ? "border-red-400"
                      : "border-[oklch(0.88_0.04_75)]"
                  }`}
                />
                {errors.address && (
                  <p
                    data-ocid="checkout.address_error"
                    className="text-red-500 text-xs mt-1"
                  >
                    {errors.address}
                  </p>
                )}
              </div>
              <Button
                type="submit"
                data-ocid="checkout.submit_button"
                className="w-full bg-[oklch(0.62_0.2_50)] hover:bg-[oklch(0.55_0.2_45)] text-white border-0 mt-2"
              >
                {t("checkout.placeOrder")}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-[oklch(0.9_0.03_75)] h-fit">
            <h2 className="font-bold text-lg text-[oklch(0.25_0.05_38)] mb-5">
              {t("checkout.orderSummary")}
            </h2>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantLabel}`}
                  className="flex gap-3"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.productName}
                    className="w-12 h-12 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-[oklch(0.28_0.05_40)] truncate">
                      {item.productName}
                    </p>
                    <p className="text-xs text-[oklch(0.58_0.05_55)]">
                      {item.variantLabel} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-sm text-[oklch(0.42_0.15_45)] shrink-0">
                    ₹
                    {(item.unitPriceINR * item.quantity).toLocaleString(
                      "en-IN",
                    )}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-[oklch(0.9_0.03_75)] pt-3">
              <div className="flex justify-between font-bold text-lg">
                <span>{t("cart.total")}</span>
                <span className="text-[oklch(0.42_0.15_45)]">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>
              <p className="text-xs text-[oklch(0.6_0.05_55)] mt-1">
                {t("checkout.cod")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
