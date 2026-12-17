export const BUSINESS_INFO = {
  name: "Origin Dental",
  cityCountry: "Jubilee Hills, Hyderabad, Telangana, India",
  address:
    "Aditya Jay Rag, Road No. 36, opposite Neeru's Emporio, above Naturals Ice Cream, CBI Colony, Jubilee Hills, Hyderabad, Telangana 500033",
  shortLocation: "Road No. 36, Jubilee Hills, Hyderabad",
  headerLocation: "Road No. 36 · Jubilee Hills",
  hours:
    "Mon–Sun: 10:00 AM – 10:00 PM (Open All 7 Days, including Evenings & Sundays)",
  hoursShort: "10:00 AM – 10:00 PM",
  hoursPill: "Open 10 AM – 10 PM",
  hoursDaysLabel: "Open All 7 Days",
  phoneDisplay: "+91 85678 96789",
  phoneHref: "tel:+918567896789",
  whatsappBase: "https://wa.me/918567896789",
  rating: 5.0,
  reviewCount: 453,
  leadDoctors: ["Dr. Venky", "Dr. Rahaman"] as const,
  reviewProof:
    "Led by Dr. Venky (with experienced clinicians including Dr. Rahaman); Google reviewers consistently praise pain-free root canal treatments, gentle scaling, dental caps/crowns, braces care, welcoming clinic ambience, courteous staff, ample Level 2 parking, and fair, transparent pricing.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Origin+Dental+Aditya+Jay+Rag+Road+No+36+Jubilee+Hills+Hyderabad+500033",
  paymentAcceptedSummary: "Google Pay, NFC Mobile Payments",
} as const;

export const POSTAL_ADDRESS = {
  streetAddress:
    "Aditya Jay Rag, Road No. 36, opposite Neeru's Emporio, above Naturals Ice Cream, CBI Colony",
  addressLocality: "Jubilee Hills, Hyderabad",
  addressRegion: "Telangana",
  postalCode: "500033",
  addressCountry: "IN",
} as const;

export const OPENING_HOURS_SPEC = {
  daysOfWeek: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ] as const,
  opens: "10:00",
  closes: "22:00",
} as const;

export const SERVICES = [
  "Cosmetic Dentistry & Smile Care",
  "Pain-Free Root Canal Treatment & Scaling",
  "Dental Crowns, Caps & Braces",
  "Emergency Dental Services",
  "Pediatric Dental Care",
  "Sedation Dentistry",
] as const;

export type ServiceCategory = (typeof SERVICES)[number];

export const SERVICE_DESCRIPTIONS: Record<ServiceCategory, string> = {
  "Cosmetic Dentistry & Smile Care":
    "Thoughtful aesthetic dental care designed to restore harmony, brightness, and natural confidence to your smile.",
  "Pain-Free Root Canal Treatment & Scaling":
    "Gentle root canal therapy and thorough dental scaling delivered with calm chairside precision and patient comfort.",
  "Dental Crowns, Caps & Braces":
    "Precision-fitted dental crowns, protective caps, and braces care tailored for lasting bite alignment and durability.",
  "Emergency Dental Services":
    "Prompt clinical evaluation and relief for acute dental pain or urgent tooth concerns, available 7 days a week.",
  "Pediatric Dental Care":
    "Gentle, reassuring dental checkups and preventive care tailored for children in a family-friendly clinic environment.",
  "Sedation Dentistry":
    "Calm, comfort-focused sedation options to help anxious patients feel at ease throughout dental procedures.",
};

export const TIME_SLOTS = ["Morning", "Afternoon", "Evening"] as const;

export type TimeSlot = (typeof TIME_SLOTS)[number];

export const AMENITIES_AND_PAYMENTS = [
  "Appointment required / Appointments recommended (easy WhatsApp & phone scheduling)",
  "Free parking lot (ample parking available)",
  "Wheelchair-accessible entrance, parking lot, restroom & seating",
  "Family-friendly with nursing room & restroom; LGBTQ+ friendly",
  "Google Pay & NFC mobile payments accepted",
] as const;

export const VERIFIED_REVIEW_THEMES = [
  "Pain-free root canal treatments",
  "Gentle scaling",
  "Dental caps & crowns",
  "Braces care",
  "Welcoming clinic ambience",
  "Courteous staff",
  "Ample Level 2 parking",
  "Fair, transparent pricing",
] as const;

const DEFAULT_WHATSAPP_GREETING =
  "Hello Origin Dental, I would like to request a dental appointment at your Jubilee Hills clinic.";

export function buildAppointmentWhatsAppUrl(
  service?: string,
  timeSlot?: string,
  patientName?: string,
  notes?: string
): string {
  const cleanService = service?.trim();
  const cleanTimeSlot = timeSlot?.trim();
  const cleanName = patientName?.trim();
  const cleanNotes = notes?.trim();

  const details: string[] = [];

  if (cleanService) {
    details.push(`Treatment Category: ${cleanService}`);
  }
  if (cleanTimeSlot) {
    details.push(`Preferred Time Slot: ${cleanTimeSlot}`);
  }
  if (cleanName) {
    details.push(`Patient Name: ${cleanName}`);
  }
  if (cleanNotes) {
    details.push(`Notes: ${cleanNotes}`);
  }

  const message =
    details.length > 0
      ? `${DEFAULT_WHATSAPP_GREETING}\n\n${details.join("\n")}`
      : DEFAULT_WHATSAPP_GREETING;

  return `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}
