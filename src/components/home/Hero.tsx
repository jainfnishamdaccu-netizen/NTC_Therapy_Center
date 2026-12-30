"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clinicInfo, heroSlides } from "@/data/clinic";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Button from "@/components/ui/Button";
import ClinicIcon3D from "@/components/ui/ClinicIcon3D";

const SLIDE_INTERVAL_MS = 5000;

export default function Hero() {
  const { t, dict, language } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = heroSlides.length;

  const goTo = useCallback(
    (index: number) => {
      setCurrent((index + slideCount) % slideCount);
    },
    [slideCount]
  );

  const nextSlide = useCallback(() => goTo(current + 1), [current, goTo]);
  const prevSlide = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;

    let timer: ReturnType<typeof setInterval> | null = null;

    const start = () => {
      if (!timer && document.visibilityState === "visible") {
        timer = setInterval(() => {
          setCurrent((prev) => (prev + 1) % slideCount);
        }, SLIDE_INTERVAL_MS);
      }
    };

    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === "hidden") stop();
      else start();
    };

    start();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      stop();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [prefersReducedMotion, isPaused, slideCount]);

  const activeSlide = heroSlides[current];

  return (
    <section
      aria-roledescription="carousel"
      aria-label={language === "ta" ? "மருத்துவமனை சிறப்பம்சங்கள்" : "Clinic highlights slider"}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-[#241333]"
    >
      <div className="relative h-[400px] w-full overflow-hidden sm:h-[480px] lg:h-[600px]">
        {/* Banner Images */}
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={activeSlide.id}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0 h-full w-full"
          >
            <Image
              src={activeSlide.image}
              alt={t(activeSlide.alt)}
              fill
              quality={70}
              priority={current === 0}
              fetchPriority={current === 0 ? "high" : undefined}
              loading={current === 0 ? "eager" : "lazy"}
              sizes="100vw"
              className="object-cover object-[center_20%] sm:object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Balanced Purple Gradient Overlays for Readability */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#241333]/88 via-[#35145e]/62 to-[#35145e]/22" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241333]/70 via-transparent to-[#241333]/15" />

        {/* Content */}
        <div className="container relative z-10 flex h-full flex-col justify-center pb-14 pt-8 text-white sm:pb-16 sm:pt-12">
          <div className="max-w-3xl" aria-live="polite">
            <span className="mb-3 inline-flex w-fit rounded-full border border-white/30 bg-white/12 px-3.5 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-md sm:mb-5 sm:px-4 sm:py-1.5 sm:text-sm">
              {t(activeSlide.eyebrow)}
            </span>

            {current === 0 ? (
              <h1 className="line-clamp-3 text-2xl font-bold leading-[1.16] tracking-tight sm:text-4xl lg:text-6xl">
                {t(activeSlide.heading)}
              </h1>
            ) : (
              <h2 className="line-clamp-3 text-2xl font-bold leading-[1.16] tracking-tight sm:text-4xl lg:text-6xl">
                {t(activeSlide.heading)}
              </h2>
            )}

            <p className="mt-3 line-clamp-3 max-w-2xl text-sm leading-6 text-white/90 sm:mt-5 sm:text-base sm:leading-7 lg:text-lg lg:leading-8">
              {t(activeSlide.subheading)}
            </p>

            <div className="mt-5 flex flex-wrap gap-3 sm:mt-7 sm:gap-4">
              <Button href="/contact" variant="white" size="md">
                {dict.home.heroPrimaryCta}
              </Button>
              <Button href="/services" variant="outline-white" size="md">
                {dict.home.heroSecondaryCta}
              </Button>
            </div>

            <div className="mt-6 hidden max-w-xl grid-cols-3 gap-4 border-t border-white/25 pt-5 sm:grid lg:mt-10">
              <div>
                <strong className="block text-lg font-bold lg:text-2xl">
                  {clinicInfo.practitioner.experienceLabel}
                </strong>
                <span className="mt-0.5 block text-xs text-white/80 lg:text-sm">
                  {dict.home.statExperienceLabel}
                </span>
              </div>
              <div>
                <strong className="block text-lg font-bold lg:text-2xl">
                  {clinicInfo.location.city}
                </strong>
                <span className="mt-0.5 block text-xs text-white/80 lg:text-sm">
                  {clinicInfo.location.area}
                </span>
              </div>
              <div>
                <strong className="block text-lg font-bold lg:text-2xl">
                  10 AMâ€“10 PM
                </strong>
                <span className="mt-0.5 block text-xs text-white/80 lg:text-sm">
                  {dict.home.statDaysLabel}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle floating decorative 3D wellness icon (desktop only) */}
        <div className="pointer-events-none absolute right-14 top-12 z-10 hidden lg:block">
          <ClinicIcon3D name="yinyang" size="lg" float floatDelay={0.2} />
        </div>

        {/* Previous / Next Controls */}
        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-20 hidden items-center justify-between px-4 sm:flex lg:px-6">
          <button
            type="button"
            onClick={() => {
              setIsPaused(true);
              prevSlide();
            }}
            aria-label={language === "ta" ? "முந்தைய ஸ்லைடு" : "Previous slide"}
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#241333]/55 text-white backdrop-blur-md transition hover:bg-[#542580] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPaused(true);
              nextSlide();
            }}
            aria-label={language === "ta" ? "அடுத்த ஸ்லைடு" : "Next slide"}
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#241333]/55 text-white backdrop-blur-md transition hover:bg-[#542580] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Bottom Pagination Dots & Mobile Controls */}
        <div className="absolute bottom-5 left-0 right-0 z-20 flex items-center justify-center gap-3 px-4">
          <button
            type="button"
            onClick={() => {
              setIsPaused(true);
              prevSlide();
            }}
            aria-label={language === "ta" ? "முந்தைய ஸ்லைடு" : "Previous slide"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#241333]/60 text-white backdrop-blur-sm sm:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="flex items-center gap-0 rounded-full bg-[#241333]/50 px-3 py-2 backdrop-blur-md">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  setIsPaused(true);
                  goTo(index);
                }}
                aria-label={language === "ta" ? `ஸ்லைடு ${index + 1} க்குச் செல்லவும்` : `Go to slide ${index + 1}`}
                aria-current={current === index ? "true" : undefined}
                className="group grid h-6 w-6 shrink-0 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2.5 rounded-full transition-all ${
                    current === index
                      ? "w-7 bg-white"
                      : "w-2.5 bg-white/45 group-hover:bg-white/75"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setIsPaused(true);
              nextSlide();
            }}
            aria-label={language === "ta" ? "அடுத்த ஸ்லைடு" : "Next slide"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#241333]/60 text-white backdrop-blur-sm sm:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
