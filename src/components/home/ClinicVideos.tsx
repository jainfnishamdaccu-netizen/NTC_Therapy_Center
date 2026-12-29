"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useLanguage } from "@/components/shared/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { LocalizedText } from "@/types";

interface ClinicVideoItem {
  id: string;
  src: string;
  title: LocalizedText;
  description: LocalizedText;
  category: LocalizedText;
}

const clinicVideos: ClinicVideoItem[] = [
  {
    id: "leg-pain-awareness",
    src: "/videos/nisha-clinic-leg-pain-awareness-madurai.mp4",
    category: { en: "Wellness Awareness", ta: "நல்வாழ்வு விழிப்புணர்வு" },
    title: {
      en: "Understanding Nighttime Leg Pain",
      ta: "இரவு நேர கால் வலி விழிப்புணர்வு",
    },
    description: {
      en: "Dr. M. Jainfnisha shares educational awareness on nighttime calf discomfort and leg cramps.",
      ta: "இரவு நேர கால் வலி மற்றும் தசைப்பிடிப்பு குறித்து டாக்டர் எம். ஜைன்ஃப்நிஷாவின் விழிப்புணர்வுப் பதிவு.",
    },
  },
  {
    id: "respiratory-awareness",
    src: "/videos/nisha-clinic-respiratory-copd-awareness-madurai.mp4",
    category: { en: "Seasonal Care", ta: "பருவகால விழிப்புணர்வு" },
    title: {
      en: "Respiratory & COPD Awareness",
      ta: "சுவாச நலம் & COPD விழிப்புணர்வு",
    },
    description: {
      en: "An informational awareness note discussing seasonal breathing comfort and respiratory wellness.",
      ta: "பருவகால சுவாச சிரமங்கள் மற்றும் COPD குறித்த தகவல் விழிப்புணர்வுப் பதிவு.",
    },
  },
  {
    id: "womens-wellness",
    src: "/videos/nisha-clinic-womens-wellness-awareness-madurai.mp4",
    category: { en: "Health Education", ta: "சுகாதார கல்வி" },
    title: {
      en: "Listening to Your Body's Signals",
      ta: "உடல் அறிகுறிகளைப் புரிந்துகொள்ளுதல்",
    },
    description: {
      en: "A short educational video encouraging women to stay mindful of everyday body signals.",
      ta: "பெண்கள் தங்கள் உடல் சொல்லும் அறிகுறிகளைப் புரிந்துகொள்வதற்கான விழிப்புணர்வுக் காணொளி.",
    },
  },
];

const videoPoster =
  "/images/doctor/dr-jainfnisha-acupuncture-practitioner-madurai-poster.jpeg";

function VideoCard({ video }: { video: ClinicVideoItem }) {
  const { t, language } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

useEffect(() => {
  const el = videoRef.current;
  if (!el) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    },
    { rootMargin: "200px" }
  );

  observer.observe(el);

  return () => observer.disconnect();
}, []);

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && el.paused) {
      el.play().catch(() => {});
    }
  };

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#e7dced] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#cdb7e5] hover:shadow-xl hover:shadow-purple-950/10">
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#241333]">
        {!hasError ? (
          <video
            ref={videoRef}
            src={isVisible ? video.src : undefined}
            poster={isVisible ? videoPoster : undefined}
            autoPlay={isVisible && !prefersReducedMotion}
            muted
            loop
            playsInline
            preload={isVisible ? "metadata" : "none"}
            onError={() => setHasError(true)}
            aria-label={t(video.title)}
            className="h-full w-full object-cover"
          >
            {language === "ta"
              ? "உங்கள் உலாவி இந்த காணொளியை இயக்க ஆதரிக்கவில்லை."
              : "Your browser does not support HTML5 video playback."}
          </video>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
            <p className="text-sm font-medium text-purple-100">
              {language === "ta"
                ? "காணொளியை ஏற்ற முடியவில்லை."
                : "Video could not be loaded right now."}
            </p>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#241333]/65 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#542580] shadow-sm">
          {t(video.category)}
        </span>

        {!hasError && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={
              isMuted
                ? language === "ta"
                  ? "ஒலியை இயக்கவும்"
                  : "Unmute video"
                : language === "ta"
                  ? "ஒலியை நிறுத்தவும்"
                  : "Mute video"
            }
            className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#241333]/70 text-white backdrop-blur-md transition hover:bg-[#542580] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isMuted ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-[#35145e]">{t(video.title)}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-[#655870]">
          {t(video.description)}
        </p>
      </div>
    </article>
  );
}

export default function ClinicVideos() {
  const { language } = useLanguage();

  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="clinic-videos-heading"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow={
              language === "ta"
                ? "விழிப்புணர்வுக் காணொளிகள்"
                : "Wellness Awareness Videos"
            }
            title={
              language === "ta"
                ? "டாக்டர் எம். ஜைன்ஃப்நிஷாவின் விழிப்புணர்வுப் பதிவுகள்"
                : "Insights From Dr. M. Jainfnisha"
            }
            description={
              language === "ta"
                ? "நல்வாழ்வு குறித்த குறுகிய கல்வி மற்றும் விழிப்புணர்வுக் காணொளிகள். இவை தகவல் நோக்கத்திற்கானவை மட்டுமே; மருத்துவ ஆலோசனைக்கு மாற்று அல்ல."
                : "Short educational awareness reels shared by the clinic. Videos play muted by default; tap the sound icon to listen."
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {clinicVideos.map((video, index) => (
            <Reveal key={video.id} delay={index * 0.08}>
              <VideoCard video={video} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
