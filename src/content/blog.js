// Blog posts: every src/content/blog/*.md file is a post.
// File format:
//   ---
//   title: Türkçe başlık
//   title_en: English title          (optional; without it the post shows in Turkish)
//   date: 2026-12-01
//   excerpt: Kısa özet
//   excerpt_en: Short summary
//   tag: Rehber | Guide
//   image: /renders/nero-taupe.webp
//   products: nero, kafes            (optional: product cards under the post)
//   ---
//   Turkish text in Markdown…
//   ===EN===
//   English text in Markdown…
import { esc } from "../core/dom.js";
import { getLang } from "../core/i18n.js";

const files = import.meta.glob("./blog/*.md", { query: "?raw", import: "default", eager: true });

function parse(path, raw) {
  const slug = path.split("/").pop().replace(/\.md$/, "");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta = {};
  (m ? m[1] : "").split("\n").forEach((line) => {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  });
  const [tr, en] = (m ? m[2] : raw).split(/^===EN===\s*$/m);
  return {
    slug,
    date: meta.date || "",
    image: meta.image || "",
    products: (meta.products || "").split(",").map((s) => s.trim()).filter(Boolean),
    tr: { title: meta.title || slug, excerpt: meta.excerpt || "", tag: (meta.tag || "").split("|")[0].trim(), body: tr.trim() },
    en: en ? { title: meta.title_en || meta.title, excerpt: meta.excerpt_en || meta.excerpt || "", tag: ((meta.tag || "").split("|")[1] || meta.tag || "").trim(), body: en.trim() } : null,
  };
}

export const POSTS = Object.entries(files)
  .map(([p, raw]) => parse(p, raw))
  .sort((a, b) => (a.date < b.date ? 1 : -1));

/** The post's text in the current language (falls back to Turkish). */
export const L = (post) => (getLang() === "en" && post.en ? post.en : post.tr);
export const readMinutes = (post) => Math.max(1, Math.round(L(post).body.split(/\s+/).length / 200));
export const fmtDate = (d) =>
  d ? new Date(d + "T12:00:00").toLocaleDateString(getLang() === "en" ? "en-GB" : "tr-TR", { day: "numeric", month: "long", year: "numeric" }) : "";

/** Minimal Markdown: ## headings, paragraphs, - and 1. lists, > quotes, **bold**, *italic*, [links](/url). */
export function md(src, { br = false } = {}) {
  const inline = (s) =>
    esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/\[(.+?)\]\(((?:\/|https?:\/\/)[^\s)]*)\)/g, (_, txt, url) => `<a href="${url}"${url.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${txt}</a>`);
  const out = [];
  let list = null;
  const flush = () => list && (out.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i)}</li>`).join("")}</${list.tag}>`), (list = null));
  for (const block of src.split(/\n{2,}/)) {
    const lines = block.split("\n");
    if (lines.every((l) => /^\s*[-*] /.test(l)) || lines.every((l) => /^\s*\d+\. /.test(l))) {
      const tag = /^\s*\d+\./.test(lines[0]) ? "ol" : "ul";
      flush();
      list = { tag, items: lines.map((l) => l.replace(/^\s*([-*]|\d+\.) /, "")) };
      flush();
      continue;
    }
    flush();
    const h = block.match(/^(#{2,4}) (.+)$/);
    if (h) out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`);
    else if (block.startsWith("> ")) out.push(`<blockquote>${inline(block.replace(/^> ?/gm, ""))}</blockquote>`);
    else if (block.trim()) out.push(`<p>${br ? block.split("\n").map(inline).join("<br>") : inline(block.replace(/\n/g, " "))}</p>`);
  }
  flush();
  return out.join("\n");
}
