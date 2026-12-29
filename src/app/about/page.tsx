import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";
import BreadcrumbJsonLd from "@/components/shared/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "About Dr. M. Jainfnisha",
  description:
    "Meet Dr. M. Jainfnisha, M.D. (Acu), ATAMA Centre Director with 18 years experience at Nisha Acupuncture Clinic & NTC Therapy Centre in Madurai.",
  alternates: {
    canonical: "/about",
  },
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
      <AboutContent />
    </>
  );
}
