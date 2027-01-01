import type { LocalizedText } from "@/types";

export interface BookImage {
  src: string;
  alt: LocalizedText;
}

export interface BookItem {
  id: "hijama" | "salt";
  slug: string;
  tamilTitle: string;
  englishTitle: string;
  subtitle?: LocalizedText;
  author: LocalizedText;
  badge: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText[];
  highlights: LocalizedText[];
  priceDisplay?: LocalizedText;
  seoTitle: string;
  seoDescription: string;
  whatsappTitle: string;
  images: BookImage[];
}

export const booksSectionCopy = {
  eyebrow: {
    en: "Publications · Tamil Books",
    ta: "நூல் வெளியீடுகள் · தமிழ் நூல்கள்",
  },
  title: {
    en: "Books by Dr. M. Jainfnisha",
    ta: "டாக்டர் எம். ஜைன்ஃப்நிஷா எழுதிய நூல்கள்",
  },
  description: {
    en: "Educational Tamil books exploring traditional Hijama cupping therapy, naturopathy, acupuncture, and holistic wellness principles.",
    ta: "பாரம்பரிய ஹிஜாமா கப்பிங் சிகிச்சை, இயற்கை மருத்துவம், அக்குபஞ்சர் மற்றும் முழுமையான நல்வாழ்வுக் கோட்பாடுகளை விளக்கும் கல்வி சார்ந்த தமிழ் நூல்கள்.",
  },
  viewDetails: {
    en: "View Book Details",
    ta: "நூல் விவரங்களைப் பார்க்க",
  },
  enquireWhatsApp: {
    en: "Enquire on WhatsApp",
    ta: "வாட்ஸ்அப்பில் விசாரிக்க",
  },
  highlightsLabel: {
    en: "Key Highlights",
    ta: "முக்கிய சிறப்பம்சங்கள்",
  },
  backToBooks: {
    en: "Back to Books",
    ta: "நூல்கள் பகுதிக்குத் திரும்ப",
  },
  otherBookLabel: {
    en: "Also by Dr. M. Jainfnisha",
    ta: "டாக்டர் எம். ஜைன்ஃப்நிஷாவின் மற்றொரு நூல்",
  },
  authorLabel: {
    en: "Author",
    ta: "ஆசிரியர்",
  },
  educationalNote: {
    en: "Educational resource for informational purposes. Not a substitute for professional medical diagnosis or treatment. Contact the clinic on WhatsApp for availability and enquiry details.",
    ta: "தகவல் மற்றும் கல்விப் பயன்பாட்டிற்கான நூல். இது தொழில்முறை மருத்துவ ஆலோசனை அல்லது சிகிச்சைக்கு மாற்றாகாது. கிடைக்கும் நிலை மற்றும் விவரங்களுக்கு வாட்ஸ்அப்பில் தொடர்பு கொள்ளவும்.",
  },
  ctaHelper: {
    en: "For availability and enquiry details, message us directly on WhatsApp.",
    ta: "கிடைக்கும் நிலை மற்றும் விவரங்களுக்கு வாட்ஸ்அப்பில் எங்களைத் தொடர்பு கொள்ளவும்.",
  },
} as const;

