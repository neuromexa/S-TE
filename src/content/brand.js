// Brand and company details in ONE place. Name, logo and slogan come from the
// Neopruva corporate identity guide (Dec 2026); values in [brackets] are still placeholders.
// Logo files live in public/brand/ (outlined SVGs from the logo package: never retype the wordmark).
export const BRAND = {
  name: "Neopruva",
  // shown in the browser tab: "<page> — <name>"
  tagline: ["Doğru üretici, doğru müşteri", "Right maker, right buyer"],
  // horizontal logo: icon + wordmark. "renkli" on light backgrounds, "negatif" on dark ones
  logo: "/brand/neopruva-yatay-renkli.svg",
  logoDark: "/brand/neopruva-yatay-negatif.svg",
  domain: "neopruva.com",

  company: "[Şirket unvanı]",
  phone: "+90 000 000 00 00",
  whatsapp: "", // e.g. "905000000000" (digits only) — the WhatsApp button appears when set
  email: "info@neopruva.com", // placeholder on the brand domain: confirm the real mailbox
  address: ["[Showroom adresi], [İlçe] / [İl]", "[Showroom address], [District] / [City], Türkiye"],
  hours: ["Pazartesi–Cumartesi 09:00–18:00", "Monday–Saturday 09:00–18:00"],
  social: {
    instagram: "", // full URLs; empty ones are hidden
    linkedin: "",
    youtube: "",
  },
  // Legal identifiers used in the policy pages
  mersis: "[MERSİS no]",
  taxOffice: "[Vergi dairesi / no]",
  kep: "[KEP adresi]",
};
