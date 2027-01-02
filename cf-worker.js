// iPhones, iPads and Safari only play a video that is sent in pieces (206). Cloudflare's file hosting
// always sends the whole file, so /wallpapers/s/<name>.mp4 serves the same video in pieces.
// cf-vid.js points Apple devices here; everyone else gets the files directly.
import SIZES from "./cf-sizes.json"; // file sizes, written by cf-build.sh
export default {
  async fetch(req, env) {
    const u = new URL(req.url), m = u.pathname.match(/^\/wallpapers\/s\/([\w.-]+\.mp4)$/);
    if (!m || (req.method !== "GET" && req.method !== "HEAD")) return new Response("Not found", { status: 404 });
    const r = await env.ASSETS.fetch(new URL("/wallpapers/" + m[1], u));
    if (r.status !== 200) return new Response("Not found", { status: 404 });
    const size = SIZES[m[1]] || 0, h = new Headers({ "content-type": "video/mp4", "accept-ranges": "bytes", "cache-control": "public, max-age=86400" });
    if (r.headers.get("etag")) h.set("etag", r.headers.get("etag").replace(/^W\//, ""));
    const q = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") || "");
    const ir = req.headers.get("if-range"), full = !size || !q || (!q[1] && !q[2]) || (ir && ir !== h.get("etag"));
    if (full) { if (size) h.set("content-length", size); return new Response(req.method === "HEAD" ? null : r.body, { headers: h }); }
    let a = q[1] ? +q[1] : Math.max(0, size - +q[2]), b = q[1] && q[2] ? Math.min(+q[2], size - 1) : size - 1;
    if (a >= size || a > b) { await r.body?.cancel(); h.set("content-range", `bytes */${size}`); return new Response(null, { status: 416, headers: h }); }
    h.set("content-range", `bytes ${a}-${b}/${size}`); h.set("content-length", b - a + 1);
    if (req.method === "HEAD") return new Response(null, { status: 206, headers: h });
    if (a === 0 && b === size - 1) return new Response(r.body, { status: 206, headers: h });
    const { readable, writable } = new FixedLengthStream(b - a + 1);
    (async () => {
      const w = writable.getWriter(), d = r.body.getReader(); let p = 0;
      try {
        while (p <= b) {
          const { done, value } = await d.read(); if (done) break;
          const s = Math.max(0, a - p), e = Math.min(value.length, b + 1 - p);
          if (e > s) await w.write(value.subarray(s, e));
          p += value.length;
        }
        await w.close();
      } catch (_) { w.abort().catch(() => {}); }
      d.cancel().catch(() => {});
    })();
    return new Response(readable, { status: 206, headers: h });
  }
};
