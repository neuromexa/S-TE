// Early GLB downloads, shared with the 3D engine.
// A page can start fetching the models it will need before engine.js has even arrived;
// the engine's loader then parses these bytes instead of downloading the file again.
const files = {}; // model name -> Promise<ArrayBuffer>
const got = {}; // model name -> { loaded, total }
const fns = new Set();

export function warmGlb(name) {
  return (files[name] ||= fetch(`/models/${name}.glb`).then(async (res) => {
    if (!res.ok || !res.body) throw new Error("GLB " + res.status);
    const total = +res.headers.get("content-length") || 0;
    const reader = res.body.getReader(), parts = [];
    let loaded = 0;
    got[name] = { loaded, total };
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value);
      loaded += value.length;
      got[name] = { loaded, total: Math.max(total, loaded) };
      fns.forEach((fn) => fn());
    }
    const out = new Uint8Array(loaded);
    let o = 0;
    for (const p of parts) out.set(p, o), (o += p.length);
    return out.buffer;
  }).catch((e) => {
    delete files[name]; // let the engine fall back to its own loader
    throw e;
  }));
}

/** Bytes of a model that was warmed (or null when it was not asked for). */
export const warmed = (name) => files[name] || null;

/** Overall progress (0..1) of the models in `names`, and a listener for changes. */
export function warmProgress(names) {
  let l = 0, t = 0;
  for (const n of names) {
    const g = got[n];
    if (g) (l += g.loaded), (t += g.total || g.loaded);
  }
  return t ? l / t : 0;
}
export const onWarm = (fn) => (fns.add(fn), () => fns.delete(fn));
