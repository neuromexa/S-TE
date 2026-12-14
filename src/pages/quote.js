// /teklif: the quote list and the request form, prefilled with the list.
import { $, $$, esc, icon, store } from "../core/dom.js";
import { t, pick } from "../core/i18n.js";
import { PRODUCTS, quote, fabricName, optText, thumb, productUrl } from "../core/catalog.js";
import { contactForm, bindForm } from "../components/ui.js";
import { updateCount } from "../components/layout.js";

export function quotePage({ view }) {
  const draw = () => {
    const items = quote.items;
    const roomImg = store.get("neopruva-roomimg", "");
    const prefill = items.length ? t("q.prefill") + "\n" + quote.lines().join("\n") : "";
    view.innerHTML = `<section class="phead"><div class="wrap">
      <nav class="crumbs" aria-label="breadcrumb"><a href="/">${esc(t("nav.home"))}</a><span>/</span><span>${esc(t("q.title"))}</span></nav>
      <h1>${esc(t("q.title"))}</h1><p class="lead">${esc(t("q.lead"))}</p></div></section>
    <section class="band tight"><div class="wrap qgrid">
      <div class="qcol">
        ${roomImg && roomImg.startsWith("data:image/") && items.length ? `<figure class="rimg"><img src="${roomImg}" alt=""><figcaption>${esc(t("q.room"))}</figcaption></figure>` : ""}
        <div class="qlist">${
          items.length
            ? `<p class="qn">${esc(t("q.pieces", { n: items.length }))}</p>` +
              items
                .map((it, i) => {
                  const p = PRODUCTS[it.id];
                  const pic = it.img && (it.img.startsWith("data:image/") || it.img.startsWith("/renders/")) ? it.img : thumb(it.id, it.fid);
                  const opt = optText(it.ok);
                  return `<div class="qi"><a href="${productUrl(it.id)}"><img src="${pic}" alt=""></a><div><b><a href="${productUrl(it.id)}">${esc(p.name)}</a></b><small>${esc(p.code)} · ${esc(pick(p.type))}</small><small>${esc(fabricName(it.fid))}${opt ? ", " + esc(opt) : ""}</small></div><button type="button" data-rm="${i}">${esc(t("q.remove"))}</button></div>`;
                })
                .join("")
            : `<div class="empty"><p>${esc(t("q.empty"))}</p><a class="btn accent" href="/mobilya">${icon("arrow")}${esc(t("q.browse"))}</a></div>`
        }</div>
      </div>
      <div class="qform card-s">${contactForm({ variant: "quote", prefill })}</div>
    </div></section>`;
    $$("[data-rm]").forEach((b) =>
      b.addEventListener("click", () => {
        quote.remove(+b.dataset.rm);
        updateCount();
        draw();
      }),
    );
    bindForm(view, () => ({ type: "quote", typeLabel: t("f.t.quote") }));
  };
  draw();
  return { title: t("q.title"), desc: t("q.lead") };
}
