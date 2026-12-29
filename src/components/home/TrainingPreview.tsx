"use client";

import { courses } from "@/data/training";
import { clinicInfo } from "@/data/clinic";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Button from "@/components/ui/Button";
import ClinicIcon3D from "@/components/ui/ClinicIcon3D";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function TrainingPreview() {
  const { t, dict } = useLanguage();

  return (
    <section className="section-padding bg-white">
      <div className="container">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow={clinicInfo.practitioner.trainingCollaboration}
            title={dict.home.trainingTitle}
            description={dict.home.trainingDescription}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {courses.map((course, index) => (
            <Reveal key={course.id} delay={index * 0.08}>
              <article
                className={`flex h-full flex-col rounded-[24px] border p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-purple-950/10 ${
                  course.featured
                    ? "border-[#8055b5] bg-[#f5effa] shadow-md shadow-purple-950/5"
                    : "border-[#e7dced] bg-[#faf8fc]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <ClinicIcon3D
                      name={index === 0 ? "leaf" : index === 1 ? "education" : "yinyang"}
                      size="sm"
                    />
                    <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#542580] shadow-xs">
                      {t(course.duration)}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#8055b5]">
                    {t(course.level)}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-[#35145e]">
                  {t(course.title)}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#655870]">
                  {t(course.description)}
                </p>

                <div className="mt-6">
                  <Button
                    href="/training"
                    variant={course.featured ? "primary" : "secondary"}
                  >
                    {dict.home.viewProgramme}
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
