// Smoke test: crawls every page of the built site on a desktop and a phone and reports
//   - JavaScript errors and console errors
//   - requests that fail or return 4xx/5xx (own site only)
//   - images that do not load
//   - pages wider than the screen (horizontal scroll)
//   - leftover placeholder text ([...], {...}, undefined, NaN, 000 phone)
//   - missing <h1> or <title>
//
//   npm test                     (builds, starts `vite preview` on :4319, crawls)
//   BASE=http://127.0.0.1:5173 node scripts/smoke.cjs   (crawl a running server)
//   LANGS=tr node scripts/smoke.cjs                      (one language only)
const { chromium, devices } = require("playwright");
const { spawn, execSync } = require("child_process");

const LANGS = (process.env.LANGS || "tr,en").split(",");
const VIEWS = {
  desktop: { viewport: { width: 1440, height: 900 } },
  phone: devices["iPhone 13"],
};
const PLACEHOLDER = /\[[^\]\n]{2,}\]|\{\w+\}|\bundefined\b|\bNaN\b|000 000|\bExpo\b|alanadiniz/;

async function server() {
  if (process.env.BASE) return { base: process.env.BASE, stop: () => {} };
  execSync("npx vite build", { stdio: "ignore", env: { ...process.env, VITE_MAINTENANCE: "off" } });
  const p = spawn("npx", ["vite", "preview", "--port", "4319", "--strictPort", "--host", "127.0.0.1"], { stdio: "ignore", detached: true });
  const base = "http://127.0.0.1:4319";
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(base)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  return { base, stop: () => process.kill(-p.pid) };
}

(async () => {
  const { base, stop } = await server();
  const browser = await chromium.launch();
  const problems = [];
  let pages = 0;
  const report = (view, lang, url, msg) => problems.push(`[${view}/${lang}] ${url}  ${msg}`);

  for (const [view, opts] of Object.entries(VIEWS))
    for (const lang of LANGS) {
      const ctx = await browser.newContext(opts);
      await ctx.addInitScript((l) => {
        localStorage.setItem("neopruva-cookie-ok", "true");
        localStorage.setItem("neopruva-lang", JSON.stringify(l));
      }, lang);
      const queue = ["/", "/bu-sayfa-yok"], seen = new Set(queue);
      while (queue.length) {
        const url = queue.shift();
        const page = await ctx.newPage();
        const errs = [];
        page.on("pageerror", (e) => errs.push("JS error: " + e.message));
        page.on("console", (m) => m.type() === "error" && !/Failed to load resource/.test(m.text()) && errs.push("console: " + m.text()));
        page.on("response", (r) => r.url().startsWith(base) && r.status() >= 400 && !r.url().includes("/api/") && r.url() !== base + url && errs.push(`HTTP ${r.status()} ${r.url().slice(base.length)}`));
        page.on("requestfailed", (r) => r.url().startsWith(base) && !/ERR_ABORTED/.test(r.failure()?.errorText || "") && errs.push(`failed ${r.url().slice(base.length)} ${r.failure()?.errorText}`));
        try {
          await page.goto(base + url, { waitUntil: "networkidle", timeout: 60000 });
          // scroll through so lazy images load
          await page.evaluate(async () => {
            for (let y = 0; y < document.body.scrollHeight; y += 700) (scrollTo(0, y), await new Promise((r) => setTimeout(r, 40)));
          });
          await page.waitForTimeout(300);
          const r = await page.evaluate(() => ({
            title: document.title,
            h1: document.querySelectorAll("h1").length,
            wide: document.documentElement.scrollWidth - innerWidth,
            broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute("src")).map((i) => i.getAttribute("src")),
            text: document.body.innerText,
            links: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href")),
          }));
          if (!r.title) errs.push("no <title>");
          if (r.h1 !== 1) errs.push(`${r.h1} <h1> elements`);
          if (r.wide > 1) errs.push(`page is ${r.wide}px wider than the screen`);
          r.broken.forEach((s) => errs.push("broken image " + s));
          r.text.split("\n").filter((l) => PLACEHOLDER.test(l)).slice(0, 3).forEach((l) => errs.push("placeholder text: " + l.trim().slice(0, 90)));
          for (const h of r.links) {
            const u = h.split("#")[0];
            if (u && !/\.\w{2,5}($|\?)/.test(u) && !u.startsWith("/api/") && !seen.has(u)) (seen.add(u), queue.push(u));
          }
        } catch (e) {
          errs.push("could not load: " + e.message.split("\n")[0]);
        }
        [...new Set(errs)].forEach((m) => report(view, lang, url, m));
        pages++;
        await page.close();
      }
      await ctx.close();
    }

  await browser.close();
  stop();
  console.log(`${pages} page views checked (${Object.keys(VIEWS).join(" + ")}, ${LANGS.join(" + ")}).`);
  if (problems.length) {
    console.log(problems.length + " problem(s):\n" + problems.join("\n"));
    process.exit(1);
  }
  console.log("No problems found.");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
