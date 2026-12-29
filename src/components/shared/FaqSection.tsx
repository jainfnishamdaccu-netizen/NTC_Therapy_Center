"use client";

import { clinicFaqs } from "@/data/clinic";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function FaqSection() {
  const { t, language } = useLanguage();

  return (
    <section className="section-padding bg-[#f5effa]" aria-labelledby="faq-heading">
      <div className="container max-w-4xl">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow={
              language === "ta"
                ? "அடிக்கடி கேட்கப்படும் கேள்விகள்"
                : "Frequently Asked Questions"
            }
            title={
              language === "ta"
                ? "மையம் பற்றிய முக்கிய தகவல்கள்"
                : "Key Information About Our Clinic"
            }
            description={
              language === "ta"
                ? "அமைவிடம், நேரங்கள், சிகிச்சைகள் மற்றும் பயிற்சிகள் குறித்த தெளிவான பதில்கள்."
                : "Clear, factual answers about our location, practitioner, therapies, operating hours and training programmes in Madurai."
            }
          />
        </Reveal>

        <div className="mt-10 space-y-3">
          {clinicFaqs.map((faq, index) => (
            <Reveal key={faq.id} delay={index * 0.04}>
              <details className="group rounded-2xl border border-[#e7dced] bg-white shadow-xs transition-colors open:border-[#cdb7e5]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left text-base font-bold text-[#35145e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#542580] [&::-webkit-details-marker]:hidden">
                  <span>{t(faq.question)}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f5effa] text-lg font-semibold text-[#542580] transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="border-t border-[#f0e9f5] px-6 py-4 text-sm leading-7 text-[#655870] sm:text-base sm:leading-8">
                  {t(faq.answer)}
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
