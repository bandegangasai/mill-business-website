import { Link } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { useLanguage } from "../context/LanguageContext";
import { getProducts } from "../data/products";

const CATEGORY_KEYS = ["All", "Papad", "Sewai", "Masala", "Flour", "Turmeric"];

export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const { t } = useLanguage();
  const products = getProducts().filter((p) => p.isActive);

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[oklch(0.97_0.02_80)]">
      {/* Page Header */}
      <div className="bg-[oklch(0.22_0.06_40)] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            {t("products.title")}
          </h1>
          <p className="text-[oklch(0.78_0.06_65)] text-lg">
            {t("products.subtitle")}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[oklch(0.6_0.05_55)]" />
            <Input
              data-ocid="products.search_input"
              placeholder={t("products.search")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-white border-[oklch(0.88_0.04_75)]"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {CATEGORY_KEYS.map((cat) => (
              <button
                type="button"
                key={cat}
                data-ocid={`products.${cat.toLowerCase()}.tab`}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-[oklch(0.55_0.18_48)] text-white"
                    : "bg-white text-[oklch(0.4_0.05_50)] hover:bg-[oklch(0.92_0.04_75)] border border-[oklch(0.88_0.04_75)]"
                }`}
              >
                {cat === "All" ? t("products.all") : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div
            data-ocid="products.empty_state"
            className="text-center py-20 text-[oklch(0.55_0.05_55)]"
          >
            <p className="text-xl font-medium mb-2">{t("products.noFound")}</p>
            <p className="text-sm">{t("products.tryDifferent")}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product, idx) => (
              <div
                key={product.id}
                data-ocid={`products.item.${idx + 1}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-[oklch(0.9_0.03_75)]"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 bg-[oklch(0.22_0.06_40)]/80 text-white border-0 text-xs">
                    {product.category}
                  </Badge>
                  {product.stockKg < 20 && (
                    <Badge className="absolute top-3 right-3 bg-red-600 text-white border-0 text-xs">
                      {t("products.lowStock")}
                    </Badge>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[oklch(0.25_0.05_38)] text-lg mb-1">
                    {product.name}
                  </h3>
                  <p className="text-[oklch(0.5_0.05_55)] text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[oklch(0.6_0.05_55)] mb-0.5">
                        {t("products.startAt")}
                      </p>
                      <p className="text-[oklch(0.45_0.15_45)] font-bold text-lg">
                        ₹{product.packetVariants[0].priceINR}
                      </p>
                    </div>
                    <Link
                      to="/products/$productId"
                      params={{ productId: product.id }}
                      className="bg-[oklch(0.62_0.2_50)] hover:bg-[oklch(0.55_0.2_45)] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors"
                    >
                      {t("products.viewDetails")}{" "}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
