// Catalogue helpers: product lists, images, option texts and the quote list.
import { Yt as FABRICS, tt as PRODUCTS, CATS } from "../data.js";
import { TOPS, METALS, SIZES, SETS } from "../dining-data.js";
import { store } from "./dom.js";
import { t, pick } from "./i18n.js";

export { FABRICS, PRODUCTS, CATS, TOPS, METALS, SIZES, SETS };

export const productIds = (cat) =>
  Object.keys(PRODUCTS).filter((id) => PRODUCTS[id].kind === "f" && (!cat || PRODUCTS[id].cat === cat));
export const catOf = (id) => CATS.find((c) => c.id === PRODUCTS[id].cat);
export const isDining = (id) => !!PRODUCTS[id].set;
export const productUrl = (id) => "/urun/" + id;
export const catUrl = (cat) => "/mobilya" + (cat ? "/" + cat : "");

/** Default fabric of a product ("orig" = the model's own material). */
export const defaultFabric = (id) => (PRODUCTS[id].orig ? "orig" : PRODUCTS[id].own[0]);
export const fabricList = (id) => [...(PRODUCTS[id].orig ? ["orig"] : []), ...PRODUCTS[id].own];
export const fabricName = (fid) => (fid === "orig" ? t("p.orig") : pick(FABRICS[fid].name));

/** Pre-rendered catalogue images (public/renders, made by scripts/render.cjs). */
export const img = (id, fid = defaultFabric(id), small = false) => `/renders/${id}-${fid}${small ? "-s" : ""}.webp`;
export const hasImg = (id, fid) => fabricList(id).slice(0, 7).includes(fid);
export const thumb = (id, fid) => img(id, fid && hasImg(id, fid) ? fid : defaultFabric(id), true);
/** Fabrics whose swatch shows a pattern image rather than a flat colour. */
export const SWATCH_IMG = { damask: "/renders/sw-damask.webp", paisley: "/renders/sw-paisley.webp", striped: "/renders/sw-striped.webp" };

// dining options
export const defaultOpts = (id) => (isDining(id) ? { top: SETS[PRODUCTS[id].set].top, met: SETS[PRODUCTS[id].set].met, seats: 6 } : null);
export const optKey = (o) => (o ? [o.top, o.met, o.seats].join("|") : "");
export const seatText = (n) => n + " " + t("seats");
export const diningDims = (n) => `${t("d.table")} ${SIZES[n][0]} × ${SIZES[n][1]} × 76 cm · ${n} ${t("d.chairs")}`;
export const optText = (key) => {
  if (!key) return "";
  const [a, b, c] = key.split("|");
  return [pick(TOPS[a].n), pick(METALS[b].n), seatText(+c)].join(", ");
};
export const dimsText = (id, seats = 6) => (isDining(id) ? diningDims(seats) : PRODUCTS[id].dims);

// quote list: [{ id, fid, ok, img, qty }]
const KEY = "neopruva-list3";
const listeners = new Set();
export const quote = {
  items: store.get(KEY, []).filter((i) => PRODUCTS[i.id] && PRODUCTS[i.id].kind === "f"),
  has: (id, fid, ok = "") => quote.items.some((i) => i.id === id && i.fid === fid && (i.ok || "") === ok),
  add(item) {
    if (!quote.has(item.id, item.fid, item.ok || "")) quote.items.push(item);
    quote.save();
  },
  remove(index) {
    quote.items.splice(index, 1);
    quote.save();
  },
  save() {
    store.set(KEY, quote.items);
    listeners.forEach((fn) => fn(quote.items));
  },
  onChange: (fn) => (listeners.add(fn), () => listeners.delete(fn)),
  /** One line per item for the message box. */
  lines: () =>
    quote.items.map((i) => {
      const p = PRODUCTS[i.id];
      const opt = optText(i.ok);
      return `${p.code} ${p.name} (${fabricName(i.fid)}${opt ? ", " + opt : ""})${i.qty ? " × " + i.qty : ""}`;
    }),
};
