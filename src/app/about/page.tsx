import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";
import BreadcrumbJsonLd from "@/components/shared/BreadcrumbJsonLd";
import { clinicInfo } from "@/data/clinic";
import { aboutFaqs } from "@/data/pageExpansions";

export const metadata: Metadata = {
  title: "About Dr. M. Jainfnisha",
  description:
    "Meet Dr. M. Jainfnisha, M.D. (Acu), ATAMA Centre Director with 18 years experience at Nisha Acupuncture Clinic & NTC Therapy Centre in Madurai.",
  alternates: {
    canonical: "/about",
  },
};

const aboutFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${clinicInfo.domain}/about#faq`,
  mainEntity: aboutFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question.en,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer.en,
    },
  })),
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutFaqSchema) }}
      />
      <AboutContent />
    </>
  );
}
