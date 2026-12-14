import { defineConfig } from "vite";

// Preload the fonts the first screen uses (Tilt Warp headings, Onest text; Latin and the
// Latin Extended part that holds ş ğ ı İ), so text does not reflow when they arrive late.
const PRELOAD = /^(tilt-warp-(latin|latin-ext)-400|onest-(latin|latin-ext)-(400|600))-normal-.*\.woff2$/;

const preloadFonts = {
  name: "preload-fonts",
  transformIndexHtml: {
    order: "post",
    handler(html, { bundle }) {
      if (!bundle) return html;
      const files = Object.keys(bundle).filter((f) => PRELOAD.test(f.split("/").pop()));
      return {
        html,
        tags: files.map((f) => ({
          tag: "link",
          attrs: { rel: "preload", href: "/" + f, as: "font", type: "font/woff2", crossorigin: "" },
          injectTo: "head",
        })),
      };
    },
  },
};

export default defineConfig({ plugins: [preloadFonts] });
