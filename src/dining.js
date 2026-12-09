// Procedural dining sets (table + chairs) built from the catalogue photos.
// Geometry is modelled in centimetres and the result is scaled to metres.
import * as THREE from "three";
import { TessellateModifier } from "three/addons/modifiers/TessellateModifier.js";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

const V3 = THREE.Vector3;
const H = 76; // table height, cm
export const SIZES = { 4: [140, 80], 6: [180, 90], 8: [220, 100] };

/* ---------------- textures (created on first use) ---------------- */
function cnv(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")];
}
const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
function tex(c, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}
function streaks(base, cols, o) {
  const [c, g] = cnv(1024, 512),
    r = rnd(o.seed);
  g.fillStyle = base;
  g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < o.n; i++) {
    let y = r() * 560 - 24;
    g.globalAlpha = o.a * (0.25 + r() * 0.75);
    g.strokeStyle = cols[(r() * cols.length) | 0];
    g.lineWidth = o.lw * (0.3 + r() * 1.8);
    if (o.blur) g.filter = `blur(${(r() * o.blur).toFixed(1)}px)`;
    g.beginPath();
    g.moveTo(-20, y);
    let d = (r() - 0.5) * o.tilt;
    for (let x = 0; x <= 1060; x += 12) {
      d += (r() - 0.5) * o.wob * 0.2;
      y += d * 0.1 + (r() - 0.5) * o.wob;
      g.lineTo(x, y);
    }
    g.stroke();
    g.filter = "none";
  }
  for (let i = 0; i < (o.pores || 0); i++) {
    g.globalAlpha = 0.18 + r() * 0.25;
    g.fillStyle = o.pc;
    g.beginPath();
    g.ellipse(r() * 1024, r() * 512, 1 + r() * 5, 0.6 + r() * 1.2, 0, 0, 7);
    g.fill();
  }
  if (o.grid) {
    // large porcelain slabs with thin gold veins (sahara noir look)
    g.globalAlpha = 0.9;
    g.strokeStyle = o.grid;
    for (let i = 0; i < 26; i++) {
      g.lineWidth = 0.6 + r() * 1.6;
      g.beginPath();
      let x = r() * 1024,
        y = r() * 512;
      g.moveTo(x, y);
      const horiz = r() > 0.4;
      for (let k = 0; k < 8; k++) {
        x += horiz ? 40 + r() * 60 : (r() - 0.5) * 30;
        y += horiz ? (r() - 0.5) * 24 : 30 + r() * 40;
        g.lineTo(x, y);
      }
      g.stroke();
    }
  }
  g.globalAlpha = 1;
  return tex(c);
}
function normalMap(n, hf, k) {
  const h = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) h[y * n + x] = hf(x, y);
  const [c, g] = cnv(n, n),
    img = g.createImageData(n, n),
    at = (x, y) => h[((y + n) % n) * n + ((x + n) % n)];
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * k,
        dy = (at(x, y + 1) - at(x, y - 1)) * k,
        l = Math.hypot(dx, dy, 1),
        i = (y * n + x) * 4;
      img.data[i] = (-dx / l * 0.5 + 0.5) * 255;
      img.data[i + 1] = (dy / l * 0.5 + 0.5) * 255;
      img.data[i + 2] = (1 / l * 0.5 + 0.5) * 255;
      img.data[i + 3] = 255;
    }
  g.putImageData(img, 0, 0);
  return tex(c, false);
}
const lazy = (f) => {
  let v;
  return () => v || (v = f());
};
const TEX = {
  trav: lazy(() => streaks("#d3bd98", ["#c4a87f", "#e2d2b6", "#b89a72", "#dcc8a6"], { seed: 7, n: 200, a: 0.35, lw: 5, wob: 1.6, tilt: 1.2, blur: 3, pores: 900, pc: "#8f7655" })),
  marble: lazy(() => streaks("#efedea", ["#a9a6a1", "#cfccc7", "#8f8c87"], { seed: 3, n: 46, a: 0.55, lw: 1.6, wob: 9, tilt: 30, blur: 2 })),
  nero: lazy(() => streaks("#2a2522", ["#6b5a4a", "#3d332c", "#8c7560", "#1c1816"], { seed: 5, n: 90, a: 0.5, lw: 6, wob: 6, tilt: 12, blur: 6 })),
  sahara: lazy(() => streaks("#1d1c1c", ["#2c2a29", "#141313"], { seed: 9, n: 60, a: 0.5, lw: 8, wob: 4, tilt: 8, blur: 8, grid: "#c7a25e" })),
  walnut: lazy(() => streaks("#6a4529", ["#4c301d", "#83583a", "#5b3a23", "#946743"], { seed: 11, n: 420, a: 0.5, lw: 2, wob: 0.8, tilt: 0.6, blur: 0.8 })),
  ash: lazy(() => streaks("#c79b6b", ["#e0bf95", "#a97c51", "#d8b083", "#b98a5d"], { seed: 17, n: 380, a: 0.45, lw: 2.4, wob: 0.7, tilt: 0.5, blur: 1 })),
  oak: lazy(() => {
    const t = streaks("#cdb291", ["#b89a76", "#dcc6a8", "#a98b67"], { seed: 13, n: 300, a: 0.5, lw: 2, wob: 0.6, tilt: 0.5, blur: 0.6 });
    t.center.set(0.5, 0.5);
    t.rotation = Math.PI / 2;
    return t;
  }),
  frame: lazy(() => streaks("#9c6a43", ["#7d5232", "#b07c52", "#8a5c39"], { seed: 23, n: 260, a: 0.45, lw: 1.6, wob: 0.5, tilt: 0.4, blur: 0.6 })),
  fab: lazy(() => {
    const r = rnd(21),
      a = new Float32Array(128 * 128).map(() => r());
    const t = normalMap(128, (x, y) => a[y * 128 + x] * 0.6 + Math.sin(x * 1.6) * 0.15 + Math.sin(y * 1.6) * 0.15, 1.2);
    t.repeat.set(12, 12);
    return t;
  }),
  boucle: lazy(() => {
    const r = rnd(31),
      n = 128,
      a = new Float32Array(n * n);
    for (let k = 0; k < 520; k++) {
      const cx = r() * n,
        cy = r() * n,
        rad = 2 + r() * 3;
      for (let y = -6; y <= 6; y++)
        for (let x = -6; x <= 6; x++) {
          const d = Math.hypot(x, y);
          if (d < rad) {
            const i = ((Math.round(cy + y) + n) % n) * n + ((Math.round(cx + x) + n) % n);
            a[i] = Math.max(a[i], Math.cos((d / rad) * Math.PI / 2));
          }
        }
    }
    const t = normalMap(n, (x, y) => a[y * n + x], 2.2);
    t.repeat.set(10, 10);
    return t;
  }),
  tuft: lazy(() => {
    const t = normalMap(256, (x, y) => {
      let d = 1e9;
      for (const [px, py] of [[0, 0], [256, 0], [0, 256], [256, 256], [128, 128]]) d = Math.min(d, Math.hypot(x - px, y - py));
      const l1 = Math.abs((((x - y) % 256) + 384) % 256 - 128),
        l2 = Math.abs((((x + y) % 256) + 384) % 256 - 128),
        dl = 128 - Math.max(l1, l2);
      return (1 - Math.exp(-((d / 46) ** 2))) * 14 - Math.exp(-((dl / 5) ** 2)) * 3.5;
    }, 1);
    t.repeat.set(UV / TW, UV / TH);
    return t;
  }),
  channel: lazy(() => {
    const t = normalMap(128, (x) => Math.abs(Math.sin((x / 128) * Math.PI)) ** 0.5 * 6, 1);
    t.repeat.set(UV / 6, 1);
    return t;
  }),
  flute: lazy(() => {
    const t = normalMap(64, (x) => Math.sin((x / 64) * Math.PI * 2) * 3, 1);
    t.repeat.set(1, 1);
    return t;
  }),
};
const UV = 50; // 1 uv unit = 50 cm on upholstery
const TW = 11,
  TH = 13; // tufting diamond size, cm

