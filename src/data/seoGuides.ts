import type { LocalizedText } from "@/types";

export interface GuideSection {
  id: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  directAnswer: LocalizedText;
  paragraphs: LocalizedText[];
  pointsTitle?: LocalizedText;
  points?: LocalizedText[];
  note?: LocalizedText;
}

export interface GuideFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const servicesGuides: GuideSection[] = [
  {
    id: "acupuncture-guide",
    eyebrow: {
      en: "Acupuncture in Madurai",
      ta: "மதுரையில் அக்குபஞ்சர்",
    },
    title: {
      en: "What Is Acupuncture & What Happens During a Consultation?",
      ta: "அக்குபஞ்சர் என்றால் என்ன? ஆலோசனையின்போது என்ன நடக்கும்?",
    },
    directAnswer: {
      en: "Acupuncture is a traditional therapeutic modality that stimulates specific points on the body; at Nisha Acupuncture Clinic & NTC Therapy Centre in Madurai, each session begins with an individual consultation and Traditional Chinese Medicine (TCM) pulse diagnosis.",
      ta: "அக்குபஞ்சர் என்பது உடலில் உள்ள குறிப்பிட்ட புள்ளிகளைத் தூண்டும் ஒரு பாரம்பரிய சிகிச்சை முறையாகும்; மதுரை நிஷா அக்குபஞ்சர் கிளினிக் & NTC சிகிச்சை மையத்தில் ஒவ்வொரு அமர்வும் தனிப்பட்ட ஆலோசனை மற்றும் TCM நாடி பரிசோதனையுடன் தொடங்குகிறது.",
    },
    paragraphs: [
      {
        en: "When comparing acupuncture treatment centres in Madurai, Tamil Nadu, visitors may want to understand the consultation process, practitioner background, and techniques offered. At Nisha Acupuncture Clinic & NTC Therapy Centre in Iyyer Bungalow, Madurai, consultations include individual assessment and Traditional Chinese Medicine (TCM) pulse diagnosis. Dr. M. Jainfnisha, M.D. (Acu), has 18 years of experience and uses approaches including TCM pulse diagnosis, Master Tung acupuncture, Korean Sa-Am four-needle technique, Dr. Richard Tan's Balance Method, Five Elements theory, and SuJok 6Ki therapy.",
        ta: "மதுரையில் அக்குபஞ்சர் சிகிச்சை மையங்களைத் தேடும்போது, மையத்தின் அணுகுமுறை மற்றும் மருத்துவரின் அனுபவத்தை அறிந்துகொள்வது முக்கியம். 18 ஆண்டுகள் அனுபவம் கொண்ட டாக்டர் எம். ஜைன்ஃப்நிஷா, M.D. (Acu), TCM நாடி பரிசோதனை, மாஸ்டர் துங், கொரியன் சா-அம், பேலன்ஸ் மெத்தட், ஐம்பூத தத்துவம் மற்றும் சுஜோக் 6Ki முறைகளைப் பயன்படுத்துகிறார்.",
      },
      {
        en: "Acupuncture and other complementary therapies may be considered as supportive wellness approaches, but individual experiences and outcomes vary. They are not guaranteed cures and should not replace medical diagnosis, prescribed medication, or emergency care. Before a session, visitors should discuss their health concerns, current medications, pregnancy status, bleeding disorders, and other relevant medical history with the practitioner. Anyone with a medical condition should consult an appropriately qualified healthcare professional to determine whether acupuncture is suitable.",
        ta: "துணை சிகிச்சைகள் பொதுவான நல்வாழ்வை ஆதரிப்பதற்கானவை மட்டுமே; அவை உத்தரவாதமான குணப்படுத்துதலை வழங்குவதில்லை அல்லது மருத்துவப் பரிசோதனை, மருந்துகள் மற்றும் அவசர சிகிச்சைக்கு மாற்று அல்ல. வருகைக்கு முன் உங்கள் தற்போதைய மருந்துகள் மற்றும் உடல்நிலை விவரங்களைத் தெரிவிப்பது அவசியம்.",
      },
    ],
    pointsTitle: {
      en: "Questions to ask before booking a first-time consultation",
      ta: "முதல் ஆலோசனைக்கு முன் கேட்க வேண்டிய கேள்விகள்",
    },
    points: [
      {
        en: "What traditional method or assessment will be used for my enquiry?",
        ta: "எனது தேவைக்கு எந்த பாரம்பரிய முறை அல்லது பரிசோதனை பயன்படுத்தப்படும்?",
      },
      {
        en: "What single-use hygiene and safety precautions are followed?",
        ta: "ஒருமுறை பயன்படுத்தப்படும் ஊசி மற்றும் சுகாதார பாதுகாப்பு முறைகள் என்ன?",
      },
      {
        en: "Should I continue my prescribed medical treatment or consult my physician first?",
        ta: "நான் எனது மருத்துவ சிகிச்சையைத் தொடர வேண்டுமா அல்லது முதலில் மருத்துவரை அணுக வேண்டுமா?",
      },
      {
        en: "How long is the session, and what timings are available (open Sat–Thu, 10:00 AM–10:00 PM)?",
        ta: "அமர்வு எவ்வளவு நேரம் நீடிக்கும், எந்த நேரங்கள் உள்ளன (சனி–வியாழன், காலை 10–இரவு 10)?",
      },
    ],
  },
  {
    id: "cupping-hijama-guide",
    eyebrow: {
      en: "Wet & Dry Cupping · Hijama",
      ta: "ஈர & உலர் கப்பிங் · ஹிஜாமா",
    },
    title: {
      en: "Wet Cupping (Hijama) vs. Dry Cupping in Madurai",
      ta: "மதுரையில் ஈர கப்பிங் (ஹிஜாமா) மற்றும் உலர் கப்பிங் வேறுபாடுகள்",
    },
    directAnswer: {
      en: "Dry cupping uses suction only to gently lift the skin without incisions, whereas wet cupping (commonly known as Hijama) combines light superficial skin puncture with suction to draw out a small amount of blood and requires strict infection-control precautions.",
      ta: "உலர் கப்பிங் என்பது தோலில் எவ்வித கீறலும் இல்லாமல் உறிஞ்சும் சக்தியை மட்டுமே பயன்படுத்துவதாகும்; ஈர கப்பிங் (ஹிஜாமா) என்பது மென்மையான மேற்பரப்பு கீறலுடன் சிறிய அளவு இரத்தத்தை வெளியேற்றும் முறையாகும், இதற்கு கடுமையான சுகாதாரப் பாதுகாப்பு அவசியம்.",
    },
    paragraphs: [
      {
        en: "At Nisha Acupuncture Clinic & NTC Therapy Centre in Iyyer Bungalow, Madurai, visitors can enquire about both wet and dry cupping therapy as complementary services. Traditional cupping tools may include glass, silicone, bamboo, and fire cupping methods, chosen based on individual consultation and comfort.",
        ta: "மதுரை ஐயர் பங்களாவில் உள்ள நிஷா அக்குபஞ்சர் கிளினிக் & NTC சிகிச்சை மையத்தில் ஈர மற்றும் உலர் கப்பிங் சிகிச்சை குறித்து விசாரிக்கலாம். தனிப்பட்ட ஆலோசனை மற்றும் வசதிக்கு ஏற்ப கண்ணாடி, சிலிகான், மூங்கில் மற்றும் நெருப்பு கப்பிங் முறைகள் பயன்படுத்தப்படலாம்.",
      },
      {
        en: "Because wet cupping involves skin puncture and blood exposure, sterile single-use materials, proper skin preparation, and safe bio-waste disposal are essential. Visitors with bleeding disorders, anaemia, skin infections, uncontrolled diabetes, or who take blood-thinning medications or are pregnant should consult a qualified medical doctor before considering cupping.",
        ta: "ஈர கப்பிங் தோல் கீறல் மற்றும் இரத்த வெளிப்பாட்டை உள்ளடக்கியதால், கிருமி நீக்கம் செய்யப்பட்ட ஒருமுறைப் பயன்பாட்டுப் பொருட்கள் மற்றும் முறையான சுகாதாரப் பாதுகாப்பு மிகவும் அவசியம். இரத்த உறைவு பிரச்சனை, இரத்த சோகை, தோல் தொற்று, கட்டுப்படுத்தப்படாத நீரிழிவு, இரத்தத்தை மெலிதாக்கும் மருந்துகள் அல்லது கர்ப்பம் உள்ளவர்கள் முதலில் மருத்துவரை அணுக வேண்டும்.",
      },
    ],
    pointsTitle: {
      en: "How to confirm cupping session details before visiting",
      ta: "வருகைக்கு முன் கப்பிங் விவரங்களை உறுதிப்படுத்துவது எப்படி",
    },
    points: [
      {
        en: "Ask whether dry, fire, bamboo, or wet cupping (Hijama) is suitable for your enquiry.",
        ta: "உலர், நெருப்பு, மூங்கில் அல்லது ஈர கப்பிங் (ஹிஜாமா) எது பொருத்தமானது எனக் கேளுங்கள்.",
      },
      {
        en: "Confirm sterile, single-use cup/blade protocols for wet cupping sessions.",
        ta: "ஈர கப்பிங் அமர்வுகளில் ஒருமுறை பயன்படுத்தப்படும் சுத்தமான பொருட்கள் குறித்து உறுதிப்படுத்தவும்.",
      },
      {
        en: "Share any medical conditions or medications during your pre-session enquiry.",
        ta: "ஆலோசனைக்கு முன் உங்கள் உடல்நிலை மற்றும் மருந்து விவரங்களைத் தெரிவிக்கவும்.",
      },
    ],
  },
  {
    id: "steam-salt-guide",
    eyebrow: {
      en: "Salt & Steam Wellness",
      ta: "உப்பு & ஆவி நல்வாழ்வு",
    },
    title: {
      en: "Salt & Steam Wellness Therapy vs. Sauna Facilities",
      ta: "உப்பு மற்றும் ஆவி நல்வாழ்வு சிகிச்சை vs சவுனா வசதிகள்",
    },
    directAnswer: {
      en: "Steam wellness therapy uses gentle moist heat for relaxation, whereas a sauna uses high-temperature dry heat; Nisha Acupuncture Clinic & NTC Therapy Centre lists Salt & Steam Wellness Therapy, not a commercial sauna cabin.",
      ta: "ஆவி நல்வாழ்வு சிகிச்சை என்பது மென்மையான ஈரமான வெப்பத்தைப் பயன்படுத்துவதாகும்; சவுனா என்பது அதிக வெப்பநிலையிலான உலர் வெப்பத்தைப் பயன்படுத்துவதாகும். நிஷா அக்குபஞ்சர் கிளினிக் & NTC சிகிச்சை மையம் உப்பு மற்றும் ஆவி நல்வாழ்வு சிகிச்சையைப் பட்டியலிடுகிறது; வணிக ரீதியான சவுனா அறையை அல்ல.",
    },
    paragraphs: [
      {
        en: "Visitors searching for steam bath therapy centres or wellness options in Madurai often compare steam sessions, salt therapy, and saunas. Salt therapy is a complementary wellness practice offered in varied formats across centres, while steam wellness sessions focus on moist warmth and relaxation.",
        ta: "மதுரையில் ஆவி குளியல் அல்லது நல்வாழ்வு மையங்களைத் தேடுபவர்கள் ஆவி சிகிச்சை, உப்பு சிகிச்சை மற்றும் சவுனாவை ஒப்பிட்டுப் பார்க்கிறார்கள். மையங்களுக்கு ஏற்ப இவற்றின் அமைப்பு மாறுபடும்.",
      },
      {
        en: "People with cardiovascular concerns, very low or unstable blood pressure, fever, acute respiratory distress, dehydration, or pregnancy should seek medical advice before using heat or steam-based wellness sessions.",
        ta: "இதயப் பிரச்சனை, நிலையற்ற இரத்த அழுத்தம், காய்ச்சல், கடுமையான சுவாசப் பிரச்சனை, நீர்ச்சத்து குறைவு அல்லது கர்ப்பம் உள்ளவர்கள் வெப்பம் அல்லது ஆவி சார்ந்த அமர்வுகளுக்கு முன் மருத்துவ ஆலோசனை பெற வேண்டும்.",
      },
    ],
    note: {
      en: "Please confirm availability: Exact steam setup, equipment, whether a dedicated salt room exists, session duration, and suitability must be confirmed directly with the clinic via phone or WhatsApp (+91 96884 18786) before visiting.",
      ta: "கிடைக்கும் தன்மையை உறுதிப்படுத்தவும்: ஆவி அமைப்பு, உபகரணங்கள், தனி உப்பு அறை உள்ளதா, அமர்வு நேரம் மற்றும் பொருத்தம் ஆகியவற்றை வருகைக்கு முன் +91 96884 18786 என்ற எண்ணில் நேரடியாக உறுதிப்படுத்தவும்.",
    },
  },
];

