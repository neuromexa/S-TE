// "Back soon" page, shown while the catalogue is being prepared (see main.js for the switch).
// English only, on purpose. Furniture drawings drift around the screen, run away from the
// pointer and can be caught with a click or a tap. Contact details come from content/brand.js.
import "./css/maintenance.css";
import { BRAND, isSet } from "./content/brand.js";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const en = (v) => (Array.isArray(v) ? v[1] || v[0] : v);

// Flat retro drawings, 120×120, ink outline. Colours are the site palette.
const INK = "#2a1810";
const ITEMS = [
  {
    name: "chair",
    svg: `<rect x="30" y="8" width="46" height="56" rx="20" fill="#5cc08f"/><rect x="22" y="58" width="68" height="17" rx="8.5" fill="#2e7d5b"/><path d="M34 75 28 112M80 75l7 37" fill="none"/>`,
  },
  {
    name: "bar stool",
    svg: `<ellipse cx="60" cy="22" rx="34" ry="12" fill="#f4b400"/><path d="M42 32 32 114M78 32l10 82M60 34v80" fill="none"/><path d="M38 80h44" fill="none"/>`,
  },
  {
    name: "café table",
    svg: `<ellipse cx="60" cy="30" rx="48" ry="14" fill="#ff5b1f"/><path d="M60 44v54" fill="none"/><path d="M32 108c8-8 48-8 56 0z" fill="#2e7d5b"/>`,
  },
  {
    name: "sofa",
    svg: `<rect x="20" y="34" width="80" height="40" rx="14" fill="#ffe0c2"/><rect x="8" y="52" width="26" height="40" rx="12" fill="#ff5b1f"/><rect x="86" y="52" width="26" height="40" rx="12" fill="#ff5b1f"/><rect x="30" y="64" width="60" height="26" rx="8" fill="#ffb27f"/><path d="M60 64v26M20 92l-2 14M100 92l2 14" fill="none"/>`,
  },
  {
    name: "pendant lamp",
    svg: `<path d="M60 4v34" fill="none"/><path d="M22 76c0-24 17-38 38-38s38 14 38 38z" fill="#f4b400"/><circle cx="60" cy="86" r="10" fill="#fff4e2"/><path d="M40 104l-6 8M60 106v10M80 104l6 8" fill="none"/>`,
  },
  {
    name: "plant",
    svg: `<path d="M60 70C42 56 26 40 30 14c20 8 30 26 30 56zM60 70c18-14 34-30 30-56-20 8-30 26-30 56z" fill="#5cc08f"/><path d="M60 70V36" fill="none"/><path d="M34 70h52l-8 44H42z" fill="#ff5b1f"/>`,
  },
  {
    name: "armchair",
    svg: `<path d="M24 60V34c0-14 10-24 24-24h24c14 0 24 10 24 24v26z" fill="#2e7d5b"/><circle cx="48" cy="34" r="3" fill="${INK}"/><circle cx="72" cy="34" r="3" fill="${INK}"/><rect x="10" y="54" width="22" height="40" rx="10" fill="#5cc08f"/><rect x="88" y="54" width="22" height="40" rx="10" fill="#5cc08f"/><rect x="30" y="64" width="60" height="28" rx="8" fill="#5cc08f"/><path d="M26 94l-4 18M94 94l4 18" fill="none"/>`,
  },
  {
    name: "dining table",
    svg: `<rect x="6" y="36" width="108" height="14" rx="7" fill="#ffb27f"/><path d="M20 50l-6 62M100 50l6 62M36 50l-3 40M84 50l3 40" fill="none"/>`,
  },
];

const QUIPS = [
  (n) => `Got the ${n}! Back to the warehouse with you.`,
  (n) => `One ${n} secured. A few hundred to go.`,
  (n) => `The ${n} is pretending nothing happened.`,
  (n) => `Nice catch. The ${n} has been grounded.`,
  (n) => `${n[0].toUpperCase() + n.slice(1)} caught. It will try again. They always do.`,
  (n) => `The ${n} says it was only stretching its legs.`,
];

const STATUS = [
  ["Catalogue", "getting dressed", "wip"],
  ["3D showroom", "polishing the floors", "wip"],
  ["Trade desk", "open", "ok"],
];

const icon = {
  mail: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.5-4A8 8 0 1 1 9 19.5z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
};

function contactCards() {
  const subject = encodeURIComponent("Trade enquiry");
  const cards = [
    `<a class="mc-card" href="mailto:${esc(BRAND.email)}?subject=${subject}">${icon.mail}<span><b>Email us</b><em>${esc(BRAND.email)}</em></span></a>`,
  ];
  if (isSet(BRAND.phone)) cards.push(`<a class="mc-card" href="tel:${esc(BRAND.phone.replace(/\s/g, ""))}">${icon.phone}<span><b>Call us</b><em>${esc(BRAND.phone)}</em></span></a>`);
  if (BRAND.whatsapp) cards.push(`<a class="mc-card" href="https://wa.me/${esc(BRAND.whatsapp)}" target="_blank" rel="noopener">${icon.chat}<span><b>WhatsApp</b><em>Message the trade desk</em></span></a>`);
  if (isSet(BRAND.address)) cards.push(`<div class="mc-card">${icon.pin}<span><b>Showroom</b><em>${esc(en(BRAND.address))}</em></span></div>`);
  return cards.join("");
}

