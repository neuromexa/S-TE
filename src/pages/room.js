// /oda: room designer (desktop and tablet). Phones get a gallery of the spaces instead.
import { $, $$, esc, icon, store } from "../core/dom.js";
import { t, pick } from "../core/i18n.js";
import { need3d, engine, modelsFor, warmModels } from "../core/three.js";
import { onWarm, warmProgress } from "../core/glb-cache.js";
import { navigate } from "../core/router.js";
import {
  PRODUCTS, FABRICS, TOPS, productIds, isDining, defaultFabric, defaultOpts, optKey, fabricName, quote, thumb,
} from "../core/catalog.js";
import { swatch } from "../components/ui.js";
import { updateCount } from "../components/layout.js";
import { takeRoomItem } from "./product.js";

export const ROOMS = ["restaurant", "cafe", "lobby", "home"];
// Turkish URL names: /oda?mekan=restoran
export const ROOM_SLUG = { restaurant: "restoran", cafe: "kafe", lobby: "otel-lobisi", home: "ev" };
const fromSlug = (s) => ROOMS.find((r) => ROOM_SLUG[r] === s || r === s);

// A furnished starting point for every space.
const P = (pid, x, z, r = 0, opts) => ({ key: pid, pid, fid: defaultFabric(pid), x, z, r, opts: opts || defaultOpts(pid) });
const PRESETS = {
  restaurant: () => [P("nero", -2.15, -0.5), P("kafes", 2.15, -0.5)],
  cafe: () => [P("lina", -2.2, -0.7, 0, { ...defaultOpts("lina"), seats: 4 }), P("gece", 2.1, 0.2, 0, { ...defaultOpts("gece"), seats: 4 })],
  lobby: () => [P("lune", 0, -1.2), P("orbit", -2.3, 0.4, 0.7), P("saray", 2.3, 0.4, -0.7)],
  home: () => [P("travertino", 0, -0.3)],
};
export const roomPreset = (env) => PRESETS[env]();

const KEY = "neopruva-room4";
const loadState = () => {
  const s = store.get(KEY, null);
  return s && ROOMS.includes(s.env) && Array.isArray(s.items) ? s : null;
};
const isNarrow = () => matchMedia("(max-width: 760px)").matches;
const tray = () => productIds();

