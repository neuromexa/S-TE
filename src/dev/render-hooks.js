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

/**
 * The room designer scene as a binary glTF, for the Blender/Cycles renders
 * (scripts/render-rooms.cjs + scripts/cycles-room.py). Changes the live scene,
 * so call it on a throwaway page only.
 */
window.__roomGLB = async () => {
  const THREE = await import("three");
  const { GLTFExporter } = await import("three/addons/exporters/GLTFExporter.js");
  const b = engine.builder;
  b.select(null);
  b.ring.visible = false;
  const S = b.S;
  // expand instanced meshes (leaves, books, bottles) into plain meshes
  const inst = [];
  S.traverse((o) => o.isInstancedMesh && inst.push(o));
  for (const im of inst) {
    const g = new THREE.Group();
    const m4 = new THREE.Matrix4(), c = new THREE.Color();
    for (let i = 0; i < im.count; i++) {
      im.getMatrixAt(i, m4);
      let mat = im.material;
      if (im.instanceColor) {
        im.getColorAt(i, c);
        mat = im.material.clone();
        mat.color.multiply(c);
      }
      const m = new THREE.Mesh(im.geometry, mat);
      m.applyMatrix4(m4);
      g.add(m);
    }
    g.applyMatrix4(im.matrix);
    im.parent.add(g);
    im.parent.remove(im);
  }
  // window views: unlit pictures become glowing panes that light the room
  S.traverse((o) => {
    if (o.isMesh && o.material && o.material.isMeshBasicMaterial && o.material.map) {
      const m = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: o.material.map, emissiveIntensity: 1 });
      m.name = "window_view";
      o.material = m;
    }
  });
  const keep = [];
  S.traverse((o) => (o.isHemisphereLight || o === b.ring) && keep.push(o));
  keep.forEach((o) => o.parent.remove(o));
  const root = new THREE.Group();
  root.add(...S.children.filter((o) => !o.isCamera));
  const out = await new GLTFExporter().parseAsync(root, { binary: true, maxTextureSize: 2048 });
  let s = "";
  const u8 = new Uint8Array(out);
  for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
  return { glb: btoa(s), bg: "#" + S.background.getHexString(), fov: b.cam.fov };
};
