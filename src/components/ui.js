// Reusable pieces: product card, fabric swatch, contact form.
import { $, esc, icon } from "../core/dom.js";
import { t, pick, getLang } from "../core/i18n.js";
import { PRODUCTS, FABRICS, img, productUrl, fabricName, SWATCH_IMG, defaultFabric, catOf } from "../core/catalog.js";
import { BRAND } from "../content/brand.js";

export function productCard(id, { large = false, lazy = true } = {}) {
  const p = PRODUCTS[id];
  const n = p.own.length + (p.orig ? 1 : 0);
  const cat = catOf(id);
  return `<a class="card${large ? " lg" : ""}" href="${productUrl(id)}">
    <div class="ph"><img src="${img(id, defaultFabric(id), !large)}" alt="${esc(p.name)}" ${lazy ? 'loading="lazy"' : ""} decoding="async" width="${large ? 1100 : 360}" height="${large ? 825 : 270}"></div>
    <div class="ct"><div><span class="kicker">${esc(cat ? pick(cat.name) : "")}</span><b>${esc(p.name)}</b><span>${esc(pick(p.type))}</span></div>
      <div class="dots">${p.own.slice(0, 5).map((f) => `<i style="background:${FABRICS[f].hex}"></i>`).join("")}${n > 1 ? `<small>${n} ${esc(t("cat.colors"))}</small>` : ""}</div></div></a>`;
}

export const swatch = (fid, on, attr = "data-f") =>
  `<button type="button" class="swb${on ? " on" : ""}" ${attr}="${fid}" style="background-color:${fid === "orig" ? "#e9e2d6" : FABRICS[fid].hex};${SWATCH_IMG[fid] ? `background-image:url(${SWATCH_IMG[fid]})` : ""}" title="${esc(fabricName(fid))}" aria-label="${esc(fabricName(fid))}" aria-pressed="${!!on}"></button>`;

const TYPES = ["quote", "sample", "dealer", "other"];
const QTY = ["1–20", "20–100", "100–500", "500+"];

/**
 * Contact / quote form. variant "contact" adds request type, phone, quantity;
 * "quote" is shorter and prefilled with the quote list.
 */
export function contactForm({ variant = "contact", prefill = "", type = "quote" } = {}) {
  const full = variant === "contact";
  return `<form class="form" id="form" novalidate>
    ${full ? `<fieldset class="full rtype"><legend>${esc(t("f.type"))}</legend><div class="seg s4">${TYPES.map((k) => `<label><input type="radio" name="type" value="${k}" ${k === type ? "checked" : ""}><span>${esc(t("f.t." + k))}</span></label>`).join("")}</div></fieldset>` : ""}
    <label><span>${esc(t("f.name"))}</span><input name="name" autocomplete="name" required></label>
    <label><span>${esc(t("f.company"))}</span><input name="company" autocomplete="organization"></label>
    <label><span>${esc(t("f.email"))}</span><input name="email" type="email" autocomplete="email" required></label>
    <label><span>${esc(t("f.phone"))} <small>${esc(t("f.optional"))}</small></span><input name="phone" type="tel" autocomplete="tel"></label>
    <label><span>${esc(t("f.city"))}</span><input name="city" autocomplete="address-level2"></label>
    ${full ? `<label><span>${esc(t("f.qty"))}</span><select name="qty"><option value="">${esc(t("f.qty0"))}</option>${QTY.map((q) => `<option>${q}</option>`).join("")}</select></label>` : `<span></span>`}
    <label class="full"><span>${esc(t("f.msg"))}</span><textarea name="message" rows="${full ? 5 : 7}" placeholder="${esc(t("f.msgPh"))}">${esc(prefill)}</textarea></label>
    <label class="full chk"><input type="checkbox" name="consent"><span>${t("f.consent", { link: `<a href="/kvkk" target="_blank">${esc(t("f.consentLink"))}</a>` })}</span></label>
    <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="full fsub"><button class="btn accent" type="submit">${icon("send")}${esc(t("f.send"))}</button><p class="msg" id="fOut" role="status" aria-live="polite"></p></div>
  </form>`;
}

/** Submit to /api/contact. Where that cannot send (no mail service set up, a static host such
 * as Netlify without the function, offline), open the visitor's email app with the message
 * ready, addressed to CONTACT_TO from the server or else the site's email. */
export function bindForm(root = document, extra = () => ({})) {
  const form = $("#form", root);
  if (!form) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const out = $("#fOut", form), fd = new FormData(form);
    const body = Object.fromEntries([...fd.entries()].map(([k, v]) => [k, String(v).trim()]));
    if (!body.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) return (out.textContent = t("f.req"));
    if (!form.consent.checked) return (out.textContent = t("f.consentReq"));
    Object.assign(body, { lang: getLang(), typeLabel: body.type ? t("f.t." + body.type) : "", ...extra() });
    delete body.consent;
    const btn = form.querySelector("[type=submit]");
    btn.disabled = true;
    out.textContent = t("f.sending");
    const byMail = (to) => {
      const sub = encodeURIComponent(`${body.typeLabel || t("f.t.quote")}: ${body.name}`);
      const txt = encodeURIComponent([body.message, "", body.name, body.company, body.phone, body.city, body.qty, body.email].filter((x) => x).join("\n"));
      location.href = `mailto:${to}?subject=${sub}&body=${txt}`;
      out.textContent = t("f.mail");
    };
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (r.ok) {
        out.textContent = t("f.sent");
        form.reset();
      } else if (r.status === 400) out.textContent = t("f.req");
      else if (r.status >= 500 && r.status !== 503) out.textContent = t("f.fail");
      else byMail([].concat(d.to || BRAND.email).join(","));
    } catch {
      byMail(BRAND.email);
    }
    btn.disabled = false;
  });
}

/** Section heading with optional eyebrow and link. */
export const sectionHead = (eye, title, link) =>
  `<div class="shead">${eye ? `<p class="eyebrow">${esc(eye)}</p>` : ""}<h2>${esc(title)}</h2>${link ? `<a class="lnk" href="${link[0]}">${esc(link[1])} ${icon("arrow")}</a>` : ""}</div>`;
