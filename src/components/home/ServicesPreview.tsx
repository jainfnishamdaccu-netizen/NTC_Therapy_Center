"use client";

import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { serviceIconMap } from "@/data/iconMap";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Button from "@/components/ui/Button";
import ClinicIcon3D from "@/components/ui/ClinicIcon3D";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ServicesPreview() {
  const { t, dict } = useLanguage();

  return (
    <section className="section-padding bg-[#ede5f7]">
      <div className="container">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow={dict.home.servicesEyebrow}
            title={dict.home.servicesTitle}
            description={dict.home.servicesDescription}
          />
        </Reveal>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={(index % 3) * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#e7dced] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#cdb7e5] hover:shadow-xl hover:shadow-purple-950/10">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#f5effa]">
                  <Image
                    src={service.image}
                    alt={t(service.alt)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#35145e]/45 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#542580] shadow-sm">
                    {t(service.category)}
                  </span>
                  <div className="pointer-events-none absolute bottom-3 right-3">
                    <ClinicIcon3D
                      name={serviceIconMap[service.id] ?? "leaf"}
                      size="sm"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-[#35145e]">
                    {t(service.title)}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[#655870]">
                    {t(service.shortDescription)}
                  </p>
                  <Link
                    href={`/services#${service.id}`}
                    className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#542580] transition-all group-hover:gap-3 hover:text-[#35145e]"
                  >
                    {dict.home.exploreService}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 text-center">
            <Button href="/services" variant="secondary" size="lg">
              {dict.home.viewAllServices}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
