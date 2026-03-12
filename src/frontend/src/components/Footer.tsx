import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Wheat } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[oklch(0.18_0.05_38)] text-[oklch(0.82_0.04_70)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-[oklch(0.65_0.2_50)] flex items-center justify-center">
                <Wheat className="w-4 h-4 text-white" />
              </div>
              <p className="font-bold text-white text-lg">Shree Laxmi Mill</p>
            </div>
            <p className="text-sm leading-relaxed text-[oklch(0.7_0.05_65)]">
              {t("footer.tagline")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">
              {t("footer.quickLinks")}
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: "/", labelKey: "nav.home" },
                { to: "/products", labelKey: "nav.products" },
                { to: "/about", labelKey: "nav.about" },
                { to: "/contact", labelKey: "nav.contact" },
                { to: "/cart", labelKey: "nav.cart" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[oklch(0.75_0.18_60)] transition-colors"
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">
              {t("footer.contactUs")}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-[oklch(0.65_0.2_50)] shrink-0" />
                <span>
                  Bhainsa, Battigally,
                  <br />
                  504103
                </span>
              </li>
              <li className="flex gap-2 items-center">
                <Phone className="w-4 h-4 text-[oklch(0.65_0.2_50)] shrink-0" />
                <span>+91 93470 36152</span>
              </li>
              <li className="flex gap-2 items-center">
                <Mail className="w-4 h-4 text-[oklch(0.65_0.2_50)] shrink-0" />
                <span>orders@shreelaxmimill.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-[oklch(0.55_0.04_60)]">
          &copy; {new Date().getFullYear()} Shree Laxmi Mill. All rights
          reserved. | Made with tradition &amp; love. |{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[oklch(0.7_0.08_65)] transition-colors"
          >
            Built with caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
