// Furnished procedural spaces for the product viewer and the room designer:
// restaurant, café, hotel lobby and home dining room. Everything is built from
// simple geometry and canvas textures, so no extra downloads are needed.
//
// Room frame: back wall at z = -2.6, side walls at x = ±5, floor up to z = 8.
// Decoration stays against the walls; `zone` is the area where furniture may stand.
import {
  BoxGeometry, CanvasTexture, CircleGeometry, Color, CylinderGeometry, DoubleSide, Group, InstancedMesh,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, RepeatWrapping, SRGBColorSpace,
  Shape, ShapeGeometry, SphereGeometry, TorusGeometry, LatheGeometry, Vector2, PointLight,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const B = -2.6; // back wall
const W = 10; // room width
const FRONT = 8;

// ---------- small helpers ----------
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pickOf = (a) => a[(rnd() * a.length) | 0];

const texCache = {};
// bump: relief strength for the normal map made from the texture's brightness
// (negative = light parts sit lower, e.g. mortar and grout).
function canvasTex(key, w, h, draw, rx = 1, ry = 1, bump = 0) {
  if (!texCache[key]) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.wrapS = t.wrapT = RepeatWrapping;
    t.anisotropy = 8;
    t.userData = { key, bump };
    texCache[key] = t;
  }
  const t = texCache[key].clone();
  t.repeat.set(rx, ry);
  t.needsUpdate = true;
  return t;
}

// Normal map from a canvas texture: Sobel filter over brightness.
const nrmCache = {};
function normalOf(tex) {
  const { key, bump } = tex.userData;
  if (!nrmCache[key]) {
    const src = tex.image, w = src.width, h = src.height;
    const d = src.getContext("2d").getImageData(0, 0, w, h).data;
    const L = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) L[i] = (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11) / 255;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d"), out = ctx.createImageData(w, h), o = out.data;
    const at = (x, y) => L[((y + h) % h) * w + ((x + w) % w)];
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const dx = (at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x - 1, y) - at(x - 1, y + 1)) * bump;
        const dy = (at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1) - at(x - 1, y - 1) - 2 * at(x, y - 1) - at(x + 1, y - 1)) * bump;
        const n = 1 / Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
        o[i] = (-dx * n * 0.5 + 0.5) * 255;
        o[i + 1] = (dy * n * 0.5 + 0.5) * 255;
        o[i + 2] = (n * 0.5 + 0.5) * 255;
        o[i + 3] = 255;
      }
    ctx.putImageData(out, 0, 0);
    const t = new CanvasTexture(c);
    t.wrapS = t.wrapT = RepeatWrapping;
    t.anisotropy = 8;
    nrmCache[key] = t;
  }
  const t = nrmCache[key].clone();
  t.repeat.copy(tex.repeat);
  t.needsUpdate = true;
  return t;
}
function mat(color, rough = 0.85, metal = 0, map = null) {
  const m = new MeshStandardMaterial({ color, roughness: rough, metalness: metal, map });
  if (map && map.userData && map.userData.bump) {
    m.normalMap = normalOf(map);
    // share the Vector2, so a room changing map.repeat later also retiles the relief
    m.normalMap.repeat = map.repeat;
  }
  return m;
}
/** Warm light at a lamp, so lamps actually light the room. */
function lamp(g, x, y, z, intensity = 3, color = "#ffcf94", dist = 7) {
  const l = new PointLight(color, intensity, dist, 2);
  l.position.set(x, y, z);
  g.add(l);
  return l;
}
const glow = (color, intensity = 1.6) => new MeshStandardMaterial({ color: "#000", emissive: color, emissiveIntensity: intensity });
const BRASS = () => mat("#b8914f", 0.32, 0.85);
const BLACKMETAL = () => mat("#1f2322", 0.45, 0.6);

function put(g, mesh, x, y, z, { cast = true, receive = true, rx = 0, ry = 0, rz = 0 } = {}) {
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  g.add(mesh);
  return mesh;
}
// soft edges: real joinery is never razor sharp, and the rounded edge catches the light
const box = (g, w, h, d, m, x, y, z, o) => {
  const r = Math.min(0.012, Math.min(w, h, d) * 0.3);
  return put(g, new Mesh(r > 0.002 ? new RoundedBoxGeometry(w, h, d, 2, r) : new BoxGeometry(w, h, d), m), x, y, z, o);
};
const cyl = (g, rt, rb, h, m, x, y, z, o = {}) => put(g, new Mesh(new CylinderGeometry(rt, rb, h, o.seg || 32, 1, !!o.open), m), x, y, z, o);
const plane = (g, w, h, m, x, y, z, o = {}) => put(g, new Mesh(new PlaneGeometry(w, h), m), x, y, z, { cast: false, ...o });

// ---------- canvas textures ----------
const noise = (ctx, w, h, n, rgb, a) => {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = `rgba(${rgb},${rnd() * a})`;
    ctx.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3);
  }
};
const plasterTex = (base, rx = 4, ry = 2) =>
  canvasTex("plaster" + base, 512, 512, (c, w, h) => {
    c.fillStyle = base;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1800; i++) {
      c.fillStyle = `rgba(${rnd() > 0.5 ? "255,255,255" : "90,70,50"},${rnd() * 0.035})`;
      c.beginPath();
      c.arc(rnd() * w, rnd() * h, 2 + rnd() * 9, 0, 6.3);
      c.fill();
    }
  }, rx, ry, 1.6);

// chevron parquet (reads as herringbone from the camera)
const chevronTex = () =>
  canvasTex("chevron", 1024, 1024, (c, w, h) => {
    const C = 128, P = 64, tones = ["#a98462", "#9c7756", "#b28e6c", "#a07c5b", "#8e6c4e"];
    c.fillStyle = "#7a5636";
    c.fillRect(0, 0, w, h);
    for (let col = 0; col < w / C; col++) {
      const x0 = col * C, s = col % 2 ? 1 : -1;
      for (let y = -2 * P; y < h + 2 * P; y += P) {
        c.save();
        c.beginPath();
        const y0 = y, y1 = y + s * C;
        c.moveTo(x0, y0);
        c.lineTo(x0 + C, y1);
        c.lineTo(x0 + C, y1 + P - 2);
        c.lineTo(x0, y0 + P - 2);
        c.closePath();
        c.fillStyle = pickOf(tones);
        c.fill();
        c.clip();
        for (let k = 0; k < 6; k++) {
          c.strokeStyle = `rgba(70,45,25,${0.05 + rnd() * 0.08})`;
          c.lineWidth = 1 + rnd() * 1.5;
          const o = rnd() * P;
          c.beginPath();
          c.moveTo(x0, y0 + o);
          c.lineTo(x0 + C, y1 + o);
          c.stroke();
        }
        c.restore();
      }
    }
  }, 5, 5, 2.2);

