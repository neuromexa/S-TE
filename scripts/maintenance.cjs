// Checks the "back soon" page (src/maintenance.js), the default for production builds.
//   node scripts/maintenance.cjs        builds in maintenance mode, serves on :4321, checks
//   NOBUILD=1 node scripts/maintenance.cjs   uses the current dist/
const { chromium, devices } = require("playwright");
const { spawn, execSync } = require("child_process");

const BASE = "http://127.0.0.1:4321";
const fails = [];
const check = (ok, what) => (ok ? console.log("  ok   ", what) : (fails.push(what), console.log("  FAIL ", what)));

(async () => {
  if (!process.env.NOBUILD) {
    const env = { ...process.env };
    delete env.VITE_MAINTENANCE;
    execSync("npx vite build", { stdio: "ignore", env });
  }
  const srv = spawn("npx", ["vite", "preview", "--port", "4321", "--strictPort", "--host", "127.0.0.1"], { stdio: "ignore", detached: true });
  for (let i = 0; i < 60; i++) {
    try { await fetch(BASE); break; } catch { await new Promise((r) => setTimeout(r, 250)); }
  }
  const browser = await chromium.launch();
  try {
    console.log("Maintenance page:");
    for (const [label, opts] of [["desktop", { viewport: { width: 1440, height: 900 } }], ["phone", devices["iPhone 13"]]]) {
      const ctx = await browser.newContext(opts);
      const p = await ctx.newPage();
      const errs = [];
      p.on("pageerror", (e) => errs.push(e.message));
      p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
      for (const path of ["/", "/urun/nero", "/iletisim"]) {
        await p.goto(BASE + path);
        await p.waitForSelector(".m-hero h1");
        check((await p.locator("h1").count()) === 1, `${label} ${path}: one h1`);
      }
      check((await p.locator("html").getAttribute("lang")) === "en", `${label}: page language is English`);
      check(await p.locator('.m-contact a[href^="mailto:"]').isVisible(), `${label}: contact email link`);
      check(await p.locator(".m-foot").isVisible(), `${label}: footer`);
      check(!/\[|000 000/.test(await p.locator("body").innerText()), `${label}: no placeholder text`);
      check((await p.locator(".m-fly").count()) >= 6, `${label}: furniture is flying`);
      const overflow = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      check(!overflow, `${label}: no sideways scroll`);
      // catch one: they move, so press where one is right now
      await p.evaluate(() => document.querySelector(".m-fly").dispatchEvent(new PointerEvent("pointerdown", { bubbles: true })));
      check((await p.locator(".m-score").innerText()) === "1", `${label}: catching a piece counts`);
      check(/caught|Got|secured|grounded|pretending|stretching/.test(await p.locator(".m-msg").innerText()), `${label}: catch message`);
      check(errs.length === 0, `${label}: no errors${errs.length ? " (" + errs.join(" | ") + ")" : ""}`);
      await ctx.close();
    }

    console.log("Preview switch:");
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const p = await ctx.newPage();
    await p.goto(BASE + "/?preview=1");
    await p.waitForSelector("header.top .logo");
    check((await p.locator(".m-hero").count()) === 0, "?preview=1 shows the full site");
    await p.waitForFunction(() => getComputedStyle(document.body).backgroundColor !== "rgba(0, 0, 0, 0)", null, { timeout: 5000 }).catch(() => {});
    check((await p.evaluate(() => getComputedStyle(document.body).backgroundColor)) === "rgb(255, 244, 226)", "the full site is styled in preview (its CSS loads)");
    check((await p.evaluate(() => getComputedStyle(document.querySelector("header.top")).position)) !== "static", "header has its layout");
    await p.goto(BASE + "/mobilya");
    await p.waitForSelector("header.top .logo");
    check(true, "preview is remembered on other pages");
    await p.goto(BASE + "/?preview=0");
    await p.waitForSelector(".m-hero h1");
    check(true, "?preview=0 goes back to the maintenance page");
    await ctx.close();
  } finally {
    await browser.close();
    try { process.kill(-srv.pid); } catch {}
  }
  console.log(fails.length ? `\n${fails.length} problem(s).` : "\nMaintenance page: all good.");
  process.exit(fails.length ? 1 : 0);
})();
