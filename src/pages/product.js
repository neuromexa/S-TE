// /urun/<id>: 3D viewer with spaces, fabric and dining options, add to quote list or room.
import { $, $$, esc, icon } from "../core/dom.js";
import { t, pick } from "../core/i18n.js";
import { need3d, engine, object3d, onProgress, snapshot } from "../core/three.js";
import { navigate } from "../core/router.js";
import {
  PRODUCTS, FABRICS, TOPS, METALS, catOf, catUrl, productIds, isDining, defaultFabric,
  defaultOpts, optKey, seatText, dimsText, fabricName, quote, thumb, img,
} from "../core/catalog.js";
import { productCard, swatch } from "../components/ui.js";
import { updateCount } from "../components/layout.js";

export const SPACES = ["studio", "restaurant", "cafe", "lobby", "home"];
const memory = {}; // last chosen options per product, kept while browsing
// "Add to my room": the product page queues an item, the room page takes it on arrival.
let pending = null;
export const queueRoomItem = (item) => (pending = item);
export const takeRoomItem = () => {
  const r = pending;
  pending = null;
  return r;
};

export function productPage({ view, params }) {
  const id = params.id;
  const p = PRODUCTS[id];
  if (!p || p.kind !== "f") return null;
  const st = (memory[id] ||= { fid: defaultFabric(id), env: "studio", opt: defaultOpts(id) });
  const cat = catOf(id);
  const dining = isDining(id);
  const others = Object.keys(FABRICS).filter((f) => !p.own.includes(f));
  const inList = () => quote.has(id, st.fid, optKey(st.opt));

  const optHtml = dining
    ? `<div class="grp"><h2>${esc(t("p.top"))}<em id="topName">${esc(pick(TOPS[st.opt.top].n))}</em></h2>
        <div class="sws">${Object.keys(TOPS).map((k) => `<button type="button" class="swb${k === st.opt.top ? " on" : ""}" data-top="${k}" style="background:${TOPS[k].css}" title="${esc(pick(TOPS[k].n))}" aria-label="${esc(pick(TOPS[k].n))}" aria-pressed="${k === st.opt.top}"></button>`).join("")}</div></div>
      ${p.set === "lina" ? "" : `<div class="grp"><h2>${esc(t("p.metal"))}<em id="metName">${esc(pick(METALS[st.opt.met].n))}</em></h2>
        <div class="sws">${Object.keys(METALS).map((k) => `<button type="button" class="swb${k === st.opt.met ? " on" : ""}" data-met="${k}" style="background:${METALS[k].css}" title="${esc(pick(METALS[k].n))}" aria-label="${esc(pick(METALS[k].n))}" aria-pressed="${k === st.opt.met}"></button>`).join("")}</div></div>`}
      <div class="grp"><h2>${esc(t("p.seats"))}</h2><div class="seg s3">${[4, 6, 8].map((k) => `<button type="button" data-seats="${k}" class="${k === st.opt.seats ? "on" : ""}" aria-pressed="${k === st.opt.seats}">${esc(seatText(k))}</button>`).join("")}</div></div>`
    : "";

  const more = [...productIds(p.cat), ...productIds()].filter((x, i, a) => x !== id && a.indexOf(x) === i).slice(0, 4);

  view.innerHTML = `<section class="band pp"><div class="wrap">
    <nav class="crumbs" aria-label="breadcrumb"><a href="/">${esc(t("nav.home"))}</a><span>/</span><a href="/mobilya">${esc(t("cat.title"))}</a>${cat ? `<span>/</span><a href="${catUrl(cat.id)}">${esc(pick(cat.name))}</a>` : ""}<span>/</span><span>${esc(p.name)}</span></nav>
    <div class="pg">
      <div class="vbox pvb">
        <div class="vw" id="pvw"><img class="vposter" src="${img(id, st.fid && p.own.slice(0, 7).includes(st.fid) ? st.fid : defaultFabric(id))}" alt="" decoding="async"><div class="vload" id="pload"><span>${esc(t("v.loading"))}</span></div></div>
        <div class="vt"><div class="chips" role="group" aria-label="${esc(t("p.env"))}">${SPACES.map((e) => `<button type="button" data-env="${e}" class="${e === st.env ? "on" : ""}" aria-pressed="${e === st.env}">${esc(t("env." + e))}</button>`).join("")}</div></div>
        <div class="zoom"><button type="button" data-z="in" aria-label="${esc(t("v.zin"))}">+</button><button type="button" data-z="out" aria-label="${esc(t("v.zout"))}">−</button><button type="button" data-z="reset" aria-label="${esc(t("v.reset"))}">⟲</button></div>
        <p class="hint">${esc(t("v.drag"))}</p>
      </div>
      <aside class="panel">
        <p class="kicker">${esc(cat ? pick(cat.name) : pick(p.type))}</p>
        <h1>${esc(p.name)}</h1>
        <p class="desc">${esc(pick(p.desc))}</p>
        <div class="grp"><h2>${esc(t("p.fabric"))}<em id="fabName">${esc(fabricName(st.fid))}</em></h2>
          ${p.own.length ? `<p class="sub">${esc(t("p.own"))}</p>` : ""}
          <div class="sws">${p.orig ? swatch("orig", st.fid === "orig") : ""}${p.own.map((f) => swatch(f, f === st.fid)).join("")}</div>
          <p class="sub">${esc(t("p.other"))}</p><div class="sws">${others.map((f) => swatch(f, f === st.fid)).join("")}</div>
        </div>
        ${optHtml}
        <dl class="spec"><div><dt>${esc(t("p.code"))}</dt><dd>${esc(p.code)}</dd></div><div><dt>${esc(t("p.mat"))}</dt><dd>${esc(pick(p.mat))}</dd></div><div><dt>${esc(t("p.dims"))}</dt><dd id="dims">${esc(dimsText(id, st.opt ? st.opt.seats : 6))}</dd></div></dl>
        <div class="pact">
          <button class="btn accent wide" type="button" id="add">${icon("list")}<span>${esc(t(inList() ? "p.added" : "p.add"))}</span></button>
          <button class="btn wide desk" type="button" id="toRoom">${icon("room")}${esc(t("p.room"))}</button>
        </div>
        <p class="note">${esc(t("p.note"))} <a class="lnk" href="/teklif">${esc(t("p.golist"))}</a></p>
      </aside>
    </div>
    <div class="shead" style="margin-top:clamp(56px,7vw,96px)"><h2>${esc(t("p.more"))}</h2></div>
    <div class="grid g4">${more.map((x) => productCard(x)).join("")}</div>
  </div></section>`;

  let alive = true;
  const setAdd = () => {
    const b = $("#add");
    if (!b) return;
    const on = inList();
    b.querySelector("span").textContent = t(on ? "p.added" : "p.add");
    b.classList.toggle("ok", on);
  };
  setAdd();
  const unprog = onProgress((pc) => {
    const l = $("#pload span");
    l && (l.textContent = `${t("v.loading")} ${pc}%`);
  });

  const obj = () => object3d("p", id);
  async function show(first) {
    const o = await obj();
    if (!alive) return;
    if (o.userData.setOpts && st.opt) o.userData.setOpts({ ...st.opt });
    await o.userData.setFabric(st.fid);
    if (!alive || !$("#pvw")) return;
    $("#pload")?.remove();
    $(".vposter")?.classList.add("gone");
    if (engine.viewer.obj !== o || first) engine.viewer.show(o, false, false);
    engine.viewer.invalidate();
  }
  need3d().then(() => {
    if (!alive || !$("#pvw")) return;
    engine.viewer.mount($("#pvw"));
    engine.viewer.setEnv(st.env);
    show(true);
  });

  const panel = $(".panel");
  panel.addEventListener("click", async (e) => {
    const sw = e.target.closest("[data-f]");
    const top = e.target.closest("[data-top]"), met = e.target.closest("[data-met]"), seats = e.target.closest("[data-seats]");
    const press = (el, sel) => $$(sel, panel).forEach((b) => (b.classList.toggle("on", b === el), b.setAttribute("aria-pressed", b === el)));
    if (sw) {
      st.fid = sw.dataset.f;
      press(sw, "[data-f]");
      $("#fabName").textContent = fabricName(st.fid);
      setAdd();
      const o = await obj();
      await o.userData.setFabric(st.fid);
      engine.viewer.pulse();
    } else if (top || met || seats) {
      if (top) (st.opt.top = top.dataset.top), press(top, "[data-top]"), ($("#topName").textContent = pick(TOPS[st.opt.top].n));
      if (met) (st.opt.met = met.dataset.met), press(met, "[data-met]"), ($("#metName").textContent = pick(METALS[st.opt.met].n));
      if (seats) (st.opt.seats = +seats.dataset.seats), press(seats, "[data-seats]"), ($("#dims").textContent = dimsText(id, st.opt.seats));
      setAdd();
      const o = await obj();
      o.userData.setOpts({ ...st.opt });
      seats ? engine.viewer.frame() : engine.viewer.pulse();
    }
  });
  $(".pvb .chips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-env]");
    if (!b) return;
    st.env = b.dataset.env;
    $$(".pvb .chips button").forEach((x) => (x.classList.toggle("on", x === b), x.setAttribute("aria-pressed", x === b)));
    engine.viewer && engine.viewer.setEnv(st.env);
  });
  $(".zoom").addEventListener("click", (e) => {
    const z = e.target.closest("[data-z]")?.dataset.z;
    const v = engine.viewer;
    if (!v || !v.obj) return;
    z === "in" ? v.zoom(0.75) : z === "out" ? v.zoom(1.3) : v.reset();
  });
  $("#add").addEventListener("click", async () => {
    if (inList()) return navigate("/teklif");
    let pic = "";
    try {
      pic = await snapshot(id, { fid: st.fid, opts: st.opt });
    } catch {
      pic = thumb(id, st.fid);
    }
    quote.add({ id, fid: st.fid, ok: optKey(st.opt), img: pic });
    setAdd();
    updateCount();
  });
  $("#toRoom").addEventListener("click", () => {
    queueRoomItem({ pid: id, fid: st.fid, opts: st.opt ? { ...st.opt } : null });
    navigate("/oda");
  });

  return {
    title: p.name + " — " + pick(p.type),
    desc: pick(p.desc),
    image: img(id),
    cleanup: () => {
      alive = false;
      unprog();
    },
  };
}
