// Site chrome: header (centred menu, mobile hamburger), footer and cookie notice.
import { $, $$, esc, icon, store } from "../core/dom.js";
import { t, pick, getLang, LANGS } from "../core/i18n.js";
import { CATS, catUrl, quote } from "../core/catalog.js";
import { BRAND, isSet } from "../content/brand.js";

export const LEGAL = [
  ["/kvkk", "legal.kvkk"],
  ["/gizlilik", "legal.privacy"],
  ["/cerez-politikasi", "legal.cookies"],
  ["/kullanim-kosullari", "legal.terms"],
  ["/teslimat-ve-iade", "legal.delivery"],
];

const logo = (dark = false) =>
  `<a class="logo" href="/" aria-label="${esc(BRAND.name)}, ${esc(t("nav.home"))}"><img src="${dark ? BRAND.logoDark : BRAND.logo}" alt="${esc(BRAND.name)}" width="198" height="25"></a>`;

function navLinks() {
  return `
    <div class="dd">
      <a href="/mobilya" data-nav="/mobilya">${esc(t("nav.furniture"))}${icon("down", "ic dn")}</a>
      <div class="ddm">${CATS.map((c) => `<a href="${catUrl(c.id)}">${esc(pick(c.name))}</a>`).join("")}<a href="/mobilya" class="all">${esc(t("nav.all"))}</a></div>
    </div>
    <a href="/oda" data-nav="/oda">${esc(t("nav.room"))}</a>
    <a href="/blog" data-nav="/blog">${esc(t("nav.blog"))}</a>
    <a href="/iletisim" data-nav="/iletisim">${esc(t("nav.contact"))}</a>`;
}

const langButtons = () =>
  `<div class="langs" role="group" aria-label="Dil / Language">${LANGS.map((l) => `<button type="button" data-lang="${l}" class="${l === getLang() ? "on" : ""}" aria-pressed="${l === getLang()}">${l.toUpperCase()}</button>`).join("")}</div>`;

export function renderHeader() {
  const n = quote.items.length;
  $("#top").innerHTML = `
  <a class="skip" href="#view">${esc(t("nav.skip"))}</a>
  <div class="wrap hd">
    ${logo()}
    <nav class="nav" aria-label="${esc(t("nav.main"))}">${navLinks()}</nav>
    <div class="tools">
      ${langButtons()}
      <a class="qbtn" href="/teklif" aria-label="${esc(t("nav.quote"))}">${icon("list")}<span class="ql">${esc(t("nav.quote"))}</span><b id="count" ${n ? "" : "hidden"}>${n}</b></a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="${esc(t("nav.menu"))}">${icon("menu")}</button>
    </div>
  </div>
  <div class="mnav" id="mnav" hidden>
    <nav aria-label="${esc(t("nav.main"))}">
      <a href="/" data-nav="/">${esc(t("nav.home"))}</a>
      <a href="/mobilya" data-nav="/mobilya">${esc(t("nav.furniture"))}</a>
      <div class="msub">${CATS.map((c) => `<a href="${catUrl(c.id)}">${esc(pick(c.name))}</a>`).join("")}</div>
      <a href="/oda" data-nav="/oda">${esc(t("nav.room"))}</a>
      <a href="/blog" data-nav="/blog">${esc(t("nav.blog"))}</a>
      <a href="/hakkimizda" data-nav="/hakkimizda">${esc(t("nav.about"))}</a>
      <a href="/iletisim" data-nav="/iletisim">${esc(t("nav.contact"))}</a>
    </nav>
    <div class="mfoot">${langButtons()}<a class="btn accent" href="/teklif">${icon("list")}${esc(t("nav.quote"))}</a></div>
  </div>`;
  const burger = $(".burger"), menu = $("#mnav");
  const setOpen = (open) => {
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", t(open ? "nav.closeMenu" : "nav.menu"));
    burger.innerHTML = icon(open ? "close" : "menu");
    menu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setOpen(menu.hidden));
  menu.addEventListener("click", (e) => e.target.closest("a") && setOpen(false));
  closeMenu = () => !menu.hidden && (setOpen(false), burger.focus());
}
export let closeMenu = () => {};
addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

