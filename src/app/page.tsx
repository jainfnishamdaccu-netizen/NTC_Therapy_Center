import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import SectionDivider from "@/components/ui/SectionDivider";
import AboutPreview from "@/components/home/AboutPreview";
import ClinicVideos from "@/components/home/ClinicVideos";
import ServicesPreview from "@/components/home/ServicesPreview";
import BooksSection from "@/components/books/BooksSection";
import VenturesSection from "@/components/home/VenturesSection";
import TrainingPreview from "@/components/home/TrainingPreview";
import ConsultationSteps from "@/components/home/ConsultationSteps";
import FaqSection from "@/components/shared/FaqSection";
import HomeCTA from "@/components/home/HomeCTA";
import { clinicFaqs, clinicInfo } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Acupuncture Clinic in Madurai",
  description:
    "Visit Nisha Acupuncture Clinic & NTC Therapy Centre in Iyyer Bungalow, Madurai. Explore acupuncture, cupping, complementary therapies and training. Call +91 96884 18786.",
  alternates: {
    canonical: "/",
  },
};

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${clinicInfo.domain}/#faq`,
  mainEntity: clinicFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question.en,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer.en,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <Hero />
      <SectionDivider variant="lavender" className="bg-[#f5effa]" />
      <AboutPreview />
      <ClinicVideos />
      <ServicesPreview />
      <BooksSection />
      <VenturesSection />
      <TrainingPreview />
      <ConsultationSteps />
      <FaqSection />
      <HomeCTA />
    </>
  );
}
