// Serves the static site and:
//  - POST /api/feedback: the site's feedback form, emailed through Cloudflare Email Routing
//    (destination is the FEEDBACK_TO secret, not in this repo).
//  - Content pages (question pages in 26 languages, sitemaps, llms.txt) live in D1 table `pages`
//    and are served when no static asset matches. They are published with POST /api/_ingest
//    (header X-Ingest-Key = INGEST_KEY secret) by scripts/publish_pages.py, so thousands of pages
//    don't need an asset deploy.
//  - Visit counting for backlink attribution: each page view and download writes one row to
//    D1 (database "sth-visits", table visits): source (?ref= tag or referring host), path,
//    country, device. No cookies, no IP addresses.
import { EmailMessage } from "cloudflare:email";

// Sender must be on a zone with Email Routing on; rsemihkoca.com has it (only the inbox sees this address).
const FROM = "screentimehistory-feedback@rsemihkoca.com";
const KINDS = { feature: "Feature request", problem: "Problem", works: "Works on my Mac", other: "Feedback" };
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|preview|fetch|curl|wget|python|httpclient|headless|lighthouse|monitor/i;
const OWN = /(^|\.)screentimehistory\.(com|rsemihkoca\.com)$/;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/feedback") {
      const res = await feedback(request, env, url);
      ctx.waitUntil(track(env, request, url, "feedback", res.status));
      return res;
    }
    if (url.pathname === "/api/_ingest") return ingest(request, env);
    // Sitemaps and llms.txt are rewritten on every publish (D1); a stale copy in static assets must not win.
    if ((request.method === "GET" || request.method === "HEAD") && /^\/(llms\.txt|sitemap[\w-]*\.xml)$/.test(url.pathname)) {
      const fresh = await fromD1(env, url, request);
      if (fresh) return fresh;
    }
    let res = await env.ASSETS.fetch(request);
    if (res.status === 404 && (request.method === "GET" || request.method === "HEAD")) {
      const page = await fromD1(env, url, request);
      if (page) res = page;
    }
    const type = res.headers.get("Content-Type") || "";
    if (request.method === "GET" && (type.includes("text/html") || url.pathname.startsWith("/download/"))) {
      ctx.waitUntil(track(env, request, url, url.pathname.startsWith("/download/") ? "download" : "view", res.status));
    }
    return res;
  },
};

async function fromD1(env, url, request) {
  if (!env.DB) return null;
  let path = url.pathname;
  // /slug -> /slug/ (pages are stored with a trailing slash, like the static html_handling)
  const last = path.split("/").pop();
  if (!path.endsWith("/") && !last.includes(".")) {
    const row = await env.DB.prepare("SELECT 1 FROM pages WHERE path = ?").bind(path + "/").first();
    return row ? Response.redirect(new URL(path + "/" + url.search, url), 301) : null;
  }
  const cache = caches.default;
  const key = new Request(url.origin + path, { method: "GET" });
  let hit = await cache.match(key);
  if (hit) return request.method === "HEAD" ? new Response(null, hit) : hit;
  const row = await env.DB.prepare("SELECT ctype, body, updated FROM pages WHERE path = ?").bind(path).first();
  if (!row) return null;
  const res = new Response(row.body, { headers: {
    "Content-Type": row.ctype, "Cache-Control": "public, max-age=600", "Last-Modified": new Date(row.updated).toUTCString() } });
  await cache.put(key, res.clone());
  return request.method === "HEAD" ? new Response(null, res) : res;
}

