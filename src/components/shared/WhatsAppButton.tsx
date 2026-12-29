"use client";

import { useLanguage } from "@/components/shared/LanguageProvider";
import { whatsappLinks } from "@/lib/whatsapp";

export default function WhatsAppButton() {
  const { dict } = useLanguage();

  return (
    <a
      href={whatsappLinks.general}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.whatsapp.ariaLabel}
      title={dict.whatsapp.title}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:bg-[#1ebe5a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#542580]"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M20.52 3.48A11.8 11.8 0 0 0 12.13 0C5.58 0 .25 5.32.25 11.87c0 2.09.55 4.13 1.6 5.92L.15 24l6.37-1.67a11.88 11.88 0 0 0 5.61 1.42h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.23-6.15-3.5-8.39ZM12.14 21.7a9.85 9.85 0 0 1-5.02-1.37l-.36-.21-3.78.99 1.01-3.68-.23-.38a9.8 9.8 0 0 1-1.51-5.18c0-5.42 4.42-9.84 9.86-9.84a9.78 9.78 0 0 1 6.97 2.89 9.8 9.8 0 0 1 2.88 6.98c0 5.43-4.42 9.85-9.82 9.85Zm5.4-7.37c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.8-1.68-2.1-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.68-1.63-.93-2.23-.24-.58-.5-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.28.3-1.05 1.02-1.05 2.5 0 1.48 1.08 2.9 1.23 3.1.15.2 2.12 3.24 5.13 4.54.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
      </svg>
    </a>
  );
}