export function roomPage({ view, query }) {
  const want = fromSlug(query.get("mekan"));
  if (isNarrow()) return mobileGallery(view, want);

  let state = loadState();
  const fresh = !state || (want && want !== state.env);
  if (fresh) state = { env: want || (state && state.env) || "restaurant", items: roomPreset(want || (state && state.env) || "restaurant"), steps: {} };
  state.steps ||= {};
  const save = () => store.set(KEY, state);
  save();
  // start the model downloads now, alongside engine.js, instead of after the room is built
  const models = [...new Set(state.items.flatMap((it) => (PRODUCTS[it.pid] ? modelsFor(it.pid, it.fid) : [])))];
  warmModels(models);
  need3d();

  view.innerHTML = `<section class="bld">
    <div class="bhead" id="bhead">
      <div class="bht"><h1>${esc(t("b.title"))}</h1><button class="ix" type="button" id="bhide" aria-label="${esc(t("b.hide"))}">${icon("close")}</button></div>
      <p>${esc(t("b.lead"))}</p>
      <ol class="steps"><li>${esc(t("b.s1"))}</li><li>${esc(t("b.s2"))}</li><li>${esc(t("b.s3"))}</li></ol>
      <p class="btip" id="btip" aria-live="polite"></p>
    </div>
    <div class="bst" id="bvw">
      <img class="bph" id="bph" src="/renders/room-${state.env}.webp" alt="" decoding="async" fetchpriority="high">
      <div class="vload" id="pload"><span>${esc(t("v.loading"))}</span></div>
      <div class="envs chips" role="group" aria-label="${esc(t("p.env"))}">${ROOMS.map((r) => `<button type="button" data-env="${r}" class="${r === state.env ? "on" : ""}" aria-pressed="${r === state.env}">${esc(t("env." + r))}</button>`).join("")}</div>
      <aside class="insp" id="insp" aria-live="polite"></aside>
      <p class="bhint">${esc(t("b.orbit"))}</p>
      <div class="bact"><span id="bcount"></span><button class="btn" type="button" id="breset">${esc(t("b.reset"))}</button><button class="btn accent" type="button" id="bquote">${icon("list")}${esc(t("b.quote"))}</button></div>
    </div>
    <div class="trayw"><p class="trl">${esc(t("b.tray"))}</p>
      <div class="tray" id="tray">${tray().map((id) => `<button type="button" class="ti" data-pid="${id}"><span class="ph"><img src="${thumb(id)}" alt="" draggable="false" width="360" height="270"></span><b>${esc(PRODUCTS[id].name)}</b><small>${esc(pick(PRODUCTS[id].type))}</small></button>`).join("")}</div></div>
  </section>`;

  let alive = true;
  const unprog = onWarm(() => {
    const l = $("#pload span");
    l && (l.textContent = `${t("v.loading")} ${Math.round(warmProgress(models) * 100)}%`);
  });

  const tip = () => {
    const s = state.steps, done = [s.room, s.add, s.fab];
    $$(".steps li").forEach((li, i) => li.classList.toggle("ok", !!done[i]));
    const n = s.room ? (s.add ? (s.fab ? 3 : 2) : 1) : 0;
    $("#btip").textContent = t("b.tip" + n);
    $(".bst .envs").classList.toggle("pulse", n === 0);
    $("#tray").classList.toggle("pulse", n === 1);
    const b = engine.builder;
    $("#bcount").textContent = (b ? b.items.length : state.items.length) + " " + t("b.n");
  };
  const step = (k) => {
    if (!state.steps[k]) {
      state.steps[k] = true;
      if (k !== "room") state.steps.room = true;
      save();
    }
    tip();
  };
  tip();

  function inspector(o) {
    const el = $("#insp");
    if (!el) return;
    if (!o) return el.classList.remove("on");
    const u = o.userData, p = PRODUCTS[u.pid];
    const fabs = [...(p.orig ? ["orig"] : []), ...p.own, ...Object.keys(FABRICS).filter((f) => !p.own.includes(f))];
    el.innerHTML = `<div class="ih"><div><b>${esc(p.name)}</b><span>${esc(pick(p.type))}</span></div><button class="ix" type="button" data-a="close" aria-label="${esc(t("b.close"))}">${icon("close")}</button></div>
      <p class="isub">${esc(t("p.fabric"))}: <em id="ifn">${esc(fabricName(u.fid))}</em></p>
      <div class="sws">${fabs.map((f) => swatch(f, f === u.fid)).join("")}</div>
      ${isDining(u.pid) && u.opts ? `<p class="isub">${esc(t("p.top"))}: <em id="itn">${esc(pick(TOPS[u.opts.top].n))}</em></p>
      <div class="sws">${Object.keys(TOPS).map((k) => `<button type="button" class="swb${k === u.opts.top ? " on" : ""}" data-top="${k}" style="background:${TOPS[k].css}" aria-label="${esc(pick(TOPS[k].n))}" title="${esc(pick(TOPS[k].n))}"></button>`).join("")}</div>
      <div class="seg s3 iseats">${[4, 6, 8].map((n) => `<button type="button" data-seats="${n}" class="${n === u.opts.seats ? "on" : ""}">${n}</button>`).join("")}</div>` : ""}
      <div class="ia"><button type="button" data-a="l" aria-label="${esc(t("b.rotl"))}">⟲</button><button type="button" data-a="r" aria-label="${esc(t("b.rotr"))}">⟳</button><button type="button" data-a="del">${esc(t("b.del"))}</button><a href="/urun/${u.pid}">${esc(t("b.page"))}</a></div>
      <p class="imv">${esc(t("b.move"))}</p>`;
    el.classList.add("on");
  }

  async function add(item, x, z) {
    const b = engine.builder;
    if (b.items.length >= 10) return ($("#btip").textContent = t("b.max"));
    if (x === undefined) [x, z] = b.freeSpot();
    const o = await b.add({ ...item, r: item.r || 0 }, x, z, true);
    b.select(o);
    state.items = b.state();
    save();
    step("add");
  }

  need3d().then(async () => {
    // building the room blocks the page for a moment: let the photo of the room paint first
    const ph0 = $("#bph");
    await Promise.race([ph0 ? ph0.decode().catch(() => {}) : null, new Promise((r) => setTimeout(r, 400))]);
    await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
    if (!alive || !$("#bvw")) return;
    const b = engine.builder;
    b.onSelect = (o) => inspector(o);
    b.onChange = () => {
      state.items = b.state();
      save();
      tip();
    };
    b.mount($("#bvw"));
    b.clear();
    b.setEnv(state.env, true);
    // compile the room's shaders without freezing the page (parallel compile where the GPU
    // driver offers it); the photo of the room stays on screen until the live room is drawn
    try {
      await b.R.compileAsync(b.S, b.cam);
    } catch {}
    if (!alive) return;
    b.invalidate(6);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    if (!alive) return;
    unprog();
    $("#pload")?.remove();
    const ph = $("#bph");
    if (ph) (ph.classList.add("out"), setTimeout(() => ph.remove(), 600));
    state.items.forEach((it, i) => {
      if (PRODUCTS[it.pid]) setTimeout(() => alive && b.add(it, it.x, it.z, true).then(tip), 120 + i * 140);
    });
    const queued = takeRoomItem();
    if (queued) setTimeout(() => alive && add({ key: queued.pid, pid: queued.pid, fid: queued.fid, opts: queued.opts }), 260 + state.items.length * 140);
  });

  $(".bst .envs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-env]");
    if (!btn) return;
    state.env = btn.dataset.env;
    const ph = $("#bph");
    if (ph) ph.src = `/renders/room-${state.env}.webp`;
    $$(".bst .envs button").forEach((x) => (x.classList.toggle("on", x === btn), x.setAttribute("aria-pressed", x === btn)));
    engine.builder && engine.builder.setEnv(state.env);
    history.replaceState(history.state, "", "/oda?mekan=" + ROOM_SLUG[state.env]);
    save();
    step("room");
  });
  $("#insp").addEventListener("click", async (e) => {
    const b = engine.builder;
    const f = e.target.closest("[data-f]"), tp = e.target.closest("[data-top]"), se = e.target.closest("[data-seats]");
    const a = e.target.closest("[data-a]")?.dataset.a;
    if (f) {
      $$("#insp [data-f]").forEach((x) => x.classList.toggle("on", x === f));
      $("#ifn").textContent = fabricName(f.dataset.f);
      await b.fabricSel(f.dataset.f);
      step("fab");
    }
    if ((tp || se) && b.sel) {
      const o = { ...b.sel.userData.opts };
      if (tp) (o.top = tp.dataset.top), $$("#insp [data-top]").forEach((x) => x.classList.toggle("on", x === tp)), ($("#itn").textContent = pick(TOPS[o.top].n));
      if (se) (o.seats = +se.dataset.seats), $$("#insp [data-seats]").forEach((x) => x.classList.toggle("on", x === se));
      b.optsSel(o);
    }
    if (a === "l") b.rotateSel(1);
    if (a === "r") b.rotateSel(-1);
    if (a === "del") b.remove(b.sel);
    if (a === "close") b.select(null);
  });
  $("#bhide").addEventListener("click", () => $("#bhead").classList.add("min"));
  $("#bhead").addEventListener("click", (e) => {
    if ($("#bhead").classList.contains("min") && !e.target.closest("#bhide")) $("#bhead").classList.remove("min");
  });
  $("#breset").addEventListener("click", () => {
    engine.builder && engine.builder.clear();
    state.items = [];
    save();
    tip();
  });
  $("#bquote").addEventListener("click", () => {
    const b = engine.builder;
    if (!b) return;
    b.select(null);
    store.set("neopruva-roomimg", b.items.length ? b.shot() : "");
    for (const o of b.items) {
      const u = o.userData;
      quote.add({ id: u.pid, fid: u.fid, ok: optKey(u.opts && isDining(u.pid) ? u.opts : null), img: thumb(u.pid, u.fid) });
    }
    updateCount();
    navigate("/teklif");
  });
  // tray: click to add, or drag into the room with a mouse
  $$("#tray .ti").forEach((el) =>
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || !engine.builder) return;
      const pid = el.dataset.pid, item = { key: pid, pid, fid: defaultFabric(pid), opts: defaultOpts(pid) };
      const x0 = e.clientX, y0 = e.clientY;
      let ghost = null, cancelled = false;
      const move = (ev) => {
        if (!ghost && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 8 && ev.pointerType === "mouse") {
          ghost = el.querySelector("img").cloneNode();
          ghost.className = "dragghost";
          document.body.append(ghost);
        }
        if (ghost) (ghost.style.left = ev.clientX + "px"), (ghost.style.top = ev.clientY + "px");
      };
      const off = () => (removeEventListener("pointermove", move), removeEventListener("pointerup", up), removeEventListener("pointercancel", cancel));
      const up = (ev) => {
        off();
        if (cancelled) return;
        if (ghost) {
          ghost.remove();
          const b = engine.builder;
          if (b.inside(ev.clientX, ev.clientY)) {
            const pt = b.floorAt(ev.clientX, ev.clientY);
            pt && add(item, pt.x, pt.z);
          }
          return;
        }
        if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) add(item);
      };
      const cancel = () => ((cancelled = true), ghost && ghost.remove(), off());
      addEventListener("pointermove", move);
      addEventListener("pointerup", up);
      addEventListener("pointercancel", cancel);
    }),
  );

  return {
    title: t("nav.room"),
    desc: t("b.lead"),
    cleanup: () => {
      alive = false;
      unprog();
      if (engine.builder) (engine.builder.onSelect = () => {}), (engine.builder.onChange = () => {});
    },
  };
}

function mobileGallery(view, want) {
  view.innerHTML = `<section class="phead"><div class="wrap">
    <nav class="crumbs" aria-label="breadcrumb"><a href="/">${esc(t("nav.home"))}</a><span>/</span><span>${esc(t("nav.room"))}</span></nav>
    <h1>${esc(t("nav.room"))}</h1><p class="lead">${esc(t("b.mobLead"))}</p></div></section>
    <section class="band tight"><div class="wrap rooms mob">
    ${ROOMS.map((r) => `<article class="roomc${r === want ? " on" : ""}" id="${ROOM_SLUG[r]}"><img src="/renders/room-${r}.webp" alt="${esc(t("env." + r))}" loading="lazy" decoding="async" width="1200" height="800"><div class="rtx"><h2>${esc(t("env." + r))}</h2><p>${esc(t("envd." + r))}</p></div></article>`).join("")}
    </div><p class="wrap mcta"><a class="btn accent lg" href="/mobilya">${esc(t("home.cta1"))} ${icon("arrow")}</a></p></section>`;
  if (want) requestAnimationFrame(() => document.getElementById(ROOM_SLUG[want])?.scrollIntoView());
  return { title: t("nav.room"), desc: t("b.mobLead") };
}
