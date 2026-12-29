"use client";

import Image from "next/image";
import { clinicInfo } from "@/data/clinic";
import { courses, workshops } from "@/data/training";
import { trainingComparisonRows, trainingFaqs } from "@/data/seoGuides";
import { trainingEnquirySteps } from "@/data/pageExpansions";
import { whatsappLinks } from "@/lib/whatsapp";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Button from "@/components/ui/Button";
import ClinicIcon3D from "@/components/ui/ClinicIcon3D";
import Reveal from "@/components/ui/Reveal";
import SectionDivider from "@/components/ui/SectionDivider";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqAccordion from "@/components/shared/FaqAccordion";
import CTASection from "@/components/shared/CTASection";

export default function TrainingContent() {
  const { t, dict, language } = useLanguage();

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#f5effa] via-[#faf8fc] to-white">
        <div className="container grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <Reveal direction="left">
            <div>
              <span className="inline-flex rounded-full border border-[#d9c6ef] bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#8055b5]">
                {dict.training.heroEyebrow}
              </span>
              <h1 className="mt-6 text-4xl font-bold leading-[1.18] tracking-tight text-[#35145e] sm:text-5xl lg:text-6xl">
                {dict.training.heroTitlePrefix}
                <span className="text-[#8055b5]">
                  {dict.training.heroTitleHighlight}
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#655870] sm:text-lg">
                {dict.training.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={whatsappLinks.training} external size="lg">
                  {dict.training.heroPrimaryCta}
                </Button>
                <Button href="#course-options" variant="secondary" size="lg">
                  {dict.training.heroSecondaryCta}
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.12}>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-xl shadow-purple-950/10">
                <Image
                  src="/images/training/acupuncture-reflexology-classroom-training-madurai.jpeg"
                  alt="Dr. M. Jainfnisha teaching a reflexology and complementary therapy classroom session in Madurai"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-[#e7dced] bg-white px-5 py-3.5 shadow-lg">
                <ClinicIcon3D name="education" size="md" float floatDelay={0.3} />
                <div>
                  <p className="text-sm font-bold text-[#542580]">
                    {clinicInfo.practitioner.trainingCollaboration}
                  </p>
                  <p className="mt-0.5 text-xs text-[#655870]">
                    {dict.training.badgeSubtitle}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <SectionDivider variant="purple" className="bg-[#faf8fc]" />

      {/* Courses */}
      <section id="course-options" className="section-padding bg-[#faf8fc]">
        <div className="container">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow={dict.training.listEyebrow}
              title={dict.training.listTitle}
              description={dict.training.listDescription}
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {courses.map((course, index) => (
              <Reveal key={course.id} delay={index * 0.08}>
                <article
                  className={`flex h-full flex-col rounded-[24px] border p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-purple-950/10 ${
                    course.featured
                      ? "border-[#8055b5] bg-[#f5effa] shadow-md shadow-purple-950/5"
                      : "border-[#e7dced] bg-white shadow-sm"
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
                    <span className="text-xs font-semibold text-[#8055b5]">
                      {t(course.level)}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-[#35145e]">
                    {t(course.title)}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#655870]">
                    {t(course.description)}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2 border-t border-[#e7dced] pt-5 text-sm text-[#51445d]">
                    {course.highlights.map((highlight) => (
                      <li key={highlight.en} className="flex items-start gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8055b5]"
                          aria-hidden="true"
                        />
                        <span>{t(highlight)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <Button
                      href={whatsappLinks.course(course.whatsappTopic)}
                      external
                      variant={course.featured ? "primary" : "secondary"}
                      className="w-full"
                    >
                      {dict.training.courseCta}
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Workshops */}
      <section className="section-padding bg-white">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="left">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[28px] bg-[#f5effa] shadow-xl shadow-purple-950/10">
              <Image
                src="/images/training/atama-certificate-presentation-madurai.png"
                alt="Dr. M. Jainfnisha presenting ATAMA certificates to graduating acupuncture students in Madurai"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div>
              <SectionHeading
                eyebrow={dict.training.workshopsEyebrow}
                title={dict.training.workshopsTitle}
                description={dict.training.workshopsDescription}
              />

              <div className="mt-8 space-y-5">
                {workshops.map((workshop) => (
                  <div
                    key={workshop.id}
                    className="rounded-2xl border border-[#e7dced] bg-[#faf8fc] p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-[#35145e]">
                        {t(workshop.title)}
                      </h3>
                      <span className="rounded-full bg-[#ede5f7] px-3 py-1 text-xs font-semibold text-[#542580]">
                        {t(workshop.mode)}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-7 text-[#655870]">
                      {t(workshop.description)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Button href="/contact" variant="primary" size="lg">
                  {dict.training.workshopsCta}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Regulation & Credentials Guide (AEO / GEO) */}
      <section className="section-padding bg-[#faf8fc]">
        <div className="container max-w-5xl">
          <Reveal>
            <SectionHeading
              eyebrow={
                language === "ta"
                  ? "இந்தியா & தமிழ்நாடு விதிமுறைகள்"
                  : "India & Tamil Nadu Regulation Guide"
              }
              title={
                language === "ta"
                  ? "சான்றிதழ், கல்வித் தகுதி மற்றும் பயிற்சி உரிமை வேறுபாடுகள்"
                  : "Certificate vs. Academic Qualification vs. Practice Eligibility"
              }
              description={
                language === "ta"
                  ? "பயிற்சியில் சேர்வதற்கு முன் சான்றிதழ் நிறைவு, கல்வித் தகுதி, தொழில்முறைப் பதிவு மற்றும் சட்டப்பூர்வ பயிற்சி அனுமதி ஆகியவற்றின் வேறுபாட்டைப் புரிந்துகொள்வது முக்கியம்."
                  : "A course completion certificate does not automatically grant legal permission to practise medicine independently. Prospective students should understand the distinction below before enrolling."
              }
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e7dced] bg-white shadow-sm">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="bg-[#f5effa] text-[#35145e]">
                  <tr>
                    <th className="px-5 py-4 font-bold">
                      {language === "ta" ? "வகை" : "Category"}
                    </th>
                    <th className="px-5 py-4 font-bold">
                      {language === "ta" ? "அர்த்தம்" : "What It Means"}
                    </th>
                    <th className="px-5 py-4 font-bold">
                      {language === "ta" ? "முக்கியக் குறிப்பு" : "Key Note"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#efe7f5] text-[#51445d]">
                  {trainingComparisonRows.map((row) => (
                    <tr key={row.term.en}>
                      <td className="px-5 py-4 font-semibold text-[#35145e]">
                        {t(row.term)}
                      </td>
                      <td className="px-5 py-4 leading-6">{t(row.meaning)}</td>
                      <td className="px-5 py-4 leading-6">
                        {t(row.practiceNote)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-6 rounded-2xl border border-[#e7dced] bg-white p-6 text-sm leading-7 text-[#655870] shadow-xs">
              <p className="font-bold text-[#35145e]">
                {language === "ta"
                  ? "இந்தியா மற்றும் தமிழ்நாடு ஒழுங்குமுறை குறிப்பு"
                  : "Regulatory Context (India & Tamil Nadu)"}
              </p>
              <p className="mt-2">
                {language === "ta"
                  ? "இந்திய சுகாதார மற்றும் குடும்ப நல அமைச்சகம் தேசிய சார்ந்த மற்றும் சுகாதாரத் தொழில்கள் ஆணையச் சட்டம், 2021 (NCAHP Act, செப்டம்பர் 2024 அறிவிப்பு) கீழ் அக்குபஞ்சர் தொழில்முறையாளர்களை இணைத்துள்ளது. எனினும் தமிழ்நாட்டில் மாநில சுகாதாரத் துறை மற்றும் நீதிமன்ற வழிகாட்டல்கள் வரலாற்று ரீதியாக பதிவு செய்யப்பட்ட மருத்துவர்களுக்கு (BNYS போன்ற அங்கீகரிக்கப்பட்ட தகுதி) மட்டுமே முறையான பயிற்சி உரிமையை வரையறுத்துள்ளன. சேர்க்கைக்கு முன் தற்போதைய அதிகாரப்பூர்வ விதிகளை நீங்களே உறுதிப்படுத்தவும்."
                  : "India's Ministry of Health and Family Welfare notified acupuncture professionals under the National Commission for Allied and Healthcare Professions (NCAHP) Act, 2021 in September 2024. However, state-level enforcement in Tamil Nadu has historically limited formal clinical practice rights to registered medical practitioners (such as recognized BNYS graduates). Because statutory rules can evolve, prospective students should verify current central and Tamil Nadu legal requirements and confirm exact syllabus, certificate issuer, eligibility, and fees directly with the centre before enrolling."}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Course Enquiry Process */}
      <section className="section-padding bg-white">
        <div className="container max-w-5xl">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow={language === "ta" ? "விசாரணை முறை" : "How to Enquire"}
              title={
                language === "ta"
                  ? "பயிற்சிச் சேர்க்கைக்கான 4 படிகள்"
                  : "Four Steps Before Enrolling"
              }
              description={
                language === "ta"
                  ? "பாடத்திட்டம், தகுதி, கட்டணம் மற்றும் சான்றிதழ் விவரங்களைத் தெளிவாக அறிந்துகொண்டு முடிவெடுங்கள்."
                  : "Follow this simple process to confirm syllabus, eligibility, certificate details, and current rules directly with the centre."
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trainingEnquirySteps.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.06}>
                <article className="flex h-full flex-col rounded-2xl border border-[#e7dced] bg-[#faf8fc] p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ede5f7] text-sm font-bold text-[#542580]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#35145e]">
                    {t(item.title)}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-[#655870]">
                    {t(item.description)}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion
        eyebrow={
          language === "ta" ? "பயிற்சி கேள்விகள்" : "Training FAQs"
        }
        title={
          language === "ta"
            ? "சேர்க்கை மற்றும் விதிமுறைகள் குறித்த கேள்விகள்"
            : "Questions About Courses & Eligibility"
        }
        description={
          language === "ta"
            ? "டிப்ளமோ, பாடத்திட்டம், தகுதி மற்றும் இந்திய விதிமுறைகள் குறித்த தெளிவான பதில்கள்."
            : "Straightforward answers based on confirmed course listings and publicly notified regulations."
        }
        faqs={trainingFaqs}
      />

      <CTASection
        eyebrow={dict.training.ctaEyebrow}
        title={dict.training.ctaTitle}
        description={dict.training.ctaDescription}
        primaryLabel={dict.training.ctaPrimary}
        primaryHref={whatsappLinks.training}
        secondaryLabel={dict.training.ctaSecondary}
        secondaryHref="/contact"
        secondaryExternal={false}
      />
    </div>
  );
}
