import type { Metadata } from "next";
import ContactContent from "@/components/contact/ContactContent";
import BreadcrumbJsonLd from "@/components/shared/BreadcrumbJsonLd";
import { clinicInfo } from "@/data/clinic";
import { contactFaqs } from "@/data/pageExpansions";

export const metadata: Metadata = {
  title: "Contact & Appointments Madurai",
  description:
    "Visit Nisha Acupuncture Clinic at Iyyer Bungalow, Near EB Colony Main Road, S.S. Colony, Arasaradi, Madurai. Call/WhatsApp +91 96884 18786. Open 10 AM–10 PM (Fri holiday).",
  alternates: {
    canonical: "/contact",
  },
};

const contactFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${clinicInfo.domain}/contact#faq`,
  mainEntity: contactFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question.en,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer.en,
    },
  })),
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactFaqSchema) }}
      />
      <ContactContent />
    </>
  );
}
