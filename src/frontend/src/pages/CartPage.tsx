import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";

export function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCart();
  const navigate = useNavigate();
  const { t } = useLanguage();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[oklch(0.97_0.02_80)] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-[oklch(0.75_0.08_65)] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-[oklch(0.28_0.05_40)] mb-2">
            {t("cart.empty")}
          </h2>
          <p className="text-[oklch(0.55_0.05_55)] mb-6">
            {t("cart.emptyDesc")}
          </p>
          <Link to="/products">
            <Button className="bg-[oklch(0.62_0.2_50)] text-white border-0">
              {t("cart.browseProducts")}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[oklch(0.97_0.02_80)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <button
          type="button"
          onClick={() => navigate({ to: "/products" })}
          className="flex items-center gap-1.5 text-sm text-[oklch(0.5_0.08_50)] hover:text-[oklch(0.35_0.12_45)] mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> {t("cart.continueShopping")}
        </button>

        <h1 className="text-3xl font-bold text-[oklch(0.22_0.05_38)] mb-8">
          {t("cart.title")}
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Items */}
          <div className="md:col-span-2 space-y-4">
            {items.map((item, idx) => (
              <div
                key={`${item.productId}-${item.variantLabel}`}
                data-ocid={`cart.item.${idx + 1}`}
                className="bg-white rounded-xl p-4 flex gap-4 shadow-sm border border-[oklch(0.9_0.03_75)]"
              >
                <img
                  src={item.imageUrl}
                  alt={item.productName}
                  className="w-20 h-20 object-cover rounded-lg shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[oklch(0.25_0.05_38)] mb-0.5 truncate">
                    {item.productName}
                  </h3>
                  <p className="text-sm text-[oklch(0.55_0.05_55)] mb-2">
                    {item.variantLabel}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.variantLabel,
                            item.quantity - 1,
                          )
                        }
                        className="w-7 h-7 rounded-full border border-[oklch(0.88_0.04_75)] flex items-center justify-center hover:bg-[oklch(0.93_0.03_75)] transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-semibold w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.variantLabel,
                            item.quantity + 1,
                          )
                        }
                        className="w-7 h-7 rounded-full border border-[oklch(0.88_0.04_75)] flex items-center justify-center hover:bg-[oklch(0.93_0.03_75)] transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-[oklch(0.42_0.15_45)]">
                        ₹
                        {(item.unitPriceINR * item.quantity).toLocaleString(
                          "en-IN",
                        )}
                      </span>
                      <button
                        type="button"
                        data-ocid={`cart.remove_button.${idx + 1}`}
                        onClick={() =>
                          removeItem(item.productId, item.variantLabel)
                        }
                        className="text-red-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-[oklch(0.9_0.03_75)] h-fit">
            <h2 className="font-bold text-[oklch(0.25_0.05_38)] text-lg mb-4">
              {t("cart.orderSummary")}
            </h2>
            <div className="space-y-2 mb-4">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantLabel}`}
                  className="flex justify-between text-sm"
                >
                  <span className="text-[oklch(0.5_0.05_55)] truncate mr-2">
                    {item.productName} ×{item.quantity}
                  </span>
                  <span className="font-medium shrink-0">
                    ₹
                    {(item.unitPriceINR * item.quantity).toLocaleString(
                      "en-IN",
                    )}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-[oklch(0.9_0.03_75)] pt-4 mb-5">
              <div className="flex justify-between font-bold text-lg">
                <span>{t("cart.total")}</span>
                <span className="text-[oklch(0.42_0.15_45)]">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
            <Button
              data-ocid="cart.checkout_button"
              className="w-full bg-[oklch(0.62_0.2_50)] hover:bg-[oklch(0.55_0.2_45)] text-white border-0"
              onClick={() => navigate({ to: "/checkout" })}
            >
              {t("cart.checkout")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
