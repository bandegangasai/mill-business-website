import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Award, Leaf, Shield, Truck } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { useLanguage } from "../context/LanguageContext";
import { INITIAL_PRODUCTS } from "../data/products";

export function HomePage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const taglineParts = t("hero.tagline").split(". ");

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[560px] md:h-[680px] overflow-hidden">
        <img
          src="/assets/generated/mill-hero.dim_1400x700.jpg"
          alt="Shree Laxmi Mill"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
                {taglineParts.map((part, i) => (
                  <span key={part}>
                    {i === taglineParts.length - 1 ? (
                      <span className="text-[oklch(0.82_0.2_70)]">{part}</span>
                    ) : (
                      <>
                        {part}.<br />
                      </>
                    )}
                  </span>
                ))}
              </h1>
              <p className="text-white/85 text-lg md:text-xl mb-8 leading-relaxed">
                {t("hero.subtitle")}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  data-ocid="hero.primary_button"
                  size="lg"
                  className="bg-[oklch(0.62_0.2_50)] hover:bg-[oklch(0.55_0.2_45)] text-white border-0"
                  onClick={() => navigate({ to: "/products" })}
                >
                  {t("hero.shopNow")} <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white/10"
                  onClick={() => navigate({ to: "/about" })}
                >
                  {t("hero.ourStory")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-[oklch(0.22_0.06_40)] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
            {[
              {
                icon: <Leaf className="w-5 h-5" />,
                key: "trust.ownIngredients",
              },
              { icon: <Award className="w-5 h-5" />, key: "trust.newMill" },
              {
                icon: <Shield className="w-5 h-5" />,
                key: "trust.noPreservatives",
              },
              {
                icon: <Truck className="w-5 h-5" />,
                key: "trust.fastDelivery",
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center gap-2 justify-center"
              >
                <span className="text-[oklch(0.75_0.18_60)]">{item.icon}</span>
                <span className="text-sm font-medium">{t(item.key)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-[oklch(0.97_0.02_80)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[oklch(0.6_0.15_50)] text-sm uppercase tracking-widest font-medium mb-1">
              {t("home.featuredSubtitle")}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[oklch(0.25_0.05_38)]">
              {t("home.featuredTitle")}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INITIAL_PRODUCTS.map((product, idx) => (
              <div
                key={product.id}
                data-ocid={`products.item.${idx + 1}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-[oklch(0.9_0.03_75)]"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 bg-[oklch(0.22_0.06_40)]/80 text-white border-0 text-xs">
                    {product.category}
                  </Badge>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[oklch(0.25_0.05_38)] text-lg mb-1">
                    {product.name}
                  </h3>
                  <p className="text-[oklch(0.5_0.05_55)] text-sm mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-[oklch(0.45_0.15_45)] font-semibold">
                      {t("home.startAt")}₹{product.packetVariants[0].priceINR}
                    </p>
                    <Link
                      to="/products/$productId"
                      params={{ productId: product.id }}
                      className="text-sm font-medium text-[oklch(0.5_0.18_48)] hover:text-[oklch(0.4_0.18_45)] flex items-center gap-1"
                    >
                      {t("home.view")} <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/products">
              <Button className="bg-[oklch(0.62_0.2_50)] hover:bg-[oklch(0.55_0.2_45)] text-white border-0">
                {t("home.viewAll")} <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[oklch(0.6_0.15_50)] text-sm uppercase tracking-widest font-medium mb-2">
                {t("home.whyUs")}
              </p>
              <h2 className="text-3xl font-bold text-[oklch(0.25_0.05_38)] mb-4">
                {t("home.farmToTable")}
              </h2>
              <p className="text-[oklch(0.45_0.05_50)] leading-relaxed mb-4">
                {t("home.farmDesc1")}
              </p>
              <p className="text-[oklch(0.45_0.05_50)] leading-relaxed mb-6">
                {t("home.farmDesc2")}
              </p>
              <Link to="/about">
                <Button
                  variant="outline"
                  className="border-[oklch(0.55_0.18_48)] text-[oklch(0.45_0.18_45)] hover:bg-[oklch(0.95_0.04_75)]"
                >
                  {t("home.readStory")} <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: "5 Products", sub: "Handcrafted daily" },
                { title: "3 Years", sub: "Fresh & growing" },
                { title: "Own Farms", sub: "Direct sourcing" },
                { title: "No Additives", sub: "Pure & natural" },
              ].map((stat) => (
                <div
                  key={stat.title}
                  className="bg-[oklch(0.97_0.03_75)] rounded-xl p-5 text-center"
                >
                  <p className="text-2xl font-bold text-[oklch(0.45_0.18_48)] mb-1">
                    {stat.title}
                  </p>
                  <p className="text-sm text-[oklch(0.5_0.05_55)]">
                    {stat.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 mill-gradient">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {t("home.readyToOrder")}
          </h2>
          <p className="text-white/85 mb-8 text-lg">{t("home.orderDesc")}</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/products">
              <Button
                size="lg"
                className="bg-white text-[oklch(0.45_0.18_45)] hover:bg-white/90"
              >
                {t("home.browseProducts")}
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                {t("home.contactUs")}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
