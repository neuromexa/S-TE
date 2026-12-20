// Interaction tests: the things a visitor does, end to end, in a real browser.
//   npm test   (runs scripts/smoke.cjs, then this)
//   BASE=http://127.0.0.1:5173 node scripts/flows.cjs
const { chromium, devices } = require("playwright");
const { spawn, execSync } = require("child_process");

async function server() {
  if (process.env.BASE) return { base: process.env.BASE, stop: () => {} };
  if (!process.env.NOBUILD) execSync("npx vite build", { stdio: "ignore", env: { ...process.env, VITE_MAINTENANCE: "off" } });
  const p = spawn("npx", ["vite", "preview", "--port", "4320", "--strictPort", "--host", "127.0.0.1"], { stdio: "ignore", detached: true });
  const base = "http://127.0.0.1:4320";
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(base)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  return { base, stop: () => process.kill(-p.pid) };
}

const results = [];
async function test(name, fn) {
  const t0 = Date.now();
  try {
    await fn();
    results.push(`  ok    ${name} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
  } catch (e) {
    results.push(`  FAIL  ${name}: ${e.message.split("\n")[0]}`);
  }
}
const expect = (cond, msg) => {
  if (!cond) throw new Error(msg);
};

(async () => {
  const { base, stop } = await server();
  const browser = await chromium.launch();
  const open = async (opts = { viewport: { width: 1440, height: 900 } }, lang = "tr") => {
    const ctx = await browser.newContext(opts);
    await ctx.addInitScript((l) => {
      if (!sessionStorage.getItem("init")) {
        sessionStorage.setItem("init", "1");
        localStorage.setItem("neopruva-cookie-ok", "true");
        localStorage.setItem("neopruva-lang", JSON.stringify(l));
      }
    }, lang);
    const page = await ctx.newPage();
    page.errors = [];
    page.on("pageerror", (e) => page.errors.push(e.message));
    return { ctx, page };
  };
  const count = (page) => page.evaluate(() => +(document.querySelector("#count")?.hidden ? 0 : document.querySelector("#count")?.textContent || 0));

  await test("product page: choose fabric, top and seats, add to the quote list", async () => {
    const { ctx, page } = await open();
    await page.goto(base + "/urun/nero", { waitUntil: "networkidle" });
    await page.waitForSelector("#pvw canvas", { timeout: 60000 });
    const fab = page.locator("[data-f]").nth(2);
    const fid = await fab.getAttribute("data-f");
    await fab.click();
    await page.waitForFunction((f) => document.querySelector(`[data-f="${f}"]`).classList.contains("on"), fid);
    await page.locator("[data-top]").nth(1).click();
    await page.locator('[data-seats="8"]').click();
    expect((await page.textContent("#dims")).length > 3, "dimensions not shown");
    await page.click("#add");
    await page.waitForFunction(() => document.querySelector("#count") && !document.querySelector("#count").hidden);
    expect((await count(page)) === 1, "quote count is not 1");
    await page.click(".qbtn");
    await page.waitForSelector(".qi");
    const txt = await page.textContent(".qlist");
    expect(/Nero/.test(txt) && /8/.test(txt), "quote list does not show Nero with 8 seats: " + txt.slice(0, 120));
    const msg = await page.inputValue("textarea[name=message]");
    expect(/Nero/.test(msg), "message is not prefilled with the list");
    expect(!page.errors.length, page.errors.join("; "));
    await ctx.close();
  });

  await test("quote form: validation, then hand-off to email when no mail service", async () => {
    const { ctx, page } = await open();
    await page.goto(base + "/teklif", { waitUntil: "networkidle" });
    await page.click("#form [type=submit]");
    expect((await page.textContent("#fOut")).length > 5, "no validation message for an empty form");
    await page.fill("input[name=name]", "Test Kişi");
    await page.fill("input[name=email]", "test@example.com");
    await page.click("#form [type=submit]");
    expect(/onay|consent|KVKK/i.test(await page.textContent("#fOut")), "no consent message");
    await page.check("input[name=consent]");
    let mailto = "";
    await page.route("**/*", (r) => r.continue());
    page.on("framenavigated", () => {});
    await page.evaluate(() => {
      // record the mailto: hand-off instead of leaving the page
      const d = Object.getOwnPropertyDescriptor(Location.prototype, "href");
      window.__go = "";
      try {
        Object.defineProperty(location, "href", { set: (v) => (window.__go = v), get: () => d.get.call(location), configurable: true });
      } catch {}
    });
    await page.click("#form [type=submit]");
    await page.waitForFunction(() => !/…|\.\.\./.test(document.querySelector("#fOut").textContent), null, { timeout: 15000 });
    const out = await page.textContent("#fOut");
    mailto = await page.evaluate(() => window.__go || "");
    expect(/e-posta programınız|email app|gönderildi|sent/i.test(out), "unexpected result: " + out);
    if (mailto) expect(mailto.startsWith("mailto:"), "hand-off is not a mailto: link");
    expect(!page.errors.length, page.errors.join("; "));
    await ctx.close();
  });

  await test("quote list: remove a piece", async () => {
    const { ctx, page } = await open();
    await page.goto(base + "/urun/lune", { waitUntil: "networkidle" });
    await page.click("#add");
    await page.goto(base + "/teklif", { waitUntil: "networkidle" });
    const n0 = await page.locator(".qi").count();
    expect(n0 >= 1, "no items");
    const rm = page.locator(".qi [data-rm], .qi button").last();
    await rm.click();
    await page.waitForTimeout(400);
    expect((await page.locator(".qi").count()) === n0 - 1, "piece not removed");
    expect(!page.errors.length, page.errors.join("; "));
    await ctx.close();
  });

  await test("room designer: photo first, live room, add a piece, change fabric, send to quote", async () => {
    const { ctx, page } = await open();
    await page.goto(base + "/oda?mekan=kafe", { waitUntil: "commit" });
    await page.waitForSelector("#bph", { timeout: 10000 });
    await page.waitForFunction(() => !document.querySelector("#pload"), null, { timeout: 120000 });
    await page.waitForFunction(() => /^[1-9]/.test(document.querySelector("#bcount").textContent), null, { timeout: 60000 });
    const before = parseInt(await page.textContent("#bcount"));
    await page.locator('#tray .ti[data-pid="orbit"]').click();
    await page.waitForFunction((b) => parseInt(document.querySelector("#bcount").textContent) === b + 1, before, { timeout: 60000 });
    await page.waitForSelector("#insp.on", { timeout: 10000 });
    await page.locator("#insp [data-f]").nth(1).click();
    await page.waitForTimeout(800);
    await page.locator('#insp [data-a="r"]').click();
    await page.click("#bquote");
    await page.waitForURL("**/teklif", { timeout: 20000 });
    await page.waitForSelector(".qi");
    expect((await page.locator(".qi").count()) === before + 1, "quote list does not hold every piece of the room");
    expect(await page.locator(".rimg img").count(), "room picture missing from the quote page");
    expect(!page.errors.length, page.errors.join("; "));
    await ctx.close();
  });

  await test("room designer: switching spaces keeps working", async () => {
    const { ctx, page } = await open();
    await page.goto(base + "/oda", { waitUntil: "commit" });
    await page.waitForFunction(() => !document.querySelector("#pload"), null, { timeout: 120000 });
    for (const env of ["lobby", "home", "restaurant"]) {
      await page.click(`[data-env="${env}"]`);
      await page.waitForTimeout(1500);
      expect(await page.locator(`[data-env="${env}"].on`).count(), env + " not selected");
    }
    expect(/mekan=restoran/.test(page.url()), "URL does not follow the space");
    expect(!page.errors.length, page.errors.join("; "));
    await ctx.close();
  });

  await test("language switch: TR ↔ EN on the same page", async () => {
    const { ctx, page } = await open();
    await page.goto(base + "/mobilya", { waitUntil: "networkidle" });
    const tr = await page.textContent("h1");
    await page.click('.hd [data-lang="en"]');
    await page.waitForTimeout(300);
    const en = await page.textContent("h1");
    expect(tr !== en, "heading did not change language");
    expect((await page.getAttribute("html", "lang")) === "en", "html lang not updated");
    await page.reload({ waitUntil: "networkidle" });
    expect((await page.textContent("h1")) === en, "language not remembered");
    await ctx.close();
  });

  await test("phone: menu opens and closes, room page shows the gallery", async () => {
    const { ctx, page } = await open(devices["iPhone 13"]);
    await page.goto(base + "/", { waitUntil: "networkidle" });
    await page.click(".burger");
    expect(await page.isVisible("#mnav"), "menu did not open");
    await page.locator('#mnav a[href="/oda"]').first().click();
    await page.waitForURL("**/oda");
    expect(!(await page.isVisible("#mnav")), "menu did not close after navigating");
    expect(!(await page.locator("#bvw").count()), "phone got the 3D designer");
    expect((await page.locator("main img").count()) >= 4, "room gallery missing");
    expect(!page.errors.length, page.errors.join("; "));
    await ctx.close();
  });

  await test("cookie notice: shows once, stays closed", async () => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    await page.goto(base + "/", { waitUntil: "networkidle" });
    expect(await page.isVisible(".cookie"), "cookie notice missing");
    await page.click(".cookie button");
    await page.reload({ waitUntil: "networkidle" });
    expect(!(await page.isVisible(".cookie")), "cookie notice came back");
    await ctx.close();
  });

  await test("catalogue: categories and product cards lead to product pages", async () => {
    const { ctx, page } = await open();
    await page.goto(base + "/mobilya", { waitUntil: "networkidle" });
    const cards = await page.locator('a[href^="/urun/"]').count();
    expect(cards >= 8, "only " + cards + " product links");
    await page.locator('a[href^="/urun/"]').first().click();
    await page.waitForURL("**/urun/**");
    await page.waitForSelector("#add");
    expect(!page.errors.length, page.errors.join("; "));
    await ctx.close();
  });

  await browser.close();
  stop();
  console.log("Flows:\n" + results.join("\n"));
  if (results.some((r) => r.includes("FAIL"))) process.exit(1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
