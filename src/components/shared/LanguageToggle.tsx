"use client";

import { useLanguage } from "./LanguageProvider";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  className?: string;
}

export default function LanguageToggle({ className }: LanguageToggleProps) {
  const { language, setLanguage, dict } = useLanguage();

  return (
    <div
      role="group"
      aria-label={dict.nav.languageSelection}
      className={cn(
        "inline-flex items-center rounded-full border border-[#e7dced] bg-[#f5effa] p-0.5 text-xs font-semibold",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={cn(
          "rounded-full px-2.5 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#542580]",
          language === "en"
            ? "bg-[#542580] text-white"
            : "text-[#542580] hover:bg-[#ede5f7]"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("ta")}
        aria-pressed={language === "ta"}
        className={cn(
          "rounded-full px-2.5 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#542580]",
          language === "ta"
            ? "bg-[#542580] text-white"
            : "text-[#542580] hover:bg-[#ede5f7]"
        )}
      >
        தமிழ்
      </button>
    </div>
  );
}
