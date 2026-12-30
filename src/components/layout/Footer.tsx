"use client";

import Image from "next/image";
import Link from "next/link";
import { clinicInfo, navLinks, clinicOnlineProfiles } from "@/data/clinic";
import { whatsappLinks } from "@/lib/whatsapp";
import { useLanguage } from "@/components/shared/LanguageProvider";

export default function Footer() {
  const { t, dict, language } = useLanguage();

  return (
    <footer className="bg-[#251c30] text-white">
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link
            href="/"
            aria-label={`${clinicInfo.name} ${dict.nav.home}`}
            className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-300"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
              <Image
                src={clinicInfo.logo.src}
                alt={clinicInfo.logo.alt}
                width={64}
                height={64}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                {clinicInfo.shortName} Clinic
              </h2>
              <p className="mt-0.5 text-xs text-purple-200">
                & {clinicInfo.brandCode} Therapy Centre
              </p>
            </div>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-7 text-purple-100/80">
            {dict.footer.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-200">
            {dict.footer.quickLinks}
          </h3>
          <nav
            className="mt-4 flex flex-col gap-2.5"
            aria-label={dict.footer.quickLinks}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="w-fit text-sm text-purple-100/80 transition-colors hover:text-white"
              >
                {t(link.label)}
              </Link>
            ))}
          </nav>
                  <section className="mt-7">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-200">
              {language === "ta" ? "எங்கள் ஆன்லைன் பக்கங்கள்" : "Find Us Online"}
            </h3>
            <nav className="mt-4 flex flex-col gap-2.5" aria-label={language === "ta" ? "ஆன்லைன் பக்கங்கள்" : "Clinic online profiles"}>
              {clinicOnlineProfiles.map((profile) => (
                <a
                  key={profile.href}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit text-sm text-purple-100/80 transition-colors hover:text-white"
                >
                  {profile.label}
                </a>
              ))}
            </nav>
          </section></div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-200">
            {dict.footer.clinicHours}
          </h3>
          <div className="mt-4 space-y-2.5 text-sm text-purple-100/80">
            <p className="font-medium text-white">{clinicInfo.hours.daily}</p>
            <p>{dict.footer.openDays}</p>
            <p>{dict.footer.weeklyHoliday}</p>
            <p className="pt-1 text-xs text-purple-200/75">
              {clinicInfo.practitioner.trainingCollaboration}
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-200">
            {dict.footer.visitClinic}
          </h3>
          <address className="mt-4 space-y-2.5 text-sm not-italic leading-6 text-purple-100/80">
            <p>
              {clinicInfo.location.area}, {clinicInfo.location.city},{" "}
              {clinicInfo.location.state}
            </p>
            <p>{clinicInfo.location.landmark}</p>
            <p>
              <a
                href={clinicInfo.contact.phoneHref}
                className="font-medium text-white transition-colors hover:text-purple-200"
              >
                {clinicInfo.contact.phoneDisplay}
              </a>
            </p>
          </address>

          <a
            href={whatsappLinks.general}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex rounded-full border border-purple-300/40 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 hover:text-white"
          >
            {dict.footer.whatsappUs}
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-3 py-5 text-xs text-purple-100/65 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {clinicInfo.name}. {dict.footer.rightsReserved}
          </p>
          <p className="max-w-xl text-purple-100/60 md:text-right">
            {dict.footer.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
