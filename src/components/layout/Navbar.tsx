"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clinicInfo, navLinks } from "@/data/clinic";
import { whatsappLinks } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/shared/LanguageProvider";
import LanguageToggle from "@/components/shared/LanguageToggle";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const pathname = usePathname();
  const { t, dict } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7dced] bg-white/95 backdrop-blur-md">
      <div className="container flex items-center justify-between gap-3 py-3">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#542580]"
          aria-label={`${clinicInfo.name} ${dict.nav.home}`}
        >
          <Image
            src={clinicInfo.logo.src}
            alt={clinicInfo.logo.alt}
            width={56}
            height={56}
            priority
            className="h-11 w-11 shrink-0 object-contain sm:h-13 sm:w-13"
          />

          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-bold text-[#35145e] sm:text-base">
              {clinicInfo.shortName}
            </p>
            <p className="truncate text-[11px] text-[#655870] sm:text-xs">
              {clinicInfo.subtitle}
            </p>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:gap-1.5 md:flex"
          aria-label={dict.nav.mainNavLabel}
        >
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#542580]",
                  isActive
                    ? "bg-[#ede5f7] font-semibold text-[#542580]"
                    : "text-[#51445d] hover:bg-[#f5effa] hover:text-[#542580]"
                )}
              >
                {t(link.label)}
              </Link>
            );
          })}

          <div className="ml-2 flex items-center gap-2.5">
            <LanguageToggle />
            <a
              href={whatsappLinks.appointment}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-full bg-[#542580] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#35145e] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8055b5]"
            >
              {dict.nav.bookAppointment}
            </a>
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
