import type { Metadata, Viewport } from "next";
import { Geist, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import { LanguageProvider } from "@/components/shared/LanguageProvider";
import MotionProvider from "@/components/shared/MotionProvider";
import { clinicInfo } from "@/data/clinic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const notoSansTamil = Noto_Sans_Tamil({
  variable: "--font-noto-sans-tamil",
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ogImageUrl = "/images/banners/nisha-acupuncture-atama-graduation-banner.jpeg";

export const metadata: Metadata = {
  metadataBase: new URL(clinicInfo.domain),
  title: {
    default: `${clinicInfo.name} | Madurai`,
    template: "%s | Nisha Acupuncture Clinic",
  },
  description:
    "Nisha Acupuncture Clinic & NTC Therapy Centre, Iyyer Bungalow, Madurai. Explore acupuncture, cupping therapy, holistic wellness services and professional training programs with Dr. M. Jainfnisha.",
  keywords: [
    "Nisha Acupuncture Clinic",
    "NTC Therapy Centre Madurai",
    "Acupuncture Clinic in Madurai",
    "Acupuncture Therapy in Madurai",
    "Cupping Therapy in Madurai",
    "Holistic Therapy in Madurai",
    "Acupuncture Training in Madurai",
    "Dr. M. Jainfnisha",
    "Iyyer Bungalow Madurai",
  ],
  authors: [{ name: clinicInfo.name }],
  applicationName: clinicInfo.name,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${clinicInfo.name} | Madurai`,
    description:
      "Explore acupuncture, complementary wellness therapies and professional training at Nisha Acupuncture Clinic & NTC Therapy Centre in Madurai.",
    type: "website",
    locale: "en_IN",
    url: clinicInfo.domain,
    siteName: clinicInfo.name,
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Nisha Acupuncture Clinic & NTC Therapy Centre in Madurai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: clinicInfo.name,
    description:
      "Acupuncture, complementary therapies and professional training in Madurai.",
    images: [ogImageUrl],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#542580",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalBusiness",
      "@id": `${clinicInfo.domain}/#clinic`,
      name: clinicInfo.name,
      url: clinicInfo.domain,
      telephone: clinicInfo.contact.phoneDisplay,
      image: `${clinicInfo.domain}${clinicInfo.logo.src}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Iyyer Bungalow, EB Colony Main Road, S.S. Colony, Arasaradi",
        addressLocality: clinicInfo.location.city,
        addressRegion: clinicInfo.location.state,
        postalCode: "625017",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 9.9667348,
        longitude: 78.1354478,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Saturday",
            "Sunday",
          ],
          opens: "10:00",
          closes: "22:00",
        },
      ],
      description:
        "Acupuncture, cupping therapy, complementary wellness services and training programmes in Iyyer Bungalow, Madurai, led by Dr. M. Jainfnisha, M.D. (Acu).",
    },
    {
      "@type": "Person",
      "@id": `${clinicInfo.domain}/#practitioner`,
      name: clinicInfo.practitioner.name,
      jobTitle: clinicInfo.practitioner.role,
      image: `${clinicInfo.domain}${clinicInfo.doctorImage.src}`,
      worksFor: { "@id": `${clinicInfo.domain}/#clinic` },
      hasCredential: clinicInfo.practitioner.qualification,
    },
    {
      "@type": "WebSite",
      "@id": `${clinicInfo.domain}/#website`,
      url: clinicInfo.domain,
      name: clinicInfo.name,
      inLanguage: ["en", "ta"],
      publisher: { "@id": `${clinicInfo.domain}/#clinic` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${notoSansTamil.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <MotionProvider>
          <LanguageProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
          </LanguageProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
