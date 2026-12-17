import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS_INFO } from "@/lib/business";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const pageTitle = `${BUSINESS_INFO.name} | ${BUSINESS_INFO.rating.toFixed(1)}★ Dental Clinic on ${BUSINESS_INFO.shortLocation}`;
const pageDescription = `${BUSINESS_INFO.name} on ${BUSINESS_INFO.shortLocation}. Rated ${BUSINESS_INFO.rating.toFixed(1)}★ across ${BUSINESS_INFO.reviewCount} Google reviews. Led by ${BUSINESS_INFO.leadDoctors.join(" & ")} for pain-free root canal treatment, gentle scaling, crowns, braces, pediatric, emergency & sedation dentistry. Open daily ${BUSINESS_INFO.hoursShort}.`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_INFO.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable}`}
    >
      <body className="font-sans bg-white text-[#374151] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
