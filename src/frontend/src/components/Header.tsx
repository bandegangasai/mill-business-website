import { Link, useNavigate } from "@tanstack/react-router";
import { Globe, Menu, ShoppingCart, Wheat, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import type { Language } from "../data/translations";
import { Badge } from "./ui/badge";

const LANG_OPTIONS: { code: Language; short: string; native: string }[] = [
  { code: "en", short: "EN", native: "English" },
  { code: "hi", short: "हिं", native: "हिंदी" },
  { code: "mr", short: "मरा", native: "मराठी" },
  { code: "te", short: "తె", native: "తెలుగు" },
];

export function Header() {
  const { totalItems } = useCart();
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { to: "/", labelKey: "nav.home", ocid: "nav.home_link" },
    { to: "/products", labelKey: "nav.products", ocid: "nav.products_link" },
    { to: "/about", labelKey: "nav.about", ocid: "nav.about_link" },
    { to: "/contact", labelKey: "nav.contact", ocid: "nav.contact_link" },
  ];

  const currentLang = LANG_OPTIONS.find((l) => l.code === language)!;

  return (
    <header className="sticky top-0 z-50 bg-[oklch(0.22_0.06_40)] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <div className="w-9 h-9 rounded-full bg-[oklch(0.65_0.2_50)] flex items-center justify-center">
              <Wheat className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-lg leading-tight">
                Shree Laxmi Mill
              </p>
              <p className="text-[oklch(0.75_0.12_70)] text-[10px] leading-tight tracking-wider uppercase">
                Pure · Traditional · Fresh
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={link.ocid}
                className="text-sm font-medium text-[oklch(0.85_0.04_70)] hover:text-[oklch(0.75_0.18_60)] transition-colors"
                activeProps={{
                  className: "text-[oklch(0.75_0.18_60)] font-semibold",
                }}
              >
                {t(link.labelKey)}
              </Link>
            ))}
          </nav>

          {/* Cart + Language + Mobile */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <div className="relative">
              <button
                type="button"
                data-ocid="nav.language_select"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-white/10 transition-colors text-sm font-medium"
              >
                <Globe className="w-4 h-4 text-[oklch(0.75_0.12_70)]" />
                <span className="text-[oklch(0.88_0.06_70)]">
                  {currentLang.short}
                </span>
              </button>
              {langOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close language menu"
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setLangOpen(false)}
                    onKeyDown={(e) => e.key === "Escape" && setLangOpen(false)}
                  />
                  <div className="absolute right-0 top-full mt-1 z-50 bg-[oklch(0.18_0.05_38)] border border-white/10 rounded-xl shadow-xl overflow-hidden min-w-[140px]">
                    {LANG_OPTIONS.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => {
                          setLanguage(opt.code);
                          setLangOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center gap-2 ${
                          language === opt.code
                            ? "bg-[oklch(0.62_0.2_50)]/30 text-[oklch(0.82_0.12_65)] font-semibold"
                            : "text-[oklch(0.78_0.04_70)] hover:bg-white/10"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            language === opt.code
                              ? "bg-[oklch(0.75_0.18_60)]"
                              : "opacity-0"
                          }`}
                        />
                        {opt.native}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Cart */}
            <button
              type="button"
              data-ocid="nav.cart_link"
              onClick={() => navigate({ to: "/cart" })}
              className="relative p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-[10px] bg-[oklch(0.65_0.2_50)] border-0">
                  {totalItems}
                </Badge>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-white/10 mt-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={link.ocid}
                className="block py-2 px-1 text-sm text-[oklch(0.85_0.04_70)] hover:text-white transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {t(link.labelKey)}
              </Link>
            ))}
            {/* Mobile language options */}
            <div className="mt-3 pt-3 border-t border-white/10">
              <p className="text-xs text-[oklch(0.6_0.04_65)] uppercase tracking-wider px-1 mb-2">
                Language
              </p>
              <div className="flex flex-wrap gap-2 px-1">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      setLanguage(opt.code);
                      setMenuOpen(false);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      language === opt.code
                        ? "bg-[oklch(0.62_0.2_50)] text-white"
                        : "bg-white/10 text-[oklch(0.82_0.04_70)] hover:bg-white/20"
                    }`}
                  >
                    {opt.native}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
