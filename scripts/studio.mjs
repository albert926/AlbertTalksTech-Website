#!/usr/bin/env node
/*
 * AlbertTalksTech — Local Album & CDN Upload Studio
 * Run with: npm run studio
 * Opens a local-only web UI (http://127.0.0.1:4310) to write place journal posts
 * and drag-and-drop photos straight to albert@acloud.local:/volume3/web/cdn/albums/
 * under cryptographically random unique IDs (zero album photos committed to GitHub).
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import sharp from "sharp";

const execFileAsync = promisify(execFile);

const PORT = Number(process.env.STUDIO_PORT || 4310);
const DATA_PATH = path.resolve("src/data/albums.json");
const NAS_HOST = process.env.NAS_HOST || "albert@acloud.local";
const NAS_DIR = process.env.NAS_CDN_DIR || "/volume3/web/cdn/albums";
const CDN_BASE = "https://cdn.alberttalkstech.com/albums";

let nasDirReady = false;

function readData() {
  if (!fs.existsSync(DATA_PATH)) {
    return { cdnBase: CDN_BASE, albums: [] };
  }
  return JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
}

function writeData(data) {
  fs.mkdirSync(path.dirname(DATA_PATH), { recursive: true });
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
}

async function ensureNasDir() {
  if (nasDirReady) return;
  await execFileAsync("ssh", [
    "-o", "BatchMode=yes",
    "-o", "ConnectTimeout=6",
    NAS_HOST,
    `mkdir -p "${NAS_DIR}" && [ -f "${NAS_DIR}/index.html" ] || printf '' > "${NAS_DIR}/index.html"`
  ]);
  nasDirReady = true;
}

async function checkNasOnline() {
  try {
    await execFileAsync("ssh", [
      "-o", "BatchMode=yes",
      "-o", "ConnectTimeout=4",
      NAS_HOST,
      `test -d "${path.posix.dirname(NAS_DIR)}" && echo ok`
    ]);
    return true;
  } catch {
    return false;
  }
}

function readBodyBuffer(req, maxBytes = 60 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error("File too large (max 60 MB)"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(body);
}

const STUDIO_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AlbertTalksTech · Album Studio</title>
<style>
  :root {
    --bg: #131210;
    --panel: #1b1916;
    --panel-2: #23201c;
    --border: rgba(247, 245, 240, 0.12);
    --text: #f7f5f0;
    --muted: rgba(247, 245, 240, 0.62);
    --accent: #38a3e0;
    --ok: #34d399;
    --danger: #f87171;
    --mono: ui-monospace, "Cascadia Code", "IBM Plex Mono", monospace;
    --sans: system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: var(--sans);
    background: var(--bg);
    color: var(--text);
    display: grid;
    grid-template-columns: 280px 1fr;
    min-height: 100vh;
  }
  aside {
    background: var(--panel);
    border-right: 1px solid var(--border);
    padding: 20px 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .brand { font-weight: 700; font-size: 1rem; letter-spacing: -0.01em; }
  .nas-pill {
    font-family: var(--mono);
    font-size: 0.72rem;
    padding: 6px 10px;
    border-radius: 8px;
    background: var(--panel-2);
    border: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--muted);
  }
  .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--muted); flex-shrink: 0; }
  .dot.ok { background: var(--ok); }
  .dot.err { background: var(--danger); }
  .album-list { display: flex; flex-direction: column; gap: 6px; overflow-y: auto; flex: 1; }
  .album-item {
    width: 100%;
    text-align: left;
    background: transparent;
    border: 1px solid transparent;
    color: var(--text);
    padding: 10px 12px;
    border-radius: 10px;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .album-item:hover { background: var(--panel-2); }
  .album-item.active { background: var(--panel-2); border-color: var(--accent); }
  .album-item small { font-family: var(--mono); font-size: 0.72rem; color: var(--muted); }
  button, .btn {
    font: inherit;
    cursor: pointer;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--panel-2);
    color: var(--text);
    padding: 8px 13px;
    font-size: 0.86rem;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  button:hover, .btn:hover { border-color: rgba(247,245,240,0.32); }
  button.primary { background: var(--accent); border-color: var(--accent); color: #08131b; font-weight: 600; }
  button.danger { color: var(--danger); border-color: rgba(248,113,113,0.35); }
  button:disabled { opacity: 0.5; cursor: not-allowed; }
  main { padding: 28px 36px 64px; max-width: 1060px; width: 100%; }
  .topbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 18px;
    margin-bottom: 24px;
    border-bottom: 1px solid var(--border);
  }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
  .field label { font-size: 0.78rem; color: var(--muted); font-family: var(--mono); text-transform: uppercase; letter-spacing: 0.04em; }
  input[type="text"], textarea {
    width: 100%;
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 8px;
    color: var(--text);
    padding: 10px 12px;
    font: inherit;
    font-size: 0.94rem;
  }
  textarea { min-height: 160px; line-height: 1.6; resize: vertical; }
  input:focus, textarea:focus { outline: 2px solid var(--accent); border-color: transparent; }
  .dropzone {
    margin: 24px 0 18px;
    border: 2px dashed rgba(56, 163, 224, 0.45);
    border-radius: 14px;
    padding: 32px 20px;
    text-align: center;
    background: rgba(56, 163, 224, 0.06);
    transition: background 0.15s ease, border-color 0.15s ease;
  }
  .dropzone.over { background: rgba(56, 163, 224, 0.16); border-color: var(--accent); }
  .dropzone p { margin: 0 0 12px; color: var(--muted); }
  .status { font-family: var(--mono); font-size: 0.8rem; color: var(--ok); min-height: 20px; margin-bottom: 12px; }
  .status.err { color: var(--danger); }
  .photos-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: 16px;
    margin-top: 16px;
  }
  .photo-card {
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .photo-card.is-cover { border-color: var(--accent); }
  .photo-card img { width: 100%; aspect-ratio: 3/2; object-fit: cover; display: block; background: #0c0b0a; }
  .photo-card-body { padding: 10px; display: flex; flex-direction: column; gap: 6px; }
  .photo-card-body input { padding: 6px 8px; font-size: 0.82rem; }
  .photo-id { font-family: var(--mono); font-size: 0.7rem; color: var(--muted); }
  .photo-actions { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px; }
  .photo-actions button { padding: 4px 8px; font-size: 0.74rem; }
  @media (max-width: 820px) {
    body { grid-template-columns: 1fr; }
    .grid-2 { grid-template-columns: 1fr; }
    main { padding: 20px; }
  }
</style>
</head>
<body>
  <aside>
    <div class="brand">AlbertTalksTech Studio</div>
    <div class="nas-pill" id="nas-pill"><span class="dot" id="nas-dot"></span><span id="nas-text">Checking acloud.local...</span></div>
    <button type="button" class="primary" id="new-album-btn">+ New Place Album</button>
    <div class="album-list" id="album-list"></div>
  </aside>

  <main>
    <div class="topbar">
      <div>
        <strong id="editor-heading">Select or create an album</strong>
        <div id="status-line" class="status"></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a class="btn" id="preview-link" href="http://localhost:1234/albums.html" target="_blank">Preview on localhost</a>
        <button type="button" class="primary" id="save-btn">Save Changes</button>
        <button type="button" class="danger" id="delete-album-btn">Delete Album</button>
      </div>
    </div>

    <div id="editor-form" hidden>
      <div class="grid-2">
        <div class="field">
          <label for="f-title">Place Title</label>
          <input id="f-title" type="text" placeholder="e.g. Tokyo Haneda Weekend">
        </div>
        <div class="field">
          <label for="f-slug">URL Slug (?place=...)</label>
          <input id="f-slug" type="text" placeholder="tokyo-haneda">
        </div>
      </div>
      <div class="grid-2">
        <div class="field">
          <label for="f-location">Location</label>
          <input id="f-location" type="text" placeholder="Tokyo, Japan">
        </div>
        <div class="field">
          <label for="f-date">Date</label>
          <input id="f-date" type="text" placeholder="2026-12">
        </div>
      </div>
      <div class="field">
        <label for="f-summary">Short Summary (shown on Albums index card)</label>
        <input id="f-summary" type="text" placeholder="One or two sentences about the trip...">
      </div>
      <div class="field">
        <label for="f-body">Journal / Blog Post (blank lines = new paragraph, "## Heading" = subheading)</label>
        <textarea id="f-body" placeholder="Write your trip notes here..."></textarea>
      </div>

      <div class="dropzone" id="dropzone">
        <p><strong>Drop photos here</strong> to optimize to WebP, assign a random unique ID, and upload straight to <code>albert@acloud.local:/volume3/web/cdn/albums/</code></p>
        <input type="file" id="file-input" accept="image/*" multiple hidden>
        <button type="button" class="primary" id="browse-btn">Choose Photos to Upload</button>
      </div>

      <div class="photos-grid" id="photos-grid"></div>
    </div>
  </main>

<script>
let state = { cdnBase: "${CDN_BASE}", albums: [] };
let activeIdx = 0;

const listEl = document.getElementById("album-list");
const formEl = document.getElementById("editor-form");
const headingEl = document.getElementById("editor-heading");
const statusEl = document.getElementById("status-line");
const previewLink = document.getElementById("preview-link");
const photosGrid = document.getElementById("photos-grid");
const dropzone = document.getElementById("dropzone");
const fileInput = document.getElementById("file-input");

const fTitle = document.getElementById("f-title");
const fSlug = document.getElementById("f-slug");
const fLoc = document.getElementById("f-location");
const fDate = document.getElementById("f-date");
const fSummary = document.getElementById("f-summary");
const fBody = document.getElementById("f-body");

function setStatus(msg, isErr = false) {
  statusEl.textContent = msg;
  statusEl.classList.toggle("err", isErr);
}

function slugify(s) {
  return String(s || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "untitled-place";
}

function photoUrl(p, thumb = true) {
  const base = (state.cdnBase || "${CDN_BASE}").replace(/\\/+$/, "");
  return base + "/" + encodeURIComponent(p.id) + (thumb && p.hasThumb ? "-sm" : "") + "." + (p.ext || "webp");
}

async function loadState() {
  const res = await fetch("/api/albums");
  const json = await res.json();
  state = json.data;
  const dot = document.getElementById("nas-dot");
  const txt = document.getElementById("nas-text");
  dot.className = "dot " + (json.nasOnline ? "ok" : "err");
  txt.textContent = json.nasOnline ? "NAS connected (acloud.local)" : "NAS unreachable via SSH";
  if (activeIdx >= state.albums.length) activeIdx = Math.max(0, state.albums.length - 1);
  renderSidebar();
  renderEditor();
}

function renderSidebar() {
  listEl.replaceChildren();
  state.albums.forEach((a, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "album-item" + (i === activeIdx ? " active" : "");
    btn.innerHTML = "<strong>" + escapeHtml(a.title || a.slug) + "</strong><small>" + escapeHtml((a.location || "No location") + " · " + (a.photos?.length || 0) + " photos") + "</small>";
    btn.addEventListener("click", () => {
      pullFormIntoState();
      activeIdx = i;
      renderSidebar();
      renderEditor();
    });
    listEl.append(btn);
  });
}

function escapeHtml(s) {
  return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderEditor() {
  const a = state.albums[activeIdx];
  if (!a) {
    formEl.hidden = true;
    headingEl.textContent = "No albums yet — click + New Place Album";
    return;
  }
  formEl.hidden = false;
  headingEl.textContent = a.title || a.slug;
  fTitle.value = a.title || "";
  fSlug.value = a.slug || "";
  fLoc.value = a.location || "";
  fDate.value = a.date || "";
  fSummary.value = a.summary || "";
  fBody.value = a.body || "";
  previewLink.href = "http://localhost:1234/albums.html?place=" + encodeURIComponent(a.slug);
  renderPhotos(a);
}

function renderPhotos(album) {
  photosGrid.replaceChildren();
  (album.photos || []).forEach((p, idx) => {
    const card = document.createElement("div");
    card.className = "photo-card" + (album.coverId === p.id ? " is-cover" : "");
    const img = document.createElement("img");
    img.src = photoUrl(p, true);
    img.alt = p.caption || p.id;
    img.loading = "lazy";

    const body = document.createElement("div");
    body.className = "photo-card-body";

    const idEl = document.createElement("div");
    idEl.className = "photo-id";
    idEl.textContent = "ID: " + p.id + (p.w ? " (" + p.w + "x" + p.h + ")" : "");

    const capIn = document.createElement("input");
    capIn.type = "text";
    capIn.placeholder = "Caption...";
    capIn.value = p.caption || "";
    capIn.addEventListener("input", () => { p.caption = capIn.value; });

    const exifIn = document.createElement("input");
    exifIn.type = "text";
    exifIn.placeholder = "EXIF (e.g. 500mm · f/7.1 · 1/1600s)";
    exifIn.value = p.exif || "";
    exifIn.addEventListener("input", () => { p.exif = exifIn.value; });

    const actions = document.createElement("div");
    actions.className = "photo-actions";

    const coverBtn = document.createElement("button");
    coverBtn.type = "button";
    coverBtn.textContent = album.coverId === p.id ? "★ Cover" : "Set Cover";
    coverBtn.addEventListener("click", () => {
      album.coverId = p.id;
      saveState("Cover updated");
      renderPhotos(album);
    });

    const leftBtn = document.createElement("button");
    leftBtn.type = "button";
    leftBtn.textContent = "←";
    leftBtn.disabled = idx === 0;
    leftBtn.addEventListener("click", () => {
      const arr = album.photos;
      [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
      saveState("Order updated");
      renderPhotos(album);
    });

    const rightBtn = document.createElement("button");
    rightBtn.type = "button";
    rightBtn.textContent = "→";
    rightBtn.disabled = idx === album.photos.length - 1;
    rightBtn.addEventListener("click", () => {
      const arr = album.photos;
      [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
      saveState("Order updated");
      renderPhotos(album);
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "danger";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", async () => {
      if (!confirm("Delete this photo from the album AND from acloud.local CDN?")) return;
      setStatus("Deleting " + p.id + " from NAS...");
      const res = await fetch("/api/photo?slug=" + encodeURIComponent(album.slug) + "&id=" + encodeURIComponent(p.id) + "&deleteRemote=1", { method: "DELETE" });
      const out = await res.json();
      if (!res.ok) { setStatus(out.error || "Delete failed", true); return; }
      state = out.data;
      setStatus("Deleted " + p.id);
      renderSidebar();
      renderEditor();
    });

    actions.append(coverBtn, leftBtn, rightBtn, delBtn);
    body.append(idEl, capIn, exifIn, actions);
    card.append(img, body);
    photosGrid.append(card);
  });
}

function pullFormIntoState() {
  const a = state.albums[activeIdx];
  if (!a) return;
  a.title = fTitle.value.trim() || "Untitled Place";
  a.slug = slugify(fSlug.value.trim() || a.title);
  a.location = fLoc.value.trim();
  a.date = fDate.value.trim();
  a.summary = fSummary.value.trim();
  a.body = fBody.value;
}

async function saveState(msg = "Saved to src/data/albums.json") {
  pullFormIntoState();
  const res = await fetch("/api/albums", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(state)
  });
  if (!res.ok) {
    setStatus("Failed to save albums.json", true);
    return;
  }
  setStatus(msg);
  renderSidebar();
  renderEditor();
}

document.getElementById("save-btn").addEventListener("click", () => saveState());

document.getElementById("new-album-btn").addEventListener("click", async () => {
  pullFormIntoState();
  const name = prompt("Name of the place (e.g. Tokyo Haneda):");
  if (!name) return;
  const now = new Date();
  const ym = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
  state.albums.unshift({
    slug: slugify(name),
    title: name.trim(),
    location: name.trim(),
    date: ym,
    summary: "",
    body: "",
    coverId: null,
    photos: []
  });
  activeIdx = 0;
  await saveState("Created album: " + name.trim());
});

document.getElementById("delete-album-btn").addEventListener("click", async () => {
  const a = state.albums[activeIdx];
  if (!a) return;
  if (!confirm("Remove album '" + a.title + "' from albums.json? (Existing CDN files on NAS are kept unless deleted individually.)")) return;
  state.albums.splice(activeIdx, 1);
  activeIdx = Math.max(0, activeIdx - 1);
  await saveState("Removed album");
});

document.getElementById("browse-btn").addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", () => {
  if (fileInput.files?.length) uploadFiles([...fileInput.files]);
  fileInput.value = "";
});

dropzone.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("over"); });
dropzone.addEventListener("dragleave", () => dropzone.classList.remove("over"));
dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropzone.classList.remove("over");
  const files = [...(e.dataTransfer?.files || [])].filter((f) => f.type.startsWith("image/"));
  if (files.length) uploadFiles(files);
});

async function uploadFiles(files) {
  await saveState("Saving album before upload...");
  const album = state.albums[activeIdx];
  if (!album) return;
  let done = 0;
  for (const file of files) {
    setStatus("Optimizing & uploading " + (done + 1) + "/" + files.length + " (" + file.name + ") to acloud.local...");
    const buf = await file.arrayBuffer();
    const res = await fetch("/api/upload?slug=" + encodeURIComponent(album.slug), {
      method: "POST",
      headers: {
        "Content-Type": file.type || "application/octet-stream",
        "X-File-Name": encodeURIComponent(file.name)
      },
      body: buf
    });
    const out = await res.json();
    if (!res.ok) {
      setStatus("Upload failed on " + file.name + ": " + (out.error || res.status), true);
      return;
    }
    state = out.data;
    done++;
    renderSidebar();
    renderEditor();
  }
  setStatus("Uploaded " + done + " photo(s) to acloud.local CDN!");
}

loadState();
</script>
</body>
</html>`;

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://127.0.0.1:${PORT}`);

    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
      res.end(STUDIO_HTML);
      return;
    }

    if (req.method === "GET" && url.pathname === "/api/albums") {
      const data = readData();
      const nasOnline = await checkNasOnline();
      sendJson(res, 200, { data, nasOnline });
      return;
    }

    if (req.method === "PUT" && url.pathname === "/api/albums") {
      const raw = await readBodyBuffer(req, 5 * 1024 * 1024);
      const parsed = JSON.parse(raw.toString("utf8"));
      if (!parsed || !Array.isArray(parsed.albums)) {
        sendJson(res, 400, { error: "Invalid albums payload" });
        return;
      }
      writeData(parsed);
      sendJson(res, 200, { ok: true, data: parsed });
      return;
    }

    if (req.method === "POST" && url.pathname === "/api/upload") {
      const slug = url.searchParams.get("slug");
      const data = readData();
      const album = data.albums.find((a) => a.slug === slug);
      if (!album) {
        sendJson(res, 404, { error: `Album '${slug}' not found` });
        return;
      }

      const rawBuf = await readBodyBuffer(req);
      if (!rawBuf.length) {
        sendJson(res, 400, { error: "Empty image upload" });
        return;
      }

      const id = crypto.randomBytes(8).toString("hex");
      const tmpFull = path.join(os.tmpdir(), `att-${id}.webp`);
      const tmpThumb = path.join(os.tmpdir(), `att-${id}-sm.webp`);

      try {
        const fullMeta = await sharp(rawBuf)
          .rotate()
          .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
          .webp({ quality: 84 })
          .toFile(tmpFull);

        await sharp(rawBuf)
          .rotate()
          .resize({ width: 800, height: 800, fit: "inside", withoutEnlargement: true })
          .webp({ quality: 80 })
          .toFile(tmpThumb);

        await ensureNasDir();
        await execFileAsync("scp", [
          "-O",
          "-o", "BatchMode=yes",
          tmpFull,
          `${NAS_HOST}:${NAS_DIR}/${id}.webp`
        ]);
        await execFileAsync("scp", [
          "-O",
          "-o", "BatchMode=yes",
          tmpThumb,
          `${NAS_HOST}:${NAS_DIR}/${id}-sm.webp`
        ]);

        const photo = {
          id,
          caption: "",
          exif: "",
          w: fullMeta.width,
          h: fullMeta.height,
          ext: "webp",
          hasThumb: true,
          uploadedAt: new Date().toISOString()
        };
        album.photos = album.photos || [];
        album.photos.push(photo);
        if (!album.coverId) album.coverId = id;
        writeData(data);

        sendJson(res, 200, { ok: true, photo, data });
      } finally {
        fs.rmSync(tmpFull, { force: true });
        fs.rmSync(tmpThumb, { force: true });
      }
      return;
    }

    if (req.method === "DELETE" && url.pathname === "/api/photo") {
      const slug = url.searchParams.get("slug");
      const id = url.searchParams.get("id");
      const deleteRemote = url.searchParams.get("deleteRemote") === "1";

      if (!id || !/^[a-f0-9]{8,32}$/i.test(id)) {
        sendJson(res, 400, { error: "Invalid photo ID" });
        return;
      }

      const data = readData();
      const album = data.albums.find((a) => a.slug === slug);
      if (!album) {
        sendJson(res, 404, { error: "Album not found" });
        return;
      }

      album.photos = (album.photos || []).filter((p) => p.id !== id);
      if (album.coverId === id) {
        album.coverId = album.photos[0]?.id || null;
      }
      writeData(data);

      if (deleteRemote) {
        try {
          await execFileAsync("ssh", [
            "-o", "BatchMode=yes",
            "-o", "ConnectTimeout=5",
            NAS_HOST,
            `rm -f "${NAS_DIR}/${id}.webp" "${NAS_DIR}/${id}-sm.webp"`
          ]);
        } catch (err) {
          console.warn("Warning: could not delete remote NAS files:", err.message);
        }
      }

      sendJson(res, 200, { ok: true, data });
      return;
    }

    res.writeHead(404);
    res.end("Not found");
  } catch (err) {
    console.error("[studio]", err);
    sendJson(res, 500, { error: err?.message || "Internal server error" });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`\n  AlbertTalksTech Album Studio running at:\n  http://127.0.0.1:${PORT}\n`);
  console.log(`  Uploads target: ${NAS_HOST}:${NAS_DIR}`);
  console.log(`  Public CDN URL: ${CDN_BASE}/<id>.webp\n`);
});
