import { PHONE, PHONE_DISPLAY, WHATSAPP } from "@/lib/gems";

export const siteInfo = {
  brand: "Noor Ratna by Parina Agravval",
  domain: "noorratna.com",
  effectiveDate: "14 May 2026",
  phone: PHONE_DISPLAY,
  phoneRaw: PHONE,
  emailSupport: "hello@noorratna.com",
  emailHelp: "hello@noorratna.com",
  whatsapp: WHATSAPP,
  instagram: "https://instagram.com/noorratna",
  facebook: "https://facebook.com/noorratna",
  address: {
    line1: "Shop-9, 3rd Floor, Yogi Arced",
    line2: "Opp. Gruham Empayar, Kosad",
    city: "Amroli, Surat",
    state: "Gujarat",
    pincode: "394107",
    country: "India",
  },
  hours: "Mon – Sat · 10:00 AM – 8:00 PM IST",
} as const;