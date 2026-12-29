"use client";

import CTASection from "@/components/shared/CTASection";
import { useLanguage } from "@/components/shared/LanguageProvider";

export default function HomeCTA() {
  const { dict } = useLanguage();

  return (
    <CTASection
      eyebrow={dict.home.ctaEyebrow}
      title={dict.home.ctaTitle}
      description={dict.home.ctaDescription}
      primaryLabel={dict.home.ctaPrimary}
      primaryHref="/contact"
      secondaryLabel={dict.home.ctaSecondary}
    />
  );
}