export const servicesFaqs: GuideFaq[] = [
  {
    id: "srv-therapy-types",
    question: {
      en: "What types of therapies are available at Nisha Acupuncture Clinic in Madurai?",
      ta: "மதுரை நிஷா அக்குபஞ்சர் கிளினிக்கில் என்னென்ன சிகிச்சைகள் உள்ளன?",
    },
    answer: {
      en: "Listed services include acupuncture with TCM pulse diagnosis, wet and dry cupping therapy, pain management and moxibustion, salt and steam wellness therapy, Bach Flower Remedies, EFT tapping therapy, and herbal wellness products.",
      ta: "TCM நாடி பரிசோதனையுடன் கூடிய அக்குபஞ்சர், ஈர மற்றும் உலர் கப்பிங், வலி மேலாண்மை மற்றும் மோக்ஸிபஸ்டியன், உப்பு மற்றும் ஆவி நல்வாழ்வு சிகிச்சை, பாக் மலர் தீர்வுகள், EFT டாப்பிங் மற்றும் மூலிகை நல்வாழ்வுத் தயாரிப்புகள் கிடைக்கின்றன.",
    },
  },
  {
    id: "srv-hijama",
    question: {
      en: "Is Hijama (wet cupping) available for enquiry in Madurai?",
      ta: "மதுரையில் ஹிஜாமா (ஈர கப்பிங்) குறித்து விசாரிக்கலாமா?",
    },
    answer: {
      en: "Yes, visitors can contact Nisha Acupuncture Clinic & NTC Therapy Centre at +91 96884 18786 to enquire about wet cupping (Hijama), dry cupping, session availability, and hygiene protocols.",
      ta: "ஆம், ஈர கப்பிங் (ஹிஜாமா), உலர் கப்பிங், அமர்வு நேரங்கள் மற்றும் சுகாதார முறைகள் குறித்து +91 96884 18786 என்ற எண்ணில் விசாரிக்கலாம்.",
    },
  },
  {
    id: "srv-sauna",
    question: {
      en: "Does the centre offer a commercial sauna or dedicated salt room?",
      ta: "இந்த மையத்தில் சவுனா அல்லது தனி உப்பு அறை உள்ளதா?",
    },
    answer: {
      en: "The clinic lists Salt & Steam Wellness Therapy, not a commercial sauna. Please contact the clinic directly to confirm exact setup, equipment, and availability before visiting.",
      ta: "இந்த மையம் உப்பு மற்றும் ஆவி நல்வாழ்வு சிகிச்சையைப் பட்டியலிடுகிறது; சவுனா அறையை அல்ல. துல்லியமான அமைப்பு மற்றும் உபகரணங்களை வருகைக்கு முன் மையத்தில் நேரடியாக உறுதிப்படுத்தவும்.",
    },
  },
  {
    id: "srv-medical-replace",
    question: {
      en: "Do complementary therapies replace medical diagnosis or prescribed treatment?",
      ta: "துணை சிகிச்சைகள் மருத்துவப் பரிசோதனை அல்லது சிகிச்சைக்கு மாற்றாகுமா?",
    },
    answer: {
      en: "No. Complementary therapies are offered for general wellness support and should not replace proper medical diagnosis, prescribed medication, or emergency healthcare.",
      ta: "இல்லை. துணை சிகிச்சைகள் பொதுவான நல்வாழ்வு ஆதரவிற்கானவை மட்டுமே; அவை மருத்துவப் பரிசோதனை, மருந்துகள் அல்லது அவசர சிகிச்சைக்கு மாற்று அல்ல.",
    },
  },
];