function socials() {
  const s = Object.entries(BRAND.social || {}).filter(([, u]) => u);
  if (!s.length) return "";
  return `<p class="mf-social">${s.map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(k[0].toUpperCase() + k.slice(1))}</a>`).join("")}</p>`;
}

function page() {
  const year = new Date().getFullYear();
  const company = isSet(BRAND.company) ? BRAND.company : BRAND.name;
  return `
<a class="skip" href="#contact">Skip to contact</a>
<header class="m-top">
  <div class="m-wrap m-bar">
    <a class="m-logo" href="/" aria-label="${esc(BRAND.name)}"><img src="${BRAND.logo}" alt="${esc(BRAND.name)}" width="211" height="34"></a>
    <a class="m-btn m-btn-ghost" href="#contact">Get in touch</a>
  </div>
</header>

<main id="main">
  <section class="m-hero" aria-labelledby="m-h1">
    <div class="m-sky" aria-hidden="true"></div>
    <div class="m-wrap m-hero-in">
      <span class="m-eyebrow">Back soon · wholesale furniture</span>
      <h1 id="m-h1">Our furniture <span class="m-hl">made a run for it.</span></h1>
      <p class="m-lead">We're building Neopruva: tables, chairs and seating for restaurants, cafés, hotels and residential projects, sold by the dozen, not by the piece. The catalogue is still getting dressed, and a few pieces have gone camera-shy. While we round them up, the trade desk is wide open.</p>
      <div class="m-actions">
        <a class="m-btn" href="#contact">Talk to the trade desk</a>
        <p class="m-hint" aria-live="polite"><span class="m-score">0</span> <span class="m-msg">caught so far. Go on, try to catch one.</span></p>
      </div>
      <ul class="m-status" aria-label="Launch status">
        ${STATUS.map(([k, v, c]) => `<li class="${c}"><i aria-hidden="true"></i><b>${k}:</b> ${v}</li>`).join("")}
      </ul>
    </div>
  </section>

  <section class="m-contact" id="contact" aria-labelledby="m-h2">
    <div class="m-wrap m-contact-in">
      <div>
        <h2 id="m-h2">Can't wait? Good. Neither can we.</h2>
        <p>Fitting out a restaurant, café, hotel or a block of flats? Send us what you need: pieces, quantities, finishes and your timeline. We'll come back with options and project pricing before the catalogue is even out.</p>
        <ul class="m-ticks">
          <li>Project and volume pricing</li>
          <li>Custom fabrics, tops and finishes</li>
          <li>Samples for your shortlist</li>
        </ul>
      </div>
      <div class="m-cards">${contactCards()}</div>
    </div>
  </section>
</main>

<footer class="m-foot">
  <div class="m-wrap m-foot-in">
    <div class="mf-brand">
      <img src="${BRAND.logoDark}" alt="${esc(BRAND.name)}" width="272" height="44" loading="lazy">
      <p>Wholesale tables, chairs and seating for restaurants, cafés, hotels and residential projects.</p>
      <p class="mf-tag">${esc(en(BRAND.tagline))}.</p>
    </div>
    <div class="mf-col">
      <h3>Contact</h3>
      <p><a href="mailto:${esc(BRAND.email)}">${esc(BRAND.email)}</a></p>
      ${isSet(BRAND.phone) ? `<p><a href="tel:${esc(BRAND.phone.replace(/\s/g, ""))}">${esc(BRAND.phone)}</a></p>` : ""}
      ${isSet(BRAND.address) ? `<p>${esc(en(BRAND.address))}</p>` : ""}
      ${isSet(BRAND.hours) ? `<p>${esc(en(BRAND.hours))}</p>` : ""}
      ${socials()}
    </div>
    <div class="mf-col">
      <h3>Coming soon</h3>
      <p>Full catalogue · 3D product viewer · space planner · online quote list</p>
    </div>
  </div>
  <div class="m-wrap mf-legal">
    <span>© ${year} ${esc(company)}. All rights reserved.</span>
    <span>No cookies, no tracking. Just furniture on the loose.</span>
  </div>
