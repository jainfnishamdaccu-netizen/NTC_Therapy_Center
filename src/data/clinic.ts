import type { LocalizedText, NavLink } from "@/types";

export const clinicInfo = {
  name: "Nisha Acupuncture Clinic & NTC Therapy Centre",
  shortName: "Nisha Acupuncture",
  subtitle: "Clinic & NTC Therapy Centre",
  brandCode: "NTC",
  domain: "https://ntctherapycenter.in",
  logo: {
    src: "/logo/nisha-acupuncture-clinic-ntc-logo.png",
    alt: "Nisha Acupuncture Clinic and NTC Therapy Centre logo, Madurai",
  },
  doctorImage: {
    src: "/images/doctor/dr-jainfnisha-acupuncture-practitioner-madurai-poster.jpeg",
    alt: "Dr. M. Jainfnisha, M.D. (Acu), acupuncture practitioner and ATAMA Centre Director in Madurai",
  },
  practitioner: {
    name: "Dr. M. Jainfnisha",
    qualification: "M.D. (Acu)",
    experienceYears: 18,
    experienceLabel: "18 Years",
    role: "ATAMA Centre Director, Madurai",
    roleShort: "ATAMA Centre Director",
    trainingCollaboration: "ATAMA Training Institute",
  },
  contact: {
    phoneDisplay: "+91 96884 18786",
    phoneHref: "tel:+919688418786",
    whatsappNumber: "919688418786",
    whatsappBase: "https://wa.me/919688418786",
  },
  location: {
    area: "Iyer Bungalow",
    city: "Madurai",
    state: "Tamil Nadu",
    country: "India",
    landmark: "Near 12 O'Clock Biryani Shop",
    fullAddress:
      "Iyer Bungalow, Near 12 O'Clock Biryani Shop, Madurai, Tamil Nadu, India",
    mapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Iyer+Bungalow+12+O'Clock+Biryani+Shop+Madurai+Tamil+Nadu",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Iyer+Bungalow,+Madurai,+Tamil+Nadu&output=embed",
  },
  hours: {
    daily: "10:00 AM – 10:00 PM",
    openDays: "Sat – Thu",
    holiday: "Friday",
  },
} as const;

export const clinicOnlineProfiles = [
  {
    label: "Justdial – Acupuncture & Hijamah Training Centre",
    href: "https://www.justdial.com/Madurai/Nisha-Acupunture-Hijamah-Training-Center-Clinic-Arasaradi/0452PX452-X452-170307150411-S8U7_BZDET/amp",
  },
  {
    label: "Justdial – Acupuncture & Hijama Clinic",
    href: "https://www.justdial.com/Madurai/Nisha-Acupuncher-Hijama-Clinic-Arasaradi-Eb-Colony/0452PX452-X452-260104123027-A7B9_BZDET",
  },
  {
    label: "Madurai IDBF – Clinic & Training Institute",
    href: "https://madurai.idbf.in/37794/nisha-acupuncture-clinic-training-institute-",
  },
  {
    label: "Ummazo – Business Listing",
    href: "https://ummazo.com/business.php?id=752",
  },
  {
    label: "YouTube – Jainfnisha",
    href: "https://m.youtube.com/@jainfnisha2108",
  },
  {
    label: "Instagram – Nisha's Holistic Hub",
    href: "https://www.instagram.com/nishas_holistic_hub/",
  },
] as const;
export const navLinks: NavLink[] = [
  { href: "/", label: { en: "Home", ta: "முகப்பு" } },
  { href: "/about", label: { en: "About", ta: "எங்களை பற்றி" } },
  { href: "/services", label: { en: "Services", ta: "சேவைகள்" } },
  { href: "/training", label: { en: "Training", ta: "பயிற்சிகள்" } },
  { href: "/contact", label: { en: "Contact", ta: "தொடர்பு" } },
];

