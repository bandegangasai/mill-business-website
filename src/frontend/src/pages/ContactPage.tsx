import { CheckCircle, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useLanguage } from "../context/LanguageContext";

export function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen">
      <div
        className="py-16 text-white"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.06 40), oklch(0.35 0.1 45))",
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl font-bold mb-3">{t("contact.title")}</h1>
          <p className="text-white/80 text-lg">{t("contact.subtitle")}</p>
        </div>
      </div>

      <div className="bg-[oklch(0.97_0.02_80)] py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Info */}
            <div>
              <h2 className="text-2xl font-bold text-[oklch(0.25_0.05_38)] mb-6">
                {t("contact.visitOrCall")}
              </h2>
              <div className="space-y-5">
                {[
                  {
                    icon: <MapPin className="w-5 h-5" />,
                    titleKey: "contact.address",
                    lines: ["Bhainsa, Battigally", "504103"],
                  },
                  {
                    icon: <Phone className="w-5 h-5" />,
                    titleKey: "contact.phone",
                    lines: ["+91 93470 36152"],
                  },
                  {
                    icon: <Mail className="w-5 h-5" />,
                    titleKey: "contact.email",
                    lines: [
                      "orders@shreelaxmimill.in",
                      "info@shreelaxmimill.in",
                    ],
                  },
                  {
                    icon: <Clock className="w-5 h-5" />,
                    titleKey: "contact.millHours",
                    lines: [
                      "Mon–Sat: 7:00 AM – 7:00 PM",
                      "Sunday: 8:00 AM – 2:00 PM",
                    ],
                  },
                ].map((item) => (
                  <div key={item.titleKey} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-[oklch(0.62_0.2_50)] flex items-center justify-center text-white shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-[oklch(0.28_0.05_40)] mb-0.5">
                        {t(item.titleKey)}
                      </p>
                      {item.lines.map((l) => (
                        <p
                          key={l}
                          className="text-sm text-[oklch(0.5_0.05_55)]"
                        >
                          {l}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[oklch(0.9_0.03_75)]">
              {sent ? (
                <div className="text-center py-8">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-[oklch(0.25_0.05_38)] mb-2">
                    {t("contact.sent")}
                  </h3>
                  <p className="text-[oklch(0.5_0.05_55)] text-sm">
                    {t("contact.sentDesc")}
                  </p>
                  <Button
                    className="mt-4 bg-[oklch(0.62_0.2_50)] text-white border-0"
                    onClick={() => {
                      setForm({ name: "", phone: "", message: "" });
                      setSent(false);
                    }}
                  >
                    {t("contact.sendAnother")}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="text-xl font-bold text-[oklch(0.25_0.05_38)] mb-4">
                    {t("contact.sendMessage")}
                  </h2>
                  <div>
                    <Label
                      htmlFor="cname"
                      className="text-sm font-medium text-[oklch(0.4_0.05_50)]"
                    >
                      {t("contact.yourName")}
                    </Label>
                    <Input
                      id="cname"
                      data-ocid="contact.name_input"
                      placeholder="Ramesh Kumar"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="cphone"
                      className="text-sm font-medium text-[oklch(0.4_0.05_50)]"
                    >
                      {t("contact.phone")}
                    </Label>
                    <Input
                      id="cphone"
                      data-ocid="contact.phone_input"
                      placeholder="9876543210"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="cmsg"
                      className="text-sm font-medium text-[oklch(0.4_0.05_50)]"
                    >
                      {t("contact.message")}
                    </Label>
                    <textarea
                      id="cmsg"
                      data-ocid="contact.message_textarea"
                      rows={4}
                      placeholder="Your enquiry or message..."
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      required
                      className="mt-1 w-full rounded-md border border-[oklch(0.88_0.04_75)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[oklch(0.62_0.2_50)]"
                    />
                  </div>
                  <Button
                    type="submit"
                    data-ocid="contact.submit_button"
                    className="w-full bg-[oklch(0.62_0.2_50)] hover:bg-[oklch(0.55_0.2_45)] text-white border-0"
                  >
                    {t("contact.send")}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
