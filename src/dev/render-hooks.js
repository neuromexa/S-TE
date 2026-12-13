// Dev-only hooks for scripts/render.cjs (loaded with ?render=1 under `npm run dev`).
import { need3d, engine } from "../core/three.js";
import { PRODUCTS, fabricList } from "../core/catalog.js";

window.__jobs = () => {
  const j = new Set();
  for (const id in PRODUCTS) for (const f of fabricList(id).slice(0, 7)) j.add(id + "|" + f);
  return [...j];
};
window.__r = async (k, f, w, h) => {
  await need3d();
  const s = engine.snapper;
  s.env.pod.visible = false;
  s.env.lift = 0;
  const o = await engine.mod.Ei(k);
  await o.userData.setFabric(f);
  return s.snap(o, w, h);
};
window.__sw = async (i) => (await need3d(), engine.mod.Qd(i));
window.__engine = engine;
/** Photo of the room designer as it is now (scripts/render-rooms.cjs). */
window.__roomShot = (w, h, pos, tgt) => {
  const b = engine.builder;
  b.select(null);
  b.cam.position.set(...pos);
  b.ctl.target.set(...tgt);
  b.ctl.update();
  return b.shot(w, h);
};