const planksTex = () =>
  canvasTex("planks", 1024, 1024, (c, w, h) => {
    const tones = ["#c2a383", "#b79878", "#c9ab8b", "#ae8f70"], R = 96;
    for (let y = 0; y < h; y += R) {
      let x = -rnd() * 400;
      while (x < w) {
        const L = 300 + rnd() * 380;
        c.fillStyle = pickOf(tones);
        c.fillRect(x, y, L, R);
        for (let k = 0; k < 9; k++) {
          c.strokeStyle = `rgba(110,75,45,${0.04 + rnd() * 0.07})`;
          c.lineWidth = 1 + rnd() * 2;
          const yy = y + 6 + rnd() * (R - 12);
          c.beginPath();
          c.moveTo(x, yy);
          c.bezierCurveTo(x + L * 0.3, yy + rnd() * 8 - 4, x + L * 0.7, yy + rnd() * 8 - 4, x + L, yy);
          c.stroke();
        }
        c.fillStyle = "rgba(90,60,35,.35)";
        c.fillRect(x, y, 2, R);
        x += L;
      }
      c.fillStyle = "rgba(90,60,35,.3)";
      c.fillRect(0, y, w, 2);
    }
  }, 4, 5, 2.2);

const checkerTex = () =>
  canvasTex("checker", 512, 512, (c, w, h) => {
    const s = w / 4;
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        c.fillStyle = (i + j) % 2 ? "#6f8a7a" : "#efe6d6";
        c.fillRect(i * s, j * s, s, s);
      }
    noise(c, w, h, 5000, "60,50,40", 0.06);
    c.strokeStyle = "rgba(0,0,0,.12)";
    for (let i = 0; i <= 4; i++) {
      c.beginPath(); c.moveTo(i * s, 0); c.lineTo(i * s, h); c.stroke();
      c.beginPath(); c.moveTo(0, i * s); c.lineTo(w, i * s); c.stroke();
    }
  }, 12, 12, 1.2);

const marbleTex = (base = "#f2eee8", vein = "120,110,105", grid = true, key = "marble") =>
  canvasTex(key, 1024, 1024, (c, w, h) => {
    c.fillStyle = base;
    c.fillRect(0, 0, w, h);
    for (let n = 0; n < 30; n++) {
      c.strokeStyle = `rgba(${vein},${0.05 + rnd() * 0.14})`;
      c.lineWidth = 0.6 + rnd() * 2.4;
      c.beginPath();
      let x = rnd() * w, y = 0;
      c.moveTo(x, y);
      while (y < h) c.lineTo((x += (rnd() - 0.45) * 70), (y += 25 + rnd() * 40));
      c.stroke();
    }
    if (grid) {
      c.strokeStyle = "rgba(180,170,160,.55)";
      c.lineWidth = 2;
      for (let i = 0; i <= w; i += 512) {
        c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke();
        c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke();
      }
    }
  }, 4, 4);

const brickTex = () =>
  canvasTex("brick", 1024, 1024, (c, w, h) => {
    c.fillStyle = "#d9cbb8";
    c.fillRect(0, 0, w, h);
    const bh = 48, bw = 150, tones = ["#b4674a", "#a95c40", "#bf7556", "#9e5539", "#c4805f", "#ad6a4d"];
    for (let r = 0; r * bh < h; r++) {
      for (let x = r % 2 ? -bw / 2 : 0; x < w; x += bw) {
        c.fillStyle = pickOf(tones);
        c.fillRect(x + 3, r * bh + 3, bw - 6, bh - 6);
        noise(c, 0, 0, 0, "0,0,0", 0);
        c.fillStyle = `rgba(255,240,220,${rnd() * 0.12})`;
        c.fillRect(x + 3, r * bh + 3, bw - 6, 6);
      }
    }
    noise(c, w, h, 9000, "40,20,10", 0.12);
  }, 3, 1.6, -3);

// green panelled wainscot
const wainscotTex = (base) =>
  canvasTex("wain" + base, 1024, 512, (c, w, h) => {
    c.fillStyle = base;
    c.fillRect(0, 0, w, h);
    const pw = w / 4, m = 34;
    for (let i = 0; i < 4; i++) {
      const x = i * pw + m, y = m + 10, ww = pw - 2 * m, hh = h - 2 * m - 10;
      c.fillStyle = "rgba(0,0,0,.10)";
      c.fillRect(x, y, ww, hh);
      c.fillStyle = "rgba(255,255,255,.10)";
      c.fillRect(x, y, ww, 5);
      c.fillRect(x, y, 5, hh);
      c.fillStyle = "rgba(0,0,0,.22)";
      c.fillRect(x, y + hh - 5, ww, 5);
      c.fillRect(x + ww - 5, y, 5, hh);
    }
    c.fillStyle = "rgba(255,255,255,.12)";
    c.fillRect(0, 0, w, 8);
  }, 3, 1, 4);

const flutedTex = (base, key) =>
  canvasTex("flute" + key, 512, 64, (c, w, h) => {
    c.fillStyle = base;
    c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) {
      const g = c.createLinearGradient(x, 0, x + 16, 0);
      g.addColorStop(0, "rgba(0,0,0,.22)");
      g.addColorStop(0.4, "rgba(255,255,255,.12)");
      g.addColorStop(1, "rgba(0,0,0,.18)");
      c.fillStyle = g;
      c.fillRect(x, 0, 16, h);
    }
  }, 3, 1, 3);

const skyTex = (kind) =>
  canvasTex("sky" + kind, 512, 768, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#cfe0ea");
    g.addColorStop(0.65, "#f3efe4");
    g.addColorStop(1, "#e6dccb");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    if (kind === "city") {
      for (let i = 0; i < 9; i++) {
        c.fillStyle = `rgba(${150 + rnd() * 40},${150 + rnd() * 30},${150 + rnd() * 30},.55)`;
        const bw = 50 + rnd() * 80, bh = 180 + rnd() * 300;
        c.fillRect(rnd() * w - 20, h - bh, bw, bh);
      }
    }
    for (let i = 0; i < 16; i++) {
      c.fillStyle = `rgba(${90 + rnd() * 40},${130 + rnd() * 40},${90 + rnd() * 30},.75)`;
      c.beginPath();
      c.arc(rnd() * w, h - 60 - rnd() * 200, 50 + rnd() * 70, 0, 6.3);
      c.fill();
    }
  });

const artTex = (palette, key) =>
  canvasTex("art" + key, 400, 500, (c, w, h) => {
    c.fillStyle = palette[0];
    c.fillRect(0, 0, w, h);
    c.fillStyle = palette[1];
    c.beginPath();
    c.arc(w * 0.58, h * 0.36, w * 0.24, 0, 6.3);
    c.fill();
    c.fillStyle = palette[2];
    c.fillRect(w * 0.16, h * 0.52, w * 0.42, h * 0.32);
    c.fillStyle = palette[3];
    c.beginPath();
    c.moveTo(w * 0.45, h * 0.88);
    c.lineTo(w * 0.84, h * 0.88);
    c.lineTo(w * 0.84, h * 0.58);
    c.closePath();
    c.fill();
    c.strokeStyle = palette[3];
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(w * 0.12, h * 0.2);
    c.bezierCurveTo(w * 0.3, h * 0.05, w * 0.4, h * 0.4, w * 0.6, h * 0.12);
    c.stroke();
  });

