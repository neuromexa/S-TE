// Expo site UI. Short identifiers are kept from the recovered production build.
// three.js lives in ./engine.js and is loaded only by the product and room pages.
import { Fr, bo, Be, Yt, tt } from "./data.js";
import { TOPS as DT, METALS as DM, SIZES as DS, SETS as DSET } from "./dining-data.js";

  var je = (i, e = document) => e.querySelector(i),
    Gt = (i, e = document) => [...e.querySelectorAll(i)],
    Z = (i) =>
      String(i).replace(
        /[&<>"']/g,
        (e) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[e],
      ),
    Un = {
      get(i, e) {
        try {
          let t = localStorage.getItem(i);
          return t ? JSON.parse(t) : e;
        } catch {
          return e;
        }
      },
      set(i, e) {
        try {
          localStorage.setItem(i, JSON.stringify(e));
        } catch {}
      },
    },
    ji = Un.get("expo-lang", "");
  if (!Fr.includes(ji)) {
    let i = (navigator.language || "tr").slice(0, 2);
    ji = Fr.includes(i) ? i : "tr";
  }
  var hf = () => Fr.indexOf(ji),
    ne = (i) => (bo[i] ? bo[i][hf()] : i),
    bn = (i) => i[hf()],
    Wx = (i) => (i.dims === "w140" ? ne("w140") : i.dims),
    Ti = (i) => (i === "orig" ? ne("p.orig") : bn(Yt[i].name)),
    Dr = (i) => Object.keys(tt).filter((e) => tt[e].kind === i),
    Dl = (c) =>
      Object.keys(tt).filter((k) =>
        c === "d" ? tt[k].cat === "d" : tt[k].kind === c && !tt[k].cat,
      ),
    // pre-rendered product images (public/renders, made by scripts/render.cjs)
    Rimg = (k, f, sm) => `/renders/${k}-${f}${sm ? "-s" : ""}.webp`,
    th = (i) => (i === "pouf" ? Rimg("pouf", "silk", 1) : Rimg(ff(i), Rh(i), 1)),
    hasR = (i, f) => [...(tt[i].orig ? ["orig"] : []), ...tt[i].own].slice(0, 7).includes(f),
    ef = ["studio", "salon", "lobby", "office"],
    seatTxt = (n) => n + " " + ne("seats"),
    dimTxt = (n) =>
      `${ne("d.table")} ${DS[n][0]} × ${DS[n][1]} × 76 cm · ${n} ${ne("d.chairs")}`,
    okTxt = (k) => {
      if (!k) return "";
      let [a, b, c] = k.split("|");
      return `, ${bn(DT[a].n)}, ${bn(DM[b].n)}, ${seatTxt(+c)}`;
    },
    Ht = Un.get("expo-list3", []),
    fo = { damask: "/renders/sw-damask.webp", paisley: "/renders/sw-paisley.webp", striped: "/renders/sw-striped.webp" },
    ii = null,
    wh = null,
    E = null,
    E3 = null;
  // load three.js and the 3D engine once, on first need
  function need3d() {
    return (E3 ||= import("./engine.js").then((m) => {
      ((E = m),
        (ii = new m.qi({ far: 1.05 })),
        (wh = new m.qi({ offscreen: !0, transparent: !0 })),
        wh.setEnv("studio"),
        (ut = new m.co()),
        (ut.onSelect = (i) => pf(i)),
        (ut.onChange = () => {
          (Nr(), Lr());
        }),
        m.yh.add((i) => {
          let e = je("#pload");
          e && (e.textContent = ne("v.loading") + " " + Math.round((m.vh[i] || 0) * 100) + "%");
        }));
      return m;
    }));
  }
  var rf = {};
  async function Xx(i, e) {
    let t = i + ":" + e;
    return rf[t] || (rf[t] = E.Ei(e));
  }
  var Yx = (i) =>
      `<div class="chips" role="group" aria-label="${Z(ne("p.env"))}">${ef.map((e) => `<button data-env="${e}" class="${e === i ? "on" : ""}">${Z(ne("env." + e))}</button>`).join("")}</div>`,
    Kx = (i) => {
      let e = tt[i],
        t = (e.kind === "f" ? "#urun-" : "#kumas-") + i,
        n = e.own.length;
      return `<a class="card" href="${t}"><div class="ph ok ${e.kind}"><img src="${th(i)}" alt="${Z(e.name)}" loading="lazy" decoding="async"></div>
    <div class="ct"><div><b>${Z(e.name)}</b><span>${Z(bn(e.type))}</span></div>
    <div class="dots">${e.own
      .slice(0, 5)
      .map((s) => `<i style="background:${Yt[s].hex}"></i>`)
      .join(
        "",
      )}${n > 1 ? `<small>${n} ${Z(ne("card.colors"))}</small>` : ""}</div></div></a>`;
    },
    Ir = (i, e) =>
      `<button class="swb${e ? " on" : ""}" data-f="${i}" data-sw="${i}" style="background-color:${i === "orig" ? "#e9e2d6" : Yt[i].hex};${fo[i] ? `background-image:url(${fo[i]})` : ""}" title="${Z(Ti(i))}" aria-label="${Z(Ti(i))}"></button>`,
    uf = (i = "") => `<form id="form" class="form" novalidate>
  <label><span>${Z(ne("q.name"))}</span><input id="fName" autocomplete="name" required></label>
  <label><span>${Z(ne("q.company"))}</span><input id="fCo" autocomplete="organization"></label>
  <label><span>${Z(ne("q.email"))}</span><input id="fMail" type="email" autocomplete="email" required></label>
  <label><span>${Z(ne("q.country"))}</span><input id="fCountry" autocomplete="country-name"></label>
  <label class="full"><span>${Z(ne("q.msg"))}</span><textarea id="fMsg">${Z(i)}</textarea></label>
  <label class="full chk"><input type="checkbox" id="fOk"><span>${Z(ne("q.consent"))}</span></label>
  <input class="hp" id="fHp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="full"><button class="btn dark" type="submit">${Z(ne("q.send"))}</button></div><p class="msg full" id="fOut" role="status"></p></form>`,
    wi = je("#view"),
    df = {
      travertino: "#f4ede4",
      kafes: "#f5efe8",
      nero: "#ece8e3",
      lina: "#efede6",
      gece: "#eceae6",
      lune: "#f2ede6",
      orbit: "#f6ece4",
      saray: "#eeebe6",
      atlas: "#ecefe8",
      velour: "#f4ebe7",
      damask: "#efebe6",
      sanjan: "#f5ece9",
      buta: "#f6efe2",
      cubuklu: "#eff0e8",
    },
    ff = (i) => (tt[i].kind === "f" ? i : "cube"),
    Rh = (i) => (tt[i].orig ? "orig" : tt[i].own[0]),
    po = !1,
    ho = null,
    uo = null,
    ut = null,
    af = [
      { key: "travertino", pid: "travertino", fid: "sand" },
      { key: "kafes", pid: "kafes", fid: "blush" },
      { key: "nero", pid: "nero", fid: "taupe" },
      { key: "lina", pid: "lina", fid: "boucle" },
      { key: "gece", pid: "gece", fid: "noir" },
      { key: "lune", pid: "lune", fid: "champagne" },
      { key: "orbit", pid: "orbit", fid: "mango" },
      { key: "saray", pid: "saray", fid: "damask" },
      { key: "atlas", pid: "atlas", fid: "orig" },
      { key: "pouf", pid: "sanjan", fid: "silk" },
    ],
    $x = ["salon", "lobby", "office", "studio"],
    Vt = Un.get("expo-room", null);
  (!Vt || !Array.isArray(Vt.items)) &&
    (Vt = {
      env: "salon",
      items: [
        { key: "lune", pid: "lune", fid: "champagne", x: 0, z: -1.2, r: 0 },
      ],
      steps: {},
    });
  Vt.steps = Vt.steps || {};
  var of = !1,
    Nr = () => {
      ((Vt.items = ut.state()), Un.set("expo-room", Vt));
    },
    Zx = (i) =>
      i.userData.key === "pouf" ? ne("pouf") : tt[i.userData.pid].name,
    Jx = (i) =>
      i.userData.key === "pouf"
        ? bn(tt.sanjan.type)
        : bn(tt[i.userData.pid].type);
  function Lr() {
    let i = Vt.steps,
      e = [i.room, i.add, i.fab];
    Gt(".steps li").forEach((r, a) => r.classList.toggle("ok", !!e[a]));
    let t = i.room ? (i.add ? (i.fab ? 3 : 2) : 1) : 0,
      n = je("#btip");
    (n && (n.textContent = ne("b.tip" + t)),
      je(".bst .envs")?.classList.toggle("pulse", t === 0),
      je("#tray")?.classList.toggle("pulse", t === 1));
    let s = je("#bcount");
    s && ut && (s.textContent = ut.items.length + " " + ne("b.n"));
  }
  function Sh(i) {
    (Vt.steps[i] ||
      ((Vt.steps[i] = !0),
      (i === "add" || i === "fab") && (Vt.steps.room = !0),
      Nr()),
      Lr());
  }
  function pf(i) {
    let e = je("#insp");
    if (!e) return;
    if (!i) {
      e.classList.remove("on");
      return;
    }
    let t = i.userData,
      n = t.key === "pouf" ? ["silk"] : tt[t.pid].own,
      s = [
        ...(t.pid === "atlas" ? ["orig"] : []),
        ...n,
        ...Object.keys(Yt).filter((a) => !n.includes(a)),
      ],
      r = t.key === "pouf" ? "#kumas-sanjan" : "#urun-" + t.pid;
    ((e.innerHTML = `<div class="ih"><div><b>${Z(Zx(i))}</b><span>${Z(Jx(i))}</span></div><button class="ix" data-a="close" aria-label="${Z(ne("b.close"))}">\xD7</button></div>
    <p class="isub">${Z(ne("p.fabric"))}: <em id="ifn">${Z(Ti(t.fid))}</em></p>
    <div class="sws">${s.map((a) => Ir(a, a === t.fid)).join("")}</div>
    <div class="ia"><button data-a="l" aria-label="${Z(ne("b.rotl"))}">\u27F2</button><button data-a="r" aria-label="${Z(ne("b.rotr"))}">\u27F3</button><button data-a="del">${Z(ne("b.del"))}</button><a href="${r}">${Z(ne("b.page"))}</a></div>
    <p class="imv">${Z(ne("b.move"))}</p>`),
      e.classList.add("on"));
  }
  async function Eh(i, e, t) {
    if (ut.items.length >= 10) {
      let s = je("#btip");
      s && (s.textContent = ne("b.max"));
      return;
    }
    e === void 0 && ([e, t] = ut.freeSpot());
    let n = await ut.add({ ...i, r: 0 }, e, t, !0);
    (ut.select(n), Sh("add"), Nr());
  }
  function Qx() {
    wi.innerHTML = `
  <section class="hero2"><div class="wrap h2g">
    <div class="h2t"><p class="eyebrow">${Z(ne("hero.eye"))}</p><h1>${Z(ne("hero.title"))}</h1><p class="lead">${Z(ne("hero.lead"))}</p>
      <div class="h2a"><a class="btn dark" href="#yemek">${Z(ne("hero.cta1"))}</a><a class="btn" href="#teklif">${Z(ne("hero.cta2"))}</a></div></div>
    <a class="h2i" href="#urun-travertino" data-fly="travertino" aria-label="Travertino"><img src="${Rimg("travertino", "sand")}" alt="" fetchpriority="high" decoding="async"></a>
  </div></section>  <section class="halls">
    <a class="hall wide" href="#yemek" style="--tint:#f4ede4"><span class="hw">${Z(ne("nav.d"))}</span><span class="hs"><img class="slimg" src="${Rimg("gece", "noir")}" alt="" loading="lazy" decoding="async"></span><span class="hd">${Z(ne("col.d"))}</span><span class="lnk">${Z(ne("col.go"))}</span></a>
    <a class="hall" href="#mobilya" style="--tint:#ebe8e2"><span class="hw">${Z(ne("nav.f"))}</span><span class="hs"><img class="slimg" src="${Rimg("lune", "champagne")}" alt="" loading="lazy" decoding="async"></span><span class="hd">${Z(ne("col.f"))}</span><span class="lnk">${Z(ne("col.go"))}</span></a>
    <a class="hall" href="#tekstil" style="--tint:#f3e7df"><span class="hw">${Z(ne("nav.t"))}</span><span class="hs"><img class="slimg" src="${Rimg("cube", "peacock")}" alt="" loading="lazy" decoding="async"></span><span class="hd">${Z(ne("col.t"))}</span><span class="lnk">${Z(ne("col.go"))}</span></a>
  </section>
  <section class="band dk"><div class="wrap rtz"><div><h2>${Z(ne("room.title"))}</h2><p class="lead">${Z(ne("room.lead"))}</p><a class="btn dark" href="#oda">${Z(ne("room.go"))}</a></div>
    <a class="rtzi" href="#oda" aria-label="${Z(ne("room.go"))}"><img src="${Rimg("lune", "champagne")}" alt="" loading="lazy" decoding="async"></a></div></section>
  <section class="band"><div class="wrap"><div class="hrow"><h2>${Z(ne("home.rail"))}</h2><a class="lnk" href="#mobilya">${Z(ne("feat.all"))}</a></div>
    <div class="rail">${[...Dl("d"), ...Dl("f"), "velour", "damask"].map((i) => `<a class="ri" href="${tt[i].kind === "f" ? "#urun-" : "#kumas-"}${i}" data-fly="${i}" style="--tint:${df[i]}"><span class="rs"><img class="slimg" src="${Rimg(ff(i), Rh(i))}" alt="" loading="lazy" decoding="async"></span><b>${Z(tt[i].name)}</b><small>${Z(bn(tt[i].type))}</small></a>`).join("")}</div></div></section>
  <section class="band" id="iletisim"><div class="wrap cgrid"><div><h2>${Z(ne("c.title"))}</h2><p class="lead">${Z(ne("c.lead"))}</p></div>${uf()}</div></section>`;
  }
  var narrow = () => matchMedia("(max-width: 900px)").matches;
  async function Rm() {
    if (narrow()) {
      wi.innerHTML = `<section class="band"><div class="wrap"><h1 style="margin-bottom:12px">${Z(ne("room.title"))}</h1><p class="lead">${Z(ne("room.mob"))}</p><p style="margin-top:24px"><a class="btn dark" href="#yemek">${Z(ne("hero.cta1"))}</a></p></div></section>`;
      return;
    }
    wi.innerHTML = `<section class="bld"><div class="vload" id="pload">${Z(ne("v.loading"))}</div></section>`;
    await need3d();
    if (uo !== "room") return;
    ((wi.innerHTML = `
  <section class="bld">
    <div class="bhead"><h1>${Z(ne("b.title"))}</h1><p>${Z(ne("b.lead"))}</p>
        <ol class="steps"><li>${Z(ne("b.s1"))}</li><li>${Z(ne("b.s2"))}</li><li>${Z(ne("b.s3"))}</li></ol>
        <p class="btip" id="btip" aria-live="polite"></p></div>
    <div class="bst" id="bvw">
      <div class="envs chips" role="group" aria-label="${Z(ne("p.env"))}">${$x.map((i) => `<button data-env="${i}" class="${i === Vt.env ? "on" : ""}">${Z(ne("env." + i))}</button>`).join("")}</div>
      <aside class="insp" id="insp"></aside>
      <p class="bhint">${Z(ne("b.orbit"))}</p>
      <div class="bact"><span id="bcount"></span><button class="btn" id="breset">${Z(ne("b.reset"))}</button><button class="btn dark" id="bquote">${Z(ne("b.quote"))}</button></div>
    </div>
    <div class="trayw"><p class="trl">${Z(ne("b.tray"))}</p>
      <div class="tray" id="tray">${af.map((i, e) => `<button class="ti" data-i="${e}"><span class="ph ${i.key === "pouf" ? "t" : "f"} ok"><img data-thumb="${i.key === "pouf" ? "pouf" : i.pid}" src="${th(i.key === "pouf" ? "pouf" : i.pid)}" alt="" draggable="false"></span><b>${Z(i.key === "pouf" ? ne("pouf") : tt[i.pid].name)}</b><small>${Z(bn(tt[i.pid].type))}</small></button>`).join("")}</div></div>
  </section>
`),
      ut.mount(je("#bvw")),
      of ||
        ((of = !0),
        ut.setEnv(Vt.env, !0),
        Vt.items.forEach((i, e) =>
          setTimeout(
            () => ut.add(i, i.x, i.z, !0).then(() => Lr()),
            350 + e * 180,
          ),
        )),
      pf(ut.sel),
      Lr(),
      je(".bst .envs").addEventListener("click", (i) => {
        let e = i.target.closest("[data-env]");
        e &&
          ((Vt.env = e.dataset.env),
          ut.setEnv(Vt.env),
          Gt(".bst .envs button").forEach((t) =>
            t.classList.toggle("on", t === e),
          ),
          Sh("room"),
          Nr());
      }),
      je("#insp").addEventListener("click", async (i) => {
        let e = i.target.closest("[data-f]"),
          t = i.target.closest("[data-a]")?.dataset.a;
        (e &&
          (Gt("#insp .swb").forEach((n) => n.classList.toggle("on", n === e)),
          (je("#ifn").textContent = Ti(e.dataset.f)),
          await ut.fabricSel(e.dataset.f),
          Sh("fab")),
          t === "l" && ut.rotateSel(1),
          t === "r" && ut.rotateSel(-1),
          t === "del" && ut.remove(ut.sel),
          t === "close" && ut.select(null));
      }),
      je("#breset").addEventListener("click", () => {
        (ut.clear(), Nr(), Lr());
      }),
      je("#bquote").addEventListener("click", () => {
        (ut.select(null),
          Un.set("expo-roomimg", ut.items.length ? ut.shot() : ""));
        for (let i of ut.items) {
          let e = i.userData,
            t =
              e.key === "pouf"
                ? { id: "sanjan", fid: e.fid, on: "pouf" }
                : { id: e.pid, fid: e.fid, on: null, ok: e.opts ? [e.opts.top, e.opts.met, e.opts.seats].join("|") : "" };
          Ht.some((n) => n.id === t.id && n.fid === t.fid && n.on === t.on && (n.ok || "") === t.ok) ||
            Ht.push({ ...t, img: e.key === "pouf" ? th("pouf") : hasR(e.pid, e.fid) ? Rimg(ff(e.pid), e.fid, 1) : th(e.pid) });
        }
        (Un.set("expo-list3", Ht), mo(), (location.hash = "teklif"));
      }),
      Gt("#tray .ti").forEach((i) =>
        i.addEventListener("pointerdown", (e) => {
          if (e.button !== 0) return;
          let t = af[+i.dataset.i],
            n = e.clientX,
            s = e.clientY,
            r = null,
            a = !1,
            o = (h) => {
              (!r &&
                Math.hypot(h.clientX - n, h.clientY - s) > 8 &&
                h.pointerType === "mouse" &&
                ((r = i.querySelector("img").cloneNode()),
                (r.className = "ghost"),
                document.body.appendChild(r)),
                r &&
                  ((r.style.left = h.clientX + "px"),
                  (r.style.top = h.clientY + "px")));
            },
            c = (h) => {
              if (
                (removeEventListener("pointermove", o),
                removeEventListener("pointerup", c),
                removeEventListener("pointercancel", l),
                !a)
              ) {
                if (r) {
                  if ((r.remove(), ut.inside(h.clientX, h.clientY))) {
                    let u = ut.floorAt(h.clientX, h.clientY);
                    u && Eh(t, u.x, u.z);
                  }
                  return;
                }
                Math.hypot(h.clientX - n, h.clientY - s) < 8 && Eh(t);
              }
            },
            l = () => {
              ((a = !0),
                r && r.remove(),
                removeEventListener("pointermove", o),
                removeEventListener("pointerup", c));
            };
          (addEventListener("pointermove", o),
            addEventListener("pointerup", c),
            addEventListener("pointercancel", l));
        }),
      ));
  }
  function ev(i, e) {
    let t = tt[i],
      n = t.kind === "f",
      s = (n ? "#urun-" : "#kumas-") + i,
      r = [...(t.orig ? ["orig"] : []), ...t.own].slice(0, 7);
    return `<article class="row${e % 2 ? " rev" : ""}" style="--tint:${df[i]}"><div class="wrap rg">
    <div class="rtxt"><p class="code">${t.code}</p><h2 class="rname">${Z(t.name)}</h2><p class="rtype">${Z(bn(t.type))}</p><p class="rdesc">${Z(bn(t.desc))}</p>
      ${r.length > 1 ? `<div class="sws rsw" data-row="${i}">${r.map((a, o) => Ir(a, o === 0)).join("")}</div>` : ""}
      <div class="ra"><a class="btn dark" href="${s}" data-fly="${i}">${Z(ne("r.view"))}</a><button class="btn" data-room="${i}">${Z(ne(n ? "r.room" : "r.roomT"))}</button></div></div>
    <a class="rslot" href="${s}" data-fly="${i}" data-fid="${Rh(i)}" aria-label="${Z(t.name)}"><img class="slimg" src="${Rimg(ff(i), Rh(i))}" alt="" loading="${e ? "lazy" : "eager"}" decoding="async"><span class="rhint">${Z(ne("r.hover"))}</span></a>
  </div></article>`;
  }
  function cf(i) {
    let e = i;
    ((wi.innerHTML = `<section class="phero"><div class="wrap"><h1 class="mega">${Z(ne(e + ".title"))}</h1><p class="lead">${Z(ne(e + ".lead"))}</p></div></section>
   ${Dl(e).map(ev).join("")}`),
      Gt(".rsw").forEach((t) =>
        t.addEventListener("click", (n) => {
          let s = n.target.closest("[data-f]");
          if (!s) return;
          Gt(".swb", t).forEach((a) => a.classList.toggle("on", a === s));
          let r = t.closest(".row").querySelector(".rslot");
          ((r.dataset.fid = s.dataset.f), (r.querySelector("img").src = Rimg(ff(r.dataset.fly), s.dataset.f)));
        }),
      ));
  }
  var Ie = { id: null, fid: null, env: "studio", on: "cube" };
  function tv(i) {
    let e = tt[i],
      t = e.kind === "f";
    Ie.id !== i &&
      (Ie = {
        id: i,
        fid: e.orig ? "orig" : e.own[0],
        env: Ie.env || "studio",
        on: Ie.on || "cube",
        opt: e.cat === "d" ? { top: DSET[e.set].top, met: DSET[e.set].met, seats: 6 } : null,
      });
    let n = Object.keys(Yt).filter((r) => !e.own.includes(r)),
      s = Ht.some(
        (r) => r.id === i && r.fid === Ie.fid && (t || r.on === Ie.on) && (r.ok || "") === okey(),
      ),
      dg = e.cat === "d",
      dHtml = dg
        ? `<div class="grp"><h4>${Z(ne("p.top"))}<em id="dtn">${Z(bn(DT[Ie.opt.top].n))}</em></h4><div class="sws">${Object.keys(DT).map((k) => `<button class="swb${k === Ie.opt.top ? " on" : ""}" data-top="${k}" style="background:${DT[k].css}" title="${Z(bn(DT[k].n))}" aria-label="${Z(bn(DT[k].n))}"></button>`).join("")}</div></div>
        ${e.set === "lina" ? "" : `<div class="grp"><h4>${Z(ne("p.metal"))}<em id="dmn">${Z(bn(DM[Ie.opt.met].n))}</em></h4><div class="sws">${Object.keys(DM).map((k) => `<button class="swb${k === Ie.opt.met ? " on" : ""}" data-met="${k}" style="background:${DM[k].css}" title="${Z(bn(DM[k].n))}" aria-label="${Z(bn(DM[k].n))}"></button>`).join("")}</div></div>`}
        <div class="grp"><h4>${Z(ne("p.seats"))}</h4><div class="seg s3">${[4, 6, 8].map((k) => `<button data-seats="${k}" class="${k === Ie.opt.seats ? "on" : ""}">${Z(seatTxt(k))}</button>`).join("")}</div></div>`
        : "";
    ((wi.innerHTML = `<section class="band pp"><div class="wrap">
    <nav class="crumbs"><a href="${e.cat === "d" ? "#yemek" : t ? "#mobilya" : "#tekstil"}">${Z(ne(e.cat === "d" ? "nav.d" : t ? "nav.f" : "nav.t"))}</a><span>/</span><span>${Z(e.name)}</span></nav>
    <div class="pg">
      <div class="vbox pvb${po ? " pending" : ""}"><div class="vw" id="pvw"><div class="vload" id="pload">${Z(ne("v.loading"))}</div></div>
        <div class="vt">${Yx(Ie.env)}</div>
        <div class="zoom"><button data-z="in" aria-label="${Z(ne("v.zin"))}">+</button><button data-z="out" aria-label="${Z(ne("v.zout"))}">\u2212</button><button data-z="reset" aria-label="${Z(ne("v.reset"))}">\u27F2</button></div>
        <p class="hint">${Z(ne("v.drag"))}</p></div>
      <aside class="panel">
        <p class="ty">${Z(bn(e.type))}</p><h1>${Z(e.name)}</h1><p class="desc">${Z(bn(e.desc))}</p>
        ${t ? "" : `<div class="grp"><h4>${Z(ne("p.on"))}</h4><div class="seg">${["cube", "sofa", "chair", "pouf"].map((r) => `<button data-on="${r}" class="${Ie.on === r ? "on" : ""}">${Z(ne("on." + r))}</button>`).join("")}</div></div>`}
        <div class="grp"><h4>${Z(ne(t ? "p.fabric" : "p.colors"))}<em id="fn">${Z(Ti(Ie.fid))}</em></h4>
          ${t && e.own.length ? `<p class="sub">${Z(ne("p.own"))}</p>` : ""}
          <div class="sws">${e.orig ? Ir("orig", Ie.fid === "orig") : ""}${e.own.map((r) => Ir(r, r === Ie.fid)).join("")}</div>
          ${t ? `<p class="sub">${Z(ne("p.other"))}</p><div class="sws">${n.map((r) => Ir(r, r === Ie.fid)).join("")}</div>` : ""}
        </div>
        ${dHtml}
        <dl class="spec"><div><dt>${Z(ne("p.code"))}</dt><dd>${e.code}</dd></div><div><dt>${Z(ne("p.mat"))}</dt><dd>${Z(bn(e.mat))}</dd></div><div><dt>${Z(ne("p.dims"))}</dt><dd id="ddims">${Z(dg ? dimTxt(Ie.opt.seats) : Wx(e))}</dd></div></dl>
        <button class="btn dark wide${s ? " ok" : ""}" id="add">${Z(ne(s ? "p.added" : "p.add"))}</button>
        <button class="btn wide" data-room="${i}">${Z(ne(t ? "r.room" : "r.roomT"))}</button>
        <a class="lnk" href="#teklif">${Z(ne("p.golist"))}</a>
      </aside></div>
    <div class="hrow" style="margin-top:clamp(48px,6vw,80px)"><h2>${Z(ne("p.more"))}</h2></div>
    <div class="grid">${Dl(e.cat || e.kind)
      .filter((r) => r !== i)
      .slice(0, 4)
      .map(Kx)
      .join("")}</div>
  </div></section>`),
      need3d().then(() => {
        je("#pvw") && uo === "p:" + i && (ii.mount(je("#pvw")), ii.setEnv(Ie.env), lf(!0));
      }),
      je(".pvb .chips").addEventListener("click", (r) => {
        let a = r.target.closest("[data-env]");
        a &&
          ((Ie.env = a.dataset.env),
          ii && ii.setEnv(Ie.env),
          Gt(".pvb .chips button").forEach((o) =>
            o.classList.toggle("on", o === a),
          ));
      }),
      je(".zoom").addEventListener("click", (r) => {
        let a = r.target.closest("[data-z]")?.dataset.z;
        ii && (a === "in" && ii.zoom(0.75),
          a === "out" && ii.zoom(1.3),
          a === "reset" && ii.reset());
      }),
      je(".panel").addEventListener("click", async (r) => {
        let dt = r.target.closest("[data-top]"),
          dm = r.target.closest("[data-met]"),
          dn = r.target.closest("[data-seats]");
        if (dt || dm || dn) {
          let q = dt || dm || dn,
            attr = dt ? "data-top" : dm ? "data-met" : "data-seats";
          (dt && (Ie.opt.top = dt.dataset.top),
            dm && (Ie.opt.met = dm.dataset.met),
            dn && (Ie.opt.seats = +dn.dataset.seats),
            Gt(`.panel [${attr}]`).forEach((l) => l.classList.toggle("on", l === q)),
            (je("#dtn").textContent = bn(DT[Ie.opt.top].n)),
            je("#dmn") && (je("#dmn").textContent = bn(DM[Ie.opt.met].n)),
            (je("#ddims").textContent = dimTxt(Ie.opt.seats)));
          let ob = await gf();
          (ob.userData.setOpts({ ...Ie.opt }), dn ? ii.frame() : ii.pulse(), Ah());
          return;
        }
        let a = r.target.closest("[data-f]"),
          o = r.target.closest("[data-on]");
        (a &&
          ((Ie.fid = a.dataset.f),
          Gt(".panel .swb").forEach((l) => l.classList.toggle("on", l === a)),
          (je("#fn").textContent = Ti(Ie.fid)),
          await (await gf()).userData.setFabric(Ie.fid),
          ii.pulse(),
          Ah()),
          o &&
            ((Ie.on = o.dataset.on),
            Gt(".panel [data-on]").forEach((c) =>
              c.classList.toggle("on", c === o),
            ),
            lf(!1),
            Ah()));
      }),
      je("#add").addEventListener("click", nv));
  }
  var mf = { cube: "cube", sofa: "lune", chair: "orbit", pouf: "pouf" },
    gf = async () => {
      await need3d();
      let i = tt[Ie.id];
      return Xx("p", i.kind === "f" ? Ie.id : mf[Ie.on]);
    };
  async function lf(i) {
    let e = Ie.id + Ie.on,
      t = await gf();
    (t.userData.setOpts && Ie.opt && t.userData.setOpts({ ...Ie.opt }),
      await t.userData.setFabric(Ie.fid),
      !(Ie.id + Ie.on !== e || !je("#pvw")) &&
        (je("#pload")?.remove(), (ii.obj !== t || i) && ii.show(t, !1, po)));
  }
  function okey() {
    return Ie.opt ? [Ie.opt.top, Ie.opt.met, Ie.opt.seats].join("|") : "";
  }
  function Ah() {
    let i = je("#add");
    if (!i) return;
    let e = tt[Ie.id].kind === "f",
      t = Ht.some(
        (n) => n.id === Ie.id && n.fid === Ie.fid && (e || n.on === Ie.on) && (n.ok || "") === okey(),
      );
    ((i.textContent = ne(t ? "p.added" : "p.add")),
      i.classList.toggle("ok", t));
  }
  async function nv() {
    let i = tt[Ie.id].kind === "f";
    if (
      Ht.some(
        (n) => n.id === Ie.id && n.fid === Ie.fid && (i || n.on === Ie.on) && (n.ok || "") === okey(),
      )
    ) {
      location.hash = "teklif";
      return;
    }
    let e = "";
    try {
      await need3d();
      let n = await E.Ei(i ? Ie.id : mf[Ie.on]);
      (n.userData.setOpts && Ie.opt && n.userData.setOpts({ ...Ie.opt }),
        await n.userData.setFabric(Ie.fid),
        (e = wh.snap(n, 240, 180)));
    } catch {}
    (Ht.push({ id: Ie.id, fid: Ie.fid, on: i ? null : Ie.on, ok: okey(), img: e }),
      Un.set("expo-list3", Ht),
      mo(),
      Ah());
    let t = je("#count");
    (t.classList.remove("bump"), t.offsetWidth, t.classList.add("bump"));
  }
  function bf() {
    let i = Ht.map((t) => {
        let n = tt[t.id];
        return n
          ? `${n.code} ${n.name} (${Ti(t.fid)}${t.on ? ", " + ne("on." + t.on) : ""}${okTxt(t.ok)}): `
          : "";
      }).filter(Boolean),
      e = Un.get("expo-roomimg", "");
    ((wi.innerHTML = `<section class="band pp"><div class="wrap"><h1 style="margin-bottom:12px">${Z(ne("q.title"))}</h1><p class="lead">${Z(ne("q.lead"))}</p>${e && e.startsWith("data:image/") && Ht.length ? `<figure class="rimg"><img src="${e}" alt=""><figcaption>${Z(ne("q.room"))}</figcaption></figure>` : ""}
    <div class="cgrid" style="margin-top:32px"><div class="qlist">${
      Ht.length
        ? Ht.map((t, n) => {
            let s = tt[t.id];
            return s
              ? `<div class="qi"><img src="${t.img && (t.img.startsWith("data:image/") || t.img.startsWith("/renders/")) ? t.img : th(t.on ? "pouf" : t.id)}" alt=""><div><b>${Z(s.name)}</b><small>${Z(bn(s.type))}, ${Z(Ti(t.fid))}${t.on ? ", " + Z(ne("on." + t.on)) : ""}${Z(okTxt(t.ok))}</small></div><button data-rm="${n}">${Z(ne("q.remove"))}</button></div>`
              : "";
          }).join("")
        : `<p class="empty">${Z(ne("q.empty"))}</p>`
    }</div>
    ${uf(
      i.length
        ? ne("q.prefill") +
            `
` +
            i.join(`
`)
        : "",
    )}</div></div></section>`),
      Gt("[data-rm]").forEach((t) =>
        t.addEventListener("click", () => {
          (Ht.splice(+t.dataset.rm, 1),
            Un.set("expo-list3", Ht),
            mo(),
            bf(),
            _f());
        }),
      ));
  }
  function _f() {
    let i = je("#form");
    i &&
      i.addEventListener("submit", async (e) => {
        e.preventDefault();
        let o = je("#fOut"),
          nm = je("#fName").value.trim(),
          ml = je("#fMail").value.trim();
        if (!nm || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ml)) {
          o.textContent = ne("q.req");
          return;
        }
        if (!je("#fOk").checked) {
          o.textContent = ne("q.consentReq");
          return;
        }
        let b = i.querySelector("button[type=submit]"),
          body = {
            name: nm,
            email: ml,
            company: je("#fCo").value.trim(),
            country: je("#fCountry").value.trim(),
            message: je("#fMsg").value,
            website: je("#fHp").value,
            lang: ji,
          };
        ((b.disabled = !0), (o.textContent = ne("q.sending")));
        try {
          let r = await fetch("/api/contact", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(body),
            }),
            d = await r.json().catch(() => ({}));
          if (r.ok) ((o.textContent = ne("q.sent")), i.reset());
          else if (d.to) {
            let sub = encodeURIComponent("Teklif talebi / Quote request: " + nm),
              txt = encodeURIComponent(
                `${body.message}\n\n${nm}\n${body.company}\n${body.country}\n${ml}`,
              );
            ((location.href = `mailto:${d.to}?subject=${sub}&body=${txt}`),
              (o.textContent = ne("q.mail")));
          } else o.textContent = ne("q.fail");
        } catch {
          o.textContent = ne("q.fail");
        }
        b.disabled = !1;
      });
  }
  function mo() {
    let i = je("#count");
    ((i.textContent = Ht.length), (i.hidden = !Ht.length));
  }
  function Ch(i) {
    let e = (location.hash.slice(1) || "anasayfa").toLowerCase(),
      [t, n] = e.split("-"),
      s = "home";
    t === "mobilya"
      ? (s = "f")
      : t === "yemek"
        ? (s = "d")
      : t === "oda"
        ? (s = "room")
      : t === "tekstil"
        ? (s = "t")
        : t === "teklif"
          ? (s = "quote")
          : (t === "urun" || t === "kumas") && tt[n] && (s = "p:" + n);
    let r = s === uo;
    if (
      ((uo = s),
      s === "home"
        ? Qx()
        : s === "f"
          ? cf("f")
          : s === "d"
            ? cf("d")
          : s === "room"
            ? Rm()
          : s === "t"
            ? cf("t")
            : s === "quote"
              ? bf()
              : tv(n),
      _f(),
      s === "room" && ho)
    ) {
      let a = ho;
      ((ho = null), need3d().then(() => setTimeout(() => Eh(a), 900)));
    }
    (Gt(".nav a").forEach((a) =>
      a.classList.toggle(
        "on",
        a.dataset.r ===
          (s.startsWith("p:") ? tt[n].cat || (tt[n].kind === "f" ? "f" : "t") : s),
      ),
    ),
      t === "iletisim"
        ? ((uo = "home"),
          requestAnimationFrame(() =>
            je("#iletisim")?.scrollIntoView({ behavior: "smooth" }),
          ))
        : !i && !r && window.scrollTo(0, 0),
      wi.classList.remove("in"),
      wi.offsetWidth,
      wi.classList.add("in"));
  }
  addEventListener("hashchange", () => Ch(!1));
  function xf() {
    ((document.documentElement.lang = ji),
      Gt("[data-i]").forEach((i) => {
        i.textContent = ne(i.dataset.i);
      }),
      Gt(".langs button").forEach((i) =>
        i.classList.toggle("on", i.dataset.l === ji),
      ),
      (document.title = "Expo \u2014 " + ne("nav.f") + ", " + ne("nav.t")));
  }
  Gt(".langs button").forEach((i) =>
    i.addEventListener("click", () => {
      ((ji = i.dataset.l), Un.set("expo-lang", ji), xf());
      let e = scrollY;
      ((uo = null), Ch(!0), scrollTo(0, e));
    }),
  );
  addEventListener(
    "scroll",
    () => {
      je(".top").classList.toggle("sh", scrollY > 8);
    },
    { passive: !0 },
  );
  document.addEventListener("click", (i) => {
    let e = i.target.closest("[data-room]");
    if (e) {
      i.preventDefault();
      let n = e.dataset.room,
        s = tt[n],
        r = e.closest(".row"),
        a = r && r.querySelector(".rslot"),
        o = a ? a.dataset.fid : Ie.id === n ? Ie.fid : Rh(n);
      ((ho =
        s.kind === "f"
          ? { key: n, pid: n, fid: o }
          : { key: "lune", pid: "lune", fid: o }),
        (location.hash = "oda"));
      return;
    }
    let t = i.target.closest("a[data-fly]");
    if (t && !i.metaKey && !i.ctrlKey) {
      i.preventDefault();
      let n = t.dataset.fly,
        s = t.matches(".rslot") ? t : t.closest(".row")?.querySelector(".rslot"),
        r = s ? s.dataset.fid : Rh(n),
        d = tt[n].cat === "d" ? DSET[tt[n].set] : null;
      ((Ie = { id: n, fid: r, env: "studio", on: "cube", opt: d ? { top: d.top, met: d.met, seats: 6 } : null }),
        (location.hash = t.getAttribute("href").slice(1)));
    }
  });
  xf();
  mo();
  Ch(!1);
  // dev only: ?render=1 exposes the hooks scripts/render.cjs uses to re-make public/renders
  import.meta.env.DEV &&
    location.search.includes("render") &&
    ((window.__jobs = () => {
      let j = new Set();
      for (let p in tt) for (let f of [...(tt[p].orig ? ["orig"] : []), ...tt[p].own].slice(0, 7)) j.add(ff(p) + "|" + f);
      ["pouf|silk", "cube|peacock", "lune|champagne"].forEach((x) => j.add(x));
      return [...j];
    }),
    (window.__r = async (k, f, w, h) => {
      await need3d();
      ((wh.env.pod.visible = !1), (wh.env.lift = 0));
      let o = await E.Ei(k);
      return (await o.userData.setFabric(f), wh.snap(o, w, h));
    }),
    (window.__sw = async (i) => (await need3d(), E.Qd(i))));