export const trainingComparisonRows = [
  {
    term: { en: "Course Completion Certificate", ta: "பயிற்சி நிறைவுச் சான்றிதழ்" },
    meaning: {
      en: "Confirms attendance or completion of a specific institute's training programme.",
      ta: "ஒரு குறிப்பிட்ட நிறுவனத்தின் பயிற்சித் திட்டத்தை முடித்ததை உறுதிப்படுத்துகிறது.",
    },
    practiceNote: {
      en: "Does not by itself grant legal permission to practise medicine independently.",
      ta: "தனித்து மருத்துவம் பார்க்க சட்டப்பூர்வ அனுமதியைத் தானாக வழங்குவதில்லை.",
    },
  },
  {
    term: { en: "Academic Qualification", ta: "கல்வித் தகுதி" },
    meaning: {
      en: "A formal degree or diploma awarded by a recognized university or statutory institution.",
      ta: "அங்கீகரிக்கப்பட்ட பல்கலைக்கழகம் அல்லது சட்டப்பூர்வ நிறுவனம் வழங்கும் பட்டம்/டிப்ளமோ.",
    },
    practiceNote: {
      en: "Verify recognition status directly with the relevant university or council.",
      ta: "அங்கீகார நிலையை சம்பந்தப்பட்ட பல்கலைக்கழகம் அல்லது கவுன்சிலிடம் உறுதிப்படுத்தவும்.",
    },
  },
  {
    term: { en: "Professional Registration", ta: "தொழில்முறைப் பதிவு" },
    meaning: {
      en: "Listing with an official statutory medical or allied healthcare council where applicable.",
      ta: "பொருந்தும் இடங்களில் அதிகாரப்பூர்வ மருத்துவ அல்லது சுகாதார கவுன்சிலில் பதிவு செய்வது.",
    },
    practiceNote: {
      en: "Depends on meeting statutory eligibility rules under central or state law.",
      ta: "மத்திய அல்லது மாநில சட்ட விதிகளின் தகுதியைப் பொறுத்தது.",
    },
  },
  {
    term: { en: "Legal Eligibility to Practise", ta: "தொழில் செய்ய சட்டப்பூர்வ தகுதி" },
    meaning: {
      en: "Authorization defined by current Indian central and Tamil Nadu state health regulations.",
      ta: "நடைமுறையில் உள்ள இந்திய மத்திய மற்றும் தமிழ்நாடு மாநில சுகாதார விதிகளால் நிர்ணயிக்கப்படும் அனுமதி.",
    },
    practiceNote: {
      en: "Always verify current official regulations before enrolling or opening a practice.",
      ta: "சேர்வதற்கு அல்லது பயிற்சியைத் தொடங்குவதற்கு முன் தற்போதைய அதிகாரப்பூர்வ விதிகளை உறுதிப்படுத்தவும்.",
    },
  },
] as const;

