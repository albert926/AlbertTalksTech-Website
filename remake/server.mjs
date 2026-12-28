/**
 * AlbertTalksTech Production Server (for techybechy.local behind server0.local Apache reverse proxy)
 * - Serves prebuilt static files from ./dist on 0.0.0.0:4100 (zero extra router ports exposed)
 * - Handles POST /api/ask via iCloud+ SMTP (smtp.mail.me.com:587 STARTTLS) or Resend API
 * - Reads optional secrets from ./.env (ICLOUD_USER, ICLOUD_APP_PASSWORD, RESEND_API_KEY, FROM_EMAIL, TO_EMAIL)
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import net from "node:net";
import tls from "node:tls";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, "dist");
const ENV_FILE = path.join(__dirname, ".env");

// Load optional .env file without overwriting real environment variables
if (fs.existsSync(ENV_FILE)) {
  for (const rawLine of fs.readFileSync(ENV_FILE, "utf8").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (key && !(key in process.env)) process.env[key] = val;
  }
}

const PORT = Number(process.env.PORT || 4100);
const HOST = process.env.HOST || "0.0.0.0";
const ALLOWED_TOPICS = new Set(["Aviation", "Homelab", "3D & Hardware", "General"]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Anti-spam rate limiter: max 1 per 45s and 3 per 15 min per IP, plus 30/hr global ceiling
const ipHistory = new Map();
let globalSends = [];
const IP_COOLDOWN_MS = 45_000;
const IP_WINDOW_MS = 15 * 60_000;
const IP_MAX_IN_WINDOW = 3;
const GLOBAL_WINDOW_MS = 60 * 60_000;
const GLOBAL_MAX_PER_HOUR = 30;

function getClientIp(req) {
  const cfIp = req.headers["cf-connecting-ip"];
  if (typeof cfIp === "string" && cfIp.trim()) return cfIp.trim();
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.trim()) return xff.split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

function checkRateLimit(ip) {
  const now = Date.now();
  globalSends = globalSends.filter((t) => now - t < GLOBAL_WINDOW_MS);
  if (globalSends.length >= GLOBAL_MAX_PER_HOUR) {
    const retryAfter = Math.ceil((GLOBAL_WINDOW_MS - (now - globalSends[0])) / 1000);
    return { allowed: false, retryAfter, reason: "Inbox is busy right now. Please try again later." };
  }

  const prev = (ipHistory.get(ip) || []).filter((t) => now - t < IP_WINDOW_MS);
  if (prev.length) {
    const sinceLast = now - prev[prev.length - 1];
    if (sinceLast < IP_COOLDOWN_MS) {
      const retryAfter = Math.ceil((IP_COOLDOWN_MS - sinceLast) / 1000);
      return { allowed: false, retryAfter, reason: `Please wait ${retryAfter}s before sending another question.` };
    }
    if (prev.length >= IP_MAX_IN_WINDOW) {
      const retryAfter = Math.ceil((IP_WINDOW_MS - (now - prev[0])) / 1000);
      return { allowed: false, retryAfter, reason: `You've sent ${IP_MAX_IN_WINDOW} questions recently. Try again in ${Math.ceil(retryAfter / 60)} min.` };
    }
  }
  return { allowed: true, prev };
}

function recordSend(ip) {
  const now = Date.now();
  globalSends.push(now);
  const prev = (ipHistory.get(ip) || []).filter((t) => now - t < IP_WINDOW_MS);
  prev.push(now);
  ipHistory.set(ip, prev);
  if (ipHistory.size > 1000) {
    for (const [k, arr] of ipHistory) {
      if (!arr.some((t) => now - t < IP_WINDOW_MS)) ipHistory.delete(k);
    }
  }
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".txt": "text/plain; charset=utf-8"
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildMimeMessage({ fromEmail, fromName, to, replyTo, subject, text, html }) {
  const boundary = `att_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  const cleanSubject = String(subject).replace(/[\r\n]+/g, " ");
  const domain = fromEmail.split("@")[1] || "alberttalkstech.com";
  const msgId = `<${Date.now()}.${Math.random().toString(36).slice(2, 10)}@${domain}>`;
  const headers = [
    `From: ${fromName} <${fromEmail}>`,
    `To: <${to}>`,
    ...(replyTo ? [`Reply-To: <${replyTo}>`] : []),
    `Subject: ${cleanSubject}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: ${msgId}`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/alternative; boundary="${boundary}"`
  ];
  const body = [
    ...headers,
    ``,
    `--${boundary}`,
    `Content-Type: text/plain; charset="utf-8"`,
    `Content-Transfer-Encoding: base64`,
    ``,
    Buffer.from(text, "utf8").toString("base64").replace(/.{1,76}/g, "$&\r\n").trimEnd(),
    ``,
    `--${boundary}`,
    `Content-Type: text/html; charset="utf-8"`,
    `Content-Transfer-Encoding: base64`,
    ``,
    Buffer.from(html, "utf8").toString("base64").replace(/.{1,76}/g, "$&\r\n").trimEnd(),
    ``,
    `--${boundary}--`,
    ``
  ].join("\r\n");
  return body.replace(/^\./gm, "..");
}

function createLineReader(socket) {
  let buf = "";
  const waiters = [];
  const lines = [];
  let closedErr = null;

  const onData = (chunk) => {
    buf += chunk.toString("utf8");
    let idx;
    while ((idx = buf.indexOf("\r\n")) !== -1) {
      const line = buf.slice(0, idx);
      buf = buf.slice(idx + 2);
      if (waiters.length) waiters.shift().resolve(line);
      else lines.push(line);
    }
  };
  const onError = (err) => {
    closedErr = err;
    while (waiters.length) waiters.shift().reject(err);
  };
  const onClose = () => {
    if (!closedErr) closedErr = new Error("SMTP connection closed");
    while (waiters.length) waiters.shift().reject(closedErr);
  };

  socket.on("data", onData);
  socket.on("error", onError);
  socket.on("close", onClose);

  function nextLine() {
    if (lines.length) return Promise.resolve(lines.shift());
    if (closedErr) return Promise.reject(closedErr);
    return new Promise((resolve, reject) => waiters.push({ resolve, reject }));
  }

  async function readResponse() {
    while (true) {
      const line = await nextLine();
      if (line.length >= 4 && line[3] === " ") {
        return { code: Number(line.slice(0, 3)), line };
      }
    }
  }

  function detach() {
    socket.off("data", onData);
    socket.off("error", onError);
    socket.off("close", onClose);
  }

  return { readResponse, detach };
}

async function sendViaIcloudSmtp(message) {
  const host = process.env.SMTP_HOST || "smtp.mail.me.com";
  const port = Number(process.env.SMTP_PORT || 587);

  const rawSock = await new Promise((resolve, reject) => {
    const s = net.connect({ host, port }, () => resolve(s));
    s.setTimeout(15000, () => s.destroy(new Error("SMTP connect timeout")));
    s.once("error", reject);
  });

  const plain = createLineReader(rawSock);
  const sendCmd = async (sock, reader, command, expected) => {
    if (command !== null) sock.write(command + "\r\n");
    const res = await reader.readResponse();
    if (!expected.includes(res.code)) throw new Error(`SMTP ${res.code}: ${res.line}`);
    return res;
  };

  await sendCmd(rawSock, plain, null, [220]);
  await sendCmd(rawSock, plain, "EHLO alberttalkstech.com", [250]);
  await sendCmd(rawSock, plain, "STARTTLS", [220]);
  plain.detach();

  const tlsSock = await new Promise((resolve, reject) => {
    const t = tls.connect({ socket: rawSock, servername: host }, () => resolve(t));
    t.setTimeout(15000, () => t.destroy(new Error("SMTP TLS timeout")));
    t.once("error", reject);
  });

  const secure = createLineReader(tlsSock);
  try {
    await sendCmd(tlsSock, secure, "EHLO alberttalkstech.com", [250]);
    await sendCmd(tlsSock, secure, "AUTH LOGIN", [334]);
    await sendCmd(tlsSock, secure, Buffer.from(process.env.ICLOUD_USER.trim()).toString("base64"), [334]);
    await sendCmd(tlsSock, secure, Buffer.from(process.env.ICLOUD_APP_PASSWORD.trim()).toString("base64"), [235]);
    await sendCmd(tlsSock, secure, `MAIL FROM:<${message.fromEmail}>`, [250]);
    await sendCmd(tlsSock, secure, `RCPT TO:<${message.to}>`, [250, 251]);
    await sendCmd(tlsSock, secure, "DATA", [354]);
    tlsSock.write(buildMimeMessage(message) + "\r\n.\r\n");
    const dataRes = await secure.readResponse();
    if (dataRes.code !== 250) throw new Error(`SMTP DATA ${dataRes.code}: ${dataRes.line}`);
    try { await sendCmd(tlsSock, secure, "QUIT", [221, 250]); } catch {}
  } finally {
    secure.detach();
    tlsSock.end();
  }
}

async function sendViaResend(message) {
  const payload = {
    from: `${message.fromName} <${message.fromEmail}>`,
    to: [message.to],
    subject: message.subject,
    text: message.text,
    html: message.html
  };
  if (message.replyTo) payload.reply_to = message.replyTo;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Resend HTTP ${res.status}: ${errText.slice(0, 200)}`);
  }
}

async function sendMail(message) {
  if (process.env.ICLOUD_USER && process.env.ICLOUD_APP_PASSWORD) {
    await sendViaIcloudSmtp(message);
    return "icloud-smtp";
  }
  if (process.env.RESEND_API_KEY) {
    await sendViaResend(message);
    return "resend";
  }
  throw new Error("Configure ICLOUD_USER + ICLOUD_APP_PASSWORD (or RESEND_API_KEY) in .env");
}

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

async function handleAsk(req, res) {
  if (req.method !== "POST") return sendJson(res, 405, { ok: false, error: "Method not allowed" });

  const clientIp = getClientIp(req);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    res.writeHead(429, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Retry-After": String(rate.retryAfter)
    });
    return res.end(JSON.stringify({ ok: false, rateLimited: true, retryAfter: rate.retryAfter, error: rate.reason }));
  }

  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 16384) return sendJson(res, 413, { ok: false, error: "Payload too large" });
  }

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return sendJson(res, 400, { ok: false, error: "Invalid JSON body" });
  }

  if (typeof data.website === "string" && data.website.trim().length > 0) {
    return sendJson(res, 200, { ok: true, confirmationSent: false });
  }

  const name = (typeof data.name === "string" ? data.name.trim() : "").slice(0, 40) || "Anonymous";
  const contact = (typeof data.contact === "string" ? data.contact.trim() : "").slice(0, 120);
  const topic = ALLOWED_TOPICS.has(data.topic) ? data.topic : "General";
  const question = (typeof data.question === "string" ? data.question.trim() : "").slice(0, 500);

  if (contact.length < 3) return sendJson(res, 400, { ok: false, error: "Missing reply contact" });
  if (question.length < 8) return sendJson(res, 400, { ok: false, error: "Question too short" });

  const fromEmail = process.env.FROM_EMAIL || "noreply@alberttalkstech.com";
  const fromName = "AlbertTalksTech";
  const toAlbert = process.env.TO_EMAIL || "albert@alberttalkstech.com";
  const visitorIsEmail = EMAIL_RE.test(contact);

  const ownerText = `New question from AlbertTalksTech\nTopic: ${topic}\nFrom: ${name}\nReply to: ${contact}\n\n${question}`;
  const ownerHtml = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#181613;max-width:560px;line-height:1.55;"><h2 style="margin:0 0 12px;">New question (${escapeHtml(topic)})</h2><p style="margin:0 0 6px;"><strong>From:</strong> ${escapeHtml(name)}</p><p style="margin:0 0 16px;"><strong>Reply to:</strong> ${escapeHtml(contact)}</p><div style="padding:14px 16px;background:#f7f5f0;border:1px solid #d5cfc2;border-radius:6px;white-space:pre-wrap;">${escapeHtml(question)}</div></div>`;

  try {
    const provider = await sendMail({
      fromEmail,
      fromName,
      to: toAlbert,
      replyTo: visitorIsEmail ? contact : undefined,
      subject: `[${topic}] Question from ${name}`,
      text: ownerText,
      html: ownerHtml
    });
    recordSend(clientIp);

    let confirmationSent = false;
    if (visitorIsEmail) {
      const confirmText = `Hey ${name},\n\nGot your question! I'll read it and get back to you soon.\n\nTopic: ${topic}\nYour question:\n${question}\n\n- Albert (AlbertTalksTech)`;
      const confirmHtml = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#181613;max-width:560px;line-height:1.55;"><h2 style="margin:0 0 10px;">Got your question!</h2><p style="margin:0 0 14px;">Hey ${escapeHtml(name)}, thanks for reaching out. Here's a copy of what you sent. I'll get back to you soon.</p><p style="margin:0 0 6px;"><strong>Topic:</strong> ${escapeHtml(topic)}</p><div style="padding:14px 16px;background:#f7f5f0;border:1px solid #d5cfc2;border-radius:6px;white-space:pre-wrap;">${escapeHtml(question)}</div><p style="margin:16px 0 0;font-size:13px;color:#59544b;">Sent automatically from ${escapeHtml(fromEmail)}. You can also reach me at ${escapeHtml(toAlbert)}.</p></div>`;
      try {
        await sendMail({
          fromEmail,
          fromName,
          to: contact,
          replyTo: toAlbert,
          subject: `Got your question (${topic}) - AlbertTalksTech`,
          text: confirmText,
          html: confirmHtml
        });
        confirmationSent = true;
      } catch (err) {
        console.error(`[ask] confirmation failed: ${err.message}`);
      }
    }

    console.log(`[ask] sent via ${provider} topic="${topic}" confirmation=${confirmationSent}`);
    return sendJson(res, 200, { ok: true, confirmationSent, provider });
  } catch (err) {
    console.error(`[ask] delivery failed: ${err.message}`);
    return sendJson(res, 502, { ok: false, error: "Email delivery failed", detail: err.message });
  }
}

const COUNTRY_TO_LANG = {
  HK: "zh-Hant", TW: "zh-Hant", MO: "zh-Hant",
  CN: "zh-Hans", SG: "zh-Hans",
  JP: "ja",
  KR: "ko",
  ES: "es", MX: "es", AR: "es", CO: "es", CL: "es", PE: "es", VE: "es", EC: "es", UY: "es", CR: "es", PA: "es",
  FR: "fr", MC: "fr", LU: "fr",
  DE: "de", AT: "de", LI: "de"
};

function handleLocale(req, res) {
  const raw = typeof req.headers["cf-ipcountry"] === "string" ? req.headers["cf-ipcountry"].trim().toUpperCase() : "";
  const country = /^[A-Z]{2}$/.test(raw) && raw !== "XX" && raw !== "T1" ? raw : null;
  const suggestedLang = (country && COUNTRY_TO_LANG[country]) || null;
  return sendJson(res, 200, {
    ok: true,
    country,
    suggestedLang,
    acceptLanguage: typeof req.headers["accept-language"] === "string" ? req.headers["accept-language"] : ""
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  if (url.pathname === "/api/ask") {
    return handleAsk(req, res);
  }
  if (url.pathname === "/api/locale") {
    return handleLocale(req, res);
  }

  const LEGACY_REDIRECTS = {
    "/index.html": "/",
    "/photos.html": "/photos/",
    "/guides.html": "/guides/",
    "/homelab.html": "/homelab/",
    "/builds.html": "/builds/",
    "/ask.html": "/ask/"
  };
  if (url.pathname in LEGACY_REDIRECTS) {
    res.writeHead(301, { Location: LEGACY_REDIRECTS[url.pathname] + url.search });
    return res.end();
  }

  let relPath = decodeURIComponent(url.pathname);
  if (relPath === "/") relPath = "/index.html";
  const resolved = path.resolve(DIST_DIR, "." + relPath);
  if (!resolved.startsWith(DIST_DIR)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  let target = resolved;
  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    const dirIndex = path.join(target, "index.html");
    if (fs.existsSync(dirIndex)) {
      target = dirIndex;
    }
  }
  if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    if (fs.existsSync(resolved + ".html")) {
      target = resolved + ".html";
    } else {
      console.log(`${req.method} ${url.pathname} 404`);
      const notFoundPage = path.join(DIST_DIR, "404.html");
      if (fs.existsSync(notFoundPage)) {
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
        return fs.createReadStream(notFoundPage).pipe(res);
      }
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Not Found");
    }
  }

  const ext = path.extname(target).toLowerCase();
  const isHtml = ext === ".html";
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Cache-Control": isHtml ? "no-cache" : "public, max-age=31536000, immutable"
  });
  console.log(`${req.method} ${url.pathname} 200`);
  fs.createReadStream(target).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`AlbertTalksTech listening on http://${HOST}:${PORT} (serving ${DIST_DIR})`);
});
