export const STORE_CONFIG = {
  name: "Avon Paint & Hardware",
  taglineSinhala: "ඔබේ සියලුම තීන්ත සහ හාඩ්වෙයාර් අවශ්‍යතා සඳහා විශ්වාසනීය තේරීම.",
  address: "338/C, New Kandy Road, Delgoda, Sri Lanka",
  shortAddress: "338/C, New Kandy Road, Delgoda",
  primaryPhone: "077 958 8885",
  primaryPhoneTel: "+94779588885",
  secondaryPhone: "077 731 6774",
  secondaryPhoneTel: "+94777316774",
  whatsappNumber: "94779588885", // Centralized WhatsApp config (client-updatable)
  email: "srimalranasinghe87@gmail.com",
  googleMapsUrl: "https://maps.app.goo.gl/QcNkJTBaL3GcftyR6?g_st=ic",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Avon+Paint+%26+Hardware,+338/C+New+Kandy+Rd,+Delgoda,+Sri+Lanka&output=embed",
  verifiedHoursNote: "Open daily until 7:30 PM (verified via Google Maps listing; please call to confirm public holiday hours).",
  facebookUrl: "https://www.facebook.com/",
  developer: {
    name: "Harsh Apex Digital Solutions",
    url: "https://harshapex.com.lk",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