const menuTex = () =>
  canvasTex("menu", 512, 640, (c, w, h) => {
    c.fillStyle = "#20262a";
    c.fillRect(0, 0, w, h);
    noise(c, w, h, 4000, "255,255,255", 0.05);
    c.fillStyle = "#f3eee4";
    c.textAlign = "center";
    c.font = "italic 64px Georgia, serif";
    c.fillText("Menü", w / 2, 92);
    c.font = "26px Georgia, serif";
    const items = ["Espresso", "Cortado", "Latte", "Filtre kahve", "Demleme çay", "Limonata", "Kruvasan", "Cheesecake"];
    c.textAlign = "left";
    items.forEach((t, i) => {
      const y = 170 + i * 54;
      c.fillText(t, 60, y);
      c.fillStyle = "rgba(243,238,228,.45)";
      for (let x = 60 + c.measureText(t).width + 12; x < w - 70; x += 12) c.fillRect(x, y - 6, 3, 3);
      c.fillStyle = "#f3eee4";
      c.fillText("•", w - 70, y);
    });
    c.strokeStyle = "#c2562b";
    c.lineWidth = 3;
    c.strokeRect(24, 24, w - 48, h - 48);
  });

const rugTex = (base, border, motif, key) =>
  canvasTex("rug" + key, 512, 512, (c, w, h) => {
    c.fillStyle = base;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = border;
    c.lineWidth = 22;
    c.strokeRect(26, 26, w - 52, h - 52);
    c.lineWidth = 4;
    c.strokeRect(54, 54, w - 108, h - 108);
    c.fillStyle = motif;
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 6; j++) {
        c.save();
        c.translate(100 + i * 62, 100 + j * 62);
        c.rotate(Math.PI / 4);
        c.fillRect(-7, -7, 14, 14);
        c.restore();
      }
    noise(c, w, h, 9000, "0,0,0", 0.06);
  }, 1, 1, 1.5);

// ---------- props ----------
function shell(g, { floor, back, sides, h = 3.3, base = "#ffffff", crown = true }) {
  plane(g, W, FRONT - B, floor, 0, 0, (B + FRONT) / 2, { rx: -Math.PI / 2, receive: true });
  plane(g, W, h, back, 0, h / 2, B, { receive: true });
  // ceiling: closes the room so light bounces back down instead of leaking to the sky
  plane(g, W, FRONT - B, mat("#f6f1e9", 0.95), 0, h, (B + FRONT) / 2, { rx: Math.PI / 2, receive: false });
  plane(g, FRONT - B, h, sides, -W / 2, h / 2, (B + FRONT) / 2, { ry: Math.PI / 2, receive: true });
  plane(g, FRONT - B, h, sides, W / 2, h / 2, (B + FRONT) / 2, { ry: -Math.PI / 2, receive: true });
  const bm = mat(base, 0.7);
  box(g, W, 0.12, 0.03, bm, 0, 0.06, B + 0.015, { cast: false });
  box(g, 0.03, 0.12, FRONT - B, bm, -W / 2 + 0.015, 0.06, (B + FRONT) / 2, { cast: false });
  box(g, 0.03, 0.12, FRONT - B, bm, W / 2 - 0.015, 0.06, (B + FRONT) / 2, { cast: false });
  if (crown) {
    box(g, W, 0.1, 0.06, bm, 0, h - 0.05, B + 0.03, { cast: false });
    box(g, 0.06, 0.1, FRONT - B, bm, -W / 2 + 0.03, h - 0.05, (B + FRONT) / 2, { cast: false });
    box(g, 0.06, 0.1, FRONT - B, bm, W / 2 - 0.03, h - 0.05, (B + FRONT) / 2, { cast: false });
  }
}

/** Potted plant. kind: "bush" | "palm" | "tall" */
function plant(g, x, z, s = 1, kind = "bush", pot = "#e9e1d4") {
  const p = new Group();
  const potH = kind === "bush" ? 0.42 : 0.55;
  const pm = mat(pot, 0.75);
  put(p, new Mesh(new CylinderGeometry(0.22, 0.17, potH, 32), pm), 0, potH / 2, 0);
  put(p, new Mesh(new CylinderGeometry(0.2, 0.2, 0.02, 24), mat("#4b3a2a", 1)), 0, potH - 0.03, 0, { cast: false });
  const leaf = new SphereGeometry(1, 10, 6);
  const leafM = mat(kind === "palm" ? "#5d8452" : "#7fa173", 0.7);
  const n = kind === "bush" ? 120 : kind === "palm" ? 26 : 70;
  const inst = new InstancedMesh(leaf, leafM, n);
  inst.castShadow = true;
  const o = new Object3D();
  for (let i = 0; i < n; i++) {
    const a = rnd() * 6.3;
    if (kind === "palm") {
      const r = 0.18 + rnd() * 0.25, y = potH + 0.8 + rnd() * 0.9;
      o.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      o.rotation.set(0, -a, -0.5 - rnd() * 0.6);
      o.scale.set(0.42, 0.012, 0.09);
    } else if (kind === "tall") {
      const r = rnd() * 0.3, y = potH + 0.3 + rnd() * 1.3;
      o.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      o.rotation.set(rnd() - 0.5, rnd() * 6.3, rnd() - 0.5);
      o.scale.set(0.14, 0.02, 0.09);
    } else {
      const r = rnd() * 0.34, y = potH + 0.15 + rnd() * 0.7;
      o.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      o.rotation.set(rnd() - 0.5, rnd() * 6.3, rnd() - 0.5);
      o.scale.setScalar(0.8 + rnd() * 0.6).multiply({ x: 0.1, y: 0.014, z: 0.045 });
    }
    o.updateMatrix();
    inst.setMatrixAt(i, o.matrix);
  }
  p.add(inst);
  if (kind !== "bush") put(p, new Mesh(new CylinderGeometry(0.015, 0.025, kind === "palm" ? 1.6 : 1.4, 6), mat("#6d5a45")), 0, potH + 0.7, 0);
  p.position.set(x, 0, z);
  p.scale.setScalar(s);
  g.add(p);
  return p;
}

