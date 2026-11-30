// Serves the static site, plus POST /api/feedback: the site's feedback form, emailed to the developer
// through Cloudflare Email Routing. The destination address is a secret (FEEDBACK_TO), not in this repo.
import { EmailMessage } from "cloudflare:email";

const FROM = "feedback@screentimehistory.com";
const KINDS = { feature: "Feature request", problem: "Problem", works: "Works on my Mac", other: "Feedback" };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/feedback") return env.ASSETS.fetch(request);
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
  },
};
