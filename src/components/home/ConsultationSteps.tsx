"use client";

import Link from "next/link";
import { homeConsultationSteps, homeQuickLinks } from "@/data/pageExpansions";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ConsultationSteps() {
  const { t, language } = useLanguage();

  return (
    <section className="section-padding bg-[#faf8fc]">
      <div className="container">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow={
              language === "ta"
                ? "முதல் வருகை வழிகாட்டி"
                : "First-Time Visitor Guide"
            }
            title={
              language === "ta"
                ? "ஆலோசனைச் செயல்முறை எவ்வாறு நடைபெறுகிறது"
                : "How Your Consultation Works"
            }
            description={
              language === "ta"
                ? "மதுரை ஐயர் பங்களாவில் உள்ள நிஷா அக்குபஞ்சர் கிளினிக் & NTC சிகிச்சை மையத்தில் எளிய முன்பதிவு மற்றும் ஆலோசனை படிகள்."
                : "Three straightforward steps to enquire, discuss your needs with Dr. M. Jainfnisha, and understand suitable complementary options in Madurai."
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {homeConsultationSteps.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.08}>
              <article className="flex h-full flex-col rounded-[24px] border border-[#e7dced] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#cdb7e5] hover:shadow-lg hover:shadow-purple-950/5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ede5f7] text-sm font-bold text-[#542580]">
                  {item.step}
                </span>
                <h3 className="mt-5 text-lg font-bold text-[#35145e]">
                  {t(item.title)}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-7 text-[#655870]">
                  {t(item.description)}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {homeQuickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-[#d9c6ef] bg-white px-4 py-2 text-xs font-semibold text-[#542580] transition-colors hover:border-[#542580] hover:bg-[#542580] hover:text-white sm:text-sm"
              >
                {t(link.label)} →
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