/* ---------------- finishes ---------------- */
const B = (tr, en) => [tr, en, en, en];
export const TOPS = {
  trav: { n: B("Travertin", "Travertine"), css: "linear-gradient(160deg,#e3d3b8,#cdb592)", map: "trav", rough: 0.5, cc: 0.15 },
  cream: { n: B("Krem lake", "Cream lacquer"), css: "linear-gradient(160deg,#f1e7d6,#ddcdb3)", color: "#ecdfc8", rough: 0.16, cc: 0.9 },
  marble: { n: B("Beyaz mermer", "White marble"), css: "linear-gradient(135deg,#f4f2ef 40%,#c9c6c1 52%,#f0eeea 60%)", map: "marble", rough: 0.18, cc: 0.9 },
  nero: { n: B("Kahve mermer", "Brown marble"), css: "linear-gradient(135deg,#3a302a 30%,#7a6450 50%,#2a2420 70%)", map: "nero", rough: 0.12, cc: 1 },
  sahara: { n: B("Siyah-altın mermer", "Black & gold marble"), css: "linear-gradient(135deg,#1d1c1c 44%,#c7a25e 50%,#1d1c1c 56%)", map: "sahara", rough: 0.14, cc: 1 },
  walnut: { n: B("Ceviz", "Walnut"), css: "linear-gradient(160deg,#7a5130,#4f331f)", map: "walnut", rough: 0.48, cc: 0.3 },
  ash: { n: B("Açık ceviz", "Light walnut"), css: "linear-gradient(160deg,#dcb486,#b4875a)", map: "ash", rough: 0.5, cc: 0.25 },
};
export const METALS = {
  gold: { n: B("Altın", "Gold"), css: "linear-gradient(135deg,#f3d58f,#b8862f)", c: "#d9aa55", r: 0.22, m: 1 },
  champ: { n: B("Şampanya", "Champagne"), css: "linear-gradient(135deg,#efe3cf,#b9a383)", c: "#d6c2a2", r: 0.28, m: 1 },
  black: { n: B("Mat siyah", "Matte black"), css: "linear-gradient(135deg,#444,#111)", c: "#1c1c1c", r: 0.5, m: 0.55 },
  chrome: { n: B("Krom", "Chrome"), css: "linear-gradient(135deg,#fff,#9ea2a8)", c: "#dedfe2", r: 0.1, m: 1 },
};

