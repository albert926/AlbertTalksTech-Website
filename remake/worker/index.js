/**
 * AlbertTalksTech Cloudflare Worker
 * - Serves static Parcel build from ./dist via env.ASSETS
 * - Handles POST /api/ask:
 *     1) Sends question from noreply@alberttalkstech.com -> albert@alberttalkstech.com
 *     2) If visitor entered an email, sends a confirmation from noreply@alberttalkstech.com -> visitor
 *
 * Email provider priority:
 *   1) iCloud+ Custom Email Domain SMTP (smtp.mail.me.com:587 STARTTLS) via `ICLOUD_USER` + `ICLOUD_APP_PASSWORD` secrets
 *   2) Resend API via `RESEND_API_KEY` secret
 *   3) Cloudflare Email Service native binding (`env.EMAIL.send`)
 */

const ALLOWED_TOPICS = new Set(["Aviation", "Homelab", "3D & Hardware", "General"]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function encodeBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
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
    encodeBase64Utf8(text).replace(/.{1,76}/g, "$&\r\n").trimEnd(),
    ``,
    `--${boundary}`,
    `Content-Type: text/html; charset="utf-8"`,
    `Content-Transfer-Encoding: base64`,
    ``,
    encodeBase64Utf8(html).replace(/.{1,76}/g, "$&\r\n").trimEnd(),
    ``,
    `--${boundary}--`,
    ``
  ].join("\r\n");

  // SMTP dot-stuffing
  return body.replace(/^\./gm, "..");
}

function createSmtpStream(sock) {
  const reader = sock.readable.getReader();
  const writer = sock.writable.getWriter();
  const enc = new TextEncoder();
  const dec = new TextDecoder();
  let buf = "";

  async function readResponse() {
    while (true) {
      let idx;
      while ((idx = buf.indexOf("\r\n")) !== -1) {
        const line = buf.slice(0, idx);
        buf = buf.slice(idx + 2);
        if (line.length >= 4 && line[3] === " ") {
          return { code: Number(line.slice(0, 3)), line };
        }
      }
      const { value, done } = await reader.read();
      if (done) throw new Error("SMTP connection closed unexpectedly");
      buf += dec.decode(value, { stream: true });
    }
  }

  async function cmd(command, expectedCodes) {
    if (command !== null) {
      await writer.write(enc.encode(command + "\r\n"));
    }
    const res = await readResponse();
    if (!expectedCodes.includes(res.code)) {
      throw new Error(`SMTP ${res.code}: ${res.line}`);
    }
    return res;
  }

  function release() {
    try { reader.releaseLock(); } catch {}
    try { writer.releaseLock(); } catch {}
  }

  return { cmd, writeRaw: (s) => writer.write(enc.encode(s)), readResponse, release };
}

async function sendViaIcloudSmtp(env, message) {
  const { connect } = await import("cloudflare:sockets");
  const host = env.SMTP_HOST || "smtp.mail.me.com";
  const port = Number(env.SMTP_PORT || 587);
  const rawSock = connect({ hostname: host, port }, { secureTransport: "starttls", allowHalfOpen: false });
  const plain = createSmtpStream(rawSock);

  await plain.cmd(null, [220]);
  await plain.cmd("EHLO alberttalkstech.com", [250]);
  await plain.cmd("STARTTLS", [220]);
  plain.release();

  const tlsSock = rawSock.startTls();
  const tls = createSmtpStream(tlsSock);
  try {
    await tls.cmd("EHLO alberttalkstech.com", [250]);
    await tls.cmd("AUTH LOGIN", [334]);
    await tls.cmd(encodeBase64Utf8(env.ICLOUD_USER.trim()), [334]);
    await tls.cmd(encodeBase64Utf8(env.ICLOUD_APP_PASSWORD.trim()), [235]);
    await tls.cmd(`MAIL FROM:<${message.fromEmail}>`, [250]);
    await tls.cmd(`RCPT TO:<${message.to}>`, [250, 251]);
    await tls.cmd("DATA", [354]);
    const mime = buildMimeMessage(message);
    await tls.writeRaw(mime + "\r\n.\r\n");
    const dataRes = await tls.readResponse();
    if (dataRes.code !== 250) {
      throw new Error(`SMTP DATA ${dataRes.code}: ${dataRes.line}`);
    }
    try { await tls.cmd("QUIT", [221, 250]); } catch {}
  } finally {
    tls.release();
    try { await tlsSock.close(); } catch {}
  }
}