export const trainingFaqs: GuideFaq[] = [
  {
    id: "trn-courses",
    question: {
      en: "What acupuncture training courses are available in Madurai at this centre?",
      ta: "இந்த மையத்தில் மதுரையில் என்னென்ன அக்குபஞ்சர் பயிற்சிகள் உள்ளன?",
    },
    answer: {
      en: "Confirmed listings include Diploma (6 months), Master Diploma (1 year), and M.D. (2 years) tracks, along with ATAMA workshops and NLP life coach training through online and offline enquiries.",
      ta: "டிப்ளமோ (6 மாதங்கள்), மாஸ்டர் டிப்ளமோ (1 வருடம்), M.D. (2 வருடங்கள்) பிரிவுகள், ATAMA பயிலரங்குகள் மற்றும் NLP லைஃப் கோச் பயிற்சிகள் ஆன்லைன் மற்றும் நேரடி விசாரணை மூலம் கிடைக்கின்றன.",
    },
  },
  {
    id: "trn-eligibility",
    question: {
      en: "What are the eligibility requirements, syllabus, and fees?",
      ta: "சேர்க்கைத் தகுதி, பாடத்திட்டம் மற்றும் கட்டண விவரங்கள் என்ன?",
    },
    answer: {
      en: "Detailed eligibility criteria, full syllabus, certificate-issuing authority, current fees, and upcoming batch dates are not published online. Please contact the centre directly on +91 96884 18786 to confirm before enrolling.",
      ta: "விரிவான சேர்க்கைத் தகுதி, பாடத்திட்டம், சான்றிதழ் வழங்கும் நிறுவனம், கட்டணம் மற்றும் தொகுதித் தேதிகள் இணையத்தில் வெளியிடப்படவில்லை. சேர்வதற்கு முன் +91 96884 18786 என்ற எண்ணில் நேரடியாக உறுதிப்படுத்தவும்.",
    },
  },
  {
    id: "trn-regulation",
    question: {
      en: "Does completing a training certificate legally authorize independent practice in Tamil Nadu?",
      ta: "பயிற்சிச் சான்றிதழ் பெற்றால் தமிழ்நாட்டில் தனித்து மருத்துவம் பார்க்கலாமா?",
    },
    answer: {
      en: "Not automatically. While India's Ministry of Health notified acupuncture professionals under the NCAHP Act, 2021 (September 2024), Tamil Nadu has historically limited formal clinical practice rights to registered medical practitioners (such as recognized BNYS graduates) under state guidelines. Always verify current official law before enrolling or practising.",
      ta: "தானாக முடியாது. இந்திய சுகாதார அமைச்சகம் NCAHP சட்டம், 2021 (செப்டம்பர் 2024) கீழ் அக்குபஞ்சர் தொழில்முறையாளர்களை அறிவித்துள்ளபோதிலும், தமிழ்நாட்டில் வரலாற்று ரீதியாக பதிவு செய்யப்பட்ட மருத்துவர்களுக்கு (BNYS போன்ற) மட்டுமே முறையான பயிற்சி உரிமை வழங்கப்பட்டு வருகிறது. சேர்வதற்கு முன் தற்போதைய அதிகாரப்பூர்வ விதிகளை உறுதிப்படுத்தவும்.",
    },
  },
];

