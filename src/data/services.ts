import type { ExpertiseItem, ProductItem, ServiceItem } from "@/types";

export const services: ServiceItem[] = [
  {
    id: "acupuncture",
    number: "01",
    title: { en: "Acupuncture", ta: "அக்குபஞ்சர்" },
    category: { en: "Traditional Therapy", ta: "பாரம்பரிய சிகிச்சை" },
    shortDescription: {
      en: "Traditional acupuncture approaches using TCM pulse diagnosis and individual assessment.",
      ta: "TCM நாடி பரிசோதனை மற்றும் தனிப்பட்ட மதிப்பீட்டை அடிப்படையாகக் கொண்ட அக்குபஞ்சர் சிகிச்சை.",
    },
    description: {
      en: "Traditional acupuncture techniques informed by individual consultation and TCM pulse diagnosis, drawing on classic meridian systems and refined point-selection methods.",
      ta: "தனிப்பட்ட ஆலோசனை மற்றும் நாடி பரிசோதனை உள்ளிட்ட மதிப்பீடுகளின் அடிப்படையில் வழங்கப்படும் பாரம்பரிய அக்குபஞ்சர் சேவை.",
    },
    image: "/images/services/tcm-pulse-diagnosis-nisha-clinic-madurai.png",
    alt: {
      en: "Dr. M. Jainfnisha performing traditional TCM pulse diagnosis at Nisha Acupuncture Clinic in Madurai",
      ta: "மதுரை நிஷா அக்குபஞ்சர் கிளினிக்கில் டாக்டர் எம். ஜைன்ஃப்நிஷா TCM நாடி பரிசோதனை செய்யும் காட்சி",
    },
    whatsappTopic: "Acupuncture",
  },
  {
    id: "cupping",
    number: "02",
    title: { en: "Wet & Dry Cupping", ta: "ஈர மற்றும் உலர் கப்பிங்" },
    category: { en: "Complementary Care", ta: "துணை நலப் பராமரிப்பு" },
    shortDescription: {
      en: "Wet, dry, fire and bamboo cupping techniques offered as complementary therapeutic services.",
      ta: "தனிப்பட்ட தேவைக்கேற்ப வழங்கப்படும் ஈர, உலர் மற்றும் நெருப்பு கப்பிங் முறைகள்.",
    },
    description: {
      en: "Wet and dry cupping methods — including glass, silicone, bamboo and fire cupping — offered as complementary therapeutic practices tailored to individual consultation and comfort considerations.",
      ta: "தனிப்பட்ட ஆலோசனை மற்றும் வசதிக்கு ஏற்ப துணை நலப் பராமரிப்பு முறையாக வழங்கப்படும் ஈர, உலர், கண்ணாடி மற்றும் மூங்கில் கப்பிங் சிகிச்சை.",
    },
    image: "/images/services/fire-cupping-therapy-ntc-madurai.png",
    alt: {
      en: "Traditional fire cupping therapy session on a client's back at NTC Therapy Centre Madurai",
      ta: "மதுரை NTC சிகிச்சை மையத்தில் வழங்கப்படும் பாரம்பரிய நெருப்பு கப்பிங் சிகிச்சை",
    },
    whatsappTopic: "Wet and Dry Cupping Therapy",
  },
  {
    id: "pain-moxibustion",
    number: "03",
    title: { en: "Pain Management & Moxibustion", ta: "வலி மேலாண்மை & மோக்ஸிபஸ்டியன்" },
    category: { en: "Therapeutic Support", ta: "சிகிச்சை ஆதரவு" },
    shortDescription: {
      en: "Therapeutic support incorporating acupuncture, targeted cupping and traditional moxibustion techniques.",
      ta: "அக்குபஞ்சர், கப்பிங் மற்றும் பாரம்பரிய மோக்ஸிபஸ்டியன் முறைகள் இணைந்த ஆதரவு சேவை.",
    },
    description: {
      en: "Complementary support approaches combining acupuncture methods, targeted cupping and traditional warming moxibustion techniques based on individual assessment.",
      ta: "தனிப்பட்ட மதிப்பீட்டின் அடிப்படையில் அக்குபஞ்சர், இலக்கு சார்ந்த கப்பிங் மற்றும் பாரம்பரிய மோக்ஸிபஸ்டியன் முறைகளை ஒருங்கிணைத்த நல ஆதரவு.",
    },
    image: "/images/services/leg-fire-cupping-therapy-madurai.png",
    alt: {
      en: "Practitioner performing targeted leg fire cupping for pain management at NTC Therapy Centre Madurai",
      ta: "மதுரை NTC சிகிச்சை மையத்தில் வலி மேலாண்மைக்கான கால் கப்பிங் சிகிச்சை",
    },
    whatsappTopic: "Pain Management and Moxibustion",
  },
  {
    id: "salt-therapy",
    number: "04",
    title: { en: "Salt & Steam Wellness Therapy", ta: "உப்பு & ஆவி நல்வாழ்வு சிகிச்சை" },
    category: { en: "Wellness Practice", ta: "நல்வாழ்வு முறை" },
    shortDescription: {
      en: "Complementary salt and soothing steam wellness approaches available at NTC Therapy Centre.",
      ta: "NTC சிகிச்சை மையத்தில் வழங்கப்படும் உப்பு மற்றும் ஆவி துணை நல்வாழ்வு முறைகள்.",
    },
    description: {
      en: "Calming, complementary salt therapy and soothing thermal steam wellness sessions offered at Nisha Acupuncture Clinic & NTC Therapy Centre in Madurai.",
      ta: "மதுரையில் உள்ள நிஷா அக்குபஞ்சர் & NTC சிகிச்சை மையத்தில் வழங்கப்படும் அமைதியான உப்பு மற்றும் ஆவி நல்வாழ்வு சிகிச்சை.",
    },
    image: "/images/services/wellness-steam-therapy-ntc-madurai.png",
    alt: {
      en: "Client seated in a thermal blanket steam wellness session at NTC Therapy Centre Madurai",
      ta: "மதுரை NTC சிகிச்சை மையத்தில் ஆவி நல்வாழ்வு சிகிச்சை அமர்வு",
    },
    whatsappTopic: "Salt Therapy",
  },
  {
    id: "bach-flower",
    number: "05",
    title: { en: "Bach Flower Remedies", ta: "பாக் மலர் தீர்வுகள்" },
    category: { en: "Emotional Wellness", ta: "மனநல ஆதரவு" },
    shortDescription: {
      en: "Flower remedy consultations and complementary emotional wellness support.",
      ta: "மனநல ஆதரவுக்கான பாக் மலர் தீர்வு ஆலோசனைகள்.",
    },
    description: {
      en: "Individual consultations introducing Bach Flower Remedies as a gentle complementary practice for emotional balance and everyday wellness.",
      ta: "மனச்சமநிலை மற்றும் அன்றாட நல்வாழ்வுக்கான மென்மையான துணை முறையாக வழங்கப்படும் பாக் மலர் தீர்வு ஆலோசனை.",
    },
    image: "/images/stock/pexels-jonathanborba-19695949.jpg",
    alt: {
      en: "Calm consultation setting representing Bach Flower Remedies",
      ta: "பாக் மலர் தீர்வு ஆலோசனைக்கான அமைதியான சூழல்",
    },
    whatsappTopic: "Bach Flower Remedies",
  },
  {
    id: "eft-tapping",
    number: "06",
    title: { en: "EFT Tapping Therapy", ta: "EFT டாப்பிங் சிகிச்சை" },
    category: { en: "Mind-Body Practice", ta: "மனம்-உடல் பயிற்சி" },
    shortDescription: {
      en: "Emotional Freedom Techniques sessions as part of a mind-body wellness approach.",
      ta: "மனம்-உடல் நல்வாழ்விற்கான EFT டாப்பிங் அமர்வுகள்.",
    },
    description: {
      en: "Guided Emotional Freedom Techniques (EFT) tapping sessions offered as a supportive mind-body practice alongside traditional consultations.",
      ta: "பாரம்பரிய ஆலோசனைகளுடன் இணைந்து வழங்கப்படும் வழிகாட்டப்பட்ட EFT டாப்பிங் மனம்-உடல் பயிற்சி.",
    },
    image: "/images/services/targeted-cupping-therapy-madurai.png",
    alt: {
      en: "One-on-one therapeutic care session at Nisha Acupuncture Clinic in Madurai",
      ta: "மதுரை நிஷா அக்குபஞ்சர் கிளினிக்கில் தனிப்பட்ட சிகிச்சை அமர்வு",
    },
    whatsappTopic: "EFT Tapping Therapy",
  },
];