/** Fabric material for fabrics that have no GLB source. */
export function procFabric(f) {
  const c = new THREE.Color(f.hex),
    m = new THREE.MeshPhysicalMaterial({
      name: "proc-" + f.hex,
      color: c,
      roughness: 0.92,
      sheen: 1,
      sheenRoughness: f.boucle ? 0.7 : 0.45,
      sheenColor: c.clone().lerp(new THREE.Color("#fff"), 0.2),
      normalMap: f.boucle ? TEX.boucle() : TEX.fab(),
      normalScale: new THREE.Vector2(f.boucle ? 0.9 : 0.35, f.boucle ? 0.9 : 0.35),
    });
  return m;
}

/* ---------------- geometry helpers ---------------- */
function rrect(w, d, r) {
  const s = new THREE.Shape(),
    x = -w / 2,
    y = -d / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + d - r);
  s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d);
  s.quadraticCurveTo(x, y + d, x, y + d - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function bowRect(w, d, r, b) {
  const s = new THREE.Shape(),
    x = -w / 2,
    y = -d / 2;
  s.moveTo(x + r, y);
  s.quadraticCurveTo(0, y - b * 2, x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + d - r);
  s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.quadraticCurveTo(0, y + d + b * 2, x + r, y + d);
  s.quadraticCurveTo(x, y + d, x, y + d - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function slab(shape, th, bv, seg = 4) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: th - 2 * bv, bevelEnabled: bv > 0, bevelThickness: bv, bevelSize: bv, bevelSegments: seg, curveSegments: 28 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, bv, 0);
  return g;
}
function mesh(g, m, p) {
  const o = new THREE.Mesh(g, m);
  o.castShadow = o.receiveShadow = true;
  if (p) o.position.set(...p);
  return o;
}
const UP = new V3(0, 1, 0);
function rod(a, b, r, m, r2 = r) {
  const d = new V3().subVectors(b, a),
    o = mesh(new THREE.CylinderGeometry(r2, r, d.length(), 14), m);
  o.position.copy(a).addScaledVector(d, 0.5);
  o.quaternion.setFromUnitVectors(UP, d.normalize());
  return o;
}
function beam(a, b, w, d, m) {
  const dir = new V3().subVectors(b, a),
    o = mesh(new THREE.BoxGeometry(w, dir.length(), d), m);
  o.position.copy(a).addScaledVector(dir, 0.5);
  o.quaternion.setFromUnitVectors(UP, dir.normalize());
  return o;
}
function pip(pts, x, y) {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const a = pts[i],
      b = pts[j];
    if (a.y > y !== b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) c = !c;
  }
  return c;
}
function scaleUV(g, k) {
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * k, uv.getY(i) * k);
  return g;
}

/* Curved upholstered back: extrude an outline, tessellate, bend around a vertical cylinder.
   Group 0 = plain faces, group 1 = outer back face (tufted when p.tuft). */