export interface HeroSlide {
  id: string;
  image: string;
  alt: LocalizedText;
  eyebrow: LocalizedText;
  heading: LocalizedText;
  subheading: LocalizedText;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "atama-graduation",
    image: "/images/banners/webp/nisha-acupuncture-atama-graduation-banner.webp",
    alt: {
      en: "Dr. M. Jainfnisha with graduating ATAMA acupuncture students holding certificates in Madurai",
      ta: "மதுரையில் ATAMA அக்குபஞ்சர் பட்டமளிப்பு விழாவில் சான்றிதழ்களுடன் டாக்டர் எம். ஜைன்ஃப்நிஷா மற்றும் மாணவர்கள்",
    },
    eyebrow: {
      en: "Iyer Bungalow · Madurai",
      ta: "ஐயர் பங்களா · மதுரை",
    },
    heading: {
      en: "Nisha Acupuncture Clinic & NTC Therapy Centre",
      ta: "நிஷா அக்குபஞ்சர் கிளினிக் & NTC சிகிச்சை மையம்",
    },
    subheading: {
      en: "Acupuncture, Complementary Therapies and Professional Training in Madurai with Dr. M. Jainfnisha, M.D. (Acu).",
      ta: "மதுரையில் டாக்டர் எம். ஜைன்ஃப்நிஷா, M.D. (Acu) அவர்களின் வழிகாட்டுதலில் அக்குபஞ்சர், துணை சிகிச்சைகள் மற்றும் தொழில்முறை பயிற்சிகள்.",
    },
  },
  {
    id: "medical-camp",
    image: "/images/banners/webp/nisha-clinic-atama-free-medical-camp-madurai.webp",
    alt: {
      en: "Nisha Clinic and NTC Therapy Centre team at an ATAMA Free Medical Camp in Madurai",
      ta: "மதுரை ATAMA இலவச மருத்துவ முகாமில் நிஷா கிளினிக் மற்றும் NTC சிகிச்சை மையக் குழு",
    },
    eyebrow: {
      en: "Community Wellness Camp",
      ta: "சமூக நல்வாழ்வு முகாம்",
    },
    heading: {
      en: "Compassionate Complementary Care for Madurai",
      ta: "மதுரைக்கான அன்பான துணை நல்வாழ்வுப் பராமரிப்பு",
    },
    subheading: {
      en: "Traditional acupuncture consultations, cupping therapy, moxibustion and community wellness initiatives.",
      ta: "பாரம்பரிய அக்குபஞ்சர் ஆலோசனை, கப்பிங் சிகிச்சை, மோக்ஸிபஸ்டியன் மற்றும் சமூக நல்வாழ்வு சேவைகள்.",
    },
  },
  {
    id: "atama-ceremony",
    image: "/images/banners/webp/atama-education-ceremony-madurai-banner.webp",
    alt: {
      en: "Dr. M. Jainfnisha honoured at an ATAMA Education ceremony in Madurai",
      ta: "மதுரை ATAMA கல்வி விழாவில் டாக்டர் எம். ஜைன்ஃப்நிஷா கௌரவிக்கப்படும் நிகழ்வு",
    },
    eyebrow: {
      en: "ATAMA Centre Director · Madurai",
      ta: "ATAMA மைய இயக்குநர் · மதுரை",
    },
    heading: {
      en: "18 Years of Practice & Practitioner Education",
      ta: "18 ஆண்டுகள் அனுபவம் & தொழில்முறைப் பயிற்சி",
    },
    subheading: {
      en: "Diploma, Master Diploma and M.D. tracks offered in collaboration with ATAMA Training Institute.",
      ta: "ATAMA பயிற்சி நிறுவனத்துடன் இணைந்து டிப்ளமோ, மாஸ்டர் டிப்ளமோ மற்றும் M.D. பயிற்சிகள்.",
    },
  },
  {
    id: "book-launch",
    image: "/images/banners/webp/atama-graduates-book-launch-madurai-banner.webp",
    alt: {
      en: "ATAMA graduates displaying certificates and medals at a community book launch event",
      ta: "நூல் வெளியீட்டு விழாவில் சான்றிதழ்கள் மற்றும் பதக்கங்களுடன் ATAMA பட்டதாரிகள்",
    },
    eyebrow: {
      en: "Online & Offline Training",
      ta: "ஆன்லைன் & நேரடி பயிற்சி",
    },
    heading: {
      en: "Learning Pathways in Complementary Therapies",
      ta: "துணை சிகிச்சைகளுக்கான கற்றல் பாதைகள்",
    },
    subheading: {
      en: "Explore structured courses, workshops and NLP life coach training programmes in Madurai.",
      ta: "மதுரையில் பயிற்சிப் பிரிவுகள், பயிலரங்குகள் மற்றும் NLP லைஃப் கோச் பயிற்சிகளை அறிந்துகொள்ளுங்கள்.",
    },
  },
];

