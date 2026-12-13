// History-API router: clean URLs (/mobilya, /urun/nero, /blog/...) for every page.
// Hosting must serve index.html for unknown paths (vercel.json rewrites, public/_redirects).
import { $ } from "./dom.js";

const routes = [];
let current = null; // { path, cleanup }
let onAfter = () => {};

/** Register a route. pattern like "/urun/:id"; handler(ctx) renders the page. */
export function route(pattern, handler) {
  const keys = [];
  const rx = new RegExp(
    "^" + pattern.replace(/\/:(\w+)/g, (_, k) => (keys.push(k), "/([^/]+)")).replace(/\/$/, "") + "/?$",
  );
  routes.push({ rx, keys, handler });
}
export const afterNavigate = (fn) => (onAfter = fn);

/** Old hash links from the first version (#urun-nero, #mobilya …) keep working. */
function legacyHash() {
  const h = location.hash.slice(1).toLowerCase();
  if (!h || h.includes("/")) return null;
  const [a, b] = h.split("-");
  if (a === "urun" && b) return "/urun/" + b;
  return { anasayfa: "/", mobilya: "/mobilya", yemek: "/mobilya/yemek-takimlari", tekstil: "/mobilya", teklif: "/teklif", iletisim: "/iletisim", oda: "/oda" }[h] || null;
}

export function navigate(to, { replace = false, keepScroll = false } = {}) {
  const url = new URL(to, location.href);
  if (url.origin !== location.origin) return (location.href = to);
  const same = url.pathname === location.pathname && url.search === location.search;
  if (!replace) history.replaceState({ ...(history.state || {}), y: scrollY }, "");
  history[replace || same ? "replaceState" : "pushState"]({ y: 0 }, "", url.pathname + url.search + url.hash);
  render({ scroll: keepScroll ? null : url.hash ? "hash" : 0 });
}

export function render({ scroll = null } = {}) {
  const path = decodeURIComponent(location.pathname);
  const query = new URLSearchParams(location.search);
  const view = $("#view");
  if (current && current.cleanup) current.cleanup();
  let found = null;
  for (const r of routes) {
    const m = path.match(r.rx);
    if (m) {
      const params = {};
      r.keys.forEach((k, i) => (params[k] = m[i + 1]));
      found = { r, params };
      break;
    }
  }
  const ctx = { params: found ? found.params : {}, query, path, view };
  let res = found ? found.r.handler(ctx) : null;
  if (!res) res = routes.notFound(ctx) || {};
  current = { path, cleanup: res.cleanup };
  onAfter(ctx, res);
  if (scroll === "hash") {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    requestAnimationFrame(() => (el ? el.scrollIntoView() : scrollTo(0, 0)));
  } else if (scroll !== null) scrollTo(0, scroll);
  view.classList.remove("in");
  void view.offsetWidth;
  view.classList.add("in");
}
export const notFound = (handler) => (routes.notFound = handler);

export function startRouter() {
  const legacy = legacyHash();
  if (legacy) history.replaceState(null, "", legacy);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  addEventListener("popstate", (e) => render({ scroll: (e.state && e.state.y) || 0 }));
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[href]");
    if (!a || a.target || a.hasAttribute("download") || a.dataset.native !== undefined) return;
    const href = a.getAttribute("href");
    if (!href.startsWith("/") || href.startsWith("//") || href.startsWith("/api/") || /\.\w{2,5}($|\?)/.test(href)) return;
    e.preventDefault();
    navigate(href);
  });
  render({ scroll: location.hash ? "hash" : 0 });
}