/** Mark the current section in both menus. */
export function markNav(path) {
  $$("[data-nav]").forEach((a) => {
    const p = a.dataset.nav;
    const on = p === "/" ? path === "/" : path === p || path.startsWith(p + "/") || (p === "/mobilya" && path.startsWith("/urun/"));
    a.classList.toggle("on", on);
    on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
}

export function updateCount() {
  const c = $("#count");
  if (!c) return;
  c.textContent = quote.items.length;
  c.hidden = !quote.items.length;
  c.classList.remove("bump");
  void c.offsetWidth;
  c.classList.add("bump");
}

export function renderFooter() {
  const soc = Object.entries(BRAND.social).filter(([, u]) => u);
  const tel = BRAND.phone.replace(/[^\d+]/g, "");
  $("#foot").innerHTML = `
  <div class="wrap fg">
    <div class="fbrand">${logo(true)}<p>${esc(t("foot.lead"))}</p>
      ${soc.length ? `<div class="soc">${soc.map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${k}">${icon(k === "instagram" ? "ig" : k === "linkedin" ? "in" : "yt")}</a>`).join("")}</div>` : ""}
    </div>
    <div><h3>${esc(t("foot.products"))}</h3><ul>
      ${CATS.map((c) => `<li><a href="${catUrl(c.id)}">${esc(pick(c.name))}</a></li>`).join("")}
      <li><a href="/mobilya">${esc(t("nav.all"))}</a></li>
      <li><a href="/oda">${esc(t("nav.room"))}</a></li>
      <li><a href="/teklif">${esc(t("nav.quote"))}</a></li></ul></div>
    <div><h3>${esc(t("foot.company"))}</h3><ul>
      <li><a href="/hakkimizda">${esc(t("nav.about"))}</a></li>
      <li><a href="/blog">${esc(t("nav.blog"))}</a></li>
      <li><a href="/iletisim">${esc(t("nav.contact"))}</a></li></ul></div>
    <div><h3>${esc(t("foot.legal"))}</h3><ul>${LEGAL.map(([h, k]) => `<li><a href="${h}">${esc(t(k))}</a></li>`).join("")}</ul></div>
    <div class="fcontact"><h3>${esc(t("foot.contact"))}</h3><ul>
      ${isSet(BRAND.phone) ? `<li>${icon("phone")}<a href="tel:${tel}">${esc(BRAND.phone)}</a></li>` : ""}
      <li>${icon("mail")}<a href="mailto:${esc(BRAND.email)}">${esc(BRAND.email)}</a></li>
      ${BRAND.whatsapp ? `<li>${icon("chat")}<a href="https://wa.me/${esc(BRAND.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a></li>` : ""}
      ${isSet(BRAND.address) ? `<li>${icon("pin")}<span>${esc(pick(BRAND.address))}</span></li>` : ""}
      ${isSet(BRAND.hours) ? `<li>${icon("clock")}<span>${esc(pick(BRAND.hours))}</span></li>` : ""}
      <li>${icon("arrow")}<a href="/iletisim">${esc(t("nav.contact"))}</a></li></ul></div>
  </div>
  <div class="wrap fbar">
    <p>© ${new Date().getFullYear()} ${esc(BRAND.name)}. ${esc(t("foot.rights"))} ${esc(t("foot.note"))}</p>
    <p class="credit">${esc(t("foot.credit"))}</p>
    <a href="#top" class="totop" data-native>${esc(t("foot.top"))} ↑</a>
  </div>`;
  $(".totop").addEventListener("click", (e) => (e.preventDefault(), scrollTo({ top: 0, behavior: "smooth" })));
}

export function cookieNotice() {
  if (store.get("neopruva-cookie-ok", false) || $(".cookie")) return;
  const el = document.createElement("div");
  el.className = "cookie";
  el.setAttribute("role", "region");
  el.setAttribute("aria-label", t("cookie.more"));
  el.innerHTML = `<p>${esc(t("cookie.text"))} <a href="/cerez-politikasi">${esc(t("cookie.more"))}</a></p><button class="btn sm" type="button">${esc(t("cookie.ok"))}</button>`;
  el.querySelector("button").addEventListener("click", () => (store.set("neopruva-cookie-ok", true), el.remove()));
  document.body.append(el);
}