function shell(p) {
  const s = new THREE.Shape(),
    w = p.w / 2,
    b = p.b ?? 4;
  s.moveTo(-w + b, 0);
  s.lineTo(w - b, 0);
  s.quadraticCurveTo(w, 0, w, b);
  s.lineTo(w, p.hs);
  s.bezierCurveTo(w, p.hs + (p.ht - p.hs) * 0.8, w * p.k, p.ht, 0, p.ht);
  s.bezierCurveTo(-w * p.k, p.ht, -w, p.hs + (p.ht - p.hs) * 0.8, -w, p.hs);
  s.lineTo(-w, b);
  s.quadraticCurveTo(-w, 0, -w + b, 0);
  const bv = Math.min(1.8, p.th / 3),
    g0 = new THREE.ExtrudeGeometry(s, { depth: p.th - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 4, curveSegments: 22 });
  g0.translate(0, 0, bv);
  const g = new TessellateModifier(2.4, 14).modify(g0);
  g0.dispose();
  const pos = g.attributes.position,
    n = pos.count / 3,
    A = [],
    Bk = [];
  for (let t = 0; t < n; t++) {
    let out = true;
    for (let j = 0; j < 3; j++) if (pos.getZ(t * 3 + j) < p.th - bv - 0.01) out = false;
    (out ? Bk : A).push(t);
  }
  const order = A.concat(Bk),
    ng = new THREE.BufferGeometry();
  for (const k of ["position", "uv"]) {
    const src = g.attributes[k],
      is = src.itemSize,
      arr = new Float32Array(order.length * 3 * is);
    order.forEach((t, i) => arr.set(src.array.subarray(t * 3 * is, (t + 1) * 3 * is), i * 3 * is));
    ng.setAttribute(k, new THREE.BufferAttribute(arr, is));
  }
  const bend = (x, y, z) => {
    const th = x / p.R,
      r = p.R + z,
      ct = Math.cos(p.tilt),
      st = Math.sin(p.tilt);
    return new V3(-r * Math.sin(th), p.base + y * ct, p.z0 + p.R - r * Math.cos(th) - y * st);
  };
  const P = ng.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const v = bend(P.getX(i), P.getY(i), P.getZ(i));
    P.setXYZ(i, v.x, v.y, v.z);
  }
  scaleUV(ng, 1 / UV);
  const m = mergeVertices(ng, 1e-3);
  m.clearGroups();
  m.addGroup(0, A.length * 3, 0);
  m.addGroup(A.length * 3, Bk.length * 3, 1);
  m.computeVertexNormals();
  const btns = [];
  if (p.tuft) {
    const pts = s.getPoints(30);
    for (let j = 0; (j * TH) / 2 < p.ht; j++)
      for (let i = -8; i <= 8; i++) {
        if ((i + j) % 2) continue;
        const x = (i * TW) / 2,
          y = (j * TH) / 2;
        if (y < 5) continue;
        if ([[0, 0], [4.5, 0], [-4.5, 0], [0, 4.5]].every(([a, c]) => pip(pts, x + a, y + c))) btns.push(bend(x, y, p.th - 0.3));
      }
  }
  return { geo: m, bend, btns, outline: s.getPoints(40) };
}

