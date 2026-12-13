// Legal pages (/kvkk, /gizlilik, …), /hakkimizda and the 404 page.
import { esc, icon } from "../core/dom.js";
import { t, getLang } from "../core/i18n.js";
import { md } from "../content/blog.js";
import { legalDoc, LEGAL_UPDATED } from "../content/legal.js";
import { LEGAL } from "../components/layout.js";
import { productIds } from "../core/catalog.js";
import { productCard } from "../components/ui.js";

const crumbs = (label) =>
  `<nav class="crumbs" aria-label="breadcrumb"><a href="/">${esc(t("nav.home"))}</a><span>/</span><span>${esc(label)}</span></nav>`;

const fmt = (d) => new Date(d + "T12:00:00").toLocaleDateString(getLang() === "en" ? "en-GB" : "tr-TR", { day: "numeric", month: "long", year: "numeric" });

export function legalPage({ view, path }) {
  const doc = legalDoc(path);
  if (!doc) return null;
  const title = t(doc.key);
  const body = doc.body(getLang());
  if (doc.about) return aboutPage(view, title, body);
  view.innerHTML = `<section class="phead slim"><div class="wrap">${crumbs(title)}<h1>${esc(title)}</h1>
      <p class="muted">${esc(t("legal.updated", { d: fmt(LEGAL_UPDATED) }))}</p></div></section>
    <section class="band tight"><div class="wrap legal">
      <aside class="lnav" aria-label="${esc(t("foot.legal"))}"><h2>${esc(t("foot.legal"))}</h2><ul>${LEGAL.map(([h, k]) => `<li><a href="${h}" class="${h === path ? "on" : ""}" ${h === path ? 'aria-current="page"' : ""}>${esc(t(k))}</a></li>`).join("")}</ul></aside>
      <article class="prose ldoc"><p class="notice">${icon("clock")}<span>${esc(t("legal.draft"))}</span></p>${md(body, { br: true })}</article>
    </div></section>`;
  return { title, desc: body.split("\n")[0].slice(0, 160) };
}

function aboutPage(view, title, body) {
  const [intro, ...rest] = body.split(/\n(?=## )/);
  view.innerHTML = `<section class="phead about"><div class="wrap ahg">
      <div>${crumbs(title)}<h1>${esc(title)}</h1><p class="lead">${esc(t("foot.lead"))}</p><p class="placeholder">${esc(intro.trim())}</p></div>
      <figure><img src="/renders/room-home.webp" alt="" width="1200" height="800" decoding="async"></figure>
    </div></section>
    <section class="band tight"><div class="wrap narrow prose"><p class="notice">${icon("clock")}<span>${esc(t("legal.draft"))}</span></p>${md(rest.join("\n"), { br: true })}</div></section>
    <section class="band soft"><div class="wrap"><div class="shead"><h2>${esc(t("home.featured"))}</h2><a class="lnk" href="/mobilya">${esc(t("home.featuredAll"))} ${icon("arrow")}</a></div>
      <div class="grid g4">${productIds().slice(0, 4).map((id) => productCard(id)).join("")}</div></div></section>`;
  return { title, desc: t("foot.lead") };
}

export function notFoundPage({ view }) {
  view.innerHTML = `<section class="nf"><div class="wrap narrow">
    <p class="big">404</p><h1>${esc(t("nf.title"))}</h1><p class="lead">${esc(t("nf.lead"))}</p>
    <div class="row"><a class="btn accent" href="/">${esc(t("nf.home"))}</a><a class="btn" href="/mobilya">${esc(t("nav.furniture"))}</a></div>
  </div></section>`;
  return { title: t("nf.title"), noindex: true };
}
