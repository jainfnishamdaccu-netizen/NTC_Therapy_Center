"use client";

import Image from "next/image";
import { clinicInfo } from "@/data/clinic";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Button from "@/components/ui/Button";
import ClinicIcon3D from "@/components/ui/ClinicIcon3D";
import Reveal from "@/components/ui/Reveal";

export default function AboutPreview() {
  const { dict } = useLanguage();

  return (
    <section className="section-padding overflow-hidden bg-[#f5effa]">
      <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal direction="right">
          <div className="relative">
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-[#ede5f7]" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-xl shadow-purple-950/10">
              <Image
                src={clinicInfo.doctorImage.src}
                alt={clinicInfo.doctorImage.alt}
                fill
                sizes="(max-width: 1023px) calc(100vw - 64px), (max-width: 1279px) calc((100vw - 144px) / 2), 568px"
                className="object-cover object-top transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="pointer-events-none absolute -left-3 top-6 z-10 hidden sm:block">
              <ClinicIcon3D name="yinyang" size="lg" float floatDelay={0.1} />
            </div>

            <div className="absolute -bottom-5 right-3 rounded-2xl border border-[#e7dced] bg-white p-5 shadow-xl shadow-purple-950/10 sm:right-6 sm:p-6">
              <p className="text-2xl font-bold text-[#542580] sm:text-3xl">
                {clinicInfo.practitioner.experienceLabel}
              </p>
              <p className="mt-1 text-xs font-medium text-[#655870] sm:text-sm">
                {dict.home.experienceLabel}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal direction="left" delay={0.12}>
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#8055b5] sm:text-sm">
              {dict.home.aboutEyebrow}
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#35145e] sm:text-4xl lg:text-5xl">
              {dict.home.aboutTitle}
            </h2>

            <p className="mt-3 text-base font-semibold text-[#8055b5]">
              {clinicInfo.practitioner.qualification} ·{" "}
              {clinicInfo.practitioner.role}
            </p>

            <p className="mt-6 text-base leading-8 text-[#655870]">
              {dict.home.aboutDescription1}
            </p>

            <p className="mt-4 text-base leading-8 text-[#655870]">
              {dict.home.aboutDescription2}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#e7dced] bg-white p-5 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8055b5]">
                  {dict.home.missionLabel}
                </span>
                <p className="mt-2 text-sm leading-6 text-[#655870]">
                  {dict.home.missionText}
                </p>
              </div>

              <div className="rounded-2xl border border-[#e7dced] bg-white p-5 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8055b5]">
                  {dict.home.approachLabel}
                </span>
                <p className="mt-2 text-sm leading-6 text-[#655870]">
                  {dict.home.approachText}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Button href="/about" variant="primary" size="lg">
                {dict.home.aboutCta}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
