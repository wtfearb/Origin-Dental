import {
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Star,
  UserRound,
} from "lucide-react";
import {
  BUSINESS_INFO,
  VERIFIED_REVIEW_THEMES,
  buildAppointmentWhatsAppUrl,
} from "@/lib/business";

export function CliniciansProofSection() {
  const [leadDoctor, associateDoctor] = BUSINESS_INFO.leadDoctors;
  const whatsappUrl = buildAppointmentWhatsAppUrl();

  const clinicianProfiles = [
    {
      name: leadDoctor,
      role: "Lead Clinician",
      summary:
        "Leads clinical care at Origin Dental, frequently praised by patients for calm guidance and gentle, pain-free procedures.",
    },
    {
      name: associateDoctor,
      role: "Experienced Clinician",
      summary:
        "Works alongside Dr. Venky and our courteous clinical staff to ensure comfortable, attentive dental visits.",
    },
  ] as const;

  return (
    <section
      id="doctors-reviews"
      aria-labelledby="doctors-reviews-heading"
      className="border-y border-[#E7E2D8] bg-[#F8F7F4] py-16 sm:py-20 lg:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Clinician Spotlight */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F3D3E]">
                Doctors &amp; Patient Trust
              </p>
              <h2
                id="doctors-reviews-heading"
                className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#111827] leading-tight"
              >
                Led by {leadDoctor} &amp; {associateDoctor}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#374151]">
                {BUSINESS_INFO.reviewProof}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {clinicianProfiles.map((doctor) => (
                <div
                  key={doctor.name}
                  className="rounded-2xl border border-[#E7E2D8] bg-white p-5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E7E2D8] bg-[#F2EFE9] text-[#0F3D3E]"
                      aria-hidden="true"
                    >
                      <UserRound className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#111827] leading-tight">
                        {doctor.name}
                      </h3>
                      <p className="text-xs font-medium text-[#0F3D3E]">
                        {doctor.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#374151]">
                    {doctor.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Verified 5.0★ Google Rating & Review Summary */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E7E2D8] bg-white p-6 sm:p-8 shadow-[0_16px_40px_-28px_rgba(15,61,62,0.2)]">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E2D8] pb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-4xl sm:text-5xl font-semibold text-[#111827] tabular-nums">
                      {BUSINESS_INFO.rating.toFixed(1)}
                    </span>
                    <div className="flex items-center gap-1 text-[#0F3D3E]">
                      {[0, 1, 2, 3, 4].map((index) => (
                        <Star
                          key={index}
                          className="h-5 w-5 fill-[#0F3D3E] text-[#0F3D3E]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#374151] tabular-nums">
                    Rated {BUSINESS_INFO.rating.toFixed(1)} ★ across{" "}
                    <strong className="font-semibold text-[#111827]">
                      {BUSINESS_INFO.reviewCount} verified Google reviews
                    </strong>
                  </p>
                </div>

                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E2D8] bg-[#F8F7F4] px-3.5 py-2 text-xs font-semibold text-[#0F3D3E] transition-colors hover:border-[#0F3D3E] hover:bg-[#F2EFE9]"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#374151]">
                  Consistently Highlighted by Patients
                </p>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {VERIFIED_REVIEW_THEMES.map((theme) => (
                    <li
                      key={theme}
                      className="flex items-center gap-2.5 rounded-xl border border-[#E7E2D8] bg-[#F8F7F4] px-3.5 py-2.5 text-sm font-medium text-[#111827]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#0F3D3E]"
                        aria-hidden="true"
                      />
                      <span>{theme}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-6 border-t border-[#E7E2D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#374151]">
                  Appointments recommended for minimal wait times.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F3D3E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#134E4A] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book Consultation</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
