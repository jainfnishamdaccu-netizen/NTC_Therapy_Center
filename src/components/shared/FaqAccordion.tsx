"use client";

import { useLanguage } from "@/components/shared/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { GuideFaq } from "@/data/seoGuides";

interface FaqAccordionProps {
  eyebrow: string;
  title: string;
  description: string;
  faqs: GuideFaq[];
  className?: string;
}

export default function FaqAccordion({
  eyebrow,
  title,
  description,
  faqs,
  className = "bg-[#f5effa]",
}: FaqAccordionProps) {
  const { t } = useLanguage();

  return (
    <section className={`section-padding ${className}`}>
      <div className="container max-w-4xl">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
        </Reveal>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => (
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
