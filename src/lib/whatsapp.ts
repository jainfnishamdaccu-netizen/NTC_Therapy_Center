const WHATSAPP_NUMBER = "919688418786";

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export const whatsappLinks = {
  general: buildWhatsAppUrl(
    "Hello, I would like to enquire about Nisha Acupuncture Clinic & NTC Therapy Centre services."
  ),
  appointment: buildWhatsAppUrl(
    "Hello, I would like to enquire about booking an appointment at Nisha Acupuncture Clinic, Madurai."
  ),
  training: buildWhatsAppUrl(
    "Hello, I would like to enquire about training programmes and courses at NTC Therapy Centre / ATAMA Training Institute."
  ),
  products: buildWhatsAppUrl(
    "Hello, I would like to enquire about wellness products available at Nisha Acupuncture Clinic."
  ),
  product: (productName: string) =>
    buildWhatsAppUrl(
      `Hello, I would like to enquire about availability and purchase details for ${productName} from Nisha Acupuncture Clinic & NTC Therapy Centre.`
    ),
  service: (serviceName: string) =>
    buildWhatsAppUrl(
      `Hello, I would like to enquire about ${serviceName} at Nisha Acupuncture Clinic, Madurai.`
    ),
  course: (courseName: string) =>
    buildWhatsAppUrl(
      `Hello, I would like to enquire about the ${courseName} programme.`
    ),
  book: (bookTitle: string) =>
    buildWhatsAppUrl(
      `Hello, I would like to enquire about purchasing / availability of the Tamil book "${bookTitle}" by Dr. M. Jainfnisha from Nisha Acupuncture Clinic & NTC Therapy Centre.`
    ),
  venture: (ventureName: string) =>
    buildWhatsAppUrl(
      `Hello, I would like to enquire about ${ventureName} by Dr. M. Jainfnisha / Nisha Acupuncture Clinic & NTC Therapy Centre.`
    ),
};