export const contactChecklist: LocalizedText[] = [
  {
    en: "Confirm your preferred appointment slot (open Saturday–Thursday, 10:00 AM–10:00 PM; closed Fridays).",
    ta: "உங்களுக்கு விருப்பமான நேரத்தை உறுதிப்படுத்தவும் (சனி–வியாழன், காலை 10:00–இரவு 10:00; வெள்ளி விடுமுறை).",
  },
  {
    en: "Ask whether the specific therapy or equipment you need (e.g., wet/dry cupping, salt & steam wellness) is available.",
    ta: "உங்களுக்குத் தேவையான சிகிச்சை அல்லது உபகரணம் (எ.கா., ஈர/உலர் கப்பிங், உப்பு & ஆவி நல்வாழ்வு) உள்ளதா எனக் கேட்கவும்.",
  },
  {
    en: "Mention any relevant medical conditions, medications, allergies, or pregnancy status during enquiry.",
    ta: "முன்பதிவு விசாரணையின்போது உடல்நிலை, மருந்துகள், ஒவ்வாமை அல்லது கர்ப்ப விவரங்களைத் தெரிவிக்கவும்.",
  },
  {
    en: "Confirm the landmark: Iyyer Bungalow, near EB Colony Main Road, S.S. Colony, Arasaradi, Madurai, Tamil Nadu.",
    ta: "அடையாளத்தை உறுதிப்படுத்தவும்: ஐயர் பங்களா, EB காலனி மெயின் ரோடு, எஸ்.எஸ். காலனி, அரசரடி, மதுரை, தமிழ்நாடு.",
  },
];
