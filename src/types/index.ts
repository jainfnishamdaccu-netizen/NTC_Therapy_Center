export type Language = "en" | "ta";

export interface LocalizedText {
  en: string;
  ta: string;
}

export interface NavLink {
  href: string;
  label: LocalizedText;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  category: LocalizedText;
  image: string;
  alt: LocalizedText;
  whatsappTopic: string;
}

export interface ExpertiseItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProductItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: LocalizedText;
  image: string;
  alt: LocalizedText;
  meta?: LocalizedText;
  whatsappTopic: string;
}

export interface CourseItem {
  id: string;
  title: LocalizedText;
  duration: LocalizedText;
  level: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  featured?: boolean;
  whatsappTopic: string;
}

export interface WorkshopItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  mode: LocalizedText;
}
