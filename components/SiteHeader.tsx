import { Clock, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildAppointmentWhatsAppUrl } from "@/lib/business";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Doctors & Reviews", href: "#doctors-reviews" },
  { label: "Visit Clinic", href: "#visit-clinic" },
] as const;

export function SiteHeader() {
  const whatsappUrl = buildAppointmentWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E7E2D8] bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4 py-3">
          {/* Brand + Location + Hours Pill */}
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="#"
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E] rounded-lg"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E2D8] bg-[#F8F7F4] text-[#0F3D3E] transition-colors group-hover:border-[#0F3D3E]"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  className="h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M16 4C11.5 4 8.5 7.2 8.5 11.4C8.5 14.3 9.7 16.5 10.7 19.2C11.5 21.4 11.8 25.5 13.5 26.8C14.7 27.7 15.3 24.4 16 21.2C16.7 24.4 17.3 27.7 18.5 26.8C20.2 25.5 20.5 21.4 21.3 19.2C22.3 16.5 23.5 14.3 23.5 11.4C23.5 7.2 20.5 4 16 4Z"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12.5 10.5C13.6 9.5 15.1 9.2 16.5 9.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#111827] leading-none">
                  {BUSINESS_INFO.name}
                </span>
                <span className="mt-1 block text-xs font-medium text-[#374151] truncate">
                  {BUSINESS_INFO.headerLocation}
                </span>
              </span>
            </a>

            <span className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-[#E7E2D8] bg-[#F2EFE9] px-3 py-1 text-xs font-medium text-[#0F3D3E] tabular-nums whitespace-nowrap">
              <Clock className="h-3.5 w-3.5 text-[#134E4A]" aria-hidden="true" />
              {BUSINESS_INFO.hoursPill}
            </span>
          </div>

          {/* Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#374151] transition-colors hover:text-[#0F3D3E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E] rounded px-1 py-0.5"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E7E2D8] bg-[#F8F7F4] px-3.5 py-2 text-sm font-semibold text-[#111827] transition-colors hover:border-[#0F3D3E] hover:bg-[#F2EFE9] tabular-nums whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E]"
            >
              <Phone className="h-4 w-4 text-[#0F3D3E]" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F3D3E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#134E4A] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E] focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </a>
          </div>

          {/* Mobile Compact Hours Pill */}
          <div className="flex md:hidden items-center shrink-0">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#E7E2D8] bg-[#F2EFE9] px-2.5 py-1 text-[11px] font-medium text-[#0F3D3E] tabular-nums">
              <Clock className="h-3 w-3 text-[#134E4A]" aria-hidden="true" />
              {BUSINESS_INFO.hoursPill}
            </span>
          </div>
        </div>

        {/* Mobile Secondary Anchor Strip */}
        <nav
          aria-label="Mobile section navigation"
          className="flex lg:hidden items-center justify-between gap-4 border-t border-[#E7E2D8]/80 py-2 text-xs font-medium text-[#374151]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-0.5 hover:text-[#0F3D3E] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
