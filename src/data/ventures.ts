import type { LocalizedText } from "@/types";

export interface VentureItem {
  id: string;
  number: string;
  name: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  brandMark: string;
  href?: string;
  ctaLabel: LocalizedText;
  whatsappTopic?: string;
  textBrand?: boolean;
}

export const venturesSectionCopy = {
  eyebrow: {
    en: "Our Ecosystem · Six Ventures",
    ta: "எங்கள் முயற்சிகள் · ஆறு பிரிவுகள்",
  },
  title: {
    en: "Six Ventures of Healing, Education & Wellness",
    ta: "சிகிச்சை, கல்வி மற்றும் நல்வாழ்வின் ஆறு முயற்சிகள்",
  },
  description: {
    en: "Explore the six complementary initiatives led by Dr. M. Zainab Nisha, M.D. (Acu) — uniting traditional clinical care, practitioner training, herbal products, Tamil publications, and holistic wellness frameworks.",
    ta: "பாரம்பரிய சிகிச்சை, பயிற்சி, மூலிகை தயாரிப்புகள், தமிழ் நூல்கள் மற்றும் முழுமையான நல்வாழ்வு முறைகளை ஒருங்கிணைக்கும் டாக்டர் எம். ஜைனப் நிஷா அவர்களின் ஆறு முயற்சிகள்.",
  },
} as const;

export const ventures: VentureItem[] = [
  {
    id: "nisha-acupuncture-clinic",
    number: "01",
    name: {
      en: "Nisha Acupuncture Clinic",
      ta: "நிஷா அக்குபஞ்சர் கிளினிக்",
    },
    category: {
      en: "Clinical Care",
      ta: "மருத்துவப் பராமரிப்பு",
    },
    description: {
      en: "Traditional acupuncture, TCM pulse diagnosis, wet & dry cupping, pain management, moxibustion, salt & steam wellness, Bach Flower Remedies, and EFT tapping consultations in Madurai.",
      ta: "மதுரையில் அக்குபஞ்சர், TCM நாடி பரிசோதனை, ஈர & உலர் கப்பிங், வலி மேலாண்மை, மோக்ஸிபஸ்டியன், உப்பு & ஆவி நல்வாழ்வு, பாக் மலர் தீர்வுகள் மற்றும் EFT டாப்பிங் சேவைகள்.",
    },
    brandMark: "NAC",
    href: "/services",
    ctaLabel: {
      en: "Explore Services",
      ta: "சேவைகளைப் பார்க்க",
    },
  },
  {
    id: "ntc-atama-training",
    number: "02",
    name: {
      en: "NTC Therapy Centre / ATAMA Training Institute",
      ta: "NTC சிகிச்சை மையம் / ATAMA பயிற்சி நிறுவனம்",
    },
    category: {
      en: "Practitioner Education",
      ta: "பயிற்சி & கல்வி",
    },
    description: {
      en: "Structured Diploma, Master Diploma, and M.D. tracks, workshops, and NLP life coach training programmes offered in collaboration with ATAMA Training Institute.",
      ta: "ATAMA பயிற்சி நிறுவனத்துடன் இணைந்து டிப்ளமோ, மாஸ்டர் டிப்ளமோ, M.D. பயிற்சிகள், பயிலரங்குகள் மற்றும் NLP லைஃப் கோச் பயிற்சிகள்.",
    },
    brandMark: "ATAMA",
    href: "/training",
    ctaLabel: {
      en: "View Training",
      ta: "பயிற்சிகளைப் பார்க்க",
    },
  },
  {
    id: "onion-herbals",
    number: "03",
    name: {
      en: "Onion Herbals",
      ta: "ஆனியன் ஹெர்பல்ஸ்",
    },
    category: {
      en: "Herbal Wellness Range",
      ta: "மூலிகை நல்வாழ்வுப் பொருட்கள்",
    },
    description: {
      en: "Explore the existing NTC wellness product catalogue featuring Onion Herbals hair care oils, cleansing powder, pain relief roll-on, ginger oil, and soothing bath salts.",
      ta: "ஆனியன் ஹெர்பல்ஸ் கூந்தல் எண்ணெய், கூந்தல் கழுவும் பொடி, வலி நிவாரண ரோல்-ஆன், இஞ்சி எண்ணெய் மற்றும் குளியல் உப்பு உள்ளிட்ட ஏற்கனவே உள்ள NTC தயாரிப்பு வரிசை.",
    },
    brandMark: "OH",
    href: "/services#wellness-products",
    ctaLabel: {
      en: "Browse Products",
      ta: "தயாரிப்புகளைப் பார்க்க",
    },
  },
  {
    id: "books",
    number: "04",
    name: {
      en: "Books",
      ta: "நூல்கள்",
    },
    category: {
      en: "Tamil Publications",
      ta: "தமிழ் வெளியீடுகள்",
    },
    description: {
      en: "Educational Tamil books authored by Dr. M. Zainab Nisha, M.D. (Acu), including Hijama (₹120) and Salt: The Hidden Healer.",
      ta: "டாக்டர் எம். ஜைனப் நிஷா, M.D. (Acu) எழுதிய கல்வி சார்ந்த தமிழ் நூல்கள்: ஹிஜாமா (₹120) மற்றும் உப்பு: மறைந்திருக்கும் இயற்கை சிகிச்சை ஆற்றல்.",
    },
    brandMark: "BOOKS",
    href: "/#books",
    ctaLabel: {
      en: "View Books",
      ta: "நூல்களைப் பார்க்க",
    },
  },
  {
    id: "hho-healing-method",
    number: "05",
    name: {
      en: "hho Healing Method",
      ta: "hho Healing Method",
    },
    category: {
      en: "Integrative Framework",
      ta: "ஒருங்கிணைந்த நல்வாழ்வு முறை",
    },
    description: {
      en: "An integrative wellness framework bringing together acupuncture, energy healing, EFT tapping, Bach Flower Remedies, and salt therapy.",
      ta: "அக்குபஞ்சர், சக்தி சிகிச்சை, EFT டாப்பிங், பாக் மலர் தீர்வுகள் மற்றும் உப்பு சிகிச்சை ஆகியவற்றை ஒன்றிணைக்கும் ஒருங்கிணைந்த நல்வாழ்வு அணுகுமுறை.",
    },
    brandMark: "hho",
    textBrand: true,
    whatsappTopic: "hho Healing Method",
    ctaLabel: {
      en: "Enquire on WhatsApp",
      ta: "வாட்ஸ்அப்பில் விசாரிக்க",
    },
  },
  {
    id: "healux",
    number: "06",
    name: {
      en: "Healux",
      ta: "Healux",
    },
    category: {
      en: "Everyday Wellness",
      ta: "அன்றாட நல்வாழ்வு",
    },
    description: {
      en: "A wellness venture expanding natural healing into modern, accessible everyday care.",
      ta: "இயற்கை நல்வாழ்வுப் பராமரிப்பை நவீன, எளிதில் அணுகக்கூடிய அன்றாட வாழ்க்கைக்கு விரிவுபடுத்தும் நல்வாழ்வு முயற்சி.",
    },
    brandMark: "Healux",
    textBrand: true,
    whatsappTopic: "Healux",
    ctaLabel: {
      en: "Enquire on WhatsApp",
      ta: "வாட்ஸ்அப்பில் விசாரிக்க",
    },
  },
];