function windowAt(g, x, y, z, w, h, { ry = 0, frame = "#22302a", kind = "trees", arch = false } = {}) {
  const wg = new Group();
  const sky = new MeshBasicMaterial({ map: skyTex(kind), toneMapped: false });
  sky.color = new Color(1.05, 1.03, 1.0);
  if (arch) {
    const shp = archShape(w, h);
    const geo = new ShapeGeometry(shp, 32);
    // map UVs to 0..1
    const pos = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h);
    put(wg, new Mesh(geo, sky), 0, -h / 2, 0, { cast: false });
  } else plane(wg, w, h, sky, 0, 0, 0);
  const fm = mat(frame, 0.5, 0.3);
  const t = 0.06;
  if (!arch) {
    box(wg, w + t, t, 0.08, fm, 0, h / 2, 0.02, { cast: false });
    box(wg, w + t, t * 1.6, 0.14, fm, 0, -h / 2, 0.05, { cast: false });
  } else box(wg, w + t, t * 1.6, 0.14, fm, 0, -h / 2, 0.05, { cast: false });
  box(wg, t, h, 0.08, fm, -w / 2, 0, 0.02, { cast: false });
  box(wg, t, h, 0.08, fm, w / 2, 0, 0.02, { cast: false });
  box(wg, 0.03, h, 0.05, fm, 0, 0, 0.02, { cast: false });
  for (let k = 1; k < 3; k++) box(wg, w, 0.03, 0.05, fm, 0, -h / 2 + (h * k) / 3, 0.02, { cast: false });
  if (arch) {
    const ring = new Mesh(new TorusGeometry(w / 2, t / 2, 8, 48, Math.PI), fm);
    put(wg, ring, 0, h / 2 - w / 2, 0.02, { cast: false });
  }
  wg.position.set(x, y, z);
  wg.rotation.y = ry;
  g.add(wg);
  return wg;
}

function archShape(w, h) {
  const s = new Shape();
  s.moveTo(-w / 2, 0);
  s.lineTo(-w / 2, h - w / 2);
  s.absarc(0, h - w / 2, w / 2, Math.PI, 0, true);
  s.lineTo(w / 2, 0);
  s.lineTo(-w / 2, 0);
  return s;
}

/** A soft curtain panel with folds. */
function curtain(g, x, z, w, h, color, ry = 0) {
  const geo = new PlaneGeometry(w, h, 40, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 22) * 0.035 + Math.sin(pos.getX(i) * 7) * 0.02);
  geo.computeVertexNormals();
  const m = new MeshStandardMaterial({ color, roughness: 0.95, side: DoubleSide });
  put(g, new Mesh(geo, m), x, h / 2 + 0.02, z, { ry, cast: false });
  return m;
}

function rod(g, x, y, z, len, ry = 0) {
  const m = BRASS();
  put(g, new Mesh(new CylinderGeometry(0.015, 0.015, len, 10), m), x, y, z, { rz: Math.PI / 2, ry, cast: false });
}

function pendantDome(g, x, z, { y = 1.9, top = 3.3, r = 0.26, color = "#1f4a3a" } = {}) {
  cyl(g, 0.006, 0.006, top - y, mat("#222"), x, (top + y) / 2, z, { cast: false, seg: 6 });
  const shade = new Mesh(new SphereGeometry(r, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), new MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.3, side: DoubleSide }));
  put(g, shade, x, y - r * 0.35, z, { cast: false });
  put(g, new Mesh(new SphereGeometry(r * 0.32, 16, 10), glow("#ffd7a0", 2.2)), x, y - r * 0.42, z, { cast: false });
  put(g, new Mesh(new CircleGeometry(r * 0.96, 32), glow("#ffcf94", 0.9)), x, y - r * 0.36, z, { rx: Math.PI / 2, cast: false });
  lamp(g, x, y - r * 0.6, z, 4.5);
}

function globeLamp(g, x, z, { y = 2.2, top = 3.3, r = 0.17, light = true } = {}) {
  if (light) lamp(g, x, y - r - 0.05, z, 3, "#ffe2b8");
  cyl(g, 0.006, 0.006, top - y - r, mat("#222"), x, (top + y + r) / 2, z, { cast: false, seg: 6 });
  cyl(g, 0.035, 0.035, 0.05, BRASS(), x, y + r, z, { cast: false });
  put(g, new Mesh(new SphereGeometry(r, 32, 20), glow("#fff0d6", 1.5)), x, y, z, { cast: false });
}

function sconce(g, x, y, z, ry = 0) {
  const s = new Group();
  put(s, new Mesh(new CylinderGeometry(0.05, 0.05, 0.02, 24), BRASS()), 0, 0, 0.01, { rx: Math.PI / 2, cast: false });
  put(s, new Mesh(new CylinderGeometry(0.01, 0.01, 0.16, 8), BRASS()), 0, 0, 0.09, { rx: Math.PI / 2, cast: false });
  put(s, new Mesh(new CylinderGeometry(0.06, 0.1, 0.16, 24, 1, true), new MeshStandardMaterial({ color: "#f6e9d3", emissive: "#ffd9a3", emissiveIntensity: 0.9, side: DoubleSide })), 0, 0.07, 0.17, { cast: false });
  s.position.set(x, y, z);
  s.rotation.y = ry;
  g.add(s);
  lamp(s, 0, 0.12, 0.3, 1.2, "#ffd29a", 3.5);
}

function framedArt(g, x, y, z, w, h, tex, ry = 0, frame = "#b8914f") {
  const f = new Group();
  put(f, new Mesh(new BoxGeometry(w + 0.08, h + 0.08, 0.04), frame === "#b8914f" ? BRASS() : mat(frame, 0.5)), 0, 0, 0, { cast: false });
  put(f, new Mesh(new PlaneGeometry(w, h), mat("#ffffff", 0.9, 0, tex)), 0, 0, 0.021, { cast: false });
  f.position.set(x, y, z);
  f.rotation.y = ry;
  g.add(f);
}

function roundMirror(g, x, y, z, r, ry = 0) {
  const m = new Group();
  put(m, new Mesh(new CircleGeometry(r, 48), new MeshStandardMaterial({ color: "#dfe3e0", metalness: 1, roughness: 0.06 })), 0, 0, 0.012, { cast: false });
  put(m, new Mesh(new TorusGeometry(r, 0.025, 12, 64), BRASS()), 0, 0, 0.012, { cast: false });
  m.position.set(x, y, z);
  m.rotation.y = ry;
  g.add(m);
}

/** Row of instanced items on a shelf: [{w,h,d,color}] generated by fn. */
function instRow(g, geo, count, fn, m) {
  const inst = new InstancedMesh(geo, m, count);
  const o = new Object3D();
  const c = new Color();
  for (let i = 0; i < count; i++) {
    const r = fn(i, o, c);
    o.updateMatrix();
    inst.setMatrixAt(i, o.matrix);
    inst.setColorAt(i, r || c);
  }
  inst.castShadow = true;
  inst.receiveShadow = true;
  g.add(inst);
  return inst;
}

