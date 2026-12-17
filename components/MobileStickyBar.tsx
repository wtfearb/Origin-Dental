import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildAppointmentWhatsAppUrl } from "@/lib/business";

export function MobileStickyBar() {
  const whatsappUrl = buildAppointmentWhatsAppUrl();

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-[#E7E2D8] bg-white/95 backdrop-blur-md px-4 py-3 shadow-[0_-8px_24px_-12px_rgba(17,24,39,0.16)]"
    >
      <div className="grid grid-cols-2 gap-3">
        <a
          href={BUSINESS_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E7E2D8] bg-[#F8F7F4] px-3 py-3 text-sm font-semibold text-[#111827] transition-colors active:bg-[#F2EFE9]"
        >
          <Phone className="h-4 w-4 text-[#0F3D3E]" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F3D3E] px-3 py-3 text-sm font-semibold text-white transition-colors active:bg-[#134E4A]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
