import type { Metadata } from "next";
import ContactContent from "@/components/contact/ContactContent";
import BreadcrumbJsonLd from "@/components/shared/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Contact & Appointments Madurai",
  description:
    "Visit Nisha Acupuncture Clinic at Iyer Bungalow, Near 12 O'Clock Biryani Shop, Madurai. Call/WhatsApp +91 96884 18786. Open 10 AM–10 PM (Fri holiday).",
  alternates: {
    canonical: "/contact",
  },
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
      <ContactContent />
    </>
  );
}