function books(g, x0, x1, y, z, depth = 0.22, ry = 0) {
  const tones = ["#1f4a3a", "#c2562b", "#e8dfd2", "#8c7b6b", "#2b3a55", "#d9a79b", "#b8914f", "#5b635d", "#f1eae0"];
  const list = [];
  let x = x0;
  while (x < x1 - 0.03) {
    const w = 0.025 + rnd() * 0.035;
    if (rnd() < 0.08) x += 0.06 + rnd() * 0.1;
    list.push([x + w / 2, w, 0.18 + rnd() * 0.1]);
    x += w + 0.002;
  }
  const grp = new Group();
  instRow(grp, new BoxGeometry(1, 1, 1), list.length, (i, o, c) => {
    const [bx, bw, bh] = list[i];
    o.position.set(bx, y + bh / 2, 0);
    o.scale.set(bw, bh, depth * (0.8 + rnd() * 0.2));
    o.rotation.set(0, 0, rnd() < 0.06 ? 0.2 : 0);
    c.set(pickOf(tones));
  }, mat("#ffffff", 0.8));
  grp.position.z = z;
  grp.rotation.y = ry;
  g.add(grp);
}

function vase(g, x, y, z, h = 0.34, color = "#e8dfd2") {
  const pts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    pts.push(new Vector2(0.05 + Math.sin(t * Math.PI) * 0.07 + (t > 0.85 ? (t - 0.85) * 0.25 : 0), t * h));
  }
  put(g, new Mesh(new LatheGeometry(pts, 28), mat(color, 0.45)), x, y, z);
}

function stool(g, x, z, h = 0.76, seatColor = "#1f4a3a") {
  cyl(g, 0.19, 0.18, 0.07, mat(seatColor, 0.6), x, h, z);
  const m = BRASS();
  for (let k = 0; k < 4; k++) {
    const a = k * (Math.PI / 2) + Math.PI / 4;
    cyl(g, 0.014, 0.016, h, m, x + Math.cos(a) * 0.12, h / 2, z + Math.sin(a) * 0.12, { seg: 8, rx: Math.sin(a) * 0.1, rz: -Math.cos(a) * 0.1 });
  }
  put(g, new Mesh(new TorusGeometry(0.15, 0.01, 8, 32), m), x, h * 0.35, z, { rx: Math.PI / 2 });
}

// ---------- rooms ----------
function restaurant(g) {
  const plaster = mat("#ffffff", 0.95, 0, plasterTex("#efe3d0"));
  shell(g, { floor: mat("#e8ddd0", 0.6, 0, chevronTex()), back: plaster, sides: plaster, base: "#16352a" });
  // green wainscot all round (1.15 m) with a brass-capped rail
  const wain = mat("#ffffff", 0.7, 0, wainscotTex("#1f4a3a"));
  const wainSide = mat("#ffffff", 0.7, 0, wainscotTex("#1f4a3a"));
  wainSide.map.repeat.set(3.5, 1);
  plane(g, W, 1.15, wain, 0, 0.575, B + 0.012);
  plane(g, FRONT - B, 1.15, wainSide, -W / 2 + 0.012, 0.575, (B + FRONT) / 2, { ry: Math.PI / 2 });
  plane(g, FRONT - B, 1.15, wainSide, W / 2 - 0.012, 0.575, (B + FRONT) / 2, { ry: -Math.PI / 2 });
  const rail = BRASS();
  box(g, W, 0.035, 0.05, rail, 0, 1.17, B + 0.025, { cast: false });
  box(g, 0.05, 0.035, FRONT - B, rail, -W / 2 + 0.025, 1.17, (B + FRONT) / 2, { cast: false });
  box(g, 0.05, 0.035, FRONT - B, rail, W / 2 - 0.025, 1.17, (B + FRONT) / 2, { cast: false });

  // two tall windows with linen curtains, art between them, sconces
  for (const x of [-2.9, 2.9]) {
    windowAt(g, x, 2.15, B + 0.02, 1.3, 1.8, { kind: "city", frame: "#16352a" });
    curtain(g, x - 0.95, B + 0.12, 0.55, 3.05, "#c9b79c");
    curtain(g, x + 0.95, B + 0.12, 0.55, 3.05, "#c9b79c");
    rod(g, x, 3.1, B + 0.12, 2.6);
  }
  framedArt(g, 0, 2.1, B + 0.03, 1.1, 1.38, artTex(["#efe6d8", "#c2562b", "#1f4a3a", "#b8914f"], "r1"));
  sconce(g, -1.15, 2.2, B + 0.01);
  sconce(g, 1.15, 2.2, B + 0.01);

  // bar along the right wall: counter, brass foot rail, back shelf with bottles, stools
  const bx = 4.62;
  const wood = mat("#ffffff", 0.55, 0, flutedTex("#4a2f22", "bar"));
  wood.map.repeat.set(6, 1);
  box(g, 0.62, 1.04, 3.6, wood, bx - 0.1, 0.52, -0.6);
  box(g, 0.74, 0.05, 3.7, mat("#ffffff", 0.18, 0, marbleTex("#efe9e1", "120,110,105", false, "barmarble")), bx - 0.14, 1.065, -0.6);
  cyl(g, 0.02, 0.02, 3.6, BRASS(), bx - 0.5, 0.2, -0.6, { rx: Math.PI / 2, seg: 10 });
  const shelfM = mat("#2b2019", 0.6);
  for (const y of [1.5, 1.95, 2.4]) {
    box(g, 0.26, 0.04, 3.4, shelfM, W / 2 - 0.13, y, -0.6, { cast: false });
    instRow(g, new CylinderGeometry(0.035, 0.035, 1, 12), 22, (i, o, c) => {
      const h = 0.22 + rnd() * 0.12;
      o.position.set(W / 2 - 0.13, y + 0.02 + h / 2, -2.2 + i * 0.146 + rnd() * 0.02);
      o.scale.set(1, h, 1);
      c.set(pickOf(["#3c5a3a", "#6b2f1f", "#d9b56a", "#2a2a2a", "#9a6b3a", "#cfd8cf", "#7a1f2a"]));
    }, mat("#ffffff", 0.15, 0.1));
  }
  box(g, 0.02, 1.4, 3.5, new MeshStandardMaterial({ color: "#c9cfcc", metalness: 1, roughness: 0.15 }), W / 2 - 0.01, 2, -0.6, { cast: false });
  for (const z of [-1.9, -1.05, -0.2, 0.65]) stool(g, bx - 0.75, z, 0.76, "#c2562b");

  // waiter station + plants on the left wall
  const side = mat("#ffffff", 0.6, 0, flutedTex("#2b4a3c", "station"));
  box(g, 0.48, 0.92, 1.8, side, -W / 2 + 0.26, 0.46, -1.2);
  box(g, 0.52, 0.04, 1.86, mat("#ffffff", 0.2, 0, marbleTex("#efe9e1", "120,110,105", false, "barmarble")), -W / 2 + 0.26, 0.94, -1.2);
  for (let k = 0; k < 6; k++) cyl(g, 0.045, 0.04, 0.09, mat("#f7f3ec", 0.3), -W / 2 + 0.2, 1.005, -1.9 + k * 0.12, { seg: 16 });
  vase(g, -W / 2 + 0.28, 0.96, -0.55, 0.32, "#c2562b");
  framedArt(g, -W / 2 + 0.03, 2.1, -1.2, 0.9, 1.1, artTex(["#f1eae0", "#1f4a3a", "#c9b79c", "#c2562b"], "r2"), Math.PI / 2);
  plant(g, -4.35, B + 0.55, 1.2, "tall");
  plant(g, -4.4, 2.4, 1.05, "bush", "#1f4a3a");

  // pendant domes over the preset tables
  for (const [x, z] of [[-2.15, -0.5], [2.15, -0.5]]) pendantDome(g, x, z, { y: 2.05, color: "#1f4a3a" });
  return { bg: "#efe3d0", key: [-2.5, 6, 3.5], ki: 3.4, hi: 0.3, env: 0.55, zone: { x: 3.0, z0: -1.4, z1: 3.2 } };
}

