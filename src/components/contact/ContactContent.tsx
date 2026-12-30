"use client";

import { useEffect, useState } from "react";

import { clinicInfo, clinicOnlineProfiles } from "@/data/clinic";
import { contactChecklist } from "@/data/seoGuides";
import { contactFaqs } from "@/data/pageExpansions";
import { whatsappLinks } from "@/lib/whatsapp";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Button from "@/components/ui/Button";
import ClinicIcon3D from "@/components/ui/ClinicIcon3D";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqAccordion from "@/components/shared/FaqAccordion";

export default function ContactContent() {
  const { dict, t, language } = useLanguage();
  const [today, setToday] = useState("");

  useEffect(() => {
    const now = new Date();
    const localDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    setToday(localDate);
  }, []);

  const handleAppointmentSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const patientName = String(formData.get("patientName") || "");
    const patientPhone = String(formData.get("patientPhone") || "");
    const appointmentDate = String(formData.get("appointmentDate") || "");
    const appointmentTime = String(formData.get("appointmentTime") || "");
    const appointmentReason = String(formData.get("appointmentReason") || "");
    const additionalMessage = String(formData.get("additionalMessage") || "");

    const clinicPhone = clinicInfo.contact.phoneHref
      .replace(/^tel:/, "")
      .replace(/\D/g, "");

    const message = [
      "Appointment Request - Nisha Acupuncture Clinic & NTC Therapy Centre",
      "",
      `Patient Name: ${patientName}`,
      `Phone Number: ${patientPhone}`,
      `Preferred Date: ${appointmentDate}`,
      `Preferred Time: ${appointmentTime}`,
      `Reason for Visit: ${appointmentReason}`,
      `Additional Message: ${additionalMessage || "Not provided"}`,
      "",
      "Please confirm my appointment availability."
    ].join("\n");

    window.open(
      `https://wa.me/${clinicPhone}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="overflow-hidden">
      {/* Header Banner */}
      <section className="relative bg-gradient-to-br from-[#35145e] via-[#542580] to-[#8055b5] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-purple-300/15 blur-3xl" />
        </div>

        <div className="container relative max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-purple-100">
            {dict.contact.heroEyebrow}
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {dict.contact.heroTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-purple-100/90 sm:text-lg">
            {dict.contact.heroDescription}
          </p>
        </div>
      </section>

      {/* Contact Details + Map */}
      <section className="section-padding bg-[#faf8fc]">
        <div className="container grid gap-10 lg:grid-cols-5">
          {/* Info cards */}
          <div className="space-y-5 lg:col-span-2">
            <Reveal>
              <div className="rounded-[24px] border border-[#e7dced] bg-white p-7 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8055b5]">
                  {dict.contact.addressEyebrow}
                </p>
                <h2 className="mt-3 text-xl font-bold text-[#35145e]">
                  {clinicInfo.location.area}, {clinicInfo.location.city}
                </h2>
                <address className="mt-3 space-y-1 text-sm not-italic leading-7 text-[#655870]">
                  <p>{clinicInfo.location.landmark}</p>
                  <p>
                    {clinicInfo.location.city}, {clinicInfo.location.state},{" "}
                    {clinicInfo.location.country}
                  </p>
                </address>
                <div className="mt-5">
                  <Button
                    href={clinicInfo.location.mapsSearchUrl}
                    external
                    variant="secondary"
                  >
                    {dict.contact.openMaps}
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[24px] border border-[#e7dced] bg-white p-7 shadow-sm">
                <div className="flex items-center gap-3">
                  <ClinicIcon3D name="pulse" size="sm" />
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8055b5]">
                    {dict.contact.phoneEyebrow}
                  </p>
                </div>
                <a
                  href={clinicInfo.contact.phoneHref}
                  className="mt-3 block text-2xl font-bold text-[#35145e] transition-colors hover:text-[#542580]"
                >
                  {clinicInfo.contact.phoneDisplay}
                </a>
                <p className="mt-2 text-sm leading-6 text-[#655870]">
                  {dict.contact.phoneDescription}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button
                    href={whatsappLinks.appointment}
                    external
                    variant="primary"
                  >
                    {dict.contact.bookWhatsApp}
                  </Button>
                  <Button
                    href={clinicInfo.contact.phoneHref}
                    variant="secondary"
                  >
                    {dict.contact.callClinic}
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="rounded-[24px] border border-[#e7dced] bg-white p-7 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8055b5]">
                  {dict.contact.hoursEyebrow}
                </p>
                <p className="mt-3 text-xl font-bold text-[#35145e]">
                  {clinicInfo.hours.daily}
                </p>
                <p className="mt-2 text-sm text-[#655870]">
                  {dict.contact.openDays}
                </p>
                <p className="mt-1 text-sm font-medium text-[#542580]">
                  {dict.contact.weeklyHoliday}
                </p>
              </div>
            </Reveal>

                        <Reveal delay={0.16}>
              <div className="rounded-[24px] border border-[#e7dced] bg-white p-7 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8055b5]">
                  {language === "ta" ? "எங்கள் ஆன்லைன் பக்கங்கள்" : "Find Us Online"}
                </p>
                <p className="mt-2 text-sm leading-6 text-[#655870]">
                  {language === "ta"
                    ? "எங்கள் கிளினிக் மற்றும் பயிற்சி மையத்தின் ஆன்லைன் சுயவிவரங்களைப் பார்வையிடுங்கள்."
                    : "Visit our clinic listings and official social media profiles."}
                </p>
                <nav className="mt-5 flex flex-col gap-3" aria-label={language === "ta" ? "ஆன்லைன் சுயவிவரங்கள்" : "Clinic online profiles"}>
                  {clinicOnlineProfiles.map((profile) => (
                    <a
                      key={profile.href}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-fit text-sm font-medium text-[#542580] underline-offset-4 transition-colors hover:text-[#35145e] hover:underline"
                    >
                      {profile.label} ↗
                    </a>
                  ))}
                </nav>
              </div>
            </Reveal>
<Reveal delay={0.18}>
              <div className="rounded-[24px] border border-[#e7dced] bg-[#f5effa] p-7 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8055b5]">
                  {language === "ta"
                    ? "வருகைக்கு முன் சரிபார்ப்புப் பட்டியல்"
                    : "Before You Visit Checklist"}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-6 text-[#51445d]">
                  {contactChecklist.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#542580]"
                        aria-hidden="true"
                      />
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Map & Quick Enquiry Panel */}
          <div className="flex flex-col gap-6 lg:col-span-3">
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-[24px] border border-[#e7dced] bg-white shadow-sm">
                <div className="border-b border-[#e7dced] px-6 py-4">
                  <h2 className="text-lg font-bold text-[#35145e]">
                    {dict.contact.mapTitle}
                  </h2>
                  <p className="text-xs text-[#655870]">
                    {dict.contact.mapLandmark}
                  </p>
                </div>
                <div className="relative h-[320px] w-full bg-[#f5effa] sm:h-[380px]">
                  <iframe
                    title={dict.contact.mapIframeTitle}
                    src={clinicInfo.location.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="rounded-[24px] border border-[#e7dced] bg-[#f5effa] p-7 sm:p-8">
                <SectionHeading
                  eyebrow={dict.contact.enquiryEyebrow}
                  title={dict.contact.enquiryTitle}
                  description={dict.contact.enquiryDescription}
                />

                <form
                  onSubmit={handleAppointmentSubmit}
                  className="mt-8 rounded-2xl border border-[#e7dced] bg-white p-6 shadow-sm sm:p-8"
                >
                  <h3 className="text-xl font-bold text-[#35145e]">
                    Appointment Request
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#655870]">
                    Enter your preferred appointment details. Your request will open in WhatsApp for you to review and send to the clinic.
                  </p>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="patientName" className="mb-2 block text-sm font-semibold text-[#35145e]">
                        Patient Name *
                      </label>
                      <input
                        id="patientName"
                        name="patientName"
                        required
                        autoComplete="name"
                        placeholder={language === "ta" ? "உங்கள் முழுப் பெயரை உள்ளிடவும்" : "Enter your full name"}
                        className="w-full rounded-xl border border-[#d9c6ef] bg-[#faf8fc] px-4 py-3 text-sm text-[#35145e] outline-none focus:border-[#8055b5] focus:ring-2 focus:ring-[#ede5f7]"
                      />
                    </div>

                    <div>
                      <label htmlFor="patientPhone" className="mb-2 block text-sm font-semibold text-[#35145e]">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="patientPhone"
                        name="patientPhone"
                        type="tel"
                        required
                        autoComplete="tel"
                        pattern="[0-9+\s()-]{7,20}"
                        placeholder={language === "ta" ? "தொடர்பு எண்ணை உள்ளிடவும்" : "Enter your contact number"}
                        className="w-full rounded-xl border border-[#d9c6ef] bg-[#faf8fc] px-4 py-3 text-sm text-[#35145e] outline-none focus:border-[#8055b5] focus:ring-2 focus:ring-[#ede5f7]"
                      />
                    </div>

                    <div>
                      <label htmlFor="appointmentDate" className="mb-2 block text-sm font-semibold text-[#35145e]">
                        Preferred Date *
                      </label>
                      <input
                        id="appointmentDate"
                        name="appointmentDate"
                        type="date"
                        required
                        min={today || undefined}
                        className="w-full rounded-xl border border-[#d9c6ef] bg-[#faf8fc] px-4 py-3 text-sm text-[#35145e] outline-none focus:border-[#8055b5] focus:ring-2 focus:ring-[#ede5f7]"
                      />
                    </div>

                    <div>
                      <label htmlFor="appointmentTime" className="mb-2 block text-sm font-semibold text-[#35145e]">
                        Preferred Time *
                      </label>
                      <select
                        id="appointmentTime"
                        name="appointmentTime"
                        required
                        defaultValue=""
                        className="w-full rounded-xl border border-[#d9c6ef] bg-[#faf8fc] px-4 py-3 text-sm text-[#35145e] outline-none focus:border-[#8055b5] focus:ring-2 focus:ring-[#ede5f7]"
                      >
                        <option value="" disabled>{language === "ta" ? "நேரத்தைத் தேர்ந்தெடுக்கவும்" : "Select a time"}</option>
                        <option>10:00 AM – 12:00 PM</option>
                        <option>12:00 PM – 2:00 PM</option>
                        <option>2:00 PM – 4:00 PM</option>
                        <option>4:00 PM – 6:00 PM</option>
                        <option>6:00 PM – 8:00 PM</option>
                        <option>8:00 PM – 10:00 PM</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="appointmentReason" className="mb-2 block text-sm font-semibold text-[#35145e]">
                        Reason for Visit *
                      </label>
                      <input
                        id="appointmentReason"
                        name="appointmentReason"
                        required
                        placeholder={language === "ta" ? "ஆலோசனை அல்லது சிகிச்சை தொடர்பான விசாரணை" : "Consultation or therapy enquiry"}
                        className="w-full rounded-xl border border-[#d9c6ef] bg-[#faf8fc] px-4 py-3 text-sm text-[#35145e] outline-none focus:border-[#8055b5] focus:ring-2 focus:ring-[#ede5f7]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="additionalMessage" className="mb-2 block text-sm font-semibold text-[#35145e]">
                        Additional Message (Optional)
                      </label>
                      <textarea
                        id="additionalMessage"
                        name="additionalMessage"
                        rows={3}
                        placeholder={language === "ta" ? "மருத்துவமனைக்கான கூடுதல் விவரங்கள் (விருப்பம்)" : "Optional details for the clinic"}
                        className="w-full resize-y rounded-xl border border-[#d9c6ef] bg-[#faf8fc] px-4 py-3 text-sm text-[#35145e] outline-none focus:border-[#8055b5] focus:ring-2 focus:ring-[#ede5f7]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-[#542580] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#35145e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8055b5] sm:w-auto"
                  >
                    Continue to WhatsApp Booking
                  </button>

                  <p className="mt-3 text-xs leading-5 text-[#655870]">
                    Your details are not stored on this website. Review the appointment request in WhatsApp and send it to the clinic.
                  </p>
                </form>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <a
                    href={whatsappLinks.appointment}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-[#e7dced] bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#8055b5] hover:shadow-lg hover:shadow-purple-950/10"
                  >
                    <p className="text-base font-bold text-[#35145e] group-hover:text-[#542580]">
                      {dict.contact.appointmentCardTitle}
                    </p>
                    <p className="mt-1.5 text-sm text-[#655870]">
                      {dict.contact.appointmentCardDescription}
                    </p>
                  </a>

                  <a
                    href={whatsappLinks.training}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-[#e7dced] bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#8055b5] hover:shadow-lg hover:shadow-purple-950/10"
                  >
                    <p className="text-base font-bold text-[#35145e] group-hover:text-[#542580]">
                      {dict.contact.trainingCardTitle}
                    </p>
                    <p className="mt-1.5 text-sm text-[#655870]">
                      {dict.contact.trainingCardDescription}
                    </p>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqAccordion
        eyebrow={language === "ta" ? "தொடர்பு கேள்விகள்" : "Location & Booking FAQs"}
        title={
          language === "ta"
            ? "நேரங்கள் மற்றும் முன்பதிவு பற்றிய கேள்விகள்"
            : "Questions About Location, Hours & Booking"
        }
        description={
          language === "ta"
            ? "மதுரை ஐயர் பங்களா மைய அமைவிடம், நேரங்கள் மற்றும் வாட்ஸ்அப் முன்பதிவு குறித்த விவரங்கள்."
            : "Quick factual answers before visiting Nisha Acupuncture Clinic & NTC Therapy Centre in Madurai."
        }
        faqs={contactFaqs}
      />
    </div>
  );
}
