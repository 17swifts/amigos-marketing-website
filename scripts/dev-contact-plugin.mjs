/**
 * Vite dev-server plugin that simulates the production /contact.php handler.
 *
 * Why this exists:
 *   The contact form posts to /contact.php, which on the production host is
 *   executed by Apache + PHP. Locally `npm run dev` only runs Astro / Vite —
 *   there's no PHP runtime, so the form would otherwise either 404 or stream
 *   the raw PHP source.
 *
 * What it does (in dev only):
 *   - Intercepts GET  /contact.php  → serves a friendly explainer page
 *   - Intercepts POST /contact.php  → parses the form fields, logs the
 *     submission to your terminal, and 303-redirects to /contact/?sent=1
 *     (or ?error=… on validation failure) — exactly like the PHP file.
 *
 * This plugin only runs in `serve` mode (dev). Production builds are not
 * affected; the real PHP file at server/contact.php is copied into dist/ by
 * scripts/copy-server-files.mjs and handled by Apache.
 */

export default function devContactPlugin() {
  return {
    name: "amigos:dev-contact-handler",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/contact.php", async (req, res, next) => {
        try {
          if (req.method === "GET") {
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(devStubHtml());
            return;
          }

          if (req.method !== "POST") {
            next();
            return;
          }

          const raw = await readBody(req);
          const fields = parseBody(req.headers["content-type"] ?? "", raw);

          if ((fields.get("website") ?? "") !== "") {
            return redirect(res, "/contact/?sent=1");
          }

          const firstName = (fields.get("firstName") ?? "").trim();
          const lastName = (fields.get("lastName") ?? "").trim();
          const email = (fields.get("email") ?? "").trim();
          const message = (fields.get("message") ?? "").trim();
          const audience = fields
            .getAll("audience")
            .concat(fields.getAll("audience[]"));

          if (!firstName || !lastName || !email || !message) {
            return redirect(res, "/contact/?error=missing");
          }

          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return redirect(res, "/contact/?error=email");
          }

          const audienceList = audience.length ? audience.join(", ") : "(none)";
          console.log("\n────────── Contact form submission (dev) ──────────");
          console.log(`Name:     ${firstName} ${lastName}`);
          console.log(`Email:    ${email}`);
          console.log(`Audience: ${audienceList}`);
          console.log("Message:");
          console.log(message);
          console.log("──────────────────────────────────────────────────");
          console.log(
            "(In production this would be emailed to amigos@timetohelp.nl)\n",
          );

          return redirect(res, "/contact/?sent=1");
        } catch (err) {
          console.error("[contact dev] handler error:", err);
          return redirect(res, "/contact/?error=mail");
        }
      });
    },
  };
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function parseBody(contentType, buffer) {
  const ct = String(contentType).toLowerCase();
  const text = buffer.toString("utf8");

  if (ct.includes("multipart/form-data")) {
    const boundaryMatch = ct.match(/boundary=(?:"([^"]+)"|([^;]+))/i);
    if (!boundaryMatch) return new URLSearchParams();
    const boundary = "--" + (boundaryMatch[1] ?? boundaryMatch[2]);
    const params = new URLSearchParams();
    for (const part of text.split(boundary)) {
      const trimmed = part.trim();
      if (!trimmed || trimmed === "--") continue;
      const headerEnd = trimmed.indexOf("\r\n\r\n");
      if (headerEnd === -1) continue;
      const headers = trimmed.slice(0, headerEnd);
      const value = trimmed.slice(headerEnd + 4).replace(/\r\n--$/, "");
      const nameMatch = headers.match(/name="([^"]+)"/i);
      if (nameMatch) params.append(nameMatch[1], value);
    }
    return params;
  }

  return new URLSearchParams(text);
}

function redirect(res, location) {
  res.statusCode = 303;
  res.setHeader("Location", location);
  res.end();
}

function devStubHtml() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>contact.php (dev stub)</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 40rem; margin: 4rem auto; padding: 0 1rem; color: #2E2A6E; line-height: 1.55; }
    code { background: #C7BEFF; padding: 0.1em 0.4em; border-radius: 0.3em; }
    a { color: #6B5BD6; }
  </style>
</head>
<body>
  <h1>contact.php — dev stub</h1>
  <p>You're hitting <code>/contact.php</code> directly in the local Astro dev
     server. PHP isn't executed locally, so this page is being served by a
     Vite plugin instead (see <code>scripts/dev-contact-plugin.mjs</code>).</p>
  <p>Submitting the form on <a href="/contact/">/contact/</a> will work here:
     the submission is logged to your terminal and you're redirected to the
     success state.</p>
  <p>In production this URL is handled by the real PHP file at
     <code>server/contact.php</code>, which is copied into <code>dist/</code>
     after the build and emails submissions to
     <code>amigos@timetohelp.nl</code>.</p>
</body>
</html>`;
}
