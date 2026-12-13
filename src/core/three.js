// Lazy access to the three.js engine. Nothing here downloads three.js until a page asks.
let loading = null;
export const engine = { mod: null, viewer: null, snapper: null, builder: null };
const progressFns = new Set();

/** Load ./engine.js once and create the shared viewers. */
export function need3d() {
  return (loading ||= import("../engine.js").then((m) => {
    engine.mod = m;
    engine.viewer = new m.qi({ far: 1.05 }); // product page viewer
    engine.snapper = new m.qi({ offscreen: true, transparent: true }); // thumbnails
    engine.snapper.setEnv("studio");
    engine.builder = new m.co(); // room designer
    m.yh.add((name) => progressFns.forEach((fn) => fn(Math.round((m.vh[name] || 0) * 100))));
    return engine;
  }));
}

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
