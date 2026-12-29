import type { CourseItem, WorkshopItem } from "@/types";

export const courses: CourseItem[] = [
  {
    id: "diploma",
    title: { en: "Diploma Track", ta: "டிப்ளமோ பயிற்சி" },
    duration: { en: "6 Months", ta: "6 மாதங்கள்" },
    level: { en: "Foundation", ta: "அடிப்படை நிலை" },
    description: {
      en: "An introductory learning pathway covering foundational concepts in acupuncture and complementary therapeutic practices.",
      ta: "அக்குபஞ்சர் மற்றும் துணை சிகிச்சை முறைகளின் அடிப்படைக் கருத்துகளை அறிமுகப்படுத்தும் பயிற்சி.",
    },
    highlights: [
      { en: "Online & offline options", ta: "ஆன்லைன் மற்றும் நேரடி வகுப்புகள்" },
      { en: "Foundational theory & guidance", ta: "அடிப்படை கோட்பாடு மற்றும் வழிகாட்டல்" },
      { en: "Enquiry-based batch schedules", ta: "விசாரணை அடிப்படையிலான தொகுதி நேரங்கள்" },
    ],
    whatsappTopic: "Diploma Track (6 Months)",
  },
  {
    id: "master-diploma",
    title: { en: "Master Diploma Track", ta: "மாஸ்டர் டிப்ளமோ பயிற்சி" },
    duration: { en: "1 Year", ta: "1 வருடம்" },
    level: { en: "Intermediate", ta: "இடைநிலை" },
    featured: true,
    description: {
      en: "A structured year-long pathway exploring traditional systems, diagnostic observation and practical complementary methods.",
      ta: "பாரம்பரிய முறைகள், பரிசோதனை அணுகுமுறைகள் மற்றும் நடைமுறைப் பயிற்சிகளை உள்ளடக்கிய ஒரு வருட பயிற்சி.",
    },
    highlights: [
      { en: "Online & offline options", ta: "ஆன்லைன் மற்றும் நேரடி வகுப்புகள்" },
      { en: "Traditional acupuncture systems", ta: "பாரம்பரிய அக்குபஞ்சர் முறைகள்" },
      { en: "Guided practitioner mentorship", ta: "வழிகாட்டப்பட்ட பயிற்சி" },
    ],
    whatsappTopic: "Master Diploma Track (1 Year)",
  },
  {
    id: "md-track",
    title: { en: "M.D. Track", ta: "M.D. பயிற்சி பிரிவு" },
    duration: { en: "2 Years", ta: "2 வருடங்கள்" },
    level: { en: "Advanced", ta: "மேம்பட்ட நிலை" },
    description: {
      en: "An extended two-year learning track designed for deeper study and continued professional development.",
      ta: "ஆழமான கல்வி மற்றும் தொழில்முறை வளர்ச்சிக்கான இரண்டு வருட மேம்பட்ட பயிற்சி.",
    },
    highlights: [
      { en: "Online & offline options", ta: "ஆன்லைன் மற்றும் நேரடி வகுப்புகள்" },
      { en: "Comprehensive study modules", ta: "விரிவான கற்றல் பாடப்பிரிவுகள்" },
      { en: "Direct centre consultation", ta: "நேரடி மைய ஆலோசனை" },
    ],
    whatsappTopic: "M.D. Track (2 Years)",
  },
];

export const workshops: WorkshopItem[] = [
  {
    id: "atama-workshops",
    title: { en: "ATAMA Workshops", ta: "ATAMA பயிலரங்குகள்" },
    description: {
      en: "Focused learning workshops conducted in collaboration with ATAMA Training Institute. Contact the centre for upcoming dates and topics.",
      ta: "ATAMA பயிற்சி நிறுவனத்துடன் இணைந்து நடத்தப்படும் சிறப்புப் பயிலரங்குகள். அடுத்தகட்ட தேதிகளுக்கு தொடர்பு கொள்ளவும்.",
    },
    mode: { en: "Online & Offline", ta: "ஆன்லைன் & நேரடி" },
  },
  {
    id: "nlp-coaching",
    title: { en: "NLP Life Coach Training", ta: "NLP லைஃப் கோச் பயிற்சி" },
    description: {
      en: "Personal development and communication-focused training programmes led with Dr. M. Jainfnisha. Enquire for current batch details.",
      ta: "டாக்டர் எம். ஜைன்ஃப்நிஷா வழிகாட்டுதலில் நடைபெறும் தனிப்பட்ட வளர்ச்சி மற்றும் தகவல் தொடர்பு பயிற்சிகள்.",
    },
    mode: { en: "Enquire for Schedule", ta: "அட்டவணைக்கு விசாரிக்கவும்" },
  },
];