export const clinicGallery = [
  {
    id: "bamboo-glass-cupping",
    src: "/images/services/cupping-therapy-bamboo-glass-ntc-madurai.png",
    alt: {
      en: "Glass, silicone, and bamboo cupping therapy performed at NTC Therapy Centre Madurai",
      ta: "மதுரை NTC சிகிச்சை மையத்தில் கண்ணாடி, சிலிகான் மற்றும் மூங்கில் கப்பிங் சிகிச்சை",
    },
    caption: {
      en: "Glass, Silicone & Bamboo Cupping",
      ta: "கண்ணாடி, சிலிகான் & மூங்கில் கப்பிங்",
    },
  },
  {
    id: "targeted-cupping",
    src: "/images/services/targeted-cupping-therapy-madurai.png",
    alt: {
      en: "Practitioner providing targeted suction cupping therapy at Nisha Acupuncture Clinic",
      ta: "நிஷா அக்குபஞ்சர் கிளினிக்கில் இலக்கு சார்ந்த கப்பிங் சிகிச்சை",
    },
    caption: {
      en: "Targeted Suction Cupping Care",
      ta: "இலக்கு சார்ந்த கப்பிங் பராமரிப்பு",
    },
  },
  {
    id: "free-medical-camp",
    src: "/images/banners/nisha-clinic-atama-free-medical-camp-madurai.jpeg",
    alt: {
      en: "Nisha Clinic and NTC Therapy Centre team at ATAMA Free Medical Camp in Madurai",
      ta: "மதுரை ATAMA இலவச மருத்துவ முகாமில் நிஷா கிளினிக் குழு",
    },
    caption: {
      en: "ATAMA Free Medical Camp, Madurai",
      ta: "ATAMA இலவச மருத்துவ முகாம், மதுரை",
    },
  },
] as const;

