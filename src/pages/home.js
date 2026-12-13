// Home page: image-only (no three.js), so it loads fast on phones.
import { esc, icon } from "../core/dom.js";
import { t, pick } from "../core/i18n.js";
import { CATS, PRODUCTS, productIds, img, catUrl, productUrl } from "../core/catalog.js";
import { productCard, sectionHead } from "../components/ui.js";
import { ROOMS, ROOM_SLUG } from "./room.js";
import { POSTS } from "../content/blog.js";
import { postCard } from "./blog.js";
import { BRAND } from "../content/brand.js";

// Pieces shown first; any product id from data.js works here.
const FEATURED = ["nero", "lune", "kafes", "travertino", "orbit", "gece", "saray", "lina"];
const CAT_IMG = { "yemek-takimlari": ["nero", "taupe"], oturma: ["lune", "champagne"] };

const MQ = ["env.restaurant", "env.cafe", "env.lobby", "home.mqHome", "home.mqWholesale"];
// "*word*" in a heading becomes a mustard highlight
const hl = (s) => esc(s).replace(/\*(.+?)\*/g, '<span class="hl">$1</span>');

const roomUrl = (r) => `/oda?mekan=${ROOM_SLUG[r]}`;

export function homePage({ view }) {
  const feat = FEATURED.filter((id) => PRODUCTS[id]);
  view.innerHTML = `
  <section class="hero">
    <div class="wrap">
      <div class="hblock">
        <div class="htxt">
          <p class="eyebrow">${esc(t("home.eye"))}</p>
          <h1>${hl(t("home.title"))}</h1>
          <p class="lead">${esc(t("home.lead"))}</p>
          <div class="row">
            <a class="btn accent lg" href="/mobilya">${esc(t("home.cta1"))} ${icon("arrow")}</a>
            <a class="btn lg light" href="/oda">${icon("room")}${esc(t("home.cta2"))}</a>
          </div>
          <ul class="feats">
            <li>${icon("cube")}${esc(t("home.f1"))}</li>
            <li>${icon("swatch")}${esc(t("home.f2"))}</li>
            <li>${icon("list")}${esc(t("home.f3"))}</li>
          </ul>
        </div>
        <div class="hart">
          <span class="blob" aria-hidden="true"></span>
          <a class="hmain" href="${productUrl("nero")}"><img src="${img("nero", "taupe")}" alt="${esc(PRODUCTS.nero.name)}" width="1100" height="825" fetchpriority="high" decoding="async"></a>
          <span class="sticker" aria-hidden="true">${esc(t("home.sticker")).replace("\n", "<br>")}</span>
          <a class="hfloat" href="${productUrl("lune")}"><img src="${img("lune", "champagne", true)}" alt="" width="360" height="270" decoding="async"><span><b>${esc(PRODUCTS.lune.name)}</b><small>${esc(pick(PRODUCTS.lune.type))}</small></span></a>
        </div>
      </div>
    </div>
    <div class="marquee" aria-hidden="true"><div class="mtrack">${Array(4).fill(MQ.map((k) => `<span>${esc(t(k))}</span>`).join("")).join("")}</div></div>
  </section>

  <section class="band">
    <div class="wrap">
      ${sectionHead(t("home.cats"), t("nav.furniture"), ["/mobilya", t("nav.all")])}
      <div class="cats">${CATS.map((c) => {
        const [pid, fid] = CAT_IMG[c.id] || [productIds(c.id)[0]];
        const n = productIds(c.id).length;
        return `<a class="catc" href="${catUrl(c.id)}">
          <div class="cimg"><img src="${img(pid, fid)}" alt="" loading="lazy" decoding="async" width="1100" height="825"></div>
          <div class="ctx"><span class="kicker">${esc(t("cat.count", { n }))}</span><h3>${esc(pick(c.name))}</h3><p>${esc(pick(c.lead))}</p><span class="lnk">${esc(t("cat.view"))} ${icon("arrow")}</span></div></a>`;
      }).join("")}</div>
    </div>
  </section>

  <section class="band soft">
    <div class="wrap">
      ${sectionHead("", t("home.featured"), ["/mobilya", t("home.featuredAll")])}
      <div class="grid g4">${feat.map((id) => productCard(id)).join("")}</div>
    </div>
  </section>

  <section class="band dark promo" id="oda-tanitim">
    <div class="wrap">
      <div class="ptop">
        <div><p class="eyebrow">${esc(t("home.roomEye"))}</p><h2>${esc(t("home.roomTitle"))}</h2></div>
        <div><p class="lead">${esc(t("home.roomLead"))}</p><a class="btn accent lg desk" href="/oda">${icon("room")}${esc(t("home.roomGo"))}</a><p class="mnote">${esc(t("home.roomDesk"))}</p></div>
      </div>
      <div class="rooms">${ROOMS.map((r, i) => `
        <a class="roomc${i === 0 ? " wide" : ""}" href="${roomUrl(r)}">
          <img src="/renders/room-${r}.webp" alt="${esc(t("env." + r))}" loading="lazy" decoding="async" width="1200" height="800">
          <div class="rtx"><h3>${esc(t("env." + r))}</h3><p>${esc(t("envd." + r))}</p><span class="lnk">${esc(t("home.roomTry"))} ${icon("arrow")}</span></div>
        </a>`).join("")}</div>
    </div>
  </section>

  <section class="band">
    <div class="wrap">
      ${sectionHead(t("home.howEye"), t("home.howTitle"))}
      <ol class="how">${[1, 2, 3, 4].map((n) => `<li><span class="num">0${n}</span><h3>${esc(t("home.s" + n + "t"))}</h3><p>${esc(t("home.s" + n))}</p></li>`).join("")}</ol>
    </div>
  </section>

  ${POSTS.length ? `<section class="band soft">
    <div class="wrap">
      ${sectionHead(t("home.blogEye"), t("home.blogTitle"), ["/blog", t("home.blogAll")])}
      <div class="posts">${POSTS.slice(0, 3).map((p) => postCard(p)).join("")}</div>
    </div>
  </section>` : ""}

  <section class="ctaband">
    <div class="wrap cgrid">
      <div><h2>${esc(t("home.ctaTitle"))}</h2><p>${esc(t("home.ctaLead"))}</p></div>
      <div class="row"><a class="btn primary lg" href="/iletisim">${icon("mail")}${esc(t("home.ctaBtn"))}</a><a class="btn lg" href="/teklif">${icon("list")}${esc(t("nav.quote"))}</a></div>
    </div>
  </section>`;
  return { title: "", desc: t("foot.lead"), image: img("nero", "taupe"), full: `${BRAND.name} — ${pick(BRAND.tagline)}` };
}
