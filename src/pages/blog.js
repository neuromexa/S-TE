// /blog and /blog/<slug>
import { $, esc, icon } from "../core/dom.js";
import { t, getLang } from "../core/i18n.js";
import { POSTS, L, md, readMinutes, fmtDate } from "../content/blog.js";
import { PRODUCTS } from "../core/catalog.js";
import { productCard } from "../components/ui.js";

const card = (p, big = false) => {
  const x = L(p);
  return `<a class="post${big ? " big" : ""}" href="/blog/${p.slug}">
    <div class="pimg"><img src="${p.image}" alt="" loading="${big ? "eager" : "lazy"}" decoding="async" width="1100" height="825"></div>
    <div class="ptxt"><p class="meta"><span class="tag">${esc(x.tag)}</span><span>${esc(fmtDate(p.date))}</span><span>${esc(t("blog.min", { n: readMinutes(p) }))}</span></p>
      <h${big ? 2 : 3}>${esc(x.title)}</h${big ? 2 : 3}><p>${esc(x.excerpt)}</p><span class="lnk">${esc(t("blog.read"))} ${icon("arrow")}</span></div></a>`;
};
export const postCard = card;

export function blogPage({ view }) {
  const [first, ...rest] = POSTS;
  view.innerHTML = `<section class="phead"><div class="wrap">
    <nav class="crumbs" aria-label="breadcrumb"><a href="/">${esc(t("nav.home"))}</a><span>/</span><span>${esc(t("blog.title"))}</span></nav>
    <h1>${esc(t("blog.title"))}</h1><p class="lead">${esc(t("blog.lead"))}</p></div></section>
  <section class="band tight"><div class="wrap">
    ${first ? card(first, true) : ""}
    <div class="posts">${rest.map((p) => card(p)).join("")}</div>
  </div></section>`;
  return { title: t("blog.title"), desc: t("blog.lead") };
}

export function postPage({ view, params }) {
  const p = POSTS.find((x) => x.slug === params.slug);
  if (!p) return null;
  const x = L(p);
  const related = POSTS.filter((o) => o !== p).slice(0, 3);
  const prods = p.products.filter((id) => PRODUCTS[id]);
  view.innerHTML = `<article class="article">
    <header class="ahead"><div class="wrap narrow">
      <nav class="crumbs" aria-label="breadcrumb"><a href="/">${esc(t("nav.home"))}</a><span>/</span><a href="/blog">${esc(t("blog.title"))}</a></nav>
      <p class="meta"><span class="tag">${esc(x.tag)}</span><time datetime="${p.date}">${esc(fmtDate(p.date))}</time><span>${esc(t("blog.min", { n: readMinutes(p) }))}</span></p>
      <h1>${esc(x.title)}</h1><p class="lead">${esc(x.excerpt)}</p>
      ${getLang() === "en" && !p.en ? `<p class="notice">${esc(t("blog.trOnly"))}</p>` : ""}
    </div></header>
    <figure class="ahero"><img src="${p.image}" alt="" decoding="async" width="1100" height="825"></figure>
    <div class="wrap narrow prose">${md(x.body)}
      <div class="ashare"><a class="lnk" href="/blog">← ${esc(t("blog.back"))}</a><button class="btn sm" type="button" id="copy">${esc(t("blog.share"))}</button></div>
    </div>
  </article>
  ${prods.length ? `<section class="band soft"><div class="wrap"><div class="shead"><h2>${esc(t("blog.cta"))}</h2></div><div class="grid g4">${prods.map((id) => productCard(id)).join("")}</div></div></section>` : ""}
  <section class="band"><div class="wrap"><div class="shead"><h2>${esc(t("blog.related"))}</h2><a class="lnk" href="/blog">${esc(t("blog.back"))} ${icon("arrow")}</a></div><div class="posts">${related.map((r) => card(r)).join("")}</div></div></section>`;
  $("#copy").addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(location.href);
      e.target.textContent = t("blog.copied");
    } catch {}
  });
  return { title: x.title, desc: x.excerpt, image: p.image, type: "article" };
}
