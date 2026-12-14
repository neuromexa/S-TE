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

  // Values still in [brackets] (or the 000 phone) count as NOT SET: the site hides them
  // (footer, contact page) and the legal pages leave those lines out. Fill them in here.
  company: "[Şirket unvanı]",
  phone: "+90 000 000 00 00",
  whatsapp: "", // e.g. "905000000000" (digits only) — the WhatsApp button appears when set
  email: "info@neopruva.com", // placeholder on the brand domain: confirm the real mailbox
  address: ["[Showroom adresi], [İlçe] / [İl]", "[Showroom address], [District] / [City], Türkiye"],
  hours: ["[Çalışma saatleri, ör. Pazartesi–Cumartesi 09:00–18:00]", "[Opening hours]"],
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

/** True when a brand value has been filled in (not empty, no [placeholder], not the 000 phone). */
export const isSet = (v) => {
  const x = Array.isArray(v) ? v[0] : v;
  return !!x && !/\[|000 000/.test(x);
};
/** Company name for legal texts: the registered name once set, the brand name until then. */
export const companyName = () => (isSet(BRAND.company) ? BRAND.company : BRAND.name);
