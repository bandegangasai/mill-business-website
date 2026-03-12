import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle,
  Package,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { useCart } from "../context/CartContext";
import { getProductById } from "../data/products";

export function ProductDetailPage() {
  const { productId } = useParams({ strict: false }) as { productId: string };
  const navigate = useNavigate();
  const { addItem } = useCart();
  const product = getProductById(productId);

  const [orderType, setOrderType] = useState<"packet" | "bulk">("packet");
  const [selectedPacketIdx, setSelectedPacketIdx] = useState(0);
  const [selectedBulkIdx, setSelectedBulkIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[oklch(0.97_0.02_80)]">
        <div className="text-center">
          <p className="text-2xl font-bold text-[oklch(0.3_0.05_40)] mb-2">
            Product not found
          </p>
          <Link to="/products">
            <Button className="mt-4 bg-[oklch(0.62_0.2_50)] text-white">
              Back to Products
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const currentVariant =
    orderType === "packet" ? product.packetVariants[selectedPacketIdx] : null;
  const currentBulk =
    orderType === "bulk" ? product.bulkVariants[selectedBulkIdx] : null;

  const unitPrice =
    orderType === "packet"
      ? currentVariant!.priceINR
      : currentBulk!.pricePerKgINR;

  const variantLabel =
    orderType === "packet"
      ? currentVariant!.label
      : `Bulk ${currentBulk!.minKg}kg+ @ ₹${currentBulk!.pricePerKgINR}/kg`;

  const totalPrice =
    orderType === "packet"
      ? unitPrice * quantity
      : currentBulk!.pricePerKgINR * currentBulk!.minKg * quantity;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      variantLabel,
      quantity,
      unitPriceINR:
        orderType === "packet"
          ? unitPrice
          : currentBulk!.pricePerKgINR * currentBulk!.minKg,
      imageUrl: product.imageUrl,
    });
    toast.success(`${product.name} added to cart!`, {
      description: variantLabel,
    });
  };

  return (
    <div className="min-h-screen bg-[oklch(0.97_0.02_80)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          type="button"
          onClick={() => navigate({ to: "/products" })}
          className="flex items-center gap-1.5 text-sm text-[oklch(0.5_0.08_50)] hover:text-[oklch(0.35_0.12_45)] mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </button>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-md bg-white aspect-[4/3]">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div>
            <Badge className="bg-[oklch(0.22_0.06_40)] text-white border-0 mb-3">
              {product.category}
            </Badge>
            <h1 className="text-3xl font-bold text-[oklch(0.22_0.05_38)] mb-3">
              {product.name}
            </h1>
            <p className="text-[oklch(0.45_0.05_55)] leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Order Type Toggle */}
            <div className="flex gap-2 mb-6">
              <button
                type="button"
                onClick={() => {
                  setOrderType("packet");
                  setQuantity(1);
                }}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                  orderType === "packet"
                    ? "bg-[oklch(0.62_0.2_50)] text-white border-[oklch(0.62_0.2_50)]"
                    : "bg-white text-[oklch(0.4_0.05_50)] border-[oklch(0.88_0.04_75)] hover:bg-[oklch(0.95_0.03_75)]"
                }`}
              >
                <Package className="w-4 h-4 inline mr-1.5 mb-0.5" />
                Retail Packets
              </button>
              <button
                type="button"
                onClick={() => {
                  setOrderType("bulk");
                  setQuantity(1);
                }}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                  orderType === "bulk"
                    ? "bg-[oklch(0.62_0.2_50)] text-white border-[oklch(0.62_0.2_50)]"
                    : "bg-white text-[oklch(0.4_0.05_50)] border-[oklch(0.88_0.04_75)] hover:bg-[oklch(0.95_0.03_75)]"
                }`}
              >
                <Truck className="w-4 h-4 inline mr-1.5 mb-0.5" />
                Bulk Order
              </button>
            </div>

            {/* Variant Selection */}
            {orderType === "packet" ? (
              <div className="mb-5">
                <p className="text-sm font-medium text-[oklch(0.35_0.05_45)] mb-2">
                  Choose Pack Size
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.packetVariants.map((v, i) => (
                    <button
                      type="button"
                      key={v.label}
                      onClick={() => setSelectedPacketIdx(i)}
                      className={`px-4 py-2 rounded-lg border text-sm transition-colors ${
                        selectedPacketIdx === i
                          ? "border-[oklch(0.62_0.2_50)] bg-[oklch(0.95_0.05_75)] text-[oklch(0.4_0.15_45)] font-semibold"
                          : "border-[oklch(0.88_0.04_75)] bg-white text-[oklch(0.45_0.05_50)] hover:bg-[oklch(0.95_0.03_75)]"
                      }`}
                    >
                      {v.label} — ₹{v.priceINR}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mb-5">
                <p className="text-sm font-medium text-[oklch(0.35_0.05_45)] mb-2">
                  Choose Bulk Quantity
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.bulkVariants.map((v, i) => (
                    <button
                      type="button"
                      key={v.minKg}
                      onClick={() => setSelectedBulkIdx(i)}
                      className={`px-4 py-2 rounded-lg border text-sm transition-colors ${
                        selectedBulkIdx === i
                          ? "border-[oklch(0.62_0.2_50)] bg-[oklch(0.95_0.05_75)] text-[oklch(0.4_0.15_45)] font-semibold"
                          : "border-[oklch(0.88_0.04_75)] bg-white text-[oklch(0.45_0.05_50)] hover:bg-[oklch(0.95_0.03_75)]"
                      }`}
                    >
                      {v.minKg}kg+ — ₹{v.pricePerKgINR}/kg
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm font-medium text-[oklch(0.35_0.05_45)] mb-2">
                {orderType === "packet" ? "Quantity" : "Number of Units"}
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-9 rounded-full border border-[oklch(0.88_0.04_75)] bg-white hover:bg-[oklch(0.93_0.04_75)] text-lg font-bold flex items-center justify-center transition-colors"
                >
                  -
                </button>
                <span className="text-xl font-bold text-[oklch(0.25_0.05_38)] w-8 text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-9 h-9 rounded-full border border-[oklch(0.88_0.04_75)] bg-white hover:bg-[oklch(0.93_0.04_75)] text-lg font-bold flex items-center justify-center transition-colors"
                >
                  +
                </button>
                <span className="text-sm text-[oklch(0.6_0.05_55)] ml-1">
                  {orderType === "packet"
                    ? `= ₹${(unitPrice * quantity).toLocaleString("en-IN")}`
                    : `= ₹${(currentBulk!.pricePerKgINR * currentBulk!.minKg * quantity).toLocaleString("en-IN")} (~${currentBulk!.minKg * quantity}kg)`}
                </span>
              </div>
            </div>

            {/* Price Display */}
            <div className="bg-[oklch(0.97_0.03_78)] rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-[oklch(0.45_0.05_50)] font-medium">
                  Total Price
                </span>
                <span className="text-2xl font-bold text-[oklch(0.42_0.15_45)]">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>
              <p className="text-xs text-[oklch(0.6_0.05_55)] mt-1">
                {variantLabel} × {quantity}
              </p>
            </div>

            <Button
              size="lg"
              className="w-full bg-[oklch(0.62_0.2_50)] hover:bg-[oklch(0.55_0.2_45)] text-white border-0 text-base"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Add to Cart
            </Button>

            <div className="mt-4 flex gap-4 text-sm text-[oklch(0.5_0.05_55)]">
              <span className="flex items-center gap-1">
                <CheckCircle className="w-4 h-4 text-green-600" /> Fresh daily
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle className="w-4 h-4 text-green-600" /> No
                preservatives
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle className="w-4 h-4 text-green-600" /> Fast delivery
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