export const practitionerExpertise: ExpertiseItem[] = [
  {
    id: "tcm-pulse",
    title: { en: "TCM Pulse Diagnosis", ta: "TCM நாடி பரிசோதனை" },
    description: {
      en: "Traditional Chinese Medicine pulse assessment used to understand individual patterns.",
      ta: "தனிப்பட்ட உடல்நிலையை அறிய உதவும் பாரம்பரிய சீன நாடி பரிசோதனை.",
    },
  },
  {
    id: "master-tung",
    title: { en: "Master Tung Acupuncture", ta: "மாஸ்டர் துங் அக்குபஞ்சர்" },
    description: {
      en: "Classical distal-point acupuncture system valued for targeted point selection.",
      ta: "துல்லியமான புள்ளித் தேர்விற்கு அறியப்பட்ட பாரம்பரிய மாஸ்டர் துங் முறை.",
    },
  },
  {
    id: "sa-am",
    title: { en: "Korean Sa-Am Four-Needle", ta: "கொரியன் சா-அம் நான்கு-ஊசி முறை" },
    description: {
      en: "Traditional Korean four-needle technique rooted in Five Elements balance.",
      ta: "ஐம்பூத சமநிலையை அடிப்படையாகக் கொண்ட கொரியன் நான்கு-ஊசி நுட்பம்.",
    },
  },
  {
    id: "balance-method",
    title: { en: "Dr. Richard Tan's Balance Method", ta: "பேலன்ஸ் மெத்தட்" },
    description: {
      en: "Structured meridian balancing approach widely studied in modern acupuncture practice.",
      ta: "நவீன அக்குபஞ்சர் பயிற்சியில் பயன்படுத்தப்படும் நாடி சமநிலை முறை.",
    },
  },
  {
    id: "five-elements",
    title: { en: "Five Elements Theory", ta: "ஐம்பூத தத்துவம்" },
    description: {
      en: "Foundational traditional framework guiding constitutional observation and care.",
      ta: "தனிப்பட்ட உடல் அமைப்பை புரிந்துகொள்ள உதவும் பாரம்பரிய ஐம்பூத தத்துவம்.",
    },
  },
  {
    id: "sujok-6ki",
    title: { en: "SuJok 6Ki Therapy", ta: "சுஜோக் 6Ki சிகிச்சை" },
    description: {
      en: "Hand and foot correspondence method incorporating Six Energy principles.",
      ta: "கை மற்றும் கால் புள்ளிகள் வழியே வழங்கப்படும் சுஜோக் 6Ki முறை.",
    },
  },
  {
    id: "pranic-chakra",
    title: { en: "Pranic & Chakra Healing", ta: "பிராண மற்றும் சக்ரா சிகிச்சை" },
    description: {
      en: "Complementary energy-based wellness practices supporting calm and relaxation.",
      ta: "அமைதி மற்றும் தளர்வை ஆதரிக்கும் துணை சக்தி அடிப்படையிலான முறைகள்.",
    },
  },
  {
    id: "distance-healing",
    title: { en: "Distance Energy Healing", ta: "தொலைதூர சக்தி சிகிச்சை" },
    description: {
      en: "Remote complementary energy sessions available by enquiry.",
      ta: "ஆலோசனையின் அடிப்படையில் வழங்கப்படும் தொலைதூர துணை சக்தி அமர்வுகள்.",
    },
  },
];

