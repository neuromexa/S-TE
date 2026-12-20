// /iletisim: its own layout: green info panel + form, showroom block, FAQ.
import { esc, icon } from "../core/dom.js";
import { t, pick } from "../core/i18n.js";
import { quote } from "../core/catalog.js";
import { BRAND, isSet } from "../content/brand.js";
import { contactForm, bindForm } from "../components/ui.js";

const FAQ = [
  [["Minimum sipariş adedi var mı?", "Is there a minimum order quantity?"], ["Ürüne ve seçeneklere göre değişir. Teklif talebinizde adetleri belirtin; size uygun seçenekleri birlikte değerlendirelim.", "It depends on the product and options. State the quantities in your request and we will go through suitable options with you."]],
  [["Numune kumaş alabilir miyim?", "Can I get fabric samples?"], ["Formda “Numune kumaş” seçeneğini işaretleyip istediğiniz renkleri yazın; numuneler ve gönderim koşulları hakkında size bilgi verelim.", "Choose “Fabric samples” in the form and list the colours you want; we will tell you about samples and shipping."]],
  [["Ölçü ve renk değişikliği yapılabilir mi?", "Can sizes and colours be changed?"], ["Ürünlerde tabla, metal rengi, kumaş ve kişi sayısı seçilebilir. Özel ölçü taleplerinizi mesajınızda belirtin; üretim imkânlarına göre değerlendirelim.", "Tops, metal finishes, fabrics and seat counts can be chosen. Mention custom sizes in your message and we will check them against production options."]],
  [["Teslim süresi ne kadar?", "What is the lead time?"], ["Ürüne, adede ve seçeneklere göre değişir. Tahmini teslim süresi teklifte yazılı olarak belirtilir.", "It depends on the product, quantity and options. The estimated lead time is stated in writing in the quote."]],
  [["Ödeme koşulları nasıl belirleniyor?", "How are payment terms set?"], ["Ödeme koşulları siparişin büyüklüğüne ve teslim takvimine göre belirlenir ve yazılı teklifte açıkça yer alır.", "Payment terms depend on the size of the order and the delivery schedule, and are stated clearly in the written quote."]],
  [["Siparişi partiler halinde teslim alabilir miyim?", "Can the order be delivered in batches?"], ["Proje takviminize göre parçalı sevkiyatı teklif aşamasında birlikte planlayabiliriz. Teslim tarihlerini talebinizde belirtin.", "Split shipments that follow your project timeline can be planned together at the quote stage. State the delivery dates in your request."]],
  [["Yurt dışına gönderim yapıyor musunuz?", "Do you ship abroad?"], ["Teklif talebinizde teslim ülkesini ve şehrini belirtin; nakliye seçenekleri teklif içinde paylaşılır.", "State the delivery country and city in your request; shipping options are included in the quote."]],
  [["Ekranda gördüğüm renk gerçekle aynı mı?", "Is the colour on screen the real colour?"], ["3B görüntüler gerçeğe yakın olsa da ekran ayarları renkleri etkiler. Kesin karar vermeden önce numune görmenizi öneririz.", "The 3D views are close to reality, but screen settings affect colour. We recommend seeing samples before deciding."]],
];

export function contactPage({ view, query }) {
  const tel = BRAND.phone.replace(/[^\d+]/g, "");
  const addr = pick(BRAND.address);
  const realAddr = isSet(BRAND.address), hasPhone = isSet(BRAND.phone), hasHours = isSet(BRAND.hours);
  const n = quote.items.length;
  const type = ["quote", "sample", "dealer", "other"].includes(query.get("talep")) ? query.get("talep") : "quote";
  const row = (ic, label, value, href) =>
    `<li>${icon(ic)}<div><span>${esc(label)}</span>${href ? `<a href="${href}">${esc(value)}</a>` : `<b>${esc(value)}</b>`}</div></li>`;

  view.innerHTML = `<section class="contact"><div class="wrap"><div class="cg">
    <div class="cinfo">
      <p class="eyebrow">${esc(t("c.eye"))}</p>
      <h1>${esc(t("c.title"))}</h1>
      <p class="lead">${esc(t("c.lead"))}</p>
      <ul class="channels">
        ${hasPhone ? row("phone", t("c.phone"), BRAND.phone, "tel:" + tel) : ""}
        ${row("mail", t("c.email"), BRAND.email, "mailto:" + BRAND.email)}
        ${BRAND.whatsapp ? row("chat", t("c.whatsapp"), t("c.whatsappGo"), "https://wa.me/" + BRAND.whatsapp) : ""}
        ${realAddr ? row("pin", t("c.address"), addr) : ""}
        ${hasHours ? row("clock", t("c.hours"), pick(BRAND.hours)) : ""}
      </ul>
      ${n ? `<a class="qnote" href="/teklif">${icon("list")}<span>${esc(t("c.quoteBox", { n }))} <u>${esc(t("c.quoteGo"))}</u></span></a>` : ""}
    </div>
    <div class="cform"><h2>${esc(t("c.formTitle"))}</h2><p class="sub">${esc(t("c.formLead"))}</p>${contactForm({ variant: "contact", type })}</div>
  </div></div></section>
  ${realAddr ? `<section class="band"><div class="wrap visit">
    <div class="map" role="img" aria-label="${esc(t("c.map"))}">
      <a class="btn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}" target="_blank" rel="noopener">${icon("pin")}Google Maps</a>
      <svg viewBox="0 0 600 380" aria-hidden="true"><rect width="600" height="380" fill="#ffe0c2"/><g stroke="#fff4e2" stroke-width="18" fill="none" stroke-linecap="round"><path d="M-20 250 C120 230 220 290 360 250 S560 170 640 190"/><path d="M150 -20 L210 400"/><path d="M420 -20 C400 120 470 240 430 400"/><path d="M-20 90 L640 130"/></g><g stroke="#fff4e2" stroke-width="7" fill="none"><path d="M60 -10 L90 400M300 -10 L320 400M520 -10 L560 400M-10 330 L620 340M-10 30 L620 50"/></g><rect x="236" y="150" width="70" height="50" rx="6" fill="#5cc08f"/><rect x="330" y="160" width="60" height="60" rx="6" fill="#cfe6df"/><circle cx="300" cy="175" r="34" fill="#ff5b1f" opacity=".18"/><path d="M300 140c-15 0-26 11-26 25 0 19 26 43 26 43s26-24 26-43c0-14-11-25-26-25z" fill="#ff5b1f"/><circle cx="300" cy="165" r="9" fill="#fff4e2"/></svg>
    </div>
    <div class="vtext"><p class="eyebrow">${esc(t("c.address"))}</p><h2>${esc(t("c.visitTitle"))}</h2><p class="lead">${esc(t("c.visitLead"))}</p>
      <dl class="spec"><div><dt>${esc(t("c.address"))}</dt><dd>${esc(addr)}</dd></div>${hasHours ? `<div><dt>${esc(t("c.hours"))}</dt><dd>${esc(pick(BRAND.hours))}</dd></div>` : ""}${hasPhone ? `<div><dt>${esc(t("c.phone"))}</dt><dd><a href="tel:${tel}">${esc(BRAND.phone)}</a></dd></div>` : ""}</dl></div>
  </div></section>` : ""}
  <section class="band soft"><div class="wrap faqw"><div><h2>${esc(t("c.faqTitle"))}</h2></div>
    <div class="faq">${FAQ.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(pick(q))}${icon("plus")}</summary><p>${esc(pick(a))}</p></details>`).join("")}</div>
  </div></section>`;

  bindForm(view);
  return { title: t("nav.contact"), desc: t("c.lead") };
}
