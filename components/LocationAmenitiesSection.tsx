import type { LucideIcon } from "lucide-react";
import {
  Accessibility,
  CalendarCheck,
  Car,
  Clock,
  ExternalLink,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  Smartphone,
} from "lucide-react";
import {
  AMENITIES_AND_PAYMENTS,
  BUSINESS_INFO,
  buildAppointmentWhatsAppUrl,
} from "@/lib/business";

const AMENITY_ICONS: readonly LucideIcon[] = [
  CalendarCheck,
  Car,
  Accessibility,
  HeartHandshake,
  Smartphone,
];

const AMENITY_LABELS: readonly string[] = [
  "Appointment Scheduling",
  "Parking",
  "Accessibility",
  "Inclusivity & Family Care",
  "Digital & Mobile Payments",
];

export function LocationAmenitiesSection() {
  const whatsappUrl = buildAppointmentWhatsAppUrl();

  return (
    <section
      id="visit-clinic"
      aria-labelledby="visit-clinic-heading"
      className="bg-white py-16 sm:py-20 lg:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F3D3E]">
            Visit {BUSINESS_INFO.name}
          </p>
          <h2
            id="visit-clinic-heading"
            className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#111827] leading-tight"
          >
            Jubilee Hills Clinic Location &amp; Patient Amenities
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Address, Hours & Direct Action Card */}
          <div className="lg:col-span-5 rounded-2xl border border-[#E7E2D8] bg-[#F8F7F4] p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E2D8] bg-white text-[#0F3D3E]"
                  aria-hidden="true"
                >
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0F3D3E]">
                    Clinic Address
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base font-medium leading-relaxed text-[#111827]">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#E7E2D8] pt-6">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E2D8] bg-white text-[#0F3D3E]"
                  aria-hidden="true"
                >
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0F3D3E]">
                    Opening Hours
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base font-medium leading-relaxed text-[#111827] tabular-nums">
                    {BUSINESS_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#E7E2D8] pt-6">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E2D8] bg-white text-[#0F3D3E]"
                  aria-hidden="true"
                >
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0F3D3E]">
                    Direct Phone &amp; WhatsApp
                  </h3>
                  <p className="mt-1.5 text-base font-semibold text-[#111827] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F3D3E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#134E4A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E] focus-visible:ring-offset-2"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E7E2D8] bg-white px-4 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#0F3D3E] hover:bg-[#F2EFE9] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#0F3D3E]" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0F3D3E] bg-white px-4 py-3 text-sm font-semibold text-[#0F3D3E] transition-colors hover:bg-[#F2EFE9]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Amenities, Accessibility & Payments */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AMENITIES_AND_PAYMENTS.map((amenity, index) => {
              const Icon = AMENITY_ICONS[index] ?? CalendarCheck;
              const label = AMENITY_LABELS[index] ?? "Clinic Amenity";
              const isLastFullWidth =
                index === AMENITIES_AND_PAYMENTS.length - 1;

              return (
                <div
                  key={amenity}
                  className={`flex items-start gap-4 rounded-2xl border border-[#E7E2D8] bg-white p-5 transition-colors hover:border-[#0F3D3E]/60 ${
                    isLastFullWidth ? "sm:col-span-2 bg-[#F2EFE9]/50" : ""
                  }`}
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E2D8] bg-[#F8F7F4] text-[#0F3D3E]"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0F3D3E]">
                      {label}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#111827]">
                      {amenity}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
