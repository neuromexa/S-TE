// /mobilya and /mobilya/<category>: furniture grid with category chips.
import { esc } from "../core/dom.js";
import { t, pick } from "../core/i18n.js";
import { CATS, productIds, catUrl } from "../core/catalog.js";
import { productCard } from "../components/ui.js";

export function catalogPage({ view, params }) {
  const cat = CATS.find((c) => c.id === params.cat) || null;
  if (params.cat && !cat) return null; // unknown category → 404
  const ids = productIds(cat && cat.id);
  view.innerHTML = `
  <section class="phead"><div class="wrap">
    <nav class="crumbs" aria-label="breadcrumb"><a href="/">${esc(t("nav.home"))}</a><span>/</span>${cat ? `<a href="/mobilya">${esc(t("cat.title"))}</a><span>/</span><span>${esc(pick(cat.name))}</span>` : `<span>${esc(t("cat.title"))}</span>`}</nav>
    <h1>${esc(cat ? pick(cat.name) : t("cat.title"))}</h1>
    <p class="lead">${esc(cat ? pick(cat.lead) : t("cat.lead"))}</p>
    <div class="chips catchips" role="navigation" aria-label="${esc(t("cat.title"))}">
      <a href="/mobilya" class="${cat ? "" : "on"}" ${cat ? "" : 'aria-current="page"'}>${esc(t("cat.all"))} <small>${productIds().length}</small></a>
      ${CATS.map((c) => `<a href="${catUrl(c.id)}" class="${cat && cat.id === c.id ? "on" : ""}" ${cat && cat.id === c.id ? 'aria-current="page"' : ""}>${esc(pick(c.name))} <small>${productIds(c.id).length}</small></a>`).join("")}
    </div>
  </div></section>
  <section class="band tight"><div class="wrap">
    ${ids.length ? `<div class="grid">${ids.map((id, i) => productCard(id, { large: i === 0 && ids.length > 2, lazy: i > 3 })).join("")}</div>` : `<p class="empty">${esc(t("cat.soon"))}</p>`}
  </div></section>`;
  return {
    title: cat ? pick(cat.name) : t("cat.title"),
    desc: cat ? pick(cat.lead) : t("cat.lead"),
  };
}