function cafe(g) {
  const wall = mat("#ffffff", 0.95, 0, plasterTex("#f0e4d4"));
  shell(g, { floor: mat("#ece6dc", 0.5, 0, checkerTex()), back: mat("#ffffff", 0.95, 0, brickTex()), sides: wall, base: "#2f4a3e" });

  // floating shelves with cups, jars and small plants on the brick wall
  const oak = mat("#b98b5e", 0.55);
  for (const [x0, y] of [[-3.9, 1.55], [-3.9, 2.05]]) {
    box(g, 2.0, 0.05, 0.26, oak, x0 + 1.0, y, B + 0.13);
    for (let k = 0; k < 7; k++) {
      const x = x0 + 0.15 + k * 0.27;
      if (k % 3 === 1) {
        cyl(g, 0.07, 0.07, 0.2, new MeshStandardMaterial({ color: "#e8f0ee", roughness: 0.05, transparent: true, opacity: 0.45 }), x, y + 0.125, B + 0.13, { seg: 20 });
        cyl(g, 0.065, 0.065, 0.12, mat(pickOf(["#6b4a2f", "#d8c09a", "#3c2a1c"]), 0.9), x, y + 0.085, B + 0.13, { seg: 20 });
      } else if (k % 3 === 2) {
        cyl(g, 0.055, 0.045, 0.09, mat(pickOf(["#f7f3ec", "#1f4a3a", "#c2562b"]), 0.3), x, y + 0.07, B + 0.13, { seg: 20 });
        cyl(g, 0.055, 0.045, 0.09, mat("#f7f3ec", 0.3), x + 0.09, y + 0.07, B + 0.13, { seg: 20 });
      } else plant(g, x, B + 0.13, 0.32, "bush", "#c2562b").position.setY(y + 0.025);
    }
  }
  // chalk menu board
  framedArt(g, 0.2, 1.95, B + 0.04, 1.2, 1.5, menuTex(), 0, "#6b4a2f");
  // round neon-ish sign
  const ring = new Mesh(new TorusGeometry(0.34, 0.025, 12, 64), glow("#ff9d6e", 2.2));
  put(g, ring, 2.2, 2.35, B + 0.06, { cast: false });
  put(g, new Mesh(new TorusGeometry(0.2, 0.02, 12, 48, Math.PI), glow("#ffe0b0", 2)), 2.2, 2.27, B + 0.06, { cast: false, rz: Math.PI });
  // big left window with a bench under it
  windowAt(g, -W / 2 + 0.02, 1.85, 0.2, 2.8, 1.9, { ry: Math.PI / 2, kind: "trees", frame: "#2f4a3e" });
  box(g, 0.45, 0.45, 2.8, mat("#ffffff", 0.6, 0, flutedTex("#b98b5e", "bench")), -W / 2 + 0.24, 0.225, 0.2);
  box(g, 0.42, 0.08, 2.76, mat("#c2562b", 0.95), -W / 2 + 0.24, 0.49, 0.2);
  plant(g, -4.45, B + 0.5, 1.15, "palm", "#e9e1d4");

  // pastry counter on the right: base, glass vitrine with cakes, espresso machine
  const cx = 4.5;
  box(g, 0.75, 0.95, 3.2, mat("#ffffff", 0.6, 0, flutedTex("#2f4a3e", "counter")), cx, 0.475, -0.9);
  box(g, 0.82, 0.05, 3.3, mat("#ffffff", 0.25, 0, marbleTex("#f4efe8", "120,110,105", false, "barmarble")), cx - 0.03, 0.975, -0.9);
  const glass = new MeshStandardMaterial({ color: "#e9f2f0", roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.22 });
  box(g, 0.6, 0.42, 1.5, glass, cx, 1.21, -0.1, { cast: false });
  box(g, 0.6, 0.02, 1.5, BRASS(), cx, 1.42, -0.1, { cast: false });
  for (let k = 0; k < 5; k++) {
    const z = -0.7 + k * 0.3;
    cyl(g, 0.11, 0.11, 0.015, mat("#f7f3ec", 0.3), cx, 1.01, z, { seg: 24 });
    cyl(g, 0.09, 0.09, 0.08, mat(pickOf(["#e9c9a1", "#6b3f2a", "#f1d9d2", "#d99a5b"]), 0.8), cx, 1.06, z, { seg: 24 });
  }
  box(g, 0.45, 0.45, 0.6, new MeshStandardMaterial({ color: "#c9cfcc", metalness: 0.9, roughness: 0.25 }), cx + 0.05, 1.225, -1.95);
  box(g, 0.46, 0.06, 0.62, mat("#c2562b", 0.5), cx + 0.05, 1.47, -1.95);
  for (const z of [-2.1, -1.8]) cyl(g, 0.035, 0.035, 0.12, BRASS(), cx - 0.22, 1.15, z, { rz: Math.PI / 2, seg: 12 });
  for (let k = 0; k < 4; k++) cyl(g, 0.04, 0.035, 0.06, mat("#f7f3ec", 0.3), cx + 0.05 + (k % 2) * 0.1 - 0.05, 1.53, -2.1 + k * 0.1, { seg: 16 });
  // shelf with jars above the counter
  box(g, 0.3, 0.04, 2.4, oak, W / 2 - 0.15, 2.05, -0.9, { cast: false });
  instRow(g, new CylinderGeometry(0.06, 0.06, 1, 16), 12, (i, o, c) => {
    const h = 0.14 + rnd() * 0.08;
    o.position.set(W / 2 - 0.15, 2.07 + h / 2, -2.0 + i * 0.2);
    o.scale.set(1, h, 1);
    c.set(pickOf(["#d8c09a", "#6b4a2f", "#efe6d6", "#9fb08f"]));
  }, mat("#ffffff", 0.3));
  // globe pendants
  for (const [x, z] of [[-2.2, -0.7], [2.1, 0.2], [cx - 0.1, -1.0]]) globeLamp(g, x, z, { y: x === cx - 0.1 ? 2.25 : 2.15 });
  return { bg: "#f0e4d4", key: [-3, 6, 3], ki: 3.5, hi: 0.32, env: 0.59, zone: { x: 3.1, z0: -1.5, z1: 3.2 } };
}