async function sendViaResend(apiKey, { fromEmail, fromName, to, replyTo, subject, text, html }) {
  const payload = { from: `${fromName} <${fromEmail}>`, to: [to], subject, text, html };
  if (replyTo) payload.reply_to = replyTo;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Resend HTTP ${res.status}: ${errText.slice(0, 200)}`);
  }
}

async function sendViaCloudflareEmail(binding, { fromEmail, fromName, to, replyTo, subject, text, html }) {
  const msg = {
    from: { email: fromEmail, name: fromName },
    to,
    subject,
    text,
    html
  };
  if (replyTo) msg.replyTo = replyTo;
  await binding.send(msg);
}

async function sendMail(env, message) {
  if (env.ICLOUD_USER && env.ICLOUD_APP_PASSWORD) {
    await sendViaIcloudSmtp(env, message);
    return "icloud-smtp";
  }
  if (env.RESEND_API_KEY) {
    await sendViaResend(env.RESEND_API_KEY, message);
    return "resend";
  }
  if (env.EMAIL && typeof env.EMAIL.send === "function") {
    await sendViaCloudflareEmail(env.EMAIL, message);
    return "cloudflare-email";
  }
  throw new Error("No email provider configured (set ICLOUD_USER + ICLOUD_APP_PASSWORD, RESEND_API_KEY, or Cloudflare Email Sending)");
}

async function handleAsk(request, env) {
  if (request.method !== "POST") {
    return json({ ok: false, error: "Method not allowed" }, 405);
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON body" }, 400);
  }

  // Silently accept honeypot bot submissions
  if (typeof data.website === "string" && data.website.trim().length > 0) {
    return json({ ok: true, confirmationSent: false });
  }

  const name = (typeof data.name === "string" ? data.name.trim() : "").slice(0, 40) || "Anonymous";
  const contact = (typeof data.contact === "string" ? data.contact.trim() : "").slice(0, 120);
  const topic = ALLOWED_TOPICS.has(data.topic) ? data.topic : "General";
  const question = (typeof data.question === "string" ? data.question.trim() : "").slice(0, 500);

  if (contact.length < 3) {
    return json({ ok: false, error: "Please include an email or handle so I can reply." }, 400);
  }
  if (question.length < 8) {
    return json({ ok: false, error: "Question must be at least 8 characters." }, 400);
  }

  const fromAddr = env.FROM_EMAIL || "noreply@alberttalkstech.com";
  const fromName = "AlbertTalksTech";
  const toAlbert = env.TO_EMAIL || "albert@alberttalkstech.com";
  const visitorIsEmail = EMAIL_RE.test(contact);

  const ownerText = [
    `New question from AlbertTalksTech`,
    `Topic: ${topic}`,
    `From: ${name}`,
    `Reply to: ${contact}`,
    ``,
    question
  ].join("\n");

  const ownerHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #181613; max-width: 560px; line-height: 1.55;">
      <h2 style="margin: 0 0 12px;">New question (${escapeHtml(topic)})</h2>
      <p style="margin: 0 0 6px;"><strong>From:</strong> ${escapeHtml(name)}</p>
      <p style="margin: 0 0 16px;"><strong>Reply to:</strong> ${escapeHtml(contact)}</p>
      <div style="padding: 14px 16px; background: #f7f5f0; border: 1px solid #d5cfc2; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(question)}</div>
    </div>
  `;

  try {
    const provider = await sendMail(env, {
      fromEmail: fromAddr,
      fromName,
      to: toAlbert,
      replyTo: visitorIsEmail ? contact : undefined,
      subject: `[${topic}] Question from ${name}`,
      text: ownerText,
      html: ownerHtml
    });

    let confirmationSent = false;
    if (visitorIsEmail) {
      const confirmText = [
        `Hey ${name},`,
        ``,
        `Got your question! I'll read it and get back to you soon.`,
        ``,
        `Topic: ${topic}`,
        `Your question:`,
        question,
        ``,
        `- Albert (AlbertTalksTech)`
      ].join("\n");

      const confirmHtml = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #181613; max-width: 560px; line-height: 1.55;">
          <h2 style="margin: 0 0 10px;">Got your question!</h2>
          <p style="margin: 0 0 14px;">Hey ${escapeHtml(name)}, thanks for reaching out. Here's a copy of what you sent. I'll get back to you soon.</p>
          <p style="margin: 0 0 6px;"><strong>Topic:</strong> ${escapeHtml(topic)}</p>
          <div style="padding: 14px 16px; background: #f7f5f0; border: 1px solid #d5cfc2; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(question)}</div>
          <p style="margin: 16px 0 0; font-size: 13px; color: #59544b;">Sent automatically from noreply@alberttalkstech.com. You can also reach me at albert@alberttalkstech.com.</p>
        </div>
      `;

      try {
        await sendMail(env, {
          fromEmail: fromAddr,
          fromName,
          to: contact,
          replyTo: toAlbert,
          subject: `Got your question (${topic}) - AlbertTalksTech`,
          text: confirmText,
          html: confirmHtml
        });
        confirmationSent = true;
      } catch (confirmErr) {
        console.log(JSON.stringify({ event: "ask_confirmation_failed", provider, error: String(confirmErr) }));
      }
    }

    console.log(JSON.stringify({ event: "ask_sent", provider, topic, confirmationSent }));
    return json({ ok: true, confirmationSent, provider });
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.log(JSON.stringify({ event: "ask_send_failed", error: detail }));
    return json({ ok: false, error: "Email delivery failed", detail }, 502);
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

function handleLocale(request) {
  const cfCountry = (request.cf?.country || request.headers.get("cf-ipcountry") || "").toUpperCase();
  const country = /^[A-Z]{2}$/.test(cfCountry) && cfCountry !== "XX" && cfCountry !== "T1" ? cfCountry : null;
  const suggestedLang = (country && COUNTRY_TO_LANG[country]) || null;
  return json({
    ok: true,
    country,
    suggestedLang,
    acceptLanguage: request.headers.get("accept-language") || ""
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/ask") {
      return handleAsk(request, env);
    }
    if (url.pathname === "/api/locale") {
      return handleLocale(request);
    }
    return env.ASSETS.fetch(request);
  }
};