/* ---------------- chairs ---------------- */
// Each chair builder returns a Group (front = +z, centred, floor at y=0).
// Meshes tagged userData.fab = "plain" | "tuft" receive the fabric.
const SEAT_TOP = 48;
function seatCushion(w, d, r, th, z = 3, y = SEAT_TOP) {
  const g = scaleUV(slab(rrect(w, d, r), th, 3), 1 / UV);
  const o = mesh(g, null, [0, y - th, z]);
  o.userData.fab = "plain";
  return o;
}
function fabMesh(geo, tuft) {
  const o = mesh(geo, null);
  o.userData.fab = tuft ? "split" : "plain";
  o.userData.back = true;
  return o;
}
function legFrame(g, M, y, r = 0.75) {
  const L = [[19, 20, 17, 15], [-19, 20, -17, 15], [19, -22, 17, -15], [-19, -22, -17, -15]];
  const tops = L.map(([a, b, c, d]) => {
    const t = new V3(c, y, d);
    g.add(rod(new V3(a, 0, b), t, r, M.metal));
    return t;
  });
  for (const [i, j] of [[0, 1], [2, 3], [0, 2], [1, 3]]) g.add(rod(tops[i], tops[j], r * 0.75, M.metal));
  return tops;
}
const CHAIRS = {
  // tufted tub chair, slim metal legs (catalogue p.3 and p.5)
  tub(M, o = {}) {
    const g = new THREE.Group(),
      p = { w: 50, hs: 27, ht: 41, th: 6.5, R: 30, tilt: 0.13, z0: -22, base: 38, k: 0.55, tuft: true },
      sh = shell(p);
    g.add(fabMesh(sh.geo, true));
    g.add(seatCushion(47, 42, 10, 8.5));
    const bg = new THREE.SphereGeometry(0.7, 10, 8),
      im = new THREE.InstancedMesh(bg, null, sh.btns.length),
      d = new THREE.Object3D();
    sh.btns.forEach((v, i) => {
      d.position.copy(v);
      d.updateMatrix();
      im.setMatrixAt(i, d.matrix);
    });
    im.userData.fab = "btn";
    g.add(im);
    const tops = legFrame(g, M, SEAT_TOP - 9);
    if (o.uprights)
      for (const sg of [1, -1]) {
        const e = sh.bend(sg * (p.w / 2 - 1.2), p.hs - 3, p.th + 0.9);
        g.add(rod(tops[sg > 0 ? 3 : 2].clone(), e, 0.6, M.metal));
      }
    return g;
  },
  // tall oval back with a small metal handle (catalogue p.4)
  oval(M) {
    const g = new THREE.Group(),
      p = { w: 50, hs: 31, ht: 51, th: 6, R: 34, tilt: 0.1, z0: -22, base: 38, k: 0.42 },
      sh = shell(p);
    g.add(fabMesh(sh.geo, false));
    g.add(seatCushion(47, 42, 11, 9.5));
    legFrame(g, M, SEAT_TOP - 10);
    const e = sh.bend(0, p.ht - 9, p.th + 0.2),
      ring = mesh(new THREE.TorusGeometry(2.3, 0.45, 12, 32, Math.PI), M.metal);
    ring.position.copy(e);
    ring.rotation.x = p.tilt;
    g.add(ring);
    const plate = mesh(new THREE.BoxGeometry(5.2, 1.4, 0.6), M.metal);
    plate.position.copy(e);
    plate.rotation.x = p.tilt;
    g.add(plate);
    return g;
  },
  // solid wood frame, floating curved back pad (catalogue p.6)
  wood(M) {
    const g = new THREE.Group(),
      p = { w: 48, hs: 16, ht: 27, th: 7, R: 38, tilt: 0.16, z0: -12, base: 56, k: 0.7, b: 9 },
      sh = shell(p);
    g.add(fabMesh(sh.geo, false));
    g.add(seatCushion(46, 43, 12, 8, 2, SEAT_TOP - 1));
    const W = M.frame,
      y = SEAT_TOP - 9;
    for (const s of [1, -1]) {
      g.add(beam(new V3(s * 20, 0, 18), new V3(s * 19, y, 15), 3.2, 3.2, W));
      g.add(beam(new V3(s * 20, 0, -21), new V3(s * 22.5, 62, -10.5), 3.4, 3.4, W));
      g.add(beam(new V3(s * 19.5, y - 1.5, 15), new V3(s * 21, y - 1.5, -15), 2.6, 3.2, W));
      g.add(beam(new V3(s * 19.5, 16, 17), new V3(s * 20.2, 16, -19), 2.2, 2.2, W));
    }
    g.add(beam(new V3(19, y - 1.5, 15), new V3(-19, y - 1.5, 15), 2.6, 3.2, W));
    // curved rail behind the pad, following the same bend
    const rail = new THREE.BoxGeometry(50, 4.5, 2.6, 24, 1, 1),
      P = rail.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const v = sh.bend(P.getX(i), P.getY(i) + 3, P.getZ(i) + p.th + 1.3);
      P.setXYZ(i, v.x, v.y, v.z);
    }
    rail.computeVertexNormals();
    g.add(mesh(rail, W));
    return g;
  },
  // round back pad with a metal hoop and slim legs (catalogue p.7)
  hoop(M) {
    const g = new THREE.Group(),
      p = { w: 44, hs: 20, ht: 44, th: 7, R: 55, tilt: 0.1, z0: -19, base: 42, k: 0.58, b: 10 },
      sh = shell(p);
    g.add(fabMesh(sh.geo, false));
    g.add(seatCushion(46, 43, 13, 9.5));
    const tops = legFrame(g, M, SEAT_TOP - 10, 0.7);
    // hoop: follow the back outline (sides and top) slightly outside the pad
    const pts = sh.outline.filter((q) => q.y > 2).map((q) => sh.bend(q.x * 1.06, q.y * 1.03, p.th * 0.55));
    const curve = new THREE.CatmullRomCurve3([tops[3].clone(), ...pts, tops[2].clone()]);
    g.add(mesh(new THREE.TubeGeometry(curve, 90, 0.65, 10), M.metal));
    return g;
  },
};
const CHANNEL = new Set(["hoop"]);