function lobby(g) {
  const H = 3.9;
  const wall = mat("#ffffff", 0.95, 0, plasterTex("#ece2d4"));
  shell(g, { floor: mat("#ffffff", 0.18, 0, marbleTex()), back: wall, sides: wall, h: H, base: "#d6c7b1" });
  // three arched niches lit from inside, a mirror in the middle one, columns between.
  // The mirror is lightly bronzed and polished smooth: a slightly rough one spreads the sun's
  // highlight over its whole face and reads as a white, glowing doorway in the rendered photo.
  const niche = mat("#d9c7ad", 0.9);
  for (const x of [-3, 0, 3]) {
    put(g, new Mesh(new ShapeGeometry(archShape(1.7, 3.0), 40), niche), x, 0, B + 0.006, { cast: false });
    put(g, new Mesh(new ShapeGeometry(archShape(1.5, 2.88), 40), glow("#f6d8a8", 0.32)), x, 0.0, B + 0.008, { cast: false });
    const trim = new Mesh(new TorusGeometry(0.85, 0.03, 8, 48, Math.PI), BRASS());
    put(g, trim, x, 3.0 - 0.85, B + 0.03, { cast: false });
    box(g, 0.03, 2.15, 0.05, BRASS(), x - 0.85, 1.075, B + 0.03, { cast: false });
    box(g, 0.03, 2.15, 0.05, BRASS(), x + 0.85, 1.075, B + 0.03, { cast: false });
  }
  put(g, new Mesh(new ShapeGeometry(archShape(1.1, 2.3), 40), new MeshStandardMaterial({ color: "#a89f90", metalness: 1, roughness: 0.02 })), 0, 0.35, B + 0.015, { cast: false });
  for (const x of [-3, 3]) {
    box(g, 0.5, 0.9, 0.32, mat("#ffffff", 0.3, 0, marbleTex("#efe9e1", "120,110,105", false, "barmarble")), x, 0.45, B + 0.18);
    vase(g, x, 0.9, B + 0.18, 0.55, x < 0 ? "#1f4a3a" : "#c2562b");
    // dried branches
    instRow(g, new CylinderGeometry(0.004, 0.006, 1, 5), 9, (i, o, c) => {
      o.position.set(x + (rnd() - 0.5) * 0.1, 1.75, B + 0.18 + (rnd() - 0.5) * 0.1);
      o.rotation.set((rnd() - 0.5) * 0.6, 0, (rnd() - 0.5) * 0.8);
      o.scale.set(1, 0.9 + rnd() * 0.4, 1);
      c.set("#8a6a4a");
    }, mat("#ffffff", 0.9));
  }
  for (const x of [-1.5, 1.5]) {
    cyl(g, 0.17, 0.17, H - 0.4, mat("#f6f1ea", 0.4), x, H / 2, B + 0.3, { seg: 40 });
    box(g, 0.5, 0.2, 0.5, mat("#ece4d8", 0.5), x, 0.1, B + 0.3);
    box(g, 0.5, 0.2, 0.5, mat("#ece4d8", 0.5), x, H - 0.1, B + 0.3);
  }
  // reception desk on the left wall
  const dz = -0.8;
  box(g, 0.75, 1.08, 2.6, mat("#ffffff", 0.5, 0, flutedTex("#1f4a3a", "desk")), -W / 2 + 0.6, 0.54, dz);
  box(g, 0.85, 0.05, 2.7, mat("#ffffff", 0.2, 0, marbleTex("#efe9e1", "120,110,105", false, "barmarble")), -W / 2 + 0.58, 1.105, dz);
  box(g, 0.04, 0.05, 2.7, BRASS(), -W / 2 + 0.98, 1.08, dz, { cast: false });
  cyl(g, 0.07, 0.09, 0.04, BRASS(), -W / 2 + 0.55, 1.15, dz - 0.8, { seg: 20 });
  put(g, new Mesh(new SphereGeometry(0.1, 20, 12), glow("#fff0d6", 1.2)), -W / 2 + 0.55, 1.4, dz - 0.8, { cast: false });
  cyl(g, 0.012, 0.012, 0.26, BRASS(), -W / 2 + 0.55, 1.28, dz - 0.8, { seg: 8 });
  vase(g, -W / 2 + 0.55, 1.13, dz + 0.9, 0.3, "#f7f3ec");
  framedArt(g, -W / 2 + 0.03, 2.4, dz, 2.2, 1.1, artTex(["#efe6d8", "#1f4a3a", "#c9b79c", "#b8914f"], "lb1"), Math.PI / 2);
  // console + mirror on the right wall
  box(g, 0.4, 0.04, 1.6, mat("#ffffff", 0.25, 0, marbleTex("#2c2c2a", "220,210,200", false, "darkmarble")), W / 2 - 0.22, 0.84, -1.0);
  for (const z of [-1.7, -0.3]) box(g, 0.3, 0.82, 0.04, BRASS(), W / 2 - 0.22, 0.41, z);
  vase(g, W / 2 - 0.22, 0.86, -1.3, 0.42, "#c2562b");
  books(g, W / 2 - 0.35, W / 2 - 0.08, 0.86, -0.6, 0.28);
  roundMirror(g, W / 2 - 0.02, 1.95, -1.0, 0.55, -Math.PI / 2);
  // chandelier
  const ch = new Group();
  for (const [r, y] of [[0.75, 0], [0.5, 0.28], [0.28, 0.5]]) {
    put(ch, new Mesh(new TorusGeometry(r, 0.018, 8, 64), BRASS()), 0, y, 0, { rx: Math.PI / 2, cast: false });
    const n = Math.round(r * 18);
    instRow(ch, new SphereGeometry(0.035, 10, 8), n, (i, o) => {
      const a = (i / n) * Math.PI * 2;
      o.position.set(Math.cos(a) * r, y + 0.05, Math.sin(a) * r);
    }, glow("#ffe2b0", 2.2));
  }
  cyl(ch, 0.008, 0.008, 1.1, BRASS(), 0, 1.05, 0, { seg: 6, cast: false });
  lamp(ch, 0, -0.1, 0, 9, "#ffe2b0", 9);
  ch.position.set(0, H - 1.6, -0.4);
  g.add(ch);
  // round rug and big plants
  put(g, new Mesh(new CircleGeometry(2.1, 72), mat("#ffffff", 1, 0, rugTex("#e8dccb", "#1f4a3a", "#b8914f", "lobby"))), 0, 0.006, -0.3, { rx: -Math.PI / 2, cast: false });
  plant(g, -4.45, B + 0.55, 1.35, "palm", "#1f4a3a");
  plant(g, 4.45, B + 0.55, 1.35, "palm", "#1f4a3a");
  plant(g, 4.5, 1.6, 1.1, "tall", "#e9e1d4");
  return { bg: "#ece2d4", key: [-2.5, 6.5, 3], ki: 3.2, hi: 0.32, env: 0.59, zone: { x: 3.4, z0: -1.6, z1: 3.2 } };
}