export const books: BookItem[] = [
  {
    id: "hijama",
    slug: "/hijama-cupping-therapy-tamil-book-dr-zainab-nisha",
    tamilTitle: "ஹிஜாமா (குருதி உறிஞ்சி எடுத்தல்)",
    englishTitle: "Hijama Cupping Therapy – First Time in Tamil",
    author: {
      en: "Dr. M. Jainfnisha, M.D. (Acu)",
      ta: "டாக்டர் எம். ஜைன்ஃப்நிஷா, M.D. (Acu)",
    },
    badge: {
      en: "First Time in Tamil",
      ta: "முதல் முறையாக தமிழில்",
    },
    shortDescription: {
      en: "Discover the ancient holistic healing science of Hijama (Cupping Therapy), explained clearly in Tamil by an experienced acupuncture physician.",
      ta: "அனுபவம் வாய்ந்த அக்குபஞ்சர் மருத்துவரால் எளிய தமிழில் விளக்கப்பட்ட பாரம்பரிய ஹிஜாமா (குருதி உறிஞ்சி எடுத்தல்) கப்பிங் சிகிச்சை அறிவியல்.",
    },
    description: [
      {
        en: "Discover the ancient holistic healing science of Hijama (Cupping Therapy), explained clearly in Tamil.",
        ta: "பாரம்பரிய முழுமையான நல்வாழ்வு அறிவியலான ஹிஜாமா (குருதி உறிஞ்சி எடுத்தல்) கப்பிங் சிகிச்சையைத் தெளிவான தமிழில் அறிந்துகொள்ளுங்கள்.",
      },
      {
        en: "Written by experienced acupuncture physician Dr. M. Jainfnisha, M.D. (Acu), this book introduces traditional cupping therapy concepts in an accessible and informative way.",
        ta: "அனுபவம் வாய்ந்த அக்குபஞ்சர் மருத்துவர் டாக்டர் எம். ஜைன்ஃப்நிஷா, M.D. (Acu) அவர்கள் எழுதிய இந்த நூல், பாரம்பரிய கப்பிங் சிகிச்சைக் கோட்பாடுகளை எளிமையாகவும் பயனுள்ள முறையிலும் அறிமுகப்படுத்துகிறது.",
      },
      {
        en: "Designed for holistic health practitioners, acupuncture students, alternative therapy learners, and readers interested in traditional wellness practices.",
        ta: "முழுமையான நலவாழ்வுப் பயிற்சியாளர்கள், அக்குபஞ்சர் மாணவர்கள், மாற்று சிகிச்சை கற்போர் மற்றும் பாரம்பரிய நல்வாழ்வு முறைகளில் ஆர்வமுள்ள வாசகர்களுக்காக உருவாக்கப்பட்டுள்ளது.",
      },
    ],
    highlights: [
      {
        en: "A specialized Tamil resource on Hijama and cupping therapy.",
        ta: "ஹிஜாமா மற்றும் கப்பிங் சிகிச்சை குறித்த சிறப்புத் தமிழ் நூல்.",
      },
      {
        en: "Clinical perspective from an experienced acupuncture physician.",
        ta: "அனுபவம் வாய்ந்த அக்குபஞ்சர் மருத்துவரின் நடைமுறைப் பார்வை.",
      },
      {
        en: "Introduction to the principles and foundational knowledge of cupping therapy.",
        ta: "கப்பிங் சிகிச்சையின் அடிப்படைக் கோட்பாடுகள் மற்றும் அறிமுக அறிவு.",
      },
      {
        en: "Useful educational resource for holistic therapy learners and practitioners.",
        ta: "மாற்று சிகிச்சை கற்போர் மற்றும் பயிற்சியாளர்களுக்குப் பயனுள்ள கல்வி ஆதாரம்.",
      },
    ],
    seoTitle: "Hijama Cupping Therapy Book in Tamil | Dr. M. Jainfnisha",
    priceDisplay: {
      en: "₹120",
      ta: "₹120",
    },
    seoDescription:
      "Explore Hijama (குருதி உறிஞ்சி எடுத்தல்) in Tamil. Written by Dr. M. Jainfnisha, M.D. (Acu), an educational guide to traditional cupping therapy.",
    whatsappTitle:
      "Hijama Cupping Therapy – First Time in Tamil (ஹிஜாமா: குருதி உறிஞ்சி எடுத்தல்)",
    images: [
      {
        src: "/images/books/webp/hijama-tamil-book-front-cover-dr-zainab-nisha.webp",
        alt: {
          en: "Front cover of the Tamil Hijama book by Dr. M. Jainfnisha, M.D. (Acu).",
          ta: "டாக்டர் எம். ஜைன்ஃப்நிஷா, M.D. (Acu) எழுதிய தமிழ் ஹிஜாமா நூலின் முன் அட்டை.",
        },
      },
      {
        src: "/images/books/webp/hijama-tamil-book-cupping-equipment-dr-zainab-nisha.webp",
        alt: {
          en: "Tamil Hijama cupping therapy book with cupping therapy equipment.",
          ta: "கப்பிங் சிகிச்சை உபகரணங்களுடன் தமிழ் ஹிஜாமா கப்பிங் சிகிச்சை நூல்.",
        },
      },
      {
        src: "/images/books/webp/hijama-tamil-book-title-author-closeup.webp",
        alt: {
          en: "Close-up of the Tamil title and author details on the Hijama book cover.",
          ta: "ஹிஜாமா நூல் அட்டையில் உள்ள தமிழ் தலைப்பு மற்றும் ஆசிரியர் விவரங்களின் நெருக்கப் படம்.",
        },
      },
    ],
  },
  {
    id: "salt",
    slug: "/salt-the-hidden-healer-uppu-tamil-naturopathy-book",
    tamilTitle: "உப்பு: மறைந்திருக்கும் இயற்கை சிகிச்சை ஆற்றல்",
    englishTitle: "Salt: The Hidden Healer",
    subtitle: {
      en: "Naturopathy, Acupuncture & Lifestyle Secrets in Tamil",
      ta: "இயற்கை மருத்துவம், அக்குபஞ்சர் மற்றும் வாழ்வியல் ரகசியங்கள்",
    },
    author: {
      en: "Dr. M. Jainfnisha, M.D. (Acu)",
      ta: "டாக்டர் எம். ஜைன்ஃப்நிஷா, M.D. (Acu)",
    },
    badge: {
      en: "Naturopathy & Acupuncture",
      ta: "இயற்கை மருத்துவம் & அக்குபஞ்சர்",
    },
    shortDescription: {
      en: "Explore the traditional wellness perspectives and therapeutic knowledge associated with everyday salt through naturopathy, acupuncture, and lifestyle wisdom.",
      ta: "இயற்கை மருத்துவம், அக்குபஞ்சர் மற்றும் வாழ்வியல் ஞானத்தின் வழியே அன்றாட உப்புடன் தொடர்புடைய பாரம்பரிய நல்வாழ்வுக் கண்ணோட்டங்களை அறிந்துகொள்ளுங்கள்.",
    },
    description: [
      {
        en: "Explore the traditional wellness perspectives and therapeutic knowledge associated with everyday salt through naturopathy, acupuncture, and lifestyle wisdom.",
        ta: "இயற்கை மருத்துவம், அக்குபஞ்சர் மற்றும் வாழ்வியல் ஞானத்தின் வழியே அன்றாட உப்புடன் தொடர்புடைய பாரம்பரிய நல்வாழ்வுக் கண்ணோட்டங்களையும் சிகிச்சை அறிவையும் அறிந்துகொள்ளுங்கள்.",
      },
      {
        en: "In this Tamil book, Dr. M. Jainfnisha, M.D. (Acu), introduces readers to holistic wellness concepts and traditional natural-health knowledge.",
        ta: "இந்தத் தமிழ் நூலில், டாக்டர் எம். ஜைன்ஃப்நிஷா, M.D. (Acu) அவர்கள் முழுமையான நல்வாழ்வுக் கோட்பாடுகளையும் பாரம்பரிய இயற்கை நல அறிவையும் வாசகர்களுக்கு அறிமுகப்படுத்துகிறார்.",
      },
      {
        en: "The book brings together perspectives on naturopathy, acupuncture, traditional elemental principles, and lifestyle practices in an accessible format for Tamil readers.",
        ta: "இயற்கை மருத்துவம், அக்குபஞ்சர், ஐம்பூத தத்துவங்கள் மற்றும் வாழ்வியல் முறைகள் குறித்த பார்வைகளைத் தமிழ் வாசகர்களுக்கு எளிதில் புரியும் வகையில் இந்நூல் தொகுத்து வழங்குகிறது.",
      },
    ],
    highlights: [
      {
        en: "Traditional perspectives on natural and rock salts.",
        ta: "இயற்கை மற்றும் பாறை உப்புகள் குறித்த பாரம்பரியப் பார்வைகள்.",
      },
      {
        en: "Naturopathy and holistic wellness concepts.",
        ta: "இயற்கை மருத்துவம் மற்றும் முழுமையான நல்வாழ்வுக் கோட்பாடுகள்.",
      },
      {
        en: "Acupuncture and lifestyle-related knowledge.",
        ta: "அக்குபஞ்சர் மற்றும் வாழ்வியல் தொடர்பான அறிவு.",
      },
      {
        en: "Five-element and holistic balance perspectives.",
        ta: "ஐம்பூத மற்றும் முழுமையான சமநிலைக் கண்ணோட்டங்கள்.",
      },
      {
        en: "Educational Tamil resource for wellness learners and general readers.",
        ta: "நல்வாழ்வு கற்போர் மற்றும் பொது வாசகர்களுக்கான கல்வி சார்ந்த தமிழ் நூல்.",
      },
    ],
    seoTitle: "Salt: The Hidden Healer (உப்பு) Tamil Book | Dr. M. Jainfnisha",
    seoDescription:
      "Discover Salt: The Hidden Healer (உப்பு: மறைந்திருக்கும் இயற்கை சிகிச்சை ஆற்றல்) by Dr. M. Jainfnisha, M.D. (Acu), a Tamil guide to naturopathy and acupuncture.",
    whatsappTitle:
      "Salt: The Hidden Healer (உப்பு: மறைந்திருக்கும் இயற்கை சிகிச்சை ஆற்றல்)",
    images: [
      {
        src: "/images/books/webp/salt-the-hidden-healer-uppu-tamil-book-front-cover.webp",
        alt: {
          en: "Front cover of Salt: The Hidden Healer by Dr. M. Jainfnisha.",
          ta: "டாக்டர் எம். ஜைன்ஃப்நிஷா எழுதிய உப்பு: மறைந்திருக்கும் இயற்கை சிகிச்சை ஆற்றல் நூலின் முன் அட்டை.",
        },
      },
      {
        src: "/images/books/webp/salt-the-hidden-healer-uppu-tamil-book-naturopathy.webp",
        alt: {
          en: "Tamil Salt book styled with naturopathy and acupressure-related objects.",
          ta: "இயற்கை மருத்துவம் மற்றும் நல்வாழ்வுப் பொருட்களுடன் கூடிய தமிழ் உப்பு நூல்.",
        },
      },
      {
        src: "/images/books/webp/salt-the-hidden-healer-uppu-tamil-book-closeup.webp",
        alt: {
          en: "Close-up of the book cover artwork, Tamil title, and author details.",
          ta: "நூல் அட்டை வடிவமைப்பு, தமிழ் தலைப்பு மற்றும் ஆசிரியர் விவரங்களின் நெருக்கப் படம்.",
        },
      },
    ],
  },
];

export function getBookById(id: BookItem["id"]): BookItem {
  return books.find((book) => book.id === id) ?? books[0];
}
