"use client";

import Image from "next/image";
import { clinicInfo, clinicOnlineProfiles } from "@/data/clinic";
import { practitionerExpertise } from "@/data/services";
import { aboutFaqs } from "@/data/pageExpansions";
import { expertiseIconMap } from "@/data/iconMap";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Button from "@/components/ui/Button";
import ClinicIcon3D from "@/components/ui/ClinicIcon3D";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqAccordion from "@/components/shared/FaqAccordion";
import CTASection from "@/components/shared/CTASection";

export default function AboutContent() {
  const { t, dict, language } = useLanguage();

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#f5effa] via-white to-[#ede5f7]">
        <div className="container grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <Reveal direction="left">
            <div>
              <span className="inline-flex rounded-full border border-[#d9c6ef] bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#8055b5]">
                {dict.about.heroEyebrow}
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-[1.18] tracking-tight text-[#35145e] sm:text-5xl lg:text-6xl">
                {dict.about.heroTitlePrefix}
                <span className="text-[#8055b5]">
                  {dict.about.heroTitleHighlight}
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-[#655870]">
                {dict.about.heroDescription1}
              </p>

              <p className="mt-4 max-w-xl leading-7 text-[#655870]">
                {dict.about.heroDescription2}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/services" variant="primary" size="lg">
                  {dict.about.heroPrimaryCta}
                </Button>
                <Button href="/contact" variant="secondary" size="lg">
                  {dict.about.heroSecondaryCta}
                </Button>
              </div>

              <div className="mt-10 flex flex-wrap gap-8 border-t border-[#d9c6ef] pt-6">
                <div>
                  <p className="text-3xl font-bold text-[#542580]">18+</p>
                  <p className="mt-1 text-sm text-[#655870]">
                    {dict.about.statExperience}
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#542580]">
                    {dict.about.statLocation}
                  </p>
                  <p className="mt-1 text-sm text-[#655870]">
                    {dict.about.statRole}
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#542580]">
                    {clinicInfo.practitioner.qualification}
                  </p>
                  <p className="mt-1 text-sm text-[#655870]">
                    {dict.about.statQualification}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.12}>
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#d9c6ef] blur-3xl" />
              <div className="absolute -bottom-5 -left-5 h-40 w-40 rounded-full bg-[#ede5f7] blur-2xl" />

              <div className="relative overflow-hidden rounded-[30px] border border-white/80 bg-white p-3 shadow-2xl shadow-purple-950/10">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                  <Image
                    src="/images/banners/nisha-clinic-atama-free-medical-camp-madurai.jpeg"
                    alt="Nisha Acupuncture Clinic and NTC Therapy Centre team at ATAMA Free Medical Camp in Madurai"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#35145e]/75 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-200">
                      {dict.about.imageCaptionEyebrow}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                      {dict.about.imageCaptionTitle}
                    </h2>
                    <p className="mt-2 text-sm text-white/85">
                      {dict.about.imageCaptionSub}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      

      {/* Areas of Expertise */}
      <section className="section-padding bg-[#f5effa]">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow={dict.about.expertiseEyebrow}
              title={dict.about.expertiseTitle}
              description={dict.about.expertiseDescription}
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {practitionerExpertise.map((item, index) => (
              <Reveal key={item.id} delay={(index % 4) * 0.06}>
                <div className="h-full rounded-2xl border border-[#e7dced] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#cdb7e5] hover:shadow-lg hover:shadow-purple-950/5">
                  <ClinicIcon3D
                    name={expertiseIconMap[item.id] ?? "pulse"}
                    size="sm"
                    className="mb-3.5"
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

      {/* Philosophy */}
      <section className="section-padding bg-[#faf8fc]">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow={dict.about.philosophyEyebrow}
              title={dict.about.philosophyTitle}
              description={dict.about.philosophyDescription}
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {dict.about.philosophy.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.1}>
                <article className="group h-full rounded-[24px] border border-[#e7dced] bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#cdb7e5] hover:shadow-xl hover:shadow-purple-950/5">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#ede5f7] text-base font-bold text-[#542580] transition-colors group-hover:bg-[#542580] group-hover:text-white">
                    {item.number}
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#35145e]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#655870]">
                    {item.description}
                  </p>
                  <div className="mt-6 h-1 w-12 rounded-full bg-[#d9c6ef] transition-all duration-300 group-hover:w-20 group-hover:bg-[#8055b5]" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency & Independent Review Note */}
      <section className="section-padding bg-white">
        <div className="container max-w-4xl">
          <Reveal>
            <div className="rounded-[28px] border border-[#e7dced] bg-[#faf8fc] p-7 shadow-sm sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8055b5]">
                {language === "ta"
                  ? "வெளிப்படைத்தன்மை & மதிப்பீடுகள்"
                  : "Transparency & Clinic Reviews"}
              </p>
              <h2 className="mt-3 text-2xl font-bold text-[#35145e] sm:text-3xl">
                {language === "ta"
                  ? "மதிப்பீடுகளை சுயாதீனமாகச் சரிபார்ப்பது எப்படி?"
                  : "How to Independently Check Clinic Reviews"}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#655870] sm:text-base sm:leading-8">
                {language === "ta"
                  ? "நாங்கள் இந்த இணையதளத்தில் உறுதிப்படுத்தப்படாத நட்சத்திர மதிப்பீடுகளையோ செயற்கை விமர்சனங்களையோ வெளியிடுவதில்லை. மதுரையில் உள்ள எங்கள் மையம் குறித்து அறிய விரும்புவோர், பொதுவான வரைபடப் பட்டியல்களில் சுயாதீனமாக மதிப்பீடுகளைச் சரிபார்க்கலாம் அல்லது +91 96884 18786 என்ற எண்ணில் நேரடியாகத் தொடர்பு கொண்டு சேவைகள் மற்றும் ஆலோசனை விவரங்களைக் கேட்கலாம்."
                  : "We do not publish unverified ratings, fabricated testimonials, or unsupported claims on this website. Visitors researching acupuncture treatment centres in Madurai are encouraged to check independent public listings directly, verify clinic hours and services in advance, and speak with the clinic team on +91 96884 18786 before booking."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/services" variant="secondary">
                  {dict.about.ctaPrimary}
                </Button>
                <Button href="/contact" variant="primary">
                  {dict.about.ctaSecondary}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

            {/* Clinic Social Media */}
      <section className="section-padding bg-[#f5effa]">
        <div className="container max-w-4xl">
          <Reveal>
            <div className="rounded-[28px] border border-[#e7dced] bg-white p-7 shadow-sm sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8055b5]">
                {language === "ta" ? "சமூக ஊடகங்கள்" : "Connect With Us"}
              </p>
              <h2 className="mt-3 text-2xl font-bold text-[#35145e] sm:text-3xl">
                {language === "ta" ? "எங்கள் YouTube மற்றும் Instagram பக்கங்கள்" : "Follow Our YouTube & Instagram"}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#655870] sm:text-base">
                {language === "ta"
                  ? "மருத்துவமனை, பயிற்சி மற்றும் முழுமையான நலவாழ்வு தொடர்பான தகவல்களுக்கு எங்கள் சமூக ஊடகப் பக்கங்களைப் பார்வையிடுங்கள்."
                  : "Visit our social media pages for clinic updates, training information, and holistic wellness content."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {clinicOnlineProfiles
                  .filter((profile) => profile.href.includes("youtube.com") || profile.href.includes("instagram.com"))
                  .map((profile) => (
                    <a
                      key={profile.href}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full bg-[#542580] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#35145e]"
                    >
                      {profile.label}
                    </a>
                  ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqAccordion
        eyebrow={language === "ta" ? "அடிக்கடி கேட்கப்படும் கேள்விகள்" : "About FAQs"}
        title={
          language === "ta"
            ? "மருத்துவர் மற்றும் அணுகுமுறை பற்றிய கேள்விகள்"
            : "Questions About the Practitioner & Clinic"
        }
        description={
          language === "ta"
            ? "தகுதி, அனுபவம், முறைகள் மற்றும் ஆலோசனை குறித்த தெளிவான பதில்கள்."
            : "Helpful answers about Dr. M. Jainfnisha's background, listed methods, and consultation expectations."
        }
        faqs={aboutFaqs}
      />

      <CTASection
        eyebrow={dict.about.ctaEyebrow}
        title={dict.about.ctaTitle}
        description={dict.about.ctaDescription}
        primaryLabel={dict.about.ctaPrimary}
        primaryHref="/services"
        secondaryLabel={dict.about.ctaSecondary}
        secondaryHref="/contact"
        secondaryExternal={false}
      />
    </div>
  );
}
