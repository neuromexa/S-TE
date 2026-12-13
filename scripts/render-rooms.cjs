// Re-renders public/renders/room-<space>.webp (home page and phone gallery).
// Run `npm run dev` first, then: node scripts/render-rooms.cjs
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const OUT = path.join(__dirname, "..", "public", "renders") + "/";
const BASE = process.env.BASE || "http://127.0.0.1:5173";
const ROOMS = { restaurant: "restoran", cafe: "kafe", lobby: "otel-lobisi", home: "ev" };
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  for (const [env, slug] of Object.entries(ROOMS)) {
    const p = await b.newPage({ viewport: { width: 1400, height: 900 }, locale: "tr-TR" });
    p.on("pageerror", (e) => console.log("ERR", e.message));
    await p.goto(BASE + "/");
    await p.evaluate(() => (localStorage.clear(), localStorage.setItem("expo-cookie-ok", "true")));
    await p.goto(`${BASE}/oda?mekan=${slug}&render=1`);
    await p.waitForFunction(() => window.__engine && window.__engine.builder && window.__engine.builder.items.length > 0, null, { timeout: 60000 });
    await p.waitForTimeout(6000);
    const jpg = await p.evaluate(() => window.__roomShot(1800, 1200, [0, 2.2, 5.4], [0, 0.75, -0.7]));
    const webp = await p.evaluate(async (u) => {
      const im = new Image();
      im.src = u;
      await im.decode();
      const c = document.createElement("canvas");
      c.width = 1200;
      c.height = 800;
      const x = c.getContext("2d");
      x.imageSmoothingQuality = "high";
      x.drawImage(im, 0, 0, 1200, 800);
      return c.toDataURL("image/webp", 0.84).split(",")[1];
    }, jpg);
    fs.writeFileSync(OUT + "room-" + env + ".webp", Buffer.from(webp, "base64"));
    console.log("room-" + env + ".webp");
    await p.close();
  }
  await b.close();
})();
