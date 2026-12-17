import {
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  BUSINESS_INFO,
  POSTAL_ADDRESS,
  buildAppointmentWhatsAppUrl,
} from "@/lib/business";
import { WhatsAppAppointmentSelector } from "@/components/WhatsAppAppointmentSelector";

export function HeroSection() {
  const whatsappUrl = buildAppointmentWhatsAppUrl();
  const [primaryDoctor, secondaryDoctor] = BUSINESS_INFO.leadDoctors;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle architectural SVG clinical/geometric backdrop */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <svg
          className="absolute -right-24 -top-24 h-[460px] w-[460px] text-[#E7E2D8]/55"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle
            cx="200"
            cy="200"
            r="160"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="112"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <path
            d="M40 200H360M200 40V360"
            stroke="currentColor"
            strokeWidth="0.75"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Core Clinical Value & Direct CTAs */}
          <div className="lg:col-span-7 pt-1 lg:pt-4">
            {/* Trust Badge Row */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E2D8] bg-[#F2EFE9] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#111827] tabular-nums">
                <Star
                  className="h-3.5 w-3.5 fill-[#0F3D3E] text-[#0F3D3E]"
                  aria-hidden="true"
                />
                <span>
                  {BUSINESS_INFO.rating.toFixed(1)} ★ ·{" "}
                  {BUSINESS_INFO.reviewCount} Verified Google Reviews
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E2D8] bg-[#F8F7F4] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#0F3D3E] tabular-nums">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Daily {BUSINESS_INFO.hoursShort}</span>
              </span>
            </div>

            <h1
              id="hero-heading"
              className="mt-6 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-[#111827] leading-[1.08]"
            >
              Calm, Pain-Free Dental Care on Road No. 36, Jubilee Hills
            </h1>

            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#374151]">
              Care led by{" "}
              <strong className="font-semibold text-[#111827]">
                {primaryDoctor}
              </strong>{" "}
              (with experienced clinicians including{" "}
              <strong className="font-semibold text-[#111827]">
                {secondaryDoctor}
              </strong>
              ), offering gentle root canal treatments and scaling, welcoming
              clinic ambience, ample Level 2 parking, and easy WhatsApp or phone
              appointment scheduling.
            </p>

            {/* Primary Call & WhatsApp CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0F3D3E] px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-[#134E4A] tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E] focus-visible:ring-offset-2"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#0F3D3E] bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F3D3E] transition-colors hover:bg-[#F2EFE9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E] focus-visible:ring-offset-2"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>Book via WhatsApp</span>
              </a>
            </div>

            {/* Grounded Architectural Quick Facts */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-3.5 border-t border-[#E7E2D8] pt-6">
              <div className="flex items-start gap-3 rounded-xl border border-[#E7E2D8] bg-[#F8F7F4] p-4">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0F3D3E]"
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <p className="font-semibold text-[#111827]">
                    {BUSINESS_INFO.shortLocation}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#374151]">
                    {POSTAL_ADDRESS.streetAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-[#E7E2D8] bg-[#F8F7F4] p-4">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0F3D3E]"
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <p className="font-semibold text-[#111827]">
                    Accessible &amp; Welcoming
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#374151]">
                    Ample free Level 2 parking, wheelchair access, and Google
                    Pay / NFC accepted
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Appointment Selector */}
          <div className="lg:col-span-5">
            <WhatsAppAppointmentSelector />
          </div>
        </div>
      </div>
    </section>
  );
}
