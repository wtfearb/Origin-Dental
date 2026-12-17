import { Sparkles } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business";

export function TopPreviewBanner() {
  return (
    <div className="w-full bg-[#0F3D3E] text-[#F8F7F4] border-b border-[#134E4A]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-2 text-center text-xs sm:text-[13px] font-medium tracking-wide">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#E7E2D8]" aria-hidden="true" />
        <span>
          Preview Concept Built for {BUSINESS_INFO.name} — Live Jubilee Hills
          Booking Demo
        </span>
      </div>
    </div>
  );
}
