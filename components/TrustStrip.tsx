import { Car, Clock, Smartphone, Star } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business";

const TRUST_ITEMS = [
  {
    icon: Star,
    title: `${BUSINESS_INFO.rating.toFixed(1)} ★`,
    subtitle: `${BUSINESS_INFO.reviewCount} Google Reviews`,
    tabular: true,
  },
  {
    icon: Clock,
    title: BUSINESS_INFO.hoursShort,
    subtitle: BUSINESS_INFO.hoursDaysLabel,
    tabular: true,
  },
  {
    icon: Car,
    title: "Free Parking",
    subtitle: "Ample Level 2 Parking",
    tabular: false,
  },
  {
    icon: Smartphone,
    title: "GPay & NFC",
    subtitle: "Mobile Payments Accepted",
    tabular: false,
  },
] as const;

export function TrustStrip() {
  return (
    <section
      aria-label="Clinic highlights"
      className="border-y border-[#E7E2D8] bg-[#F8F7F4]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 rounded-xl border border-[#E7E2D8] bg-white px-4 py-3.5"
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F2EFE9] text-[#0F3D3E]"
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p
                    className={`text-sm sm:text-base font-semibold text-[#111827] leading-tight ${
                      item.tabular ? "tabular-nums" : ""
                    }`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`mt-0.5 text-xs text-[#374151] ${
                      item.tabular ? "tabular-nums" : ""
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