export interface ClinicFaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const clinicFaqs: ClinicFaqItem[] = [
  {
    id: "location",
    question: {
      en: "Where is Nisha Acupuncture Clinic located in Madurai?",
      ta: "மதுரையில் நிஷா அக்குபஞ்சர் கிளினிக் எங்கே அமைந்துள்ளது?",
    },
    answer: {
      en: "Nisha Acupuncture Clinic & NTC Therapy Centre is located at Iyer Bungalow, near 12 O'Clock Biryani Shop, Madurai, Tamil Nadu.",
      ta: "நிஷா அக்குபஞ்சர் கிளினிக் & NTC சிகிச்சை மையம் மதுரை ஐயர் பங்களாவில், 12 O'Clock பிரியாணி கடை அருகில் அமைந்துள்ளது.",
    },
  },
  {
    id: "practitioner",
    question: {
      en: "Who is Dr. M. Jainfnisha?",
      ta: "டாக்டர் எம். ஜைன்ஃப்நிஷா யார்?",
    },
    answer: {
      en: "Dr. M. Jainfnisha holds an M.D. (Acu) qualification, has 18 years of practitioner experience, and serves as the ATAMA Centre Director in Madurai as well as an acupuncture and NLP life coach trainer.",
      ta: "டாக்டர் எம். ஜைன்ஃப்நிஷா M.D. (Acu) கல்வித் தகுதி மற்றும் 18 ஆண்டுகள் அனுபவம் கொண்டவர். இவர் மதுரை ATAMA மைய இயக்குநராகவும் அக்குபஞ்சர் மற்றும் NLP லைஃப் கோச் பயிற்சியாளராகவும் பணியாற்றுகிறார்.",
    },
  },
  {
    id: "services",
    question: {
      en: "What services are available at NTC Therapy Centre?",
      ta: "NTC சிகிச்சை மையத்தில் என்னென்ன சேவைகள் உள்ளன?",
    },
    answer: {
      en: "Available services include acupuncture, TCM pulse diagnosis, wet and dry cupping therapy, pain management and moxibustion, salt therapy, Bach Flower Remedies, EFT tapping therapy, and selected herbal wellness products.",
      ta: "அக்குபஞ்சர், TCM நாடி பரிசோதனை, ஈர மற்றும் உலர் கப்பிங் சிகிச்சை, வலி மேலாண்மை மற்றும் மோக்ஸிபஸ்டியன், உப்பு சிகிச்சை, பாக் மலர் தீர்வுகள், EFT டாப்பிங் மற்றும் மூலிகை நல்வாழ்வுத் தயாரிப்புகள் கிடைக்கின்றன.",
    },
  },
  {
    id: "hours",
    question: {
      en: "What are the clinic's opening hours and weekly holiday?",
      ta: "சிகிச்சை மையத்தின் நேரங்கள் மற்றும் வார விடுமுறை என்ன?",
    },
    answer: {
      en: "The clinic is open from 10:00 AM to 10:00 PM from Saturday through Thursday. Friday is the weekly holiday.",
      ta: "சிகிச்சை மையம் சனிக்கிழமை முதல் வியாழக்கிழமை வரை காலை 10:00 மணி முதல் இரவு 10:00 மணி வரை திறந்திருக்கும். வெள்ளிக்கிழமை வார விடுமுறை.",
    },
  },
  {
    id: "booking",
    question: {
      en: "How can I book an appointment?",
      ta: "முன்பதிவு செய்வது எப்படி?",
    },
    answer: {
      en: "You can enquire or request an appointment by calling or sending a WhatsApp message to +91 96884 18786.",
      ta: "+91 96884 18786 என்ற எண்ணிற்கு அழைத்தோ அல்லது வாட்ஸ்அப் செய்தி அனுப்பியோ முன்பதிவு குறித்து விசாரிக்கலாம்.",
    },
  },
  {
    id: "training",
    question: {
      en: "What acupuncture training courses are available?",
      ta: "என்னென்ன அக்குபஞ்சர் பயிற்சிப் பிரிவுகள் உள்ளன?",
    },
    answer: {
      en: "In collaboration with ATAMA Training Institute, the centre offers Diploma (6 months), Master Diploma (1 year), and M.D. (2 years) tracks, along with ATAMA workshops and NLP life coach training through online and offline enquiries.",
      ta: "ATAMA பயிற்சி நிறுவனத்துடன் இணைந்து டிப்ளமோ (6 மாதங்கள்), மாஸ்டர் டிப்ளமோ (1 வருடம்), M.D. (2 வருடங்கள்) பிரிவுகள், ATAMA பயிலரங்குகள் மற்றும் NLP லைஃப் கோச் பயிற்சிகள் ஆன்லைன் மற்றும் நேரடி விசாரணை மூலம் வழங்கப்படுகின்றன.",
    },
  },
];
