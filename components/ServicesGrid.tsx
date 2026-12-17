import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Baby,
  Feather,
  HeartPulse,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  SERVICES,
  SERVICE_DESCRIPTIONS,
  buildAppointmentWhatsAppUrl,
  type ServiceCategory,
} from "@/lib/business";

const SERVICE_ICONS: Record<ServiceCategory, LucideIcon> = {
  "Cosmetic Dentistry & Smile Care": Sparkles,
  "Pain-Free Root Canal Treatment & Scaling": ShieldCheck,
  "Dental Crowns, Caps & Braces": Layers,
  "Emergency Dental Services": HeartPulse,
  "Pediatric Dental Care": Baby,
  "Sedation Dentistry": Feather,
};

export function ServicesGrid() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-16 sm:py-20 lg:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F3D3E]">
            Clinical Services
          </p>
          <h2
            id="services-heading"
            className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#111827] leading-tight"
          >
            Focused Dental Care Built Around Patient Comfort
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#374151]">
            Choose a treatment category below to send a pre-filled appointment
            request directly on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service];
            const description = SERVICE_DESCRIPTIONS[service];
            const serviceWhatsappUrl = buildAppointmentWhatsAppUrl(service);

            return (
              <article
                key={service}
                className="group flex flex-col justify-between rounded-2xl border border-[#E7E2D8] bg-[#F8F7F4] p-6 transition-all hover:border-[#0F3D3E] hover:bg-white hover:shadow-[0_16px_36px_-24px_rgba(15,61,62,0.28)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7E2D8] bg-white text-[#0F3D3E] transition-colors group-hover:border-[#0F3D3E] group-hover:bg-[#0F3D3E] group-hover:text-white"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#111827] leading-snug">
                    {service}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#374151]">
                    {description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E7E2D8]">
                  <a
                    href={serviceWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F3D3E] transition-colors hover:text-[#134E4A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E] rounded"
                  >
                    <span>Book on WhatsApp</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
