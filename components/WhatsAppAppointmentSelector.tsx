"use client";

import { useState } from "react";
import { CalendarCheck, Check, Clock, MessageCircle } from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICES,
  TIME_SLOTS,
  buildAppointmentWhatsAppUrl,
  type ServiceCategory,
  type TimeSlot,
} from "@/lib/business";

export function WhatsAppAppointmentSelector() {
  const [selectedService, setSelectedService] = useState<ServiceCategory>(
    SERVICES[0]
  );
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot>(TIME_SLOTS[0]);
  const [patientName, setPatientName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const whatsappUrl = buildAppointmentWhatsAppUrl(
    selectedService,
    selectedSlot,
    patientName,
    notes
  );

  return (
    <div className="rounded-2xl border border-[#E7E2D8] bg-[#F8F7F4] p-5 sm:p-7 shadow-[0_20px_50px_-28px_rgba(15,61,62,0.22)]">
      <div className="flex items-start justify-between gap-3 border-b border-[#E7E2D8] pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0F3D3E]">
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp Appointment Request
          </span>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#111827]">
            Schedule Your Visit
          </h2>
        </div>
        <span className="shrink-0 rounded-full border border-[#E7E2D8] bg-white px-2.5 py-1 text-[11px] font-medium text-[#374151] tabular-nums">
          {BUSINESS_INFO.hoursShort}
        </span>
      </div>

      <div className="mt-5 space-y-5">
        {/* Step 1: Treatment Category */}
        <fieldset>
          <legend className="text-xs font-semibold uppercase tracking-[0.08em] text-[#374151]">
            1. Select Treatment Category
          </legend>
          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SERVICES.map((service) => {
              const isSelected = selectedService === service;
              return (
                <button
                  key={service}
                  type="button"
                  onClick={() => setSelectedService(service)}
                  aria-pressed={isSelected}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs sm:text-[13px] font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E] ${
                    isSelected
                      ? "border-[#0F3D3E] bg-[#0F3D3E] text-white shadow-sm"
                      : "border-[#E7E2D8] bg-white text-[#111827] hover:border-[#134E4A] hover:bg-[#F2EFE9]/60"
                  }`}
                >
                  <span className="leading-snug">{service}</span>
                  {isSelected ? (
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Step 2: Preferred Time Slot */}
        <fieldset>
          <legend className="text-xs font-semibold uppercase tracking-[0.08em] text-[#374151]">
            2. Preferred Time Slot
          </legend>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((slot) => {
              const isSelected = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E] ${
                    isSelected
                      ? "border-[#0F3D3E] bg-[#0F3D3E] text-white shadow-sm"
                      : "border-[#E7E2D8] bg-white text-[#111827] hover:border-[#134E4A] hover:bg-[#F2EFE9]/60"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{slot}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Step 3: Optional Patient Name & Notes */}
        <div className="grid grid-cols-1 gap-3">
          <div>
            <label
              htmlFor="patient-name"
              className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#374151]"
            >
              3. Patient Name (Optional)
            </label>
            <input
              id="patient-name"
              type="text"
              value={patientName}
              onChange={(event) => setPatientName(event.target.value)}
              placeholder="Optional"
              autoComplete="name"
              className="mt-1.5 w-full rounded-xl border border-[#E7E2D8] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#0F3D3E] focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20"
            />
          </div>

          <div>
            <label
              htmlFor="patient-notes"
              className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#374151]"
            >
              Notes (Optional)
            </label>
            <textarea
              id="patient-notes"
              rows={2}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Preferred day or comfort preferences (optional)"
              className="mt-1.5 w-full resize-none rounded-xl border border-[#E7E2D8] bg-white px-3.5 py-2 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#0F3D3E] focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20"
            />
          </div>
        </div>

        {/* Step 4: WhatsApp Submit CTA */}
        <div className="pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#0F3D3E] px-5 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-[#134E4A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D3E] focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Request Appointment on WhatsApp</span>
          </a>
          <p className="mt-2.5 text-center text-xs text-[#374151] tabular-nums">
            Pre-fills your request for {BUSINESS_INFO.phoneDisplay} ·{" "}
            {BUSINESS_INFO.shortLocation}
          </p>
        </div>
      </div>
    </div>
  );
}