function home(g) {
  const wall = mat("#ffffff", 0.95, 0, plasterTex("#f2ebe0"));
  shell(g, { floor: mat("#e8ddd0", 0.55, 0, planksTex()), back: wall, sides: wall, base: "#f7f2ea" });
  box(g, W, 0.03, 0.03, mat("#f7f2ea", 0.6), 0, 2.4, B + 0.015, { cast: false }); // picture rail
  // sideboard with fluted doors, lamp, books, vase; round mirror above
  const sb = mat("#ffffff", 0.55, 0, flutedTex("#a87b50", "sideboard"));
  box(g, 2.0, 0.72, 0.45, sb, -1.6, 0.46, B + 0.24);
  box(g, 2.04, 0.04, 0.48, mat("#8c6440", 0.45), -1.6, 0.84, B + 0.24);
  for (const x of [-2.5, -0.7]) box(g, 0.04, 0.12, 0.04, mat("#3a2a1e", 0.5), x, 0.06, B + 0.38);
  roundMirror(g, -1.6, 1.75, B + 0.01, 0.5);
  // table lamp
  cyl(g, 0.09, 0.12, 0.34, mat("#c2562b", 0.35), -2.3, 1.03, B + 0.24, { seg: 24 });
  cyl(g, 0.13, 0.2, 0.24, new MeshStandardMaterial({ color: "#f6ecdc", emissive: "#ffd9a3", emissiveIntensity: 0.6, roughness: 0.9, side: DoubleSide }), -2.3, 1.32, B + 0.24, { open: true, cast: false });
  books(g, -1.5, -1.05, 0.86, B + 0.24, 0.2);
  vase(g, -0.85, 0.86, B + 0.24, 0.36, "#1f4a3a");
  // window with sheer + heavy curtains on the right of the back wall
  windowAt(g, 2.2, 1.75, B + 0.02, 2.0, 2.1, { kind: "trees", frame: "#f7f2ea" });
  const sheer = curtain(g, 2.2, B + 0.1, 2.0, 2.95, "#fbf6ee");
  sheer.transparent = true;
  sheer.opacity = 0.42;
  curtain(g, 0.95, B + 0.14, 0.6, 3.0, "#1f4a3a");
  curtain(g, 3.45, B + 0.14, 0.6, 3.0, "#1f4a3a");
  rod(g, 2.2, 3.05, B + 0.14, 3.2);
  // bookcase against the left wall
  const bcx = -W / 2 + 0.2, bcz = -0.2, sw = mat("#f4eee5", 0.6);
  box(g, 0.36, 2.4, 0.04, sw, bcx, 1.2, bcz - 0.8);
  box(g, 0.36, 2.4, 0.04, sw, bcx, 1.2, bcz + 0.8);
  box(g, 0.02, 2.4, 1.6, mat("#e7dccb", 0.8), -W / 2 + 0.03, 1.2, bcz, { cast: false });
  for (const y of [0.05, 0.5, 0.95, 1.4, 1.85, 2.38]) box(g, 0.36, 0.04, 1.6, sw, bcx, y, bcz);
  for (const [k, y] of [0.07, 0.52, 0.97, 1.42, 1.87].entries()) {
    const grp = new Group();
    books(grp, -0.76, k === 2 ? 0.2 : 0.74, y, 0, 0.26);
    grp.position.set(bcx, 0, bcz);
    grp.rotation.y = Math.PI / 2;
    g.add(grp);
    if (k === 2) vase(g, bcx, y + 0.02, bcz - 0.5, 0.26, "#c2562b");
  }
  // floor lamp, plants, art
  const fl = -W / 2 + 0.45;
  cyl(g, 0.16, 0.18, 0.03, mat("#1f2322", 0.4), fl, 0.015, 2.2);
  cyl(g, 0.013, 0.013, 1.55, BLACKMETAL(), fl, 0.8, 2.2, { seg: 8 });
  cyl(g, 0.18, 0.24, 0.3, new MeshStandardMaterial({ color: "#efe3cf", emissive: "#ffd9a3", emissiveIntensity: 0.55, roughness: 0.9, side: DoubleSide }), fl, 1.68, 2.2, { open: true, cast: false });
  lamp(g, fl, 1.55, 2.2, 1.6, "#ffd29a", 4);
  lamp(g, -2.3, 1.25, B + 0.35, 1.2, "#ffd29a", 3.5);
  framedArt(g, W / 2 - 0.03, 1.8, -0.6, 1.0, 1.25, artTex(["#f1eae0", "#c2562b", "#1f4a3a", "#d9c6a5"], "h1"), -Math.PI / 2, "#2b2019");
  framedArt(g, W / 2 - 0.03, 1.95, 0.75, 0.6, 0.75, artTex(["#e8dfd2", "#1f4a3a", "#c9b79c", "#b44d24"], "h2"), -Math.PI / 2, "#2b2019");
  plant(g, -4.45, B + 0.45, 1.25, "tall", "#c2562b");
  plant(g, 4.5, B + 0.55, 1.05, "bush", "#e9e1d4");
  plant(g, 4.45, 2.4, 1.2, "palm", "#e9e1d4");
  // rug under the table and a ring pendant
  plane(g, 3.6, 2.6, mat("#ffffff", 1, 0, rugTex("#e9dcc6", "#c2562b", "#1f4a3a", "home")), 0, 0.006, -0.3, { rx: -Math.PI / 2 });
  const ring = new Group();
  put(ring, new Mesh(new TorusGeometry(0.42, 0.03, 12, 72), glow("#ffe3b8", 1.6)), 0, 0, 0, { rx: Math.PI / 2, cast: false });
  put(ring, new Mesh(new TorusGeometry(0.42, 0.04, 12, 72, Math.PI * 2), BRASS()), 0, 0.03, 0, { rx: Math.PI / 2, cast: false });
  for (const a of [0, 2.1, 4.2]) cyl(ring, 0.004, 0.004, 1.2, mat("#222"), Math.cos(a) * 0.42, 0.62, Math.sin(a) * 0.42, { seg: 4, cast: false });
  lamp(ring, 0, -0.15, 0, 5, "#ffe3b8");
  ring.position.set(0, 2.05, -0.3);
  g.add(ring);
  return { bg: "#f2ebe0", key: [3, 6, 3.5], ki: 3.2, hi: 0.32, env: 0.59, zone: { x: 3.3, z0: -1.5, z1: 3.2 } };
}

const BUILDERS = { restaurant, cafe, lobby, home };
export const ROOM_NAMES = Object.keys(BUILDERS);

/** Build a furnished space; returns the environment record the viewer expects. */
export function buildRoom(name) {
  seed = 7 + name.length * 31;
  const g = new Group();
  const env = (BUILDERS[name] || BUILDERS.restaurant)(g);
  return { g, back: B, az: [-0.85, 0.85], lift: 0.008, ...env };
}
