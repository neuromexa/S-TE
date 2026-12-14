// Re-renders public/renders/room-<space>.webp (home page and phone gallery) with
// Blender Cycles, a real path tracer: light bounces, soft corners, lit windows.
//
//   1. pip install bpy            (Blender as a Python module; once)
//   2. npm run dev                (in another terminal)
//   3. npm run render:rooms       (or: BLENDER_PY=/path/to/python node scripts/render-rooms.cjs)
//
// Each room is opened in the room designer with its preset furniture, exported as glTF
// (src/dev/render-hooks.js → __roomGLB) and rendered by scripts/cycles-room.py.
// Set SAMPLES=32 for a quick draft. ONLY=cafe renders one room.
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs"), os = require("os"), path = require("path");

const OUT = path.join(__dirname, "..", "public", "renders") + "/";
const BASE = process.env.BASE || "http://127.0.0.1:5173";
const PY = process.env.BLENDER_PY || "python3";
const SAMPLES = +process.env.SAMPLES || 128;
const ROOMS = { restaurant: "restoran", cafe: "kafe", lobby: "otel-lobisi", home: "ev" };
// camera per room (three.js coordinates, metres) and light balance
const SHOT = { pos: [0, 1.65, 5.4], tgt: [0, 0.95, -1.0], fov: 42, window: 3, exposure: 0.5, skyStrength: 2 };
const PER_ROOM = {
  restaurant: {},
  cafe: {},
  // the mirror faces the open front of the room: give its reflection a wall to show
  lobby: { pos: [0, 1.75, 5.6], tgt: [0, 1.2, -1.0], fov: 46, frontWall: true },
  home: {},
};

(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rooms-"));
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const list = Object.entries(ROOMS).filter(([env]) => !process.env.ONLY || process.env.ONLY === env);
  for (const [env, slug] of list) {
    const p = await b.newPage({ viewport: { width: 1400, height: 900 }, locale: "tr-TR" });
    p.on("pageerror", (e) => console.log("ERR", e.message));
    await p.goto(BASE + "/");
    await p.evaluate(() => (localStorage.clear(), localStorage.setItem("neopruva-cookie-ok", "true")));
    await p.goto(`${BASE}/oda?mekan=${slug}&render=1`);
    await p.waitForFunction(() => window.__engine && window.__engine.builder && window.__engine.builder.items.length > 0, null, { timeout: 90000 });
    // wait until every preset piece has landed (their drop animations run slowly in a software GPU)
    await p.waitForFunction(() => { const b = window.__engine.builder; return b.items.length >= 1 && !b.anims.length; }, null, { timeout: 90000, polling: 500 });
    await p.waitForTimeout(3000);
    await p.waitForFunction(() => !window.__engine.builder.anims.length, null, { timeout: 90000, polling: 500 });
    const r = await p.evaluate(() => window.__roomGLB());
    const glb = path.join(tmp, env + ".glb"), png = path.join(tmp, env + ".png");
    fs.writeFileSync(glb, Buffer.from(r.glb, "base64"));
    await p.close();

    const cfg = { ...SHOT, ...PER_ROOM[env], w: 1200, h: 800, samples: SAMPLES };
    console.log("rendering " + env + " …");
    execFileSync(PY, [path.join(__dirname, "cycles-room.py"), glb, png, JSON.stringify(cfg)], { stdio: ["ignore", "ignore", "inherit"] });

    // PNG → WebP in the browser (no extra image tools needed)
    const q = await b.newPage();
    const webp = await q.evaluate(async (u) => {
      const im = new Image();
      im.src = u;
      await im.decode();
      const c = document.createElement("canvas");
      c.width = 1200;
      c.height = 800;
      c.getContext("2d").drawImage(im, 0, 0, 1200, 800);
      return c.toDataURL("image/webp", 0.86).split(",")[1];
    }, "data:image/png;base64," + fs.readFileSync(png).toString("base64"));
    await q.close();
    fs.writeFileSync(OUT + "room-" + env + ".webp", Buffer.from(webp, "base64"));
    console.log("room-" + env + ".webp");
  }
  await b.close();
  if (process.env.KEEP) console.log("kept " + tmp);
  else fs.rmSync(tmp, { recursive: true, force: true });
})();
