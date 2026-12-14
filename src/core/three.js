// Lazy access to the three.js engine. Nothing here downloads three.js until a page asks.
import { warmGlb } from "./glb-cache.js";
import { PRODUCTS, FABRICS } from "./catalog.js";

let loading = null, mod = null;
const made = {};
// Each viewer has its own WebGL context, environment map and shader programs, so it is
// only created when a page first uses it: the room designer never builds the product viewer.
const make = {
  viewer: (m) => new m.qi({ far: 1.05 }), // product page viewer
  snapper: (m) => { // thumbnails
    const s = new m.qi({ offscreen: true, transparent: true });
    s.setEnv("studio");
    return s;
  },
  builder: (m) => new m.co(), // room designer
};
export const engine = { get mod() { return mod; } };
for (const k of Object.keys(make))
  Object.defineProperty(engine, k, { get: () => (mod ? (made[k] ||= make[k](mod)) : null) });
const progressFns = new Set();

/** Load ./engine.js once (three.js + our scene code) without creating any viewer. */
export const need3d = () => (loading ||= import("../engine.js").then((m) => {
  mod = m;
  m.yh.add((name) => progressFns.forEach((fn) => fn(Math.round((m.vh[name] || 0) * 100))));
  return engine;
}));

/** The GLB files an item needs: the product's own model and the model its fabric comes from. */
export function modelsFor(pid, fid) {
  const p = PRODUCTS[pid], f = FABRICS[fid];
  return [...new Set([p && p.model, f && !f.proc && f.from].filter(Boolean))];
}
/** Start downloading models now, in parallel with engine.js. */
export const warmModels = (names) => names.forEach((n) => warmGlb(n).catch(() => {}));

/** Listen to GLB download progress (percent). Returns an unsubscribe function. */
export const onProgress = (fn) => (progressFns.add(fn), () => progressFns.delete(fn));

const cache = {};
/** One shared 3D object per (slot, key) so revisiting a page is instant. */
export async function object3d(slot, key) {
  await need3d();
  const id = slot + ":" + key;
  return (cache[id] ||= engine.mod.Ei(key));
}

/** Make a small PNG of an object in the given options (used for quote list thumbnails). */
export async function snapshot(key, { fid, opts } = {}, w = 240, h = 180) {
  await need3d();
  const o = await engine.mod.Ei(key);
  if (opts && o.userData.setOpts) o.userData.setOpts({ ...opts });
  if (fid) await o.userData.setFabric(fid);
  return engine.snapper.snap(o, w, h);
}