</footer>`;
}

// ---- the flying furniture -------------------------------------------------------------

function flock(sky) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(pointer: coarse)").matches;
  const score = document.querySelector(".m-score");
  const msg = document.querySelector(".m-msg");
  if (touch) msg.textContent = "caught so far. Tap one to catch it.";

  let W = 0, H = 0;
  const size = () => {
    const r = sky.getBoundingClientRect();
    W = r.width;
    H = r.height;
  };
  size();

  const small = W < 700;
  const count = small ? 7 : 11;
  const bodies = [];
  for (let i = 0; i < count; i++) {
    const it = ITEMS[i % ITEMS.length];
    const s = (small ? 62 : 86) + Math.random() * (small ? 26 : 44);
    const el = document.createElement("button");
    el.type = "button";
    el.className = "m-fly";
    el.setAttribute("aria-label", `Catch the ${it.name}`);
    el.tabIndex = -1; // decoration for pointer users; keyboard users get the contact links
    el.style.width = el.style.height = s + "px";
    el.innerHTML = `<svg viewBox="0 0 120 120" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${it.svg}</svg>`;
    sky.append(el);
    const b = {
      el, it, s,
      x: Math.random() * Math.max(1, W - s),
      y: Math.random() * Math.max(1, H - s),
      vx: (Math.random() - 0.5) * 1.6,
      vy: (Math.random() - 0.5) * 1.6,
      a: Math.random() * 40 - 20,
      va: (Math.random() - 0.5) * 0.6,
      caught: 0,
    };
    bodies.push(b);
    // pointerdown, not click: a piece running away between press and release still counts
    el.addEventListener("pointerdown", () => catchIt(b));
  }

  let caught = 0, q = 0;
  function catchIt(b) {
    if (b.caught) return;
    b.caught = 1;
    caught++;
    score.textContent = caught;
    msg.textContent = QUIPS[q++ % QUIPS.length](b.it.name);
    b.el.classList.add("got");
    // it escapes again a little later, from a random edge
    setTimeout(() => {
      b.el.classList.remove("got");
      b.caught = 0;
      const side = Math.random() < 0.5;
      b.x = side ? (Math.random() < 0.5 ? -b.s : W) : Math.random() * (W - b.s);
      b.y = side ? Math.random() * (H - b.s) : Math.random() < 0.5 ? -b.s : H;
      b.vx = (W / 2 - b.x) * 0.006;
      b.vy = (H / 2 - b.y) * 0.006;
    }, 2600);
  }

  const place = (b) => (b.el.style.transform = `translate3d(${b.x}px,${b.y}px,0) rotate(${b.a}deg)`);
  if (reduce) {
    bodies.forEach(place);
    return;
  }

  // pointer position relative to the sky; far away when not over the page
  let px = -9999, py = -9999;
  const hero = sky.parentElement;
  hero.addEventListener("pointermove", (e) => {
    const r = sky.getBoundingClientRect();
    px = e.clientX - r.left;
    py = e.clientY - r.top;
  }, { passive: true });
  hero.addEventListener("pointerleave", () => (px = py = -9999));
  addEventListener("resize", size, { passive: true });

  const R = touch ? 0 : 170; // flee radius (no hover on touch screens)
  let last = performance.now(), running = true;
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    last = performance.now();
    if (running) requestAnimationFrame(step);
  });

  function step(now) {
    if (!running) return;
    const dt = Math.min(2.5, (now - last) / 16.67);
    last = now;
    for (const b of bodies) {
      if (b.caught) continue;
      const cx = b.x + b.s / 2, cy = b.y + b.s / 2;
      const dx = cx - px, dy = cy - py, d = Math.hypot(dx, dy);
      if (R && d < R && d > 0.1) {
        const f = ((R - d) / R) * 0.9;
        b.vx += (dx / d) * f * dt;
        b.vy += (dy / d) * f * dt;
        b.va += (Math.random() - 0.5) * 0.5;
      }
      // a gentle wander, a soft speed limit, and friction back to a cruise
      b.vx += (Math.random() - 0.5) * 0.05 * dt;
      b.vy += (Math.random() - 0.5) * 0.05 * dt;
      const v = Math.hypot(b.vx, b.vy), max = 9, cruise = 0.9;
      if (v > max) { b.vx *= max / v; b.vy *= max / v; }
      if (v > cruise) { b.vx *= 0.985; b.vy *= 0.985; }
      b.va = Math.max(-3, Math.min(3, b.va * 0.99));
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.a += b.va * dt;
      // bounce off the edges of the hero (a returning piece glides in from outside)
      if (b.x < 0 && b.vx < 0) b.vx = -b.vx * 0.9;
      if (b.x > W - b.s && b.vx > 0) b.vx = -b.vx * 0.9;
      if (b.y < 0 && b.vy < 0) b.vy = -b.vy * 0.9;
      if (b.y > H - b.s && b.vy > 0) b.vy = -b.vy * 0.9;
      place(b);
    }
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ---- boot -------------------------------------------------------------------------------

document.documentElement.lang = "en";
document.title = `${BRAND.name} | Back soon`;
const desc = document.head.querySelector('meta[name="description"]');
if (desc) desc.content = "Neopruva: wholesale tables, chairs and seating for restaurants, cafés, hotels and residential projects. The catalogue is on its way; the trade desk is open.";
document.body.className = "m-body";
document.body.innerHTML = page();
flock(document.querySelector(".m-sky"));