export const clinicProducts: ProductItem[] = [
  {
    id: "khuzama-body-soak",
    title: {
      en: "Khuzama Calming Aura & Body Soak",
      ta: "குஸாமா அமைதி & உடல் குளியல் உப்பு",
    },
    category: { en: "Wellness Salt", ta: "நல்வாழ்வு உப்பு" },
    meta: { en: "150g · External Use", ta: "150g · வெளிப்புறப் பயன்பாடு" },
    image: "/images/products/khuzama-calming-aura-body-soak-ntc.png",
    alt: {
      en: "Khuzama Calming Aura and Body Soak multi-salt blend glass jars by NTC Therapy Centre",
      ta: "NTC சிகிச்சை மையத்தின் குஸாமா அமைதி மற்றும் உடல் குளியல் உப்பு",
    },
    description: {
      en: "Multi-salt blend prepared by NTC for warm foot or body soak routines. Contact us for availability.",
      ta: "கால் அல்லது உடல் ஊறவைக்கும் நல்வாழ்வுப் பயன்பாட்டிற்கான NTC பல-உப்பு கலவை.",
    },
    whatsappTopic: "Khuzama Calming Aura & Body Soak (150g)",
  },
  {
    id: "onion-herbals-growth-oil",
    title: {
      en: "NTC Onion Herbals Growth Oil",
      ta: "NTC வெங்காய மூலிகை கூந்தல் எண்ணெய்",
    },
    category: { en: "Hair Care", ta: "கூந்தல் பராமரிப்பு" },
    meta: { en: "100ml · Applicator Bottle", ta: "100ml · எளிதான தடவும் பாட்டில்" },
    image: "/images/products/onion-herbals-hair-growth-oil-ntc.png",
    alt: {
      en: "NTC Onion Herbals Growth Oil 100ml bottle with comb applicator",
      ta: "NTC வெங்காய மூலிகை கூந்தல் வளர்ச்சி எண்ணெய் 100ml பாட்டில்",
    },
    description: {
      en: "Herbal hair oil from the NTC Onion Herbals range in a convenient comb-applicator bottle. Enquire for current price and availability.",
      ta: "எளிதாகத் தடவும் சீப்பு மூடியுடன் கூடிய NTC வெங்காய மூலிகை கூந்தல் எண்ணெய்.",
    },
    whatsappTopic: "NTC Onion Herbals Growth Oil (100ml)",
  },
  {
    id: "hair-wash-powder",
    title: {
      en: "Onion Herbals Hair Wash Powder",
      ta: "வெங்காய மூலிகை கூந்தல் கழுவும் பொடி",
    },
    category: { en: "Hair Care", ta: "கூந்தல் பராமரிப்பு" },
    meta: { en: "Herbal Cleansing Powder", ta: "மூலிகை சுத்திகரிப்புப் பொடி" },
    image: "/images/products/onion-herbals-hair-wash-powder-ntc.png",
    alt: {
      en: "NTC Onion Herbals Hair Wash Powder jar",
      ta: "NTC வெங்காய மூலிகை கூந்தல் கழுவும் பொடி",
    },
    description: {
      en: "Traditional herbal hair wash powder available through Nisha Acupuncture Clinic & NTC Therapy Centre.",
      ta: "நிஷா அக்குபஞ்சர் கிளினிக் & NTC சிகிச்சை மையம் மூலம் கிடைக்கும் பாரம்பரிய மூலிகை கூந்தல் கழுவும் பொடி.",
    },
    whatsappTopic: "Onion Herbals Hair Wash Powder",
  },
  {
    id: "nisha-nikhar-henna",
    title: {
      en: "Nisha Nikhar Mehandi Hair (Henna)",
      ta: "நிஷா நிகர் மெஹந்தி ஹேர் (மருதாணி)",
    },
    category: { en: "Hair Care", ta: "கூந்தல் பராமரிப்பு" },
    meta: { en: "Natural Black Colour", ta: "இயற்கை கருப்பு நிறம்" },
    image: "/images/products/nisha-nikhar-mehandi-hair-henna-ntc.png",
    alt: {
      en: "Nisha Nikhar Mehandi Hair Henna natural black colour pack by NTC",
      ta: "நிஷா நிகர் மெஹந்தி ஹேர் இயற்கை கருப்பு நிறம்",
    },
    description: {
      en: "Henna-based hair colouring pack in natural black shade from Nisha Therapy Centre. Contact us to confirm stock.",
      ta: "நிஷா சிகிச்சை மையம் வழங்கும் இயற்கை கருப்பு நிற மருதாணிப் பொடி.",
    },
    whatsappTopic: "Nisha Nikhar Mehandi Hair (Henna)",
  },
  {
    id: "onion-herbals-pain-relief-roll-on",
    title: {
      en: "Onion Herbals Pain Relief Roll-On",
      ta: "வெங்காய மூலிகை வலி நிவாரண ரோல்-ஆன்",
    },
    category: { en: "External Care", ta: "வெளிப்புற பராமரிப்பு" },
    meta: { en: "External Roll-On", ta: "வெளிப்புற ரோல்-ஆன்" },
    image: "/images/products/onion-herbals-pain-relief-roll-on-ntc.png",
    alt: {
      en: "NTC Onion Herbals Pain Relief Roll-On glass bottle",
      ta: "NTC வெங்காய மூலிகை வலி நிவாரண ரோல்-ஆன் பாட்டில்",
    },
    description: {
      en: "Portable external roll-on oil offered by NTC Therapy Centre. Reach out via WhatsApp for availability.",
      ta: "எளிதில் எடுத்துச் செல்லக்கூடிய NTC வெளிப்புற வலி நிவாரண ரோல்-ஆன் எண்ணெய்.",
    },
    whatsappTopic: "Onion Herbals Pain Relief Roll-On",
  },
  {
    id: "onion-herbals-ginger-oil",
    title: {
      en: "Onion Herbals Ginger Oil",
      ta: "வெங்காய மூலிகை இஞ்சி எண்ணெய்",
    },
    category: { en: "External Care", ta: "வெளிப்புற பராமரிப்பு" },
    meta: { en: "External Massage Oil", ta: "வெளிப்புற மசாஜ் எண்ணெய்" },
    image: "/images/products/onion-herbals-ginger-oil-ntc.png",
    alt: {
      en: "NTC Onion Herbals Ginger Oil bottle with fresh ginger slices",
      ta: "NTC வெங்காய மூலிகை இஞ்சி எண்ணெய் பாட்டில்",
    },
    description: {
      en: "Traditional ginger-infused external oil introduced during consultations at NTC Therapy Centre.",
      ta: "NTC சிகிச்சை மைய ஆலோசனையின் போது அறிமுகப்படுத்தப்படும் பாரம்பரிய வெளிப்புற இஞ்சி எண்ணெய்.",
    },
    whatsappTopic: "Onion Herbals Ginger Oil",
  },
];
