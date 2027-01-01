import type { LocalizedText } from "@/types";
import type { GuideFaq } from "@/data/seoGuides";

export interface ProcessStep {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const homeConsultationSteps: ProcessStep[] = [
  {
    step: "01",
    title: {
      en: "Enquire & Book via WhatsApp",
      ta: "வாட்ஸ்அப் மூலம் விசாரிக்க & முன்பதிவு",
    },
    description: {
      en: "Message or call +91 96884 18786 to confirm an available slot (Sat–Thu, 10:00 AM–10:00 PM; closed Fridays) and share which therapy you are asking about.",
      ta: "+91 96884 18786 என்ற எண்ணிற்கு அழைத்தோ செய்தி அனுப்பியோ சனி–வியாழன் நேரங்களை (வெள்ளி விடுமுறை) உறுதிப்படுத்தி ஆலோசனை வகையைத் தெரிவியுங்கள்.",
    },
  },
  {
    step: "02",
    title: {
      en: "Individual Consultation & Assessment",
      ta: "தனிப்பட்ட ஆலோசனை & பரிசோதனை",
    },
    description: {
      en: "Meet Dr. M. Jainfnisha, M.D. (Acu), to discuss your health history, current medications, and wellness goals alongside traditional assessment such as TCM pulse diagnosis.",
      ta: "டாக்டர் எம். ஜைன்ஃப்நிஷா, M.D. (Acu) அவர்களுடன் உங்கள் உடல்நிலை வரலாறு, தற்போதைய மருந்துகள் மற்றும் TCM நாடி பரிசோதனை குறித்து கலந்துரையாடுங்கள்.",
    },
  },
  {
    step: "03",
    title: {
      en: "Informed Therapy Guidance",
      ta: "விழிப்புணர்வுடன் கூடிய சிகிச்சை வழிகாட்டல்",
    },
    description: {
      en: "Understand the suggested complementary session, relevant precautions, and whether consulting your medical doctor first is recommended. Individual outcomes vary.",
      ta: "பரிந்துரைக்கப்படும் துணை அமர்வு, பாதுகாப்பு முறைகள் மற்றும் மருத்துவ ஆலோசனையின் அவசியத்தைத் தெரிந்துகொள்ளுங்கள். தனிப்பட்ட முடிவுகள் மாறுபடலாம்.",
    },
  },
];

export const homeQuickLinks = [
  {
    href: "/services#acupuncture-guide",
    label: { en: "Acupuncture Consultation Guide", ta: "அக்குபஞ்சர் ஆலோசனை வழிகாட்டி" },
  },
  {
    href: "/services#cupping-hijama-guide",
    label: { en: "Wet, Dry Cupping & Hijama", ta: "ஈர, உலர் கப்பிங் & ஹிஜாமா" },
  },
  {
    href: "/services#steam-salt-guide",
    label: { en: "Salt & Steam Wellness vs. Sauna", ta: "உப்பு & ஆவி நல்வாழ்வு vs சவுனா" },
  },
  {
    href: "/training",
    label: { en: "Training Courses & Regulation", ta: "பயிற்சித் திட்டங்கள் & விதிமுறைகள்" },
  },
  {
    href: "/contact",
    label: { en: "Location & First-Visit Checklist", ta: "அமைவிடம் & முதல் வருகை சரிபார்ப்பு" },
  },
] as const;

export const complementaryNotes: Array<{
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  precaution: LocalizedText;
}> = [
    {
      id: "moxibustion-note",
      title: { en: "Moxibustion", ta: "மோக்ஸிபஸ்டியன்" },
      summary: {
        en: "A traditional warming technique sometimes paired with acupuncture consultations to support comfort and relaxation.",
        ta: "ஆறுதல் மற்றும் தளர்வை ஆதரிக்க அக்குபஞ்சர் ஆலோசனையுடன் இணைத்துப் பயன்படுத்தப்படும் பாரம்பரிய வெப்ப நுட்பம்.",
      },
      precaution: {
        en: "Confirm skin sensitivity, heat tolerance, and respiratory comfort with the practitioner before a session.",
        ta: "அமர்வுக்கு முன் தோல் உணர்திறன் மற்றும் வெப்பத் தாங்கும் தன்மையைப் பற்றி மருத்துவரிடம் தெரிவியுங்கள்.",
      },
    },
    {
      id: "bach-flower-note",
      title: { en: "Bach Flower Remedies", ta: "பாக் மலர் தீர்வுகள்" },
      summary: {
        en: "Gentle flower-essence consultations offered as a complementary practice for everyday emotional wellness. Not a substitute for mental healthcare.",
        ta: "அன்றாட மனநல ஆதரவிற்கான மென்மையான துணை ஆலோசனை முறை. இது மருத்துவ மனநல சிகிச்சைக்கு மாற்று அல்ல.",
      },
      precaution: {
        en: "Anyone experiencing severe distress or taking psychiatric medication should consult a qualified doctor.",
        ta: "கடுமையான மன உளைச்சல் அல்லது மருந்துகள் எடுத்துக்கொள்பவர்கள் தகுதியான மருத்துவரை அணுக வேண்டும்.",
      },
    },
    {
      id: "eft-note",
      title: { en: "EFT Tapping Therapy", ta: "EFT டாப்பிங் சிகிச்சை" },
      summary: {
        en: "Emotional Freedom Techniques involves gentle fingertip tapping on specific points as a mind-body relaxation practice.",
        ta: "மன-உடல் தளர்வுப் பயிற்சியாகக் குறிப்பிட்ட புள்ளிகளில் விரல்களால் மென்மையாகத் தட்டும் EFT முறை.",
      },
      precaution: {
        en: "Individual experiences vary; use as supportive wellness alongside appropriate professional care.",
        ta: "தனிப்பட்ட அனுபவங்கள் மாறுபடும்; இதனைத் தகுந்த மருத்துவப் பராமரிப்புடன் இணைந்த ஆதரவாகப் பயன்படுத்தவும்.",
      },
    },
    {
      id: "herbal-products-note",
      title: { en: "Herbal Wellness Products", ta: "மூலிகை நல்வாழ்வுத் தயாரிப்புகள்" },
      summary: {
        en: "External-use herbal preparations including Khuzama Body Soak, Onion Herbals oils, hair wash powder, and henna offered through the clinic.",
        ta: "குஸாமா குளியல் உப்பு, வெங்காய மூலிகை எண்ணெய்கள், கூந்தல் கழுவும் பொடி மற்றும் மருதாணி போன்ற வெளிப்புற தயாரிப்புகள்.",
      },
      precaution: {
        en: "Always patch-test external oils or powders before regular use and enquire about suitability if you have allergies.",
        ta: "தொடர்ந்து பயன்படுத்துவதற்கு முன் சிறிய அளவு தோலில் பரிசோதித்து, ஒவ்வாமை இருந்தால் மருத்துவரிடம் விசாரிக்கவும்.",
      },
    },
  ];

export const trainingEnquirySteps: ProcessStep[] = [
  {
    step: "01",
    title: { en: "Choose a Pathway", ta: "பயிற்சிப் பிரிவைத் தேர்ந்தெடுக்கவும்" },
    description: {
      en: "Review the Diploma (6 months), Master Diploma (1 year), M.D. (2 years), ATAMA workshops, or NLP life coach training listings.",
      ta: "டிப்ளமோ (6 மாதங்கள்), மாஸ்டர் டிப்ளமோ (1 வருடம்), M.D. (2 வருடங்கள்), ATAMA பயிலரங்குகள் அல்லது NLP பயிற்சியைப் பாருங்கள்.",
    },
  },
  {
    step: "02",
    title: { en: "Ask About Details", ta: "விவரங்களைக் கேட்டு அறிக" },
    description: {
      en: "Enquire on WhatsApp (+91 96884 18786) for exact syllabus, eligibility criteria, practical learning format, online/offline availability, fees, and batch dates.",
      ta: "+91 96884 18786 என்ற எண்ணில் பாடத்திட்டம், தகுதி, நடைமுறைப் பயிற்சி, ஆன்லைன்/நேரடி விருப்பங்கள், கட்டணம் மற்றும் தேதிகளை விசாரிக்கவும்.",
    },
  },
  {
    step: "03",
    title: { en: "Confirm Certificate Issuer", ta: "சான்றிதழ் வழங்கும் நிறுவனத்தை உறுதிப்படுத்தவும்" },
    description: {
      en: "Verify which organization issues the certificate, what the certificate represents, and how it relates to your personal learning goals.",
      ta: "சான்றிதழ் வழங்கும் நிறுவனம் மற்றும் அதன் அங்கீகார விவரங்களைச் சேர்க்கைக்கு முன் தெளிவாக உறுதிப்படுத்தவும்.",
    },
  },
  {
    step: "04",
    title: { en: "Check Local Regulations", ta: "உள்ளூர் விதிமுறைகளைச் சரிபார்க்கவும்" },
    description: {
      en: "Independently review current Indian central and Tamil Nadu state health regulations before enrolling with the goal of professional practice.",
      ta: "தொழில்முறைப் பயிற்சியை நோக்கமாகக் கொண்டிருந்தால், தற்போதைய இந்திய மற்றும் தமிழ்நாடு சுகாதார விதிமுறைகளைச் சரிபார்க்கவும்.",
    },
  },
];

export const aboutFaqs: GuideFaq[] = [
  {
    id: "abt-experience",
    question: {
      en: "What is Dr. M. Jainfnisha's qualification and experience?",
      ta: "டாக்டர் எம். ஜைன்ஃப்நிஷாவின் கல்வித் தகுதி மற்றும் அனுபவம் என்ன?",
    },
    answer: {
      en: "Dr. M. Jainfnisha holds an M.D. (Acu) qualification, has 18 years of practitioner experience, and serves as the ATAMA Centre Director in Madurai.",
      ta: "டாக்டர் எம். ஜைன்ஃப்நிஷா M.D. (Acu) கல்வித் தகுதி மற்றும் 18 ஆண்டுகள் அனுபவம் கொண்டவர்; இவர் மதுரை ATAMA மைய இயக்குநராகப் பணியாற்றுகிறார்.",
    },
  },
  {
    id: "abt-techniques",
    question: {
      en: "Which acupuncture approaches are studied and practised at the clinic?",
      ta: "இந்த மையத்தில் எந்தெந்த அக்குபஞ்சர் முறைகள் பயன்படுத்தப்படுகின்றன?",
    },
    answer: {
      en: "Approaches listed by the clinic include Traditional Chinese Medicine (TCM) pulse diagnosis, Master Tung acupuncture, Korean Sa-Am four-needle technique, Dr. Richard Tan's Balance Method, Five Elements theory, and SuJok 6Ki therapy.",
      ta: "TCM நாடி பரிசோதனை, மாஸ்டர் துங் அக்குபஞ்சர், கொரியன் சா-அம் நான்கு-ஊசி முறை, பேலன்ஸ் மெத்தட், ஐம்பூத தத்துவம் மற்றும் சுஜோக் 6Ki சிகிச்சை ஆகியவை பட்டியலிடப்பட்டுள்ளன.",
    },
  },
  {
    id: "abt-first-visit",
    question: {
      en: "What can visitors expect during communication and consultation?",
      ta: "ஆலோசனையின்போது எவ்வாறான அணுகுமுறையை எதிர்பார்க்கலாம்?",
    },
    answer: {
      en: "Consultations focus on listening to the visitor's concerns, discussing relevant medical history, explaining the complementary approach clearly, and outlining any precautions. Individual experiences vary.",
      ta: "பார்வையாளரின் உடல்நிலை விவரங்களைக் கேட்டு, துணை அணுகுமுறை மற்றும் பாதுகாப்புக் குறிப்புகளைத் தெளிவாக விளக்குவதே ஆலோசனையின் நோக்கம். தனிப்பட்ட அனுபவங்கள் மாறுபடலாம்.",
    },
  },
];

export const contactFaqs: GuideFaq[] = [
  {
    id: "cnt-location",
    question: {
      en: "Where exactly is Nisha Acupuncture Clinic located in Madurai?",
      ta: "மதுரையில் நிஷா அக்குபஞ்சர் கிளினிக் சரியாக எங்கே உள்ளது?",
    },
    answer: {
      en: "The clinic is located in Iyyer Bungalow, near EB Colony Main Road, S.S. Colony, Arasaradi, Madurai, Tamil Nadu, India. You can open the map link on this page for directions.",
      ta: "இந்த மையம் மதுரை, தமிழ்நாட்டில் உள்ள ஐயர் பங்களாவில், EB காலனி மெயின் ரோடு, எஸ்.எஸ். காலனி, அரசரடி அமைந்துள்ளது. வழிகாட்டலுக்கு இந்தப் பக்கத்தில் உள்ள வரைபட இணைப்பைப் பயன்படுத்தவும்.",
    },
  },
  {
    id: "cnt-hours",
    question: {
      en: "What are the opening hours and which day is the clinic closed?",
      ta: "திறக்கும் நேரங்கள் மற்றும் வார விடுமுறை நாள் எது?",
    },
    answer: {
      en: "The clinic operates from 10:00 AM to 10:00 PM, Saturday through Thursday. Friday is the weekly holiday.",
      ta: "சனிக்கிழமை முதல் வியாழக்கிழமை வரை காலை 10:00 மணி முதல் இரவு 10:00 மணி வரை திறந்திருக்கும். வெள்ளிக்கிழமை வார விடுமுறை.",
    },
  },
  {
    id: "cnt-whatsapp",
    question: {
      en: "How do I book an appointment or ask about a therapy?",
      ta: "முன்பதிவு செய்வது அல்லது சிகிச்சை குறித்து கேட்பது எப்படி?",
    },
    answer: {
      en: "You can call or send a WhatsApp message to +91 96884 18786, or use the enquiry form on this page to open a pre-filled WhatsApp message. Your details are not stored on this website.",
      ta: "+91 96884 18786 என்ற எண்ணிற்கு அழைக்கலாம் அல்லது வாட்ஸ்அப் செய்தி அனுப்பலாம்; இந்தப் பக்கத்திலுள்ள படிவம் மூலம் நேரடியாக வாட்ஸ்அப் செய்தி உருவாக்கலாம். உங்கள் விவரங்கள் இந்த இணையதளத்தில் சேமிக்கப்படுவதில்லை.",
    },
  },
];
