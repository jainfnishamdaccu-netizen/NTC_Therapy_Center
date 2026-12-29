import type { Metadata } from "next";
import ServicesContent from "@/components/services/ServicesContent";
import BreadcrumbJsonLd from "@/components/shared/BreadcrumbJsonLd";
import { clinicInfo } from "@/data/clinic";
import { services } from "@/data/services";
import { servicesFaqs } from "@/data/seoGuides";

export const metadata: Metadata = {
  title: "Acupuncture & Cupping Services Madurai",
  description:
    "Explore acupuncture, wet & dry cupping (Hijama), moxibustion, salt & steam wellness, Bach flower remedies and herbal products in Madurai. Enquire today.",
  alternates: {
    canonical: "/services",
  },
};

const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    ...services.map((service) => ({
      "@type": "Service",
      name: service.title.en,
      description: service.shortDescription.en,
      serviceType: service.category.en,
      areaServed: {
        "@type": "City",
        name: clinicInfo.location.city,
      },
      provider: {
        "@id": `${clinicInfo.domain}/#clinic`,
      },
      url: `${clinicInfo.domain}/services#${service.id}`,
    })),
    {
      "@type": "FAQPage",
      "@id": `${clinicInfo.domain}/services#faq`,
      mainEntity: servicesFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question.en,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer.en,
        },
      })),
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <ServicesContent />
    </>
  );
}
