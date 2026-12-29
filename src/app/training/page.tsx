import type { Metadata } from "next";
import TrainingContent from "@/components/training/TrainingContent";
import BreadcrumbJsonLd from "@/components/shared/BreadcrumbJsonLd";
import { clinicInfo } from "@/data/clinic";
import { trainingFaqs } from "@/data/seoGuides";

export const metadata: Metadata = {
  title: "Acupuncture Training in Madurai",
  description:
    "Diploma (6 months), Master Diploma (1 year), M.D. track (2 years) & ATAMA workshops in Madurai. Online/offline enquiries plus India regulation guide.",
  alternates: {
    canonical: "/training",
  },
};

const trainingFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${clinicInfo.domain}/training#faq`,
  mainEntity: trainingFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question.en,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer.en,
    },
  })),
};

export default function TrainingPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Training", path: "/training" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(trainingFaqSchema) }}
      />
      <TrainingContent />
    </>
  );
}
