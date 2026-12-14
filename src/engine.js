// Expo 3D engine (three.js): loaded on demand by product and room pages only.
import {
  DoubleSide as rn, RepeatWrapping as Cn, SRGBColorSpace as vt, PlaneGeometry as Dn,
  MeshStandardMaterial as pn, Box3 as Zt, Vector3 as T, Group as Et, Mesh as Te,
  BoxGeometry as In, CanvasTexture as Ps, CylinderGeometry as Hi, SphereGeometry as Va,
  InstancedMesh as Rs, Object3D as mt, Shape as Is, ShadowMaterial as Ga,
  ShapeGeometry as Ls, CircleGeometry as za, MeshBasicMaterial as It, WebGLRenderer as Ts,
  NeutralToneMapping as Sr, PCFSoftShadowMap as yl, Scene as bi, PMREMGenerator as gi,
  PerspectiveCamera as yt, HemisphereLight as Ns, DirectionalLight as yi, Color as Ee,
  MathUtils as qt, RingGeometry as Ha, Raycaster as Ka, Vector2 as ie, Plane as sn,
} from "three";
import { GLTFLoader as no } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder as Vd } from "three/addons/libs/meshopt_decoder.module.js";
import { RoomEnvironment as Bs } from "three/addons/environments/RoomEnvironment.js";
import { OrbitControls as ro } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { WebGLRenderTarget, HalfFloatType } from "three";
// Ambient occlusion (darkened corners and contact shadows) only on desktop-class devices.
const FX_OK = matchMedia("(pointer: fine)").matches && !/[?&]nofx/.test(location.search);
import { createDining, procFabric } from "./dining.js";
import { Yt, tt } from "./data.js";
import { buildRoom } from "./rooms.js";
import { warmed } from "./core/glb-cache.js";

  var ph = matchMedia("(prefers-reduced-motion: reduce)").matches,
    Lx = new no().setMeshoptDecoder(Vd),
    qd = {},
    vh = {},
    yh = new Set();
  function oo(i) {
    let w = warmed(i);
    // bytes already fetched by the page (core/glb-cache.js): parse them, else download here
    if (w && !qd[i])
      qd[i] = w.then(
        (buf) => new Promise((e, t) => Lx.parse(buf, "/models/", e, t)),
        () => (delete qd[i], oo(i)),
      );
    return (
      qd[i] ||
      (qd[i] = new Promise((e, t) =>
        Lx.load(
          `/models/${i}.${window.EXPO_EXT || "glb"}`,
          e,
          (n) => {
            n.total && ((vh[i] = n.loaded / n.total), yh.forEach((s) => s(i)));
          },
          t,
        ),
      ))
    );
  }
  var mh = {};
  async function Mh(i) {
    if (mh[i]) return mh[i];
    if (Yt[i].proc) return (mh[i] = procFabric(Yt[i]));
    let e = Yt[i],
      n = await (await oo(e.from)).parser.getDependencies("material");
    return (mh[i] = n.find((s) => e.mat.test(s.name)));
  }
  var gh = {},
    Dx = (i) => Yt[i].from === "GlamVelvetSofa" || Yt[i].from === "SheenChair";
  async function Jd(i) {
    if (gh[i]) return gh[i];
    let e = (await Mh(i)).clone();
    return (
      (e.aoMap = null),
      Dx(i) &&
        ((e.map = null),
        (e.roughnessMap = null),
        e.color.set(Yt[i].hex),
        (e.roughness = 0.85)),
      (e.needsUpdate = !0),
      (gh[i] = e)
    );
  }
  var bh = {};
  async function Nx(i) {
    if (bh[i]) return bh[i];
    let e = (await Jd(i)).clone();
    e.side = rn;
    let t =
      Yt[i].from === "GlamVelvetSofa" || Yt[i].from === "SheenChair" ? 3 : 1;
    i === "damask" &&
      ((e.sheen = 0),
      (e.sheenColorMap = null),
      (e.metalness = 0),
      (e.metalnessMap = null),
      (e.specularColorMap = null));
    for (let n of [
      "map",
      "normalMap",
      "roughnessMap",
      "metalnessMap",
      "aoMap",
      "sheenColorMap",
      "sheenRoughnessMap",
      "specularColorMap",
      "specularIntensityMap",
    ])
      if (e[n]) {
        let s = e[n].clone();
        ((s.wrapS = s.wrapT = Cn),
          s.repeat.multiplyScalar(t),
          (s.needsUpdate = !0),
          (e[n] = s));
      }
    return (bh[i] = e);
  }
  var _h = {};
  async function Qd(i) {
    if (_h[i]) return _h[i];
    let e = await Mh(i),
      t = e.map && e.map.image,
      n = document.createElement("canvas");
    n.width = n.height = 96;
    let s = n.getContext("2d");
    if (
      ((s.fillStyle = "#" + e.color.getHexString(vt)),
      s.fillRect(0, 0, 96, 96),
      t)
    )
      try {
        s.globalCompositeOperation = "multiply";
        let r = Math.min(t.width, t.height) * (e.map.repeat.x > 2 ? 0.5 : 0.35);
        s.drawImage(t, 0, 0, r, r, 0, 0, 96, 96);
      } catch {}
    return (_h[i] = n.toDataURL("image/jpeg", 0.85));
  }
  function ao(i, e, t) {
    let n = Math.sign(i) || 1,
      s = Math.abs(i) - e;
    if (s <= 0) return [i, 0, 0];
    let r = (t * Math.PI) / 2;
    if (s < r) {
      let a = s / t;
      return [n * (e + t * Math.sin(a)), t * (1 - Math.cos(a)), s];
    }
    return [n * (e + t), t + (s - r), s];
  }
  var xh = null;
  function Ux() {
    if (xh) return xh;
    let i = 2.3,
      e = 0.7,
      t = 0.726,
      n = new Dn(i, i, 110, 110),
      s = n.attributes.position;
    for (let r = 0; r < s.count; r++) {
      let a = s.getX(r),
        o = -s.getY(r) + 0.1,
        [c, , l] = ao(a, e / 2, 0.03),
        [h, , u] = ao(o, e / 2, 0.03),
        d = ao(a, e / 2, 0.03)[1],
        p = ao(o, e / 2, 0.03)[1],
        g = t - Math.max(d, p);
      if (
        (l > 0 &&
          (c +=
            Math.sign(c) *
            (0.012 + 0.028 * (0.5 + 0.5 * Math.sin(o * 11 + 0.7))) *
            Math.min(1, l / 0.12)),
        u > 0 &&
          (h +=
            Math.sign(h) *
            (0.012 + 0.028 * (0.5 + 0.5 * Math.sin(a * 11))) *
            Math.min(1, u / 0.12)),
        g < 0.004)
      ) {
        let b = 0.004 - g;
        ((g = 0.004),
          u > l
            ? (h += Math.sign(h) * b * 0.9)
            : (c += Math.sign(c) * b * 0.9));
      }
      s.setXYZ(r, c, g, h);
    }
    return (n.computeVertexNormals(), (xh = n));
  }
  var jd = new pn({ color: 16184825, roughness: 0.85 });
  function Yd(i, e, t, n) {
    e.traverse((o) => {
      o.isMesh && ((o.castShadow = !0), (o.receiveShadow = !0));
    });
    let s = new Zt().setFromObject(e),
      r = s.getCenter(new T()),
      a = s.getSize(new T());
    return (
      (e.position.x -= r.x),
      (e.position.z -= r.z),
      (e.position.y -= s.min.y),
      Object.assign(i.userData, {
        w: a.x,
        h: a.y,
        d: a.z,
        r: a.length() / 2,
        setFabric: n,
        fabMeshes: t,
      }),
      i
    );
  }
  async function Ei(i) {
    let e = new Et(),
      t = new Et();
    if ((e.add(t), i === "cube")) {
      t.add(new Te(new In(0.7, 0.72, 0.7).translate(0, 0.36, 0), jd));
      let o = new Te(Ux(), jd);
      return (
        t.add(o),
        (t.rotation.y = -0.5),
        Yd(e, t, [o], async (c) => {
          o.material = await Nx(c);
        })
      );
    }
    if (tt[i] && tt[i].set) {
      let d = createDining(tt[i].set);
      t.add(d.root);
      let setF = async (fid) => {
          d.setFabric(fid && Yt[fid] ? await Jd(fid) : null);
        },
        fit = () => (t.position.set(0, 0, 0), Yd(e, t, d.fab, setF));
      fit();
      e.userData.opts = d.opts;
      e.userData.setOpts = (o) => {
        d.setOpts(o) && fit();
      };
      return e;
    }
    let n = i === "pouf" ? { model: "SpecularSilkPouf", fab: /silk/i } : tt[i],
      r = (await oo(n.model)).scene.clone(!0);
    t.add(r);
    let a = [];
    return (
      r.traverse((o) => {
        o.isMesh &&
          n.fab.test(o.material.name) &&
          ((o.userData.orig = o.material), a.push(o));
      }),
      Yd(e, t, a, async (o) => {
        if (o === "orig") {
          a.forEach((l) => {
            l.material = l.userData.orig;
          });
          return;
        }
        let c = Yt[o].from === n.model ? await Mh(o) : await Jd(o);
        a.forEach((l) => {
          l.material = c;
        });
      })
    );
  }
  function Cr(i, e, t) {
    let n = document.createElement("canvas");
    return ((n.width = i), (n.height = e), t(n.getContext("2d"), i, e), n);
  }
  function Pr(i, e = 1, t = 1) {
    let n = new Ps(i);
    return (
      (n.colorSpace = vt),
      (n.wrapS = n.wrapT = Cn),
      n.repeat.set(e, t),
      (n.anisotropy = 8),
      n
    );
  }
  var Kd = 9,
    rt = () => (Kd = (Kd * 16807) % 2147483647) / 2147483647,
    Nn = {},
    Ox = () =>
      Nn.p ||
      (Nn.p = Pr(
        Cr(1024, 1024, (i, e, t) => {
          let n = ["#d8c4a8", "#d1bb9c", "#ddcab0", "#cdb594"];
          for (let s = 0; s < t; s += 64) {
            let r = -rt() * 300;
            for (; r < e; ) {
              let a = 260 + rt() * 240;
              ((i.fillStyle = n[(rt() * 4) | 0]), i.fillRect(r, s, a, 64));
              for (let o = 0; o < 7; o++) {
                ((i.strokeStyle = `rgba(120,85,50,${0.04 + rt() * 0.06})`),
                  (i.lineWidth = 1 + rt() * 2),
                  i.beginPath());
                let c = s + 6 + rt() * 52;
                (i.moveTo(r, c),
                  i.bezierCurveTo(
                    r + a * 0.3,
                    c + rt() * 6 - 3,
                    r + a * 0.7,
                    c + rt() * 6 - 3,
                    r + a,
                    c,
                  ),
                  i.stroke());
              }
              ((i.fillStyle = "rgba(110,80,50,.25)"),
                i.fillRect(r, s, 2, 64),
                (r += a));
            }
            ((i.fillStyle = "rgba(110,80,50,.22)"), i.fillRect(0, s, e, 2));
          }
        }),
        4,
        4,
      )),
    Fx = () =>
      Nn.m ||
      (Nn.m = Pr(
        Cr(1024, 1024, (i, e, t) => {
          ((i.fillStyle = "#f5f3f1"), i.fillRect(0, 0, e, t));
          for (let n = 0; n < 26; n++) {
            ((i.strokeStyle = `rgba(150,140,140,${0.06 + rt() * 0.12})`),
              (i.lineWidth = 0.6 + rt() * 2.2),
              i.beginPath());
            let s = rt() * e,
              r = 0;
            for (i.moveTo(s, r); r < t; )
              ((s += (rt() - 0.45) * 60),
                (r += 30 + rt() * 40),
                i.lineTo(s, r));
            i.stroke();
          }
          ((i.strokeStyle = "rgba(200,195,195,.5)"), (i.lineWidth = 2));
          for (let n = 0; n <= e; n += 256)
            (i.beginPath(),
              i.moveTo(n, 0),
              i.lineTo(n, t),
              i.stroke(),
              i.beginPath(),
              i.moveTo(0, n),
              i.lineTo(e, n),
              i.stroke());
        }),
        3,
        3,
      )),
    kx = () =>
      Nn.c ||
      (Nn.c = Pr(
        Cr(512, 512, (i, e, t) => {
          ((i.fillStyle = "#e9e9ec"), i.fillRect(0, 0, e, t));
          for (let n = 0; n < 4e3; n++)
            ((i.fillStyle = `rgba(90,90,100,${rt() * 0.05})`),
              i.beginPath(),
              i.arc(rt() * e, rt() * t, rt() * 3, 0, 6.3),
              i.fill());
        }),
        6,
        6,
      )),
    Bx = () =>
      Nn.pl ||
      (Nn.pl = Pr(
        Cr(512, 512, (i, e, t) => {
          ((i.fillStyle = "#fff"), i.fillRect(0, 0, e, t));
          for (let n = 0; n < 2200; n++)
            ((i.fillStyle = `rgba(120,110,100,${rt() * 0.035})`),
              i.beginPath(),
              i.arc(rt() * e, rt() * t, 1 + rt() * 5, 0, 6.3),
              i.fill());
        }),
        5,
        2,
      )),
    zx = () =>
      Nn.a ||
      (Nn.a = Pr(
        Cr(400, 500, (i) => {
          ((i.fillStyle = "#faf7f2"),
            i.fillRect(0, 0, 400, 500),
            (i.fillStyle = "#2e4a3f"),
            i.beginPath(),
            i.arc(230, 190, 95, 0, 6.3),
            i.fill(),
            (i.fillStyle = "#d9c8b2"),
            i.fillRect(70, 260, 170, 170),
            (i.fillStyle = "#a5552f"),
            i.beginPath(),
            i.moveTo(180, 440),
            i.lineTo(330, 440),
            i.lineTo(330, 300),
            i.closePath(),
            i.fill());
        }),
      )),
    Lt = (i, e = 0.9, t) => new pn({ color: i, roughness: e, map: t || null });
  function Nt(i, e, t, n, s, r, a = !0) {
    let o = new Te(new Dn(e, t), n);
    return (
      o.position.fromArray(s),
      o.rotation.set(...r),
      (o.receiveShadow = a),
      i.add(o),
      o
    );
  }
  function Tr(i, e, t, n, s = !0) {
    let r = new Te(new In(...e), t);
    return (
      r.position.fromArray(n),
      (r.castShadow = s),
      (r.receiveShadow = !0),
      i.add(r),
      r
    );
  }
  function Rr(i, e, t, n = 1) {
    let s = new Et(),
      r = new Te(new Hi(0.2, 0.16, 0.42, 40), Lt("#f3efe9", 0.7));
    ((r.position.y = 0.21), (r.castShadow = !0), s.add(r));
    let a = Lt("#9dbf9a", 0.65),
      o = new Va(1, 10, 6);
    o.scale(0.1, 0.014, 0.04);
    let c = new Rs(o, a, 110);
    c.castShadow = !0;
    let l = new mt();
    for (let u = 0; u < 110; u++) {
      let d = rt() * 6.3,
        p = rt() * 0.36,
        g = 0.6 + rt() * 0.9;
      (l.position.set(Math.cos(d) * p, g, Math.sin(d) * p),
        l.rotation.set(rt() - 0.5, rt() * 6.3, rt() - 0.5),
        l.scale.setScalar(0.8 + rt() * 0.6),
        l.updateMatrix(),
        c.setMatrixAt(u, l.matrix));
    }
    s.add(c);
    let h = new Te(new Hi(0.012, 0.016, 1.1, 6), Lt("#7b6a58"));
    ((h.position.y = 0.9),
      s.add(h),
      s.position.set(e, 0, t),
      s.scale.setScalar(n),
      i.add(s));
  }
  function Hx(i, e) {
    let t = new Is();
    return (
      t.moveTo(-i / 2, 0),
      t.lineTo(-i / 2, e - i / 2),
      t.absarc(0, e - i / 2, i / 2, Math.PI, 0, !0),
      t.lineTo(i / 2, 0),
      t.lineTo(-i / 2, 0),
      t
    );
  }
  function $d(i, e, t) {
    let n = new Is();
    return (
      n.moveTo(-i / 2 + t, -e / 2),
      n.lineTo(i / 2 - t, -e / 2),
      n.quadraticCurveTo(i / 2, -e / 2, i / 2, -e / 2 + t),
      n.lineTo(i / 2, e / 2 - t),
      n.quadraticCurveTo(i / 2, e / 2, i / 2 - t, e / 2),
      n.lineTo(-i / 2 + t, e / 2),
      n.quadraticCurveTo(-i / 2, e / 2, -i / 2, e / 2 - t),
      n.lineTo(-i / 2, -e / 2 + t),
      n.quadraticCurveTo(-i / 2, -e / 2, -i / 2 + t, -e / 2),
      n
    );
  }
    function Vx(i) {
    let e = new Et(),
      t = {
        bg: "#f7f4ef",
        az: null,
        lift: 0,
        key: [-3, 6, 4],
        ki: 3,
        hi: 1.1,
        env: 0.95,
        back: -2.6,
      };
    if (i === "studio") {
      let c = new Te(new Dn(60, 60), new Ga({ opacity: 0.16 }));
      ((c.rotation.x = -Math.PI / 2), (c.receiveShadow = !0), e.add(c));
      let l = new Te(new Hi(1.9, 1.95, 0.08, 96), Lt("#ebe4d9", 0.85));
      return (
        (l.position.y = 0.04),
        (l.receiveShadow = !0),
        e.add(l),
        (t.pod = l),
        (t.lift = 0.08),
        { g: e, ...t }
      );
    }
    return buildRoom(i);
  }
  var tf = [],
    qi = class {
      constructor(e = {}) {
        ((this.o = e), (this.anims = []), (this.vis = !0));
        let t = (this.R = new Ts({
          antialias: !0,
          alpha: !!e.transparent,
          preserveDrawingBuffer: !1,
        }));
        (t.setPixelRatio(Math.min(devicePixelRatio || 1, e.offscreen ? 1 : 2)),
          (t.toneMapping = Sr),
          (t.shadowMap.enabled = !0),
          (t.shadowMap.type = yl));
        let n = (this.S = new bi());
        ((n.environment = new gi(t).fromScene(new Bs(), 0.04).texture),
          (this.cam = new yt(32, 1, 0.05, 80)),
          (this.hemi = new Ns(16777215, 14275556, 0.9)),
          n.add(this.hemi));
        let s = (this.key = new yi(16775923, 2.2));
        if (
          ((s.castShadow = !0),
          s.shadow.mapSize.set(2048, 2048),
          Object.assign(s.shadow.camera, {
            left: -10,
            right: 10,
            top: 10,
            bottom: -10,
            near: 0.5,
            far: 25,
          }),
          (s.shadow.bias = -3e-4),
          (s.shadow.normalBias = 0.02),
          (s.shadow.radius = 4),
          n.add(s),
          (this.holder = new Et()),
          n.add(this.holder),
          (this.envs = {}),
          (this.envName = null),
          !e.offscreen)
        ) {
          let r = (this.ctl = new ro(this.cam, t.domElement));
          (Object.assign(r, {
            enableDamping: !0,
            dampingFactor: 0.08,
            enablePan: !1,
            rotateSpeed: 0.8,
            zoomSpeed: 0.7,
            minPolarAngle: Math.PI * 0.18,
            maxPolarAngle: Math.PI * 0.48,
          }),
            (r.autoRotate = !!e.auto),
            (r.autoRotateSpeed = 0.7),
            r.addEventListener("start", () => {
              ((r.autoRotate = !1), (this.fly = null));
            }),
            (this.ro = new ResizeObserver(() => this.resize())),
            (this.io = new IntersectionObserver((a) => {
              this.vis = a[0].isIntersecting;
            })),
            (t.domElement.className = "gl"));
        }
        tf.push(this);
      }
      mount(e) {
        this.el !== e &&
          ((this.el = e),
          e.prepend(this.R.domElement),
          this.ro.disconnect(),
          this.ro.observe(e),
          this.io.disconnect(),
          this.io.observe(e),
          this.resize());
      }
      /** Draw one frame: in furnished rooms through the ambient-occlusion pipeline. */
      draw() {
        if (!(FX_OK && !this.o.offscreen && this.env && this.envName !== "studio"))
          return this.R.render(this.S, this.cam);
        let sz = this.R.getSize(new ie()), pr = this.R.getPixelRatio();
        if (!this.fx) {
          let rt = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 });
          this.fx = new EffectComposer(this.R, rt);
          this.fx.addPass(new RenderPass(this.S, this.cam));
          this.ao = new GTAOPass(this.S, this.cam, 1, 1);
          this.ao.updateGtaoMaterial({ radius: 0.9, distanceExponent: 1.6, thickness: 2, scale: 1.8, samples: 16 });
          this.ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
          this.ao.blendIntensity = 1;
          this.fx.addPass(this.ao);
          this.fx.addPass(new OutputPass());
        }
        if (sz.x !== this.fxW || sz.y !== this.fxH || pr !== this.fxP)
          ((this.fxW = sz.x), (this.fxH = sz.y), (this.fxP = pr), this.fx.setPixelRatio(pr), this.fx.setSize(sz.x, sz.y));
        this.fx.render();
      }
      /** Reflections and soft fill light taken from the room itself (instead of a generic studio). */
      roomEnv(n) {
        if (!n.envTex) {
          let tmp = new bi();
          tmp.background = new Ee(n.bg);
          let h = new Ns(16777215, 14275556, n.hi);
          let k = new yi(16775923, n.ki);
          k.position.fromArray(n.key);
          tmp.add(h, k);
          let par = n.g.parent;
          par && par.remove(n.g);
          tmp.add(n.g);
          // the probe camera sits at the origin: move the room so it looks from eye height mid-room
          n.g.position.set(0, -1.45, -1.0);
          n.g.updateMatrixWorld(!0);
          let pm = new gi(this.R);
          n.envTex = pm.fromScene(tmp, 0.035, 0.05, 30).texture;
          pm.dispose();
          n.g.position.set(0, 0, 0);
          n.g.updateMatrixWorld(!0);
          tmp.remove(n.g);
          par && par.add(n.g);
        }
        return n.envTex;
      }
      resize() {
        if (!this.el) return;
        let e = this.el.clientWidth || 1,
          t = this.el.clientHeight || 1;
        (this.R.setSize(e, t, !1),
          (this.cam.aspect = e / t),
          this.cam.updateProjectionMatrix(),
          this.invalidate());
      }
      setEnv(e, t) {
        if (this.envName === e) return;
        ((this.envName = e), this.env && this.S.remove(this.env.g), this.invalidate(6));
        let n = (this.env = this.envs[e] || (this.envs[e] = Vx(e)));
        (this.baseEnv || (this.baseEnv = this.S.environment),
          this.S.add(n.g),
          (this.S.environment = e !== "studio" && !this.o.offscreen ? this.roomEnv(n) : this.baseEnv),
          this.o.transparent || (this.S.background = new Ee(n.bg)),
          (this.S.environmentIntensity = n.env),
          (this.hemi.intensity = n.hi),
          (this.key.intensity = n.ki),
          this.key.position.fromArray(n.key),
          this.ctl &&
            (n.az
              ? ((this.ctl.minAzimuthAngle = n.az[0]),
                (this.ctl.maxAzimuthAngle = n.az[1]))
              : ((this.ctl.minAzimuthAngle = -1 / 0),
                (this.ctl.maxAzimuthAngle = 1 / 0))),
          this.obj && ((this.obj.position.y = n.lift), this.frame()),
          t && n.pod && !ph
            ? (n.pod.scale.set(0.01, 1, 0.01),
              this.anim(0.9, (s) => {
                let r = 1 - Math.pow(1 - s, 3);
                n.pod.scale.set(r, 1, r);
              }))
            : n.pod && n.pod.scale.set(1, 1, 1));
      }
      live() {
        return !1;
      }
      invalidate(n = 3) {
        this.dirty = Math.max(this.dirty || 0, n);
      }
      anim(e, t, n) {
        this.anims.push({ t: 0, dur: ph ? 0.001 : e, fn: t, done: n });
      }
      show(e, t, n) {
        this.invalidate(4);
        let s = this.obj;
        if (((this.obj = e), n)) {
          (s && s !== e && this.holder.remove(s),
            e.position.set(0, this.env ? this.env.lift : 0, 0),
            (e.rotation.y = 0),
            e.scale.setScalar(1),
            this.holder.add(e),
            this.frame(!1, !0));
          return;
        }
        (s &&
          s !== e &&
          this.anim(
            0.25,
            (a) => s.scale.setScalar(1 - 0.25 * a),
            () => {
              (this.holder.remove(s), s.scale.setScalar(1));
            },
          ),
          e.position.set(0, this.env ? this.env.lift : 0, 0),
          (e.rotation.y = 0),
          this.holder.add(e));
        let r = e.position.y;
        (e.scale.setScalar(0.86),
          (e.position.y = r + 0.6),
          (e.rotation.y = -1.1),
          (e.visible = !0),
          this.anim(t ? 1.4 : 1, (a) => {
            let o = 1 + 2.2 * Math.pow(a - 1, 3) + 1.2 * Math.pow(a - 1, 2);
            ((e.position.y = r + 0.6 * (1 - Math.min(1, a * 1.25)) ** 2),
              e.scale.setScalar(0.86 + 0.14 * o),
              (e.rotation.y = -1.1 * (1 - a) ** 3));
          }),
          this.frame(t));
      }
      pulse() {
        let e = this.obj;
        e &&
          this.anim(0.45, (t) =>
            e.scale.setScalar(1 + Math.sin(t * Math.PI) * 0.03),
          );
      }
      frame(e, t) {
        let n = this.obj;
        if (!n) return;
        this.invalidate();
        let s = n.userData,
          r = this.env ? this.env.lift : 0,
          a = qt.degToRad(this.cam.fov),
          o = Math.atan(Math.tan(a / 2) * this.cam.aspect),
          c =
            Math.max(
              (s.r / Math.sin(a / 2)) * 0.9,
              (s.w * 0.62) / Math.tan(o) + s.d,
            ) *
            (this.o.far || 1) *
            (this.env && this.env.az ? 1.55 : 1),
          l = new T(0, r + s.h * 0.42, 0),
          h = new T(0.5, 0.36, 1).normalize(),
          u = l.clone().addScaledVector(h, c);
        ((this.home = { pos: u, tgt: l, dist: c }),
          this.ctl &&
            ((this.ctl.minDistance = Math.max(0.5, c * 0.35)),
            (this.ctl.maxDistance =
              c * (this.env && this.env.az ? 1.15 : 1.8))));
        let d = e ? l.clone().add(new T(-c * 0.9, c * 0.55, c * 1.4)) : null;
        if (!this.ctl || t) {
          (this.cam.position.copy(u),
            this.cam.lookAt(l),
            this.ctl && (this.ctl.target.copy(l), (this.fly = null)));
          return;
        }
        this.flyTo(u, l, d, e ? 1.8 : 1);
      }
      flyTo(e, t, n, s = 1) {
        let r = n || this.cam.position.clone(),
          a = this.ctl.target.clone();
        (n && this.cam.position.copy(n),
          (this.fly = {
            p0: r,
            c0: a,
            p1: e,
            c1: t,
            t: 0,
            dur: ph ? 0.01 : s,
          }));
      }
      zoom(e) {
        let t = this.ctl,
          n = this.cam.position.clone().sub(t.target),
          s = qt.clamp(n.length() * e, t.minDistance, t.maxDistance);
        this.flyTo(
          t.target.clone().add(n.setLength(s)),
          t.target.clone(),
          null,
          0.5,
        );
      }
      reset() {
        this.home && this.flyTo(this.home.pos, this.home.tgt, null, 0.9);
      }
      tick(e) {
        for (let t of this.anims)
          ((t.t = Math.min(1, t.t + e / t.dur)),
            t.fn(t.t),
            t.t >= 1 && t.done && t.done());
        if (((this.anims = this.anims.filter((t) => t.t < 1)), this.fly)) {
          let t = this.fly;
          t.t = Math.min(1, t.t + e / t.dur);
          let n = 1 - Math.pow(1 - t.t, 3);
          (this.cam.position.lerpVectors(t.p0, t.p1, n),
            this.ctl.target.lerpVectors(t.c0, t.c1, n),
            t.t >= 1 && (this.fly = null));
        }
        let moved = this.ctl.update();
        // draw only while something changes: camera, animations, or an explicit invalidate()
        (moved || this.anims.length || this.fly || this.dirty > 0 || this.live()) &&
          (this.draw(), (this.dirty = Math.max(0, (this.dirty || 0) - 1)));
      }
      snap(e, t = 560, n = 420) {
        (this.R.setSize(t, n, !1),
          (this.cam.aspect = t / n),
          this.cam.updateProjectionMatrix(),
          this.holder.add(e),
          e.position.set(0, this.env ? this.env.lift : 0, 0),
          (this.obj = e),
          this.frame(),
          this.R.render(this.S, this.cam));
        let s = this.R.domElement.toDataURL("image/png");
        return (this.holder.remove(e), (this.obj = null), s);
      }
    },
    Zd = performance.now();
  function nf(i) {
    let e = Math.min(0.05, (i - Zd) / 1e3);
    if (((Zd = i), !document.hidden))
      for (let t of tf)
        t.ctl &&
          t.el &&
          t.vis &&
          t.el.isConnected &&
          t.el.offsetParent !== null &&
          t.tick(e);
    requestAnimationFrame(nf);
  }
  requestAnimationFrame(nf);
  var Gx = matchMedia("(prefers-reduced-motion: reduce)").matches,
    Ai = { x: 4.2, z0: -2.2, z1: 3.2 },
    co = class extends qi {
      constructor() {
        (super({}),
          (this.items = []),
          (this.sel = null),
          (this.onChange = () => {}),
          (this.onSelect = () => {}),
          (this.cam.fov = 40),
          this.cam.updateProjectionMatrix());
        let e = (this.ring = new Te(
          new Ha(0.92, 1, 64),
          new It({
            color: 0xc2562b,
            transparent: !0,
            opacity: 0.85,
            depthWrite: !1,
          }),
        ));
        ((e.rotation.x = -Math.PI / 2),
          (e.visible = !1),
          this.S.add(e),
          (this.ray = new Ka()),
          (this.v2 = new ie()),
          (this.floor = new sn(new T(0, 1, 0), 0)),
          (this.home = { pos: new T(0, 2.75, 6.1), tgt: new T(0, 0.45, -0.4) }),
          this.cam.position.copy(this.home.pos),
          this.ctl.target.copy(this.home.tgt),
          (this.ctl.autoRotate = !1));
        let t = this.R.domElement,
          n = null,
          s = null;
        (t.addEventListener("pointerdown", (a) => {
          n = { x: a.clientX, y: a.clientY };
          let o = this.pick(a.clientX, a.clientY);
          if (o) {
            this.select(o);
            let c = this.floorAt(a.clientX, a.clientY);
            ((s = {
              o,
              dx: c ? o.position.x - c.x : 0,
              dz: c ? o.position.z - c.z : 0,
              moved: !1,
            }),
              (this.ctl.enabled = !1),
              (this.dragging = !0),
              t.setPointerCapture(a.pointerId));
          }
        }),
          t.addEventListener("pointermove", (a) => {
            if (s) {
              let o = this.floorAt(a.clientX, a.clientY);
              if (!o) return;
              ((s.moved = !0),
                (s.o.position.x = qt.clamp(o.x + s.dx, -this.zone().x, this.zone().x)),
                (s.o.position.z = qt.clamp(o.z + s.dz, this.zone().z0, this.zone().z1)));
              return;
            }
            t.style.cursor = this.pick(a.clientX, a.clientY) ? "move" : "grab";
          }));
        let r = (a) => {
          if (s) {
            ((this.ctl.enabled = !0),
              (this.dragging = !1),
              this.invalidate(),
              s.moved && this.onChange("move"),
              (s = null),
              (n = null));
            return;
          }
          (n &&
            Math.hypot(a.clientX - n.x, a.clientY - n.y) < 5 &&
            !this.pick(a.clientX, a.clientY) &&
            this.select(null),
            (n = null));
        };
        (t.addEventListener("pointerup", r),
          t.addEventListener("pointercancel", r));
      }
      frame() {}
      zone() {
        return (this.env && this.env.zone) || Ai;
      }
      live() {
        return !!this.sel || !!this.dragging;
      }
      ndc(e, t) {
        let n = this.R.domElement.getBoundingClientRect();
        (this.v2.set(
          ((e - n.left) / n.width) * 2 - 1,
          -((t - n.top) / n.height) * 2 + 1,
        ),
          this.ray.setFromCamera(this.v2, this.cam));
      }
      pick(e, t) {
        this.ndc(e, t);
        let n = this.ray.intersectObjects(this.items, !0)[0];
        if (!n) return null;
        let s = n.object;
        for (; s && !this.items.includes(s); ) s = s.parent;
        return s;
      }
      floorAt(e, t) {
        this.ndc(e, t);
        let n = new T();
        return this.ray.ray.intersectPlane(this.floor, n) ? n : null;
      }
      inside(e, t) {
        let n = this.R.domElement.getBoundingClientRect();
        return e >= n.left && e <= n.right && t >= n.top && t <= n.bottom;
      }
      freeSpot() {
        let e = [
            [0, -1.2],
            [-2.2, 0.4],
            [2.2, 0.4],
            [0, 1.4],
            [-2.6, -1.4],
            [2.6, -1.4],
            [-1.2, 2.2],
            [1.2, 2.2],
          ],
          t = e[0],
          n = -1;
        for (let s of e) {
          let r = Math.min(
            ...this.items.map((a) =>
              Math.hypot(a.position.x - s[0], a.position.z - s[1]),
            ),
            99,
          );
          r > n && ((n = r), (t = s));
        }
        return t;
      }
      async add(e, t, n, s = !0) {
        let r = await Ei(e.key);
        (e.opts && r.userData.setOpts && r.userData.setOpts({ ...e.opts }),
          await r.userData.setFabric(e.fid),
          Object.assign(r.userData, { key: e.key, pid: e.pid, fid: e.fid, opts: e.opts || null }));
        let a = this.env ? this.env.lift : 0;
        return (
          r.position.set(
            qt.clamp(t, -this.zone().x, this.zone().x),
            a,
            qt.clamp(n, this.zone().z0, this.zone().z1),
          ),
          (r.rotation.y = e.r || 0),
          this.holder.add(r),
          this.items.push(r),
          this.invalidate(),
          s &&
            !Gx &&
            (r.scale.setScalar(0.7),
            this.anim(
              0.8,
              (o) => {
                let c = 1 - Math.pow(1 - o, 3);
                ((r.position.y =
                  a + (1 - c) * 1.4 + Math.sin(o * Math.PI) * 0.05),
                  r.scale.setScalar(
                    0.7 + 0.3 * (1 + 0.12 * Math.sin(o * Math.PI)),
                  ));
              },
              () => {
                ((r.position.y = a), r.scale.setScalar(1));
              },
            )),
          r
        );
      }
      remove(e) {
        e &&
          (this.sel === e && this.select(null),
          (this.items = this.items.filter((t) => t !== e)),
          this.anim(
            0.25,
            (t) => e.scale.setScalar(1 - t),
            () => this.holder.remove(e),
          ),
          this.onChange("remove"));
      }
      clear() {
        (this.invalidate(),
          [...this.items].forEach((e) => this.holder.remove(e)),
          (this.items = []),
          this.select(null));
      }
      rotateSel(e) {
        let t = this.sel;
        if (!t) return;
        let n = t.rotation.y,
          s = n + (e * Math.PI) / 4;
        this.anim(
          0.35,
          (r) => {
            t.rotation.y = n + (s - n) * (1 - Math.pow(1 - r, 3));
          },
          () => this.onChange("rotate"),
        );
      }
      optsSel(o) {
        let t = this.sel;
        t &&
          t.userData.setOpts &&
          ((t.userData.opts = { ...o }),
          t.userData.setOpts({ ...o }),
          this.anim(0.4, (n) => t.scale.setScalar(1 + Math.sin(n * Math.PI) * 0.03)),
          this.onChange("opts"));
      }
      async fabricSel(e) {
        let t = this.sel;
        t &&
          (await t.userData.setFabric(e),
          (t.userData.fid = e),
          this.anim(0.4, (n) =>
            t.scale.setScalar(1 + Math.sin(n * Math.PI) * 0.04),
          ),
          this.onChange("fabric"));
      }
      select(e) {
        (this.invalidate(),
          (this.sel = e), (this.ring.visible = !!e), this.onSelect(e));
      }
      setEnv(e, t) {
        super.setEnv(e, t);
        let n = this.env.lift;
        let z = this.zone();
        (this.items.forEach((s) => {
          ((s.position.y = n),
            (s.position.x = qt.clamp(s.position.x, -z.x, z.x)),
            (s.position.z = qt.clamp(s.position.z, z.z0, z.z1)));
        }),
          (this.ctl.minPolarAngle = Math.PI * 0.2),
          (this.ctl.maxPolarAngle = Math.PI * 0.45),
          (this.ctl.minDistance = 3.2),
          (this.ctl.maxDistance = 9.2),
          (this.ctl.minAzimuthAngle = -0.75),
          (this.ctl.maxAzimuthAngle = 0.75));
      }
      state() {
        return this.items.map((e) => ({
          key: e.userData.key,
          pid: e.userData.pid,
          fid: e.userData.fid,
          opts: e.userData.opts || null,
          x: +e.position.x.toFixed(2),
          z: +e.position.z.toFixed(2),
          r: +e.rotation.y.toFixed(3),
        }));
      }
      tick(e) {
        if (this.sel) {
          let t = this.sel.userData;
          this.ring.position.set(
            this.sel.position.x,
            (this.env ? this.env.lift : 0) + 0.012,
            this.sel.position.z,
          );
          let n = Math.max(t.w, t.d) * 0.62;
          this.ring.scale.setScalar(
            n * (1 + Math.sin(performance.now() / 300) * 0.02),
          );
        }
        super.tick(e);
      }
      shot(e = 960, t = 540) {
        let n = this.ring.visible;
        this.ring.visible = !1;
        let s = this.R.getSize(new ie()),
          r = this.R.getPixelRatio();
        (this.R.setPixelRatio(1),
          this.R.setSize(e, t, !1),
          (this.cam.aspect = e / t),
          this.cam.updateProjectionMatrix(),
          this.draw());
        let a = "";
        try {
          a = this.R.domElement.toDataURL("image/jpeg", 0.8);
        } catch {}
        return (
          this.R.setPixelRatio(r),
          this.R.setSize(s.x, s.y, !1),
          (this.cam.aspect = s.x / s.y),
          this.cam.updateProjectionMatrix(),
          (this.ring.visible = n),
          this.draw(),
          a
        );
      }
    };
  var sf = matchMedia("(prefers-reduced-motion: reduce)").matches,
    lo = class {
      constructor() {
        let e = (this.canvas = document.createElement("canvas"));
        ((e.className = "slots"), document.body.appendChild(e));
        let t = (this.R = new Ts({ canvas: e, antialias: !0, alpha: !0 }));
        (t.setPixelRatio(Math.min(devicePixelRatio || 1, 2)),
          (t.toneMapping = Sr),
          (t.autoClear = !1),
          t.setClearColor(0, 0));
        let n = (this.S = new bi());
        ((n.environment = new gi(t).fromScene(new Bs(), 0.04).texture),
          (n.environmentIntensity = 0.6),
          n.add(new Ns(16777215, 14472936, 0.75)));
        let s = new yi(16775923, 2.1);
        (s.position.set(-3, 6, 5), n.add(s));
        let r = document.createElement("canvas");
        r.width = r.height = 128;
        let a = r.getContext("2d"),
          o = a.createRadialGradient(64, 64, 4, 64, 64, 62);
        (o.addColorStop(0, "rgba(40,30,70,.26)"),
          o.addColorStop(1, "rgba(40,30,70,0)"),
          (a.fillStyle = o),
          a.fillRect(0, 0, 128, 128),
          (this.blobTex = new Ps(r)),
          (this.list = []),
          (this.n = 0),
          (this.fly = null),
          (this.ptr = { x: 0, y: 0 }),
          addEventListener(
            "pointermove",
            (u) => {
              ((this.ptr.x = u.clientX), (this.ptr.y = u.clientY));
            },
            { passive: !0 },
          ));
        let c = () => {
          this.R.setSize(innerWidth, innerHeight, !1);
        };
        (addEventListener("resize", c), c());
        let l = performance.now(),
          h = (u) => {
            let d = Math.min(0.05, (u - l) / 1e3);
            ((l = u),
              document.hidden || this.render(d, u / 1e3),
              requestAnimationFrame(h));
          };
        requestAnimationFrame(h);
      }
      scan(e) {
        ((this.list = this.list.filter((t) =>
          t.el.isConnected ? !0 : (t.flying || this.S.remove(t.root), !1),
        )),
          e.querySelectorAll("[data-slot]").forEach((t) => {
            if (this.list.some((r) => r.el === t)) return;
            let n = {
              el: t,
              key: t.dataset.slot,
              fid: t.dataset.fid,
              root: new Et(),
              obj: null,
              hover: 0,
              hx: 0,
              spin: 0,
              a: 0,
              seed: Math.random() * 6,
            };
            ((n.root.position.x = (this.n++ % 40) * 40 + 40),
              this.S.add(n.root));
            let s = new Te(
              new Dn(1, 1),
              new It({ map: this.blobTex, transparent: !0, depthWrite: !1 }),
            );
            ((s.rotation.x = -Math.PI / 2),
              (s.position.y = 0.002),
              n.root.add(s),
              (n.blob = s),
              (n.cam = new yt(30, 1, 0.05, 60)),
              Ei(n.key).then(async (r) => {
                (await r.userData.setFabric(n.fid), (n.obj = r), n.root.add(r));
                let a = r.userData;
                s.scale.set(a.w * 1.25, a.d * 1.5, 1);
              }),
              t.addEventListener("pointerenter", () => {
                n.over = !0;
              }),
              t.addEventListener("pointerleave", () => {
                n.over = !1;
              }),
              this.list.push(n));
          }));
      }
      slotOf(e) {
        return this.list.find(
          (t) => t.el === e || t.el.contains(e) || e.contains(t.el),
        );
      }
      async setFabric(e, t) {
        let n = this.list.find((s) => s.el === e);
        !n ||
          !n.obj ||
          ((n.fid = t), await n.obj.userData.setFabric(t), (n.pulse = 0));
      }
      frameCam(e, t, n, s = 1) {
        let r = t.userData,
          a = qt.degToRad(e.fov),
          o = Math.atan(Math.tan(a / 2) * n),
          c =
            Math.max(
              (r.r / Math.sin(a / 2)) * 0.82,
              (r.w * 0.6) / Math.tan(o) + r.d * 0.8,
            ) * s,
          l = new T(0, r.h * 0.45, 0),
          h = new T(0.5, 0.36, 1).normalize();
        return { pos: l.clone().addScaledVector(h, c), tgt: l };
      }
      flyFrom(e, t, n) {
        let s = this.list.find((r) => r.el === e || r.el.contains(e));
        if (!s || !s.obj || sf) {
          n && n();
          return;
        }
        ((this.fly = {
          s,
          a: s.el.getBoundingClientRect(),
          toEl: t,
          t: 0,
          done: n,
        }),
          (s.flying = !0));
      }
      render(e, t) {
        let n = this.R,
          s = innerHeight;
        (n.setScissorTest(!1), n.clear(), n.setScissorTest(!0));
        let r = (a, o) => {
          if (o.bottom < 0 || o.top > s || o.width < 2 || !a.obj) return;
          let c = o.width,
            l = o.height,
            h = s - o.bottom;
          (n.setViewport(o.left, h, c, l),
            n.setScissor(o.left, h, c, l),
            (a.cam.aspect = c / l));
          let u = this.frameCam(
            a.cam,
            a.obj,
            c / l,
            a.el.dataset.zoom ? +a.el.dataset.zoom : 1,
          );
          (a.cam.position.copy(u.pos).add(a.root.position),
            a.cam.lookAt(u.tgt.clone().add(a.root.position)),
            a.cam.updateProjectionMatrix(),
            n.render(this.S, a.cam));
        };
        for (let a of this.list) {
          if (!a.obj) continue;
          let o = a.el.getBoundingClientRect(),
            c = o.bottom > 0 && o.top < s;
          a.hover += ((a.over ? 1 : 0) - a.hover) * Math.min(1, e * 6);
          let l = a.over
            ? qt.clamp(
                (this.ptr.x - (o.left + o.width / 2)) / (o.width / 2),
                -1,
                1,
              )
            : 0;
          ((a.hx += (l - a.hx) * Math.min(1, e * 5)),
            !sf && c && (a.a += e * 0.25 * (1 - a.hover)),
            (a.obj.rotation.y =
              -0.15 + Math.sin(a.a + a.seed) * 0.35 + a.hx * 0.7),
            (a.obj.position.y =
              a.hover * 0.06 * a.obj.userData.h +
              Math.sin(t * 1.6 + a.seed) * 0.006 * a.obj.userData.h),
            a.pulse !== void 0 &&
              ((a.pulse = Math.min(1, a.pulse + e * 2.5)),
              a.obj.scale.setScalar(1 + Math.sin(a.pulse * Math.PI) * 0.05),
              a.pulse >= 1 && (a.pulse = void 0)),
            !(this.fly && this.fly.s === a) && r(a, o));
        }
        if (this.fly) {
          let a = this.fly;
          a.t = Math.min(1, a.t + e / 0.9);
          let o = a.t < 0.5 ? 4 * a.t ** 3 : 1 - (-2 * a.t + 2) ** 3 / 2,
            c = typeof a.toEl == "function" ? a.toEl() : a.toEl,
            l = c && c.isConnected ? c.getBoundingClientRect() : a.a,
            h = {
              left: a.a.left + (l.left - a.a.left) * o,
              top: a.a.top + (l.top - a.a.top) * o,
              width: a.a.width + (l.width - a.a.width) * o,
              height: a.a.height + (l.height - a.a.height) * o,
            };
          if (
            ((h.bottom = h.top + h.height),
            (h.right = h.left + h.width),
            (a.s.obj.rotation.y = a.s.obj.rotation.y * (1 - o)),
            r(a.s, h),
            a.t >= 1)
          ) {
            let u = a.done;
            ((a.s.flying = !1),
              a.s.el.isConnected || this.S.remove(a.s.root),
              (this.fly = null),
              u && u());
          }
        }
      }
    };
export { qi, Ei, Qd, lo, co, yh, vh, oo };