/* ---------------- tables ---------------- */
const TABLES = {
  // travertine top on two veneer pedestals with a diagonal metal rod (p.3)
  pedestal(M, L, W) {
    const g = new THREE.Group(),
      tt = 4.5;
    g.add(mesh(slab(rrect(L, W, 3), tt, 1.2), M.top, [0, H - tt, 0]));
    const px = L / 2 - 36,
      dz = Math.min(W * 0.58, 56),
      h = H - tt - 3;
    for (const s of [-1, 1]) {
      g.add(mesh(new THREE.BoxGeometry(20, 3, dz + 6), M.top2, [s * px, 1.5, 0]));
      g.add(mesh(new THREE.BoxGeometry(14, h, dz), M.oak, [s * px, 3 + h / 2, 0]));
      g.add(mesh(new THREE.BoxGeometry(14.5, h, 6), M.top2, [s * px, 3 + h / 2, dz / 2 - 8]));
      for (const f of [-1, 1]) g.add(rod(new V3(s * px + f * 7.4, 6, -dz / 2 + 3), new V3(s * px + f * 7.4, h - 1, dz / 2 - 13), 0.45, M.metal));
    }
    return g;
  },
  // lacquer top with metal edge on a curved X base with lattice (p.4)
  lattice(M, L, W) {
    const g = new THREE.Group(),
      tt = 2.8;
    g.add(mesh(slab(bowRect(L, W, 11, 2.5), tt, 0.9), M.top, [0, H - tt, 0]));
    g.add(mesh(slab(bowRect(L + 0.9, W + 0.9, 11.4, 2.6), 1.7, 0.5), M.metal, [0, H - tt - 0.6, 0]));
    const a = Math.min(L * 0.24, 44),
      fz = Math.min(W * 0.2, 18),
      top = H - tt - 2,
      arms = [];
    for (const sg of [1, -1]) arms.push(new THREE.CubicBezierCurve3(new V3(-a * sg, 0, 0), new V3(a * 0.25 * sg, top * 0.18, 0), new V3(a * 0.35 * sg, top * 0.6, 0), new V3(a * sg, top, 0)));
    const xAt = (c, y) => {
      let lo = 0,
        hi = 1;
      for (let i = 0; i < 30; i++) {
        const m = (lo + hi) / 2;
        c.getPoint(m).y < y ? (lo = m) : (hi = m);
      }
      return c.getPoint(lo).x;
    };
    let yc = 0;
    {
      let lo = 0,
        hi = top;
      for (let i = 0; i < 30; i++) {
        const m = (lo + hi) / 2;
        xAt(arms[0], m) < 0 ? (lo = m) : (hi = m);
      }
      yc = lo;
    }
    for (const z of [-fz, fz]) {
      for (const c of arms) {
        const t = mesh(new THREE.TubeGeometry(c, 64, 2.4, 12), M.metal);
        t.scale.z = 0.32;
        t.position.z = z;
        g.add(t);
      }
      for (const dir of [1, -1])
        for (let k = -80; k <= 80; k += 4.5) {
          let seg = null;
          for (let y = yc + 1.5; y <= top - 1; y += 0.5) {
            const x = dir * (y - yc) + k * 0.7,
              lim = Math.abs(xAt(arms[0], y)) - 1.6;
            if (Math.abs(x) < lim) {
              if (!seg) seg = [new V3(x, y, z)];
              seg[1] = new V3(x, y, z);
            } else if (seg) break;
          }
          if (seg && seg[1] && seg[0].distanceTo(seg[1]) > 1) g.add(rod(seg[0], seg[1], 0.22, M.metal));
        }
    }
    g.add(mesh(new THREE.BoxGeometry(2 * a + 6, 1.6, 2 * fz + 8), M.metal, [0, top + 0.8, 0]));
    for (const x of [-a, a]) g.add(rod(new V3(x, 1, -fz), new V3(x, 1, fz), 1, M.metal));
    g.add(rod(new V3(0, yc, -fz), new V3(0, yc, fz), 1.2, M.metal));
    return g;
  },
  // glossy marble top, fluted apron and a central fluted plinth (p.5)
  plinth(M, L, W) {
    const g = new THREE.Group(),
      tt = 3.5;
    g.add(mesh(slab(rrect(L, W, 4), tt, 1), M.top, [0, H - tt, 0]));
    g.add(mesh(slab(rrect(L - 2, W - 2, 4), 0.9, 0.2), M.metal, [0, H - tt - 0.9, 0]));
    g.add(mesh(new THREE.BoxGeometry(L - 6, 7, W - 6), M.flute, [0, H - tt - 0.9 - 3.5, 0]));
    const pw = Math.min(L * 0.3, 62),
      pd = Math.min(W * 0.45, 44),
      ph = H - tt - 0.9 - 7 - 10;
    g.add(mesh(new THREE.BoxGeometry(pw, ph * 0.55, pd), M.lacq, [0, 10 + ph * 0.45 + (ph * 0.55) / 2, 0]));
    g.add(mesh(new THREE.BoxGeometry(pw - 4, ph * 0.45, pd - 4), M.flute, [0, 10 + (ph * 0.45) / 2, 0]));
    g.add(mesh(new THREE.BoxGeometry(pw + 0.6, 0.8, pd + 0.6), M.metal, [0, 10 + ph * 0.45, 0]));
    g.add(mesh(new THREE.BoxGeometry(pw + 24, 10, pd + 18), M.lacq, [0, 5, 0]));
    return g;
  },
  // light walnut top on white panel legs (p.6)
  panel(M, L, W) {
    const g = new THREE.Group(),
      tt = 3.5;
    g.add(mesh(slab(rrect(L, W, 16), tt, 1), M.top, [0, H - tt, 0]));
    const px = L / 2 - 26,
      h = H - tt;
    for (const s of [-1, 1]) {
      const sh = new THREE.Shape();
      const w = W * 0.62;
      sh.moveTo(-w / 2, 0);
      sh.lineTo(w / 2, 0);
      sh.lineTo(w / 2 - 6, h);
      sh.lineTo(-w / 2 + 6, h);
      sh.closePath();
      const geo = new THREE.ExtrudeGeometry(sh, { depth: 4, bevelEnabled: true, bevelThickness: 0.6, bevelSize: 0.6, bevelSegments: 2 });
      geo.translate(0, 0, -2);
      const o = mesh(geo, M.white);
      o.rotation.y = Math.PI / 2;
      o.position.x = s * px;
      g.add(o);
    }
    g.add(mesh(new THREE.BoxGeometry(2 * px, 8, 3), M.white, [0, h - 4, 0]));
    return g;
  },
  // black & gold marble top with a metal trestle base (p.7)
  trestle(M, L, W) {
    const g = new THREE.Group(),
      tt = 3;
    g.add(mesh(slab(rrect(L, W, 2.5), tt, 0.8), M.top, [0, H - tt, 0]));
    g.add(mesh(slab(rrect(L + 0.6, W + 0.6, 2.8), 2.2, 0.4), M.metal, [0, H - tt - 1.2, 0]));
    const a = L / 2 - 30,
      yb = H - tt - 1.2;
    g.add(mesh(new THREE.BoxGeometry(2 * a, 5, 5), M.metal, [0, yb - 9, 0]));
    for (const s of [-1, 1]) {
      g.add(mesh(new THREE.BoxGeometry(5, 5, W - 16), M.metal, [s * a, yb - 2.5, 0]));
      for (const z of [-1, 1]) g.add(beam(new V3(s * a, yb - 5, 0), new V3(s * (a + 10), 0, z * (W / 2 - 14)), 5, 4, M.metal));
      g.add(beam(new V3(s * a, yb - 5, 0), new V3(s * (a - 26), 0, 0), 4.5, 4, M.metal));
    }
    return g;
  },
};

