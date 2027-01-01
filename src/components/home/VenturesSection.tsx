"use client";

import Link from "next/link";
import { ventures, venturesSectionCopy } from "@/data/ventures";
import { whatsappLinks } from "@/lib/whatsapp";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function VenturesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="ventures"
      className="section-padding scroll-mt-24 bg-white"
      aria-labelledby="ventures-heading"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow={t(venturesSectionCopy.eyebrow)}
            title={t(venturesSectionCopy.title)}
            description={t(venturesSectionCopy.description)}
          />
        </Reveal>

        <div className="mt-12 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ventures.map((venture, index) => {
            const isWhatsApp = Boolean(venture.whatsappTopic);

            return (
              <Reveal
                key={venture.id}
                delay={(index % 3) * 0.08}
                className="h-full"
              >
                <article className="group flex h-full flex-col rounded-[26px] border border-[#e7dced] bg-[#faf8fc] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#cdb7e5] hover:bg-white hover:shadow-xl hover:shadow-purple-950/10 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={
                        venture.textBrand
                          ? "inline-flex items-center rounded-2xl border border-[#cdb7e5] bg-gradient-to-br from-[#35145e] to-[#542580] px-4 py-2 text-base font-bold tracking-tight text-white shadow-sm"
                          : "inline-flex items-center rounded-2xl border border-[#e7dced] bg-white px-3.5 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#542580]"
                      }
                    >
                      {venture.brandMark}
                    </span>
                    <span className="text-xs font-bold tracking-widest text-[#67389b]">
                      {venture.number}
                    </span>
                  </div>

                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#67389b]">
                    {t(venture.category)}
                  </p>

                  <h3 className="mt-2 text-xl font-bold leading-snug text-[#35145e]">
                    {t(venture.name)}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#51445d]">
                    {t(venture.description)}
                  </p>

                  <div className="mt-auto pt-6">
                    {isWhatsApp && venture.whatsappTopic ? (
                      <a
                        href={whatsappLinks.venture(venture.whatsappTopic)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center rounded-full border border-[#cdb7e5] bg-[#f5effa] px-5 py-2.5 text-sm font-semibold text-[#542580] transition-all duration-200 hover:border-[#8055b5] hover:bg-[#ede5f7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8055b5]"
                      >
                        {t(venture.ctaLabel)}
                      </a>
                    ) : (
                      <Link
                        href={venture.href ?? "/"}
                        className="inline-flex w-full items-center justify-center rounded-full bg-[#542580] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#35145e] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8055b5]"
                      >
                        {t(venture.ctaLabel)}
                      </Link>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
