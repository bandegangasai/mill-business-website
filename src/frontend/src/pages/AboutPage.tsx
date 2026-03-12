import { Award, Leaf, Package, Shield, Users, Wheat } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div
        className="relative py-20 text-white"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.06 40), oklch(0.35 0.1 45))",
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[oklch(0.78_0.12_65)] text-sm uppercase tracking-widest mb-2">
            {t("about.ourStory")}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t("about.title")}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            {t("about.subtitle")}
          </p>
        </div>
      </div>

      {/* Story */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[oklch(0.25_0.05_38)] mb-4">
                {t("about.fromFamily")}
              </h2>
              <p className="text-[oklch(0.45_0.05_50)] leading-relaxed mb-4">
                Shree Laxmi Mill was founded by our family as a small chakki for
                grinding wheat for the local community. It has grown into a
                full-scale artisan mill — but our values remain unchanged.
              </p>
              <p className="text-[oklch(0.45_0.05_50)] leading-relaxed mb-4">
                Today, the family continues to run the mill with the same
                dedication. We believe the best food starts with the best
                ingredients, which is why we grow our own wheat, lentils, and
                turmeric on our own farms.
              </p>
              <p className="text-[oklch(0.45_0.05_50)] leading-relaxed">
                Every product you receive has been grown, harvested, and
                processed under our direct supervision — no middlemen, no
                shortcuts.
              </p>
            </div>
            <div className="bg-[oklch(0.97_0.03_78)] rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: <Award className="w-6 h-6" />,
                    title: "Family Legacy",
                    sub: "Years of milling tradition",
                  },
                  {
                    icon: <Users className="w-6 h-6" />,
                    title: "Family-Run",
                    sub: "Personally managed mill",
                  },
                  {
                    icon: <Leaf className="w-6 h-6" />,
                    title: "Own Farms",
                    sub: "Direct ingredient sourcing",
                  },
                  {
                    icon: <Package className="w-6 h-6" />,
                    title: "5 Products",
                    sub: "All freshly processed",
                  },
                ].map((stat) => (
                  <div key={stat.title} className="text-center p-3">
                    <div className="text-[oklch(0.6_0.18_50)] flex justify-center mb-2">
                      {stat.icon}
                    </div>
                    <p className="font-bold text-[oklch(0.28_0.05_40)]">
                      {stat.title}
                    </p>
                    <p className="text-xs text-[oklch(0.55_0.05_55)]">
                      {stat.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products & Process */}
      <section className="py-16 bg-[oklch(0.97_0.02_80)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[oklch(0.25_0.05_38)]">
              Our Machines & Process
            </h2>
            <p className="text-[oklch(0.5_0.05_55)] mt-2">
              Each product crafted with dedicated machinery and traditional care
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: "🫓",
                title: "Papad Making Machine",
                description:
                  "Our papad machine presses and dries urad dal dough to create crispy, uniform papads. Every batch is made fresh from our own urad dal crop.",
              },
              {
                icon: "🍜",
                title: "Sewai Machine",
                description:
                  "The sewai extruder creates perfectly thin vermicelli noodles from fresh whole wheat dough. No maida, just pure gehun atta sewai.",
              },
              {
                icon: "🌶️",
                title: "Masala Grinder",
                description:
                  "Whole spices are slow-ground in our masala machine at low temperatures to preserve volatile oils and maximum aroma.",
              },
              {
                icon: "🌾",
                title: "Flour Mill (Chakki)",
                description:
                  "Our stone chakki grinds premium Sharbati wheat slowly to preserve nutrients. The result is soft, nutritious atta for perfect rotis.",
              },
              {
                icon: "💛",
                title: "Turmeric Grinder",
                description:
                  "Fresh turmeric rhizomes are dried and ground in our dedicated turmeric machine to produce vibrant, high-curcumin haldi powder.",
              },
              {
                icon: "🌿",
                title: "Quality Control",
                description:
                  "Each batch is checked for color, aroma, and texture before packing. We use no artificial colors, preservatives, or fillers.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-5 shadow-sm border border-[oklch(0.9_0.03_75)]"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-[oklch(0.28_0.05_40)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[oklch(0.5_0.05_55)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-[oklch(0.22_0.06_40)] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-2">{t("about.promise")}</h2>
            <p className="text-white/70">{t("about.valuesSubtitle")}</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: <Leaf className="w-8 h-8" />,
                title: "Own Ingredients",
                description:
                  "We grow our own wheat, lentils, and turmeric. You know exactly where your food comes from.",
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "No Preservatives",
                description:
                  "Absolutely no artificial preservatives, colors, or chemicals in any of our products.",
              },
              {
                icon: <Wheat className="w-8 h-8" />,
                title: "Traditional Methods",
                description:
                  "We use traditional stone-grinding and slow-processing methods to preserve full nutrition and flavor.",
              },
            ].map((val) => (
              <div key={val.title} className="text-center">
                <div className="text-[oklch(0.72_0.18_60)] flex justify-center mb-3">
                  {val.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{val.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