async function ingest(request, env) {
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
  if (!env.INGEST_KEY || request.headers.get("X-Ingest-Key") !== env.INGEST_KEY) return new Response("Forbidden", { status: 403 });
  const { pages = [], remove = [] } = await request.json();
  const now = new Date().toISOString();
  const stmts = pages.map(p => env.DB.prepare(
    "INSERT INTO pages (path, ctype, body, updated) VALUES (?,?,?,?) ON CONFLICT(path) DO UPDATE SET ctype=excluded.ctype, body=excluded.body, updated=excluded.updated"
  ).bind(p.path, p.ctype || "text/html; charset=utf-8", p.body, now));
  for (const path of remove) stmts.push(env.DB.prepare("DELETE FROM pages WHERE path = ?").bind(path));
  if (stmts.length) await env.DB.batch(stmts);
  const cache = caches.default;
  await Promise.all([...pages.map(p => p.path), ...remove].map(p => cache.delete(new Request(new URL(request.url).origin + p))));
  return Response.json({ ok: true, upserted: pages.length, removed: remove.length });
}

async function track(env, request, url, kind, status) {
  if (!env.DB) return;
  try {
    const ua = request.headers.get("User-Agent") || "";
    const refererRaw = request.headers.get("Referer") || "";
    let refHost = "", refTag = url.searchParams.get("ref") || "";
    try {
      const r = new URL(refererRaw);
      refHost = r.hostname.replace(/^www\./, "");
      // a download clicked on our own page inherits that page's ?ref= tag
      if (OWN.test(r.hostname)) { refTag = refTag || r.searchParams.get("ref") || ""; refHost = "(self)"; }
    } catch {}
    const source = refTag ? "ref:" + refTag : refHost || "(direct)";
    const device = BOT.test(ua) ? "bot" : /iPhone|iPad|Android|Mobile/i.test(ua) ? "mobile" : /Macintosh/i.test(ua) ? "mac" : "desktop";
    await env.DB.prepare("INSERT INTO visits (kind, source, path, ref_host, ref_tag, country, device, lang, referer, status) VALUES (?,?,?,?,?,?,?,?,?,?)")
      .bind(kind, source.slice(0, 200), url.pathname.slice(0, 200), refHost.slice(0, 100), refTag.slice(0, 100),
            request.cf?.country || "", device, (request.headers.get("Accept-Language") || "").slice(0, 2),
            refererRaw.slice(0, 300), status).run();
  } catch {}
}

async function feedback(request, env, url) {
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const wantsJson = (request.headers.get("Accept") || "").includes("application/json");
  const done = (ok, status) => wantsJson
    ? Response.json({ ok }, { status })
    : Response.redirect(new URL(ok ? "/?sent=1#feedback" : "/?sent=0#feedback", url), 303);

  let form;
  try { form = await request.formData(); } catch { return done(false, 400); }
  const get = (k, max) => String(form.get(k) || "").slice(0, max).trim();
  if (get("website", 200)) return done(true, 200); // honeypot: bots fill it, pretend success
  const message = get("message", 4000);
  if (!message) return done(false, 400);
  const kind = KINDS[get("kind", 20)] || KINDS.other;
  const email = get("email", 200);
  const replyTo = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email) ? email : "";

  const body = [
    message, "", "---",
    `Type: ${kind}`,
    `Reply to: ${replyTo || "(not given)"}`,
    `Country: ${request.cf?.country || "?"}`,
    `Browser: ${(request.headers.get("User-Agent") || "?").slice(0, 300)}`,
  ].join("\n");

  const raw = [
    `From: Screen Time History <${FROM}>`,
    `To: ${env.FEEDBACK_TO}`,
    ...(replyTo ? [`Reply-To: ${replyTo}`] : []),
    `Subject: [Screen Time History] ${kind}`,
    `Message-ID: <${crypto.randomUUID()}@screentimehistory.com>`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    btoa(String.fromCharCode(...new TextEncoder().encode(body))).replace(/.{76}/g, "$&\r\n"),
  ].join("\r\n");

  try {
    await env.FEEDBACK.send(new EmailMessage(FROM, env.FEEDBACK_TO, raw));
    return done(true, 200);
  } catch (e) {
    console.log("feedback send failed", e && e.message);
    return done(false, 502);
  }
}
