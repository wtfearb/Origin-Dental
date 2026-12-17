import {
  BUSINESS_INFO,
  OPENING_HOURS_SPEC,
  POSTAL_ADDRESS,
} from "@/lib/business";
import { CliniciansProofSection } from "@/components/CliniciansProofSection";
import { HeroSection } from "@/components/HeroSection";
import { LocationAmenitiesSection } from "@/components/LocationAmenitiesSection";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { ServicesGrid } from "@/components/ServicesGrid";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TopPreviewBanner } from "@/components/TopPreviewBanner";
import { TrustStrip } from "@/components/TrustStrip";

export default function HomePage() {
  const dentistJsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: BUSINESS_INFO.name,
    telephone: BUSINESS_INFO.phoneDisplay,
    hasMap: BUSINESS_INFO.mapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: POSTAL_ADDRESS.streetAddress,
      addressLocality: POSTAL_ADDRESS.addressLocality,
      addressRegion: POSTAL_ADDRESS.addressRegion,
      postalCode: POSTAL_ADDRESS.postalCode,
      addressCountry: POSTAL_ADDRESS.addressCountry,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...OPENING_HOURS_SPEC.daysOfWeek],
        opens: OPENING_HOURS_SPEC.opens,
        closes: OPENING_HOURS_SPEC.closes,
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS_INFO.rating.toFixed(1),
      reviewCount: BUSINESS_INFO.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    paymentAccepted: BUSINESS_INFO.paymentAcceptedSummary,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dentistJsonLd) }}
      />
      <TopPreviewBanner />
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustStrip />
        <ServicesGrid />
        <CliniciansProofSection />
        <LocationAmenitiesSection />
      </main>
      <SiteFooter />
      <MobileStickyBar />
    </>
  );
}
