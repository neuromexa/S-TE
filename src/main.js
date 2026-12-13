// Boot: fonts, styles, routes. Each page lives in src/pages/*.js.
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
import "@fontsource/instrument-sans/700.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./css/site.css";

import { $ } from "./core/dom.js";
import { t, pick, getLang, setLang } from "./core/i18n.js";
import { route, notFound, afterNavigate, startRouter, render } from "./core/router.js";
import { quote } from "./core/catalog.js";
import { renderHeader, renderFooter, markNav, closeMenu, updateCount, cookieNotice } from "./components/layout.js";
import { BRAND } from "./content/brand.js";
import { LEGAL_PATHS } from "./content/legal.js";

import { homePage } from "./pages/home.js";
import { catalogPage } from "./pages/catalog.js";
import { productPage } from "./pages/product.js";
import { roomPage } from "./pages/room.js";
import { quotePage } from "./pages/quote.js";
import { blogPage, postPage } from "./pages/blog.js";
import { contactPage } from "./pages/contact.js";
import { legalPage, notFoundPage } from "./pages/legal.js";

route("/", homePage);
route("/mobilya", catalogPage);
route("/mobilya/:cat", catalogPage);
route("/urun/:id", productPage);
route("/oda", roomPage);
route("/teklif", quotePage);
route("/blog", blogPage);
route("/blog/:slug", postPage);
route("/iletisim", contactPage);
LEGAL_PATHS.forEach((p) => route(p, legalPage));
notFound(notFoundPage);

/** Set <meta name|property="key" content="val">, creating the tag if needed. */
function meta(key, val, prop = false) {
  const attr = prop ? "property" : "name";
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.append(el);
  }
  el.setAttribute("content", val);
}

afterNavigate((ctx, res) => {
  const title = res.full || (res.title ? `${res.title} — ${BRAND.name}` : `${BRAND.name} — ${pick(BRAND.tagline)}`);
  const desc = res.desc || t("foot.lead");
  document.title = title;
  meta("description", desc);
  meta("robots", res.noindex ? "noindex" : "index,follow");
  meta("og:title", title, true);
  meta("og:description", desc, true);
  meta("og:type", res.type || "website", true);
  meta("og:url", location.origin + ctx.path, true);
  meta("og:image", location.origin + (res.image || "/renders/nero-taupe.webp"), true);
  document.documentElement.lang = getLang();
  document.body.dataset.page = ctx.path.split("/")[1] || "home";
  markNav(ctx.path);
  closeMenu();
});

function chrome() {
  renderHeader();
  renderFooter();
  markNav(location.pathname);
}

// language buttons live in the header and in the mobile menu
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-lang]");
  if (!b || b.dataset.lang === getLang()) return;
  setLang(b.dataset.lang);
  chrome();
  render({ scroll: null });
  $(`.hd [data-lang="${getLang()}"]`)?.focus();
});

quote.onChange(updateCount);
setLang(getLang());
chrome();
startRouter();
cookieNotice();

// dev only: ?render=1 exposes the hooks scripts/render.cjs uses to re-make public/renders
if (import.meta.env.DEV && location.search.includes("render")) import("./dev/render-hooks.js");
