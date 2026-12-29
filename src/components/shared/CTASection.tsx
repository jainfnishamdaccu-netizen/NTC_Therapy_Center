"use client";

import Button from "@/components/ui/Button";
import ClinicIcon3D from "@/components/ui/ClinicIcon3D";
import Reveal from "@/components/ui/Reveal";
import { whatsappLinks } from "@/lib/whatsapp";

interface CTASectionProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref?: string;
  secondaryLabel: string;
  secondaryHref?: string;
  secondaryExternal?: boolean;
  className?: string;
}

export default function CTASection({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref = whatsappLinks.general,
  secondaryExternal = true,
  className = "",
}: CTASectionProps) {
  return (
    <section className={`section-padding ${className}`}>
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#35145e] via-[#542580] to-[#8055b5] px-6 py-14 text-center shadow-xl shadow-purple-950/15 sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#d8bfff]/15 blur-3xl" />
            <div className="pointer-events-none absolute left-8 top-8 hidden md:block">
              <ClinicIcon3D name="leaf" size="md" float floatDelay={0} />
            </div>
            <div className="pointer-events-none absolute bottom-8 right-8 hidden md:block">
              <ClinicIcon3D name="flower" size="md" float floatDelay={1.2} />
            </div>

            <div className="relative mx-auto max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5d3ff] sm:text-sm">
                {eyebrow}
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                {title}
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-purple-100 sm:text-lg sm:leading-8">
                {description}
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button href={primaryHref} variant="white" size="lg">
                  {primaryLabel}
                </Button>
                <Button
                  href={secondaryHref}
                  external={secondaryExternal}
                  variant="outline-white"
                  size="lg"
                >
                  {secondaryLabel}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