/* ---------------- the set ---------------- */
export const SETS = {
  travertino: { table: "pedestal", chair: "tub", chairOpt: { uprights: true }, top: "trav", met: "gold" },
  kafes: { table: "lattice", chair: "oval", top: "cream", met: "gold" },
  nero: { table: "plinth", chair: "tub", top: "nero", met: "gold" },
  lina: { table: "panel", chair: "wood", top: "ash", met: "gold" },
  gece: { table: "trestle", chair: "hoop", top: "sahara", met: "gold" },
};

function finishMats() {
  const M = {
    top: new THREE.MeshPhysicalMaterial({ roughness: 0.4 }),
    top2: new THREE.MeshPhysicalMaterial({ roughness: 0.4 }),
    metal: new THREE.MeshStandardMaterial({ metalness: 1, roughness: 0.22 }),
    oak: new THREE.MeshStandardMaterial({ map: TEX.oak(), roughness: 0.62 }),
    frame: new THREE.MeshStandardMaterial({ map: TEX.frame(), roughness: 0.55 }),
    lacq: new THREE.MeshPhysicalMaterial({ color: "#1a1817", roughness: 0.3, clearcoat: 0.6 }),
    flute: new THREE.MeshPhysicalMaterial({ color: "#1a1817", roughness: 0.35, clearcoat: 0.4, normalMap: TEX.flute(), normalScale: new THREE.Vector2(1.2, 1.2) }),
    white: new THREE.MeshPhysicalMaterial({ color: "#f4f2ee", roughness: 0.35, clearcoat: 0.4 }),
  };
  M.flute.normalMap = M.flute.normalMap.clone();
  M.flute.normalMap.repeat.set(30, 1);
  return M;
}
function applyTop(M, id) {
  const t = TOPS[id] || TOPS.trav;
  for (const [m, rep] of [[M.top, [1 / 200, 1 / 100]], [M.top2, [0.25, 0.7]]]) {
    if (t.map) {
      const src = TEX[t.map](),
        tx = src.clone();
      tx.repeat.set(...rep);
      if (m === M.top) tx.offset.set(0.5, 0.5);
      tx.needsUpdate = true;
      m.map = tx;
      m.color.set("#ffffff");
    } else {
      m.map = null;
      m.color.set(t.color);
    }
    m.roughness = t.rough;
    m.clearcoat = t.cc;
    m.clearcoatRoughness = 0.12;
    m.needsUpdate = true;
  }
}
function applyMetal(M, id) {
  const t = METALS[id] || METALS.gold;
  M.metal.color.set(t.c);
  M.metal.roughness = t.r;
  M.metal.metalness = t.m;
}

