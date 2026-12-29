"use client";

import Image from "next/image";
import {
  clinicGallery,
  clinicProducts,
  practitionerExpertise,
  services,
} from "@/data/services";
import { servicesFaqs, servicesGuides } from "@/data/seoGuides";
import { complementaryNotes } from "@/data/pageExpansions";
import {
  expertiseIconMap,
  productIconMap,
  serviceIconMap,
} from "@/data/iconMap";
import { whatsappLinks } from "@/lib/whatsapp";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Button from "@/components/ui/Button";
import ClinicIcon3D from "@/components/ui/ClinicIcon3D";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqAccordion from "@/components/shared/FaqAccordion";
import CTASection from "@/components/shared/CTASection";

export default function ServicesContent() {
  const { t, dict } = useLanguage();

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#35145e] via-[#542580] to-[#8055b5]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-purple-300/10 blur-3xl" />
          <div className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        </div>

        <div className="container relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:py-24">
          <Reveal direction="left">
            <div>
              <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-purple-100">
                {dict.services.heroEyebrow}
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                {dict.services.heroTitlePrefix}
                <span className="text-purple-200">
                  {dict.services.heroTitleHighlight}
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-purple-100/90">
                {dict.services.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/contact" variant="white" size="lg">
                  {dict.services.heroPrimaryCta}
                </Button>
                <Button href="#therapy-list" variant="outline-white" size="lg">
                  {dict.services.heroSecondaryCta}
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.12}>
            <div className="relative mx-auto w-full max-w-xl">
              <div className="relative overflow-hidden rounded-[28px] border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[22px]">
                  <Image
                    src="/images/services/cupping-therapy-bamboo-glass-ntc-madurai.png"
                    alt="Glass, silicone, and bamboo cupping therapy performed at NTC Therapy Centre Madurai"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#35145e]/65 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xs font-semibold uppercase tracking-widest text-purple-200">
                      {dict.services.imageCaptionEyebrow}
                    </p>
                    <p className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
                      {dict.services.imageCaptionTitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative mx-4 mt-4 w-fit rounded-2xl border border-[#e7dced] bg-white px-5 py-3.5 shadow-xl sm:mx-8">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#8055b5]">
                  {dict.services.centreLabel}
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#35145e]">
                  {dict.services.centreLocation}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services Grid */}
      <section id="therapy-list" className="section-padding bg-[#faf8fc]">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow={dict.services.listEyebrow}
              title={dict.services.listTitle}
              description={dict.services.listDescription}
            />
          </Reveal>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={(index % 3) * 0.08}>
                <article
                  id={service.id}
                  className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[24px] border border-[#e7dced] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#cdb7e5] hover:shadow-xl hover:shadow-purple-950/10"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#ede5f7]">
                    <Image
                      src={service.image}
                      alt={t(service.alt)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#35145e]/65 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#542580] shadow-sm">
                      {t(service.category)}
                    </span>
                    <span className="absolute bottom-4 right-4 text-3xl font-bold text-white/75">
                      {service.number}
                    </span>
                    <div className="pointer-events-none absolute bottom-3.5 left-4">
                      <ClinicIcon3D
                        name={serviceIconMap[service.id] ?? "acupuncture"}
                        size="sm"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="text-xl font-bold leading-snug text-[#35145e]">
                      {t(service.title)}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-[#655870]">
                      {t(service.description)}
                    </p>
                    <div className="mt-6">
                      <Button
                        href={whatsappLinks.service(service.whatsappTopic)}
                        external
                        variant="secondary"
                      >
                        {dict.services.enquireService}
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Photos Gallery */}
      <section className="section-padding bg-white">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow={dict.services.centreLabel}
              title={dict.services.imageCaptionTitle}
              description={dict.services.heroDescription}
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {clinicGallery.map((photo, index) => (
              <Reveal key={photo.id} delay={index * 0.06}>
                <figure className="group overflow-hidden rounded-[22px] border border-[#e7dced] bg-[#faf8fc] shadow-sm">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={t(photo.alt)}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="px-5 py-3.5 text-sm font-semibold text-[#35145e]">
                    {t(photo.caption)}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Techniques */}
      <section className="section-padding bg-[#f5effa]">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow={dict.services.methodsEyebrow}
              title={dict.services.methodsTitle}
              description={dict.services.methodsDescription}
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {practitionerExpertise.map((item, index) => (
              <Reveal key={item.id} delay={(index % 4) * 0.05}>
                <div className="h-full rounded-2xl border border-[#e7dced] bg-white p-5 shadow-xs transition-all hover:-translate-y-1 hover:border-[#cdb7e5] hover:shadow-md">
                  <ClinicIcon3D
                    name={expertiseIconMap[item.id] ?? "pulse"}
                    size="sm"
                    className="mb-3"
                  />
                  <h3 className="text-base font-bold text-[#35145e]">
                    {t(item.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#655870]">
                    {t(item.description)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
            {/* Madurai Therapy Centre Information */}
      <section className="section-padding bg-[#faf8fc]">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="THERAPY CENTRE GUIDE"
              title="Acupuncture & Holistic Therapy Centre in Madurai"
              description="Learn about the therapies available at Nisha Acupuncture Clinic & NTC Therapy Centre, our consultation approach, and how to enquire about suitable services."
            />
          </Reveal>

          <div className="mx-auto mt-10 max-w-4xl space-y-8">
            <article className="rounded-[24px] border border-[#e7dced] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-bold text-[#35145e]">
                Acupuncture Treatment in Madurai, Tamil Nadu
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#655870]">
                Nisha Acupuncture Clinic & NTC Therapy Centre is located in
                Iyer Bungalow, Madurai, Tamil Nadu. The clinic offers
                traditional acupuncture approaches, individual consultation
                and complementary wellness services. Acupuncture sessions
                may incorporate traditional diagnostic approaches such as
                TCM pulse assessment and different acupuncture point
                selection methods.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#655870]">
                People looking for an acupuncture clinic in Madurai can
                contact the centre to enquire about available services,
                consultation arrangements and whether a particular therapy
                may be appropriate for their needs.
              </p>
            </article>

            <article className="rounded-[24px] border border-[#e7dced] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-bold text-[#35145e]">
                Wet Cupping, Dry Cupping & Hijama Enquiries
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#655870]">
                Wet cupping and dry cupping are different forms of
                complementary cupping practice. Dry cupping uses suction
                without intentionally drawing blood, while wet cupping
                involves skin puncture and blood removal. The clinic lists
                wet and dry cupping among its services, alongside
                traditional fire, glass, silicone and bamboo cupping
                techniques.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#655870]">
                If you are searching for Hijama or cupping therapy in
                Madurai, contact the centre directly to confirm the
                available method, suitability, precautions and appointment
                details. Cupping is a complementary practice and should
                not replace appropriate medical assessment or treatment.
              </p>
            </article>

            <article className="rounded-[24px] border border-[#e7dced] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-bold text-[#35145e]">
                Salt Therapy, Steam Wellness & Sauna Enquiries
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#655870]">
                NTC Therapy Centre lists salt and steam wellness therapy
                among its services. People searching for steam bath
                therapy, sauna facilities or holistic wellness centres in
                Madurai should contact the clinic to confirm the exact
                treatment setup, session availability and service details
                before visiting.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#655870]">
                Steam wellness sessions and sauna facilities are not
                necessarily the same treatment. Please confirm the
                specific facility directly with the centre.
              </p>
            </article>

            <article className="rounded-[24px] border border-[#e7dced] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-bold text-[#35145e]">
                Complementary & Holistic Wellness Services
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#655870]">
                In addition to acupuncture and cupping, the centre lists
                complementary wellness practices including moxibustion,
                Bach Flower Remedies and Emotional Freedom Techniques
                (EFT) tapping. Individual services differ in their
                approach and purpose. Contact the clinic to understand
                the service, discuss your needs and clarify any
                precautions before booking.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Wellness Products */}
      <section className="section-padding bg-white">
        <div className="container">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow={dict.services.productsEyebrow}
                title={dict.services.productsTitle}
                description={dict.services.productsDescription}
              />
              <Button href={whatsappLinks.products} external variant="primary">
                {dict.services.productsCta}
              </Button>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {clinicProducts.map((product, index) => (
              <Reveal key={product.id} delay={(index % 3) * 0.06}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#e7dced] bg-[#faf8fc] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#cdb7e5] hover:shadow-xl hover:shadow-purple-950/10">
                  <div className="relative aspect-square w-full overflow-hidden bg-white">
                    <Image
                      src={product.image}
                      alt={t(product.alt)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-[#e7dced] bg-white/95 px-3 py-1 text-xs font-semibold text-[#542580] shadow-xs backdrop-blur-xs">
                      {t(product.category)}
                    </span>
                    <div className="pointer-events-none absolute bottom-3 right-3 hidden sm:block">
                      <ClinicIcon3D
                        name={productIconMap[product.id] ?? "bottle"}
                        size="sm"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold leading-snug text-[#35145e]">
                      {t(product.title)}
                    </h3>
                    {product.meta && (
                      <p className="mt-1 text-xs font-semibold text-[#8055b5]">
                        {t(product.meta)}
                      </p>
                    )}
                    <p className="mt-3 flex-1 text-sm leading-6 text-[#655870]">
                      {t(product.description)}
                    </p>
                    <div className="mt-5">
                      <Button
                        href={whatsappLinks.product(product.whatsappTopic)}
                        external
                        variant="secondary"
                        className="w-full"
                      >
                        {dict.services.productsCta} →
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 text-xs leading-6 text-[#655870]">
            {dict.services.disclaimerNote}
          </p>
        </div>
      </section>

      {/* Detailed Bilingual Therapy Guides (AEO / GEO) */}
      <section className="section-padding bg-[#faf8fc]">
        <div className="container max-w-5xl space-y-10">
          {servicesGuides.map((guide) => (
            <Reveal key={guide.id}>
              <article
                id={guide.id}
                className="scroll-mt-28 rounded-[28px] border border-[#e7dced] bg-white p-7 shadow-sm sm:p-10"
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8055b5]">
                  {t(guide.eyebrow)}
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-tight text-[#35145e] sm:text-3xl">
                  {t(guide.title)}
                </h2>
                <p className="mt-4 rounded-2xl border-l-4 border-[#542580] bg-[#f5effa] p-4 text-sm font-medium leading-7 text-[#35145e] sm:text-base">
                  {t(guide.directAnswer)}
                </p>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#655870] sm:text-base sm:leading-8">
                  {guide.paragraphs.map((para, i) => (
                    <p key={i}>{t(para)}</p>
                  ))}
                </div>
                {guide.points && guide.pointsTitle && (
                  <div className="mt-6">
                    <h3 className="text-base font-bold text-[#35145e]">
                      {t(guide.pointsTitle)}
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-[#51445d]">
                      {guide.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8055b5]"
                            aria-hidden="true"
                          />
                          <span>{t(pt)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {guide.note && (
                  <p className="mt-5 rounded-xl border border-[#e7dced] bg-[#faf8fc] px-4 py-3 text-xs leading-6 text-[#655870] sm:text-sm">
                    {t(guide.note)}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Additional Complementary Practices Overview */}
      <section className="section-padding bg-white">
        <div className="container max-w-5xl">
          <Reveal>
            <SectionHeading
              eyebrow={dict.services.methodsEyebrow}
              title="Moxibustion, Bach Flower, EFT & Herbal Care"
              description={dict.services.disclaimerNote}
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {complementaryNotes.map((note, index) => (
              <Reveal key={note.id} delay={(index % 2) * 0.06}>
                <article
                  id={note.id}
                  className="h-full scroll-mt-28 rounded-2xl border border-[#e7dced] bg-[#faf8fc] p-6"
                >
                  <h3 className="text-lg font-bold text-[#35145e]">
                    {t(note.title)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-[#655870]">
                    {t(note.summary)}
                  </p>
                  <p className="mt-3 border-t border-[#e7dced] pt-3 text-xs leading-6 text-[#542580]">
                    {t(note.precaution)}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion
        eyebrow={dict.services.listEyebrow}
        title={
          dict.services.ctaTitle
        }
        description={dict.services.listDescription}
        faqs={servicesFaqs}
      />

      <CTASection
        eyebrow={dict.services.ctaEyebrow}
        title={dict.services.ctaTitle}
        description={dict.services.ctaDescription}
        primaryLabel={dict.services.ctaPrimary}
        primaryHref="/contact"
        secondaryLabel={dict.services.ctaSecondary}
      />
    </div>
  );
}

