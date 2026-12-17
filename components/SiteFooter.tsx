import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildAppointmentWhatsAppUrl } from "@/lib/business";

export function SiteFooter() {
  const whatsappUrl = buildAppointmentWhatsAppUrl();

  return (
    <footer className="bg-[#0F3D3E] text-[#F8F7F4] pb-24 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              {BUSINESS_INFO.name}
            </h2>
            <p className="text-sm leading-relaxed text-[#E7E2D8]">
              {BUSINESS_INFO.cityCountry} · Rated{" "}
              <span className="tabular-nums font-semibold text-white">
                {BUSINESS_INFO.rating.toFixed(1)} ★ ({BUSINESS_INFO.reviewCount}{" "}
                Google Reviews)
              </span>
            </p>
            <p className="text-sm leading-relaxed text-[#E7E2D8]">
              Led by {BUSINESS_INFO.leadDoctors.join(" & ")}
            </p>
          </div>

          {/* Address & Hours */}
          <div className="md:col-span-4 space-y-3 text-sm text-[#E7E2D8]">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-white"
                aria-hidden="true"
              />
              <span>{BUSINESS_INFO.address}</span>
            </div>
            <div className="flex items-start gap-2.5 tabular-nums">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-white"
                aria-hidden="true"
              />
              <span>{BUSINESS_INFO.hours}</span>
            </div>
          </div>

          {/* Contact & Directions */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#0F3D3E] transition-colors hover:bg-[#F2EFE9] tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-[#134E4A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </a>
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium text-[#E7E2D8] hover:text-white transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#E7E2D8]">
          <p>
            {BUSINESS_INFO.name} · {BUSINESS_INFO.shortLocation}
          </p>
          <p>{BUSINESS_INFO.paymentAcceptedSummary} Accepted</p>
        </div>
      </div>
    </footer>
  );
}