const chairCache = {};
function chairTemplate(set, M) {
  // geometry is shared; materials are per set instance (assigned after cloning)
  const k = set.chair + JSON.stringify(set.chairOpt || {});
  if (!chairCache[k]) chairCache[k] = CHAIRS[set.chair](M, set.chairOpt);
  return chairCache[k];
}

/**
 * Create one dining set instance.
 * Returns { root, fab: [fabric meshes], setFabric(material), setOpts({top, met, seats}), opts }
 */
export function createDining(id) {
  const set = SETS[id],
    M = finishMats(),
    root = new THREE.Group(),
    inner = new THREE.Group();
  root.add(inner);
  inner.scale.setScalar(0.01);
  const opts = { top: set.top, met: set.met, seats: 6 };
  const fab = [];
  let fabMat = null;
  const variants = new Map();
  const variant = (mat, kind) => {
    if (!mat) return null;
    const key = mat.uuid + kind;
    if (!variants.has(key)) {
      const v = mat.clone();
      if (kind === "tuft") {
        v.normalMap = TEX.tuft();
        v.normalScale = new THREE.Vector2(1.1, 1.1);
      } else if (kind === "btn") {
        v.map = null;
        v.normalMap = null;
        v.color.multiplyScalar(0.7);
      } else if (kind === "chan") {
        v.normalMap = TEX.channel();
        v.normalScale = new THREE.Vector2(0.8, 0.8);
      }
      variants.set(key, v);
    }
    return variants.get(key);
  };
  const paint = () => {
    const base = fabMat || procFabric({ hex: "#c4a283" }),
      chan = CHANNEL.has(set.chair);
    for (const o of fab) {
      const k = o.userData.fab;
      if (k === "split") o.material = [base, variant(base, "tuft")];
      else if (k === "btn") o.material = variant(base, "btn");
      else o.material = chan && o.userData.back ? variant(base, "chan") : base;
    }
  };
  const build = () => {
    inner.clear();
    fab.length = 0;
    applyTop(M, opts.top);
    applyMetal(M, opts.met);
    const [L, W] = SIZES[opts.seats] || SIZES[6];
    inner.add(TABLES[set.table](M, L, W));
    const tpl = chairTemplate(set, M),
      k = opts.seats / 2,
      sp = L / k;
    for (const side of [1, -1])
      for (let i = 0; i < k; i++) {
        const c = tpl.clone(true);
        c.traverse((o) => {
          if (o.isMesh && o.userData.fab) fab.push(o);
        });
        c.rotation.y = side > 0 ? Math.PI : 0;
        c.position.set(-L / 2 + sp * (i + 0.5), 0, side * (W / 2 + 9));
        inner.add(c);
      }
    // template meshes built with the first instance's materials: remap by role
    inner.traverse((o) => {
      if (!o.isMesh || o.userData.fab) return;
      if (o.material && o.material.userData && o.material.userData.role) o.material = M[o.material.userData.role];
    });
    paint();
  };
  // tag template materials by role so clones can be remapped onto this instance's materials
  for (const k of Object.keys(M)) M[k].userData.role = k;
  build();
  return {
    root,
    fab,
    opts,
    setFabric(mat) {
      fabMat = mat;
      paint();
    },
    setOpts(o) {
      const rebuild = o.seats && o.seats !== opts.seats;
      Object.assign(opts, o);
      if (rebuild) build();
      else {
        applyTop(M, opts.top);
        applyMetal(M, opts.met);
      }
      return rebuild;
    },
  };
}
