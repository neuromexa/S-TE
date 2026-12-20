// Boot: fonts, then either the full site or the "back soon" page.
//
// Maintenance mode is ON for production builds unless the build has VITE_MAINTENANCE=off
// (Vercel: Settings → Environment Variables, then redeploy). `npm run dev` shows the full
// site unless VITE_MAINTENANCE=on. While it is on, open the full site in your own browser
// with ?preview=1 (remembered on that browser) and go back with ?preview=0. It is a
// convenience switch, not a password: anyone who knows it can look.
import "@fontsource/tilt-warp/400.css";
import "@fontsource/onest/400.css";
import "@fontsource/onest/500.css";
import "@fontsource/onest/600.css";
import "@fontsource/onest/700.css";

const flag = import.meta.env.VITE_MAINTENANCE;
const maintenance = import.meta.env.DEV ? flag === "on" : flag !== "off";
const KEY = "neopruva-preview";

let preview = false;
try {
  const q = new URLSearchParams(location.search).get("preview");
  if (q === "1") localStorage.setItem(KEY, "1");
  if (q === "0") localStorage.removeItem(KEY);
  preview = localStorage.getItem(KEY) === "1";
} catch {
  /* storage blocked: no preview */
}

// Two separate loaders on purpose: written as if/else, the minifier merges the two imports
// into one call and Vite then preloads only one page's CSS (the full site came out unstyled).
const pages = {
  site: () => import("./site.js"),
  maintenance: () => import("./maintenance.js"),
};
pages[maintenance && !preview ? "maintenance" : "site"]();
