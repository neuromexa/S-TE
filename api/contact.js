// Vercel serverless function: sends the contact / quote form by e-mail through Resend.
// Environment variables (Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY  Resend API key (https://resend.com)
//   CONTACT_TO      recipient address(es), comma separated
//   CONTACT_FROM    optional sender, e.g. "Neopruva <teklif@neopruva.com>" (domain verified in Resend)
// Without RESEND_API_KEY the function answers 503 and, if CONTACT_TO is set, returns it so the
// page can open the visitor's e-mail app with the message ready instead.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v, n) => String(v ?? "").slice(0, n);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }
  let b = req.body || {};
  if (typeof b === "string") {
    try {
      b = JSON.parse(b);
    } catch {
      b = {};
    }
  }
  if (b.website) return res.status(200).json({ ok: true }); // spam trap
  const name = clip(b.name, 200).trim(),
    email = clip(b.email, 200).trim();
  if (!name || !EMAIL.test(email)) return res.status(400).json({ error: "invalid" });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO)
    return res.status(503).json({ error: "not_configured", to: CONTACT_TO || undefined });

  const TYPES = { quote: "Fiyat teklifi", sample: "Numune kumaş", dealer: "Bayilik", other: "Diğer" };
  const type = TYPES[b.type] || TYPES.quote;
  const row = (label, v, n = 200) => (clip(v, n).trim() ? `${label}: ${clip(v, n).trim()}` : null);
  const text = [
    `Talep türü: ${type}`,
    `Ad soyad: ${name}`,
    `E-posta: ${email}`,
    row("Telefon", b.phone, 40),
    row("Firma", b.company),
    row("Şehir / ülke", b.city || b.country, 120),
    row("Tahmini adet", b.qty, 20),
    row("Dil", b.lang, 5),
    "",
    clip(b.message, 8000),
  ]
    .filter((x) => x !== null)
    .join("\n");

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM || "Neopruva <onboarding@resend.dev>",
      to: CONTACT_TO.split(",").map((s) => s.trim()).filter(Boolean),
      reply_to: email,
      subject: `${type}: ${name}${b.company ? " (" + clip(b.company, 80) + ")" : ""}`,
      text,
    }),
  });
  if (!r.ok) return res.status(502).json({ error: "send_failed" });
  return res.status(200).json({ ok: true });
}
