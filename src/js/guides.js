/*
 * AlbertTalksTech — Interactive Code & Server Guides + Accessible Copy Boxes
 * Follows modern Invoker Commands (command="--copy") with click & clipboard fallbacks.
 */
import { toast } from "../lib/components.js";

export const CODE_GUIDES = {
  compareSlider: {
    id: "guide-compare-slider",
    category: "sliders",
    tabs: [
      {
        id: "compare-html",
        label: "HTML",
        filename: "compare-slider.html",
        code: `<div class="compare-stage" id="compare-stage" style="--pos: 50%;">
  <!-- Final edited photo sits on the bottom layer -->
  <img src="./photo-edited.jpg" alt="Edited final photo" width="1920" height="1080">

  <!-- Unedited RAW photo sits on top, clipped horizontally by --pos -->
  <div class="compare-before" aria-hidden="true">
    <img src="./photo-raw.jpg" alt="" width="1920" height="1080">
  </div>

  <!-- Visual divider line and handle -->
  <div class="compare-divider" aria-hidden="true">
    <span class="compare-knob">&harr;</span>
  </div>

  <!-- Native range input handles mouse, touch, and keyboard automatically -->
  <input
    type="range"
    id="compare-range"
    class="compare-range"
    min="5"
    max="95"
    value="50"
    aria-label="Drag to compare RAW and edited photo"
  >
</div>`
      },
      {
        id: "compare-css",
        label: "CSS",
        filename: "compare-slider.css",
        code: `.compare-stage {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 14px;
  user-select: none;
}

/* Both images must share the exact same crop and aspect ratio */
.compare-stage > img,
.compare-before img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}

.compare-before {
  position: absolute;
  inset: 0;
  /* Clips the right side of the RAW layer from --pos to 100% */
  clip-path: inset(0 calc(100% - var(--pos, 50%)) 0 0);
}

.compare-divider {
  position: absolute;
  inset: 0 auto 0 var(--pos, 50%);
  width: 2px;
  margin-left: -1px;
  background: #ffffff;
  pointer-events: none;
}

.compare-knob {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #181613;
  color: #f4f1ea;
  display: grid;
  place-items: center;
}

/* Full-bleed invisible range slider sits on top for zero-jank dragging */
.compare-range {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
}`
      },
      {
        id: "compare-js",
        label: "JavaScript",
        filename: "compare-slider.js",
        code: `const stage = document.getElementById("compare-stage");
const range = document.getElementById("compare-range");

function syncSlider() {
  stage.style.setProperty("--pos", \`\${range.value}%\`);
}

range.addEventListener("input", syncSlider);
syncSlider();`
      }
    ]
  },

  archCarousel: {
    id: "guide-arch-carousel",
    category: "carousels",
    tabs: [
      {
        id: "arch-html",
        label: "HTML",
        filename: "arch-carousel.html",
        code: `<div class="arch-stage" id="arch-stage" aria-label="Fanned photo arch">
  <button type="button" class="arch-card"><img src="./photo-1.jpg" alt="Photo 1"></button>
  <button type="button" class="arch-card"><img src="./photo-2.jpg" alt="Photo 2"></button>
  <button type="button" class="arch-card"><img src="./photo-3.jpg" alt="Photo 3"></button>
  <button type="button" class="arch-card"><img src="./photo-4.jpg" alt="Photo 4"></button>
  <button type="button" class="arch-card"><img src="./photo-5.jpg" alt="Photo 5"></button>
</div>
<div class="arch-controls">
  <button type="button" id="arch-prev">Previous</button>
  <button type="button" id="arch-next">Next</button>
</div>`
      },
      {
        id: "arch-css",
        label: "CSS",
        filename: "arch-carousel.css",
        code: `.arch-stage {
  position: relative;
  height: 360px;
  display: grid;
  place-items: center;
  overflow: hidden;
}

.arch-card {
  position: absolute;
  width: min(440px, 76vw);
  aspect-ratio: 16 / 9;
  padding: 0;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.16);
  /* Position along a gentle parabolic arch using --offset (-2..2) and --abs (0..2) */
  transform:
    translateX(calc(var(--offset, 0) * 190px))
    translateY(calc(var(--abs, 0) * var(--abs, 0) * 16px))
    rotate(calc(var(--offset, 0) * 5deg))
    scale(calc(1 - var(--abs, 0) * 0.13));
  z-index: calc(10 - var(--abs, 0));
  opacity: calc(1 - var(--abs, 0) * 0.24);
  cursor: pointer;
}

.arch-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.arch-card.is-hidden-card {
  opacity: 0;
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .arch-card {
    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;
  }
}`
      },
      {
        id: "arch-js",
        label: "JavaScript",
        filename: "arch-carousel.js",
        code: `const cards = [...document.querySelectorAll("#arch-stage .arch-card")];
let active = 0;

// Shortest signed distance around a circular list
function circularDiff(idx, current, total) {
  let diff = idx - current;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

function renderArch() {
  const total = cards.length;
  cards.forEach((card, idx) => {
    const diff = circularDiff(idx, active, total);
    const abs = Math.abs(diff);
    card.style.setProperty("--offset", Math.max(-2, Math.min(2, diff)));
    card.style.setProperty("--abs", Math.min(2, abs));
    card.classList.toggle("is-hidden-card", abs > 2);
  });
}

function step(delta) {
  active = (active + delta + cards.length) % cards.length;
  renderArch();
}

document.getElementById("arch-prev").addEventListener("click", () => step(-1));
document.getElementById("arch-next").addEventListener("click", () => step(1));
cards.forEach((card, idx) => card.addEventListener("click", () => {
  active = idx;
  renderArch();
}));
renderArch();`
      }
    ]
  },

  snapCarousel: {
    id: "guide-snap-carousel",
    category: "carousels",
    tabs: [
      {
        id: "snap-html",
        label: "HTML",
        filename: "scroll-carousel.html",
        code: `<section class="snap-carousel" aria-roledescription="carousel" aria-label="Featured frames">
  <div class="snap-controls">
    <button type="button" data-dir="-1" aria-label="Previous slide">Prev</button>
    <button type="button" data-dir="1" aria-label="Next slide">Next</button>
  </div>

  <div class="snap-track" tabindex="0" role="group" aria-label="Slides">
    <figure role="group" aria-roledescription="slide" aria-label="1 of 3">
      <img src="./plane.jpg" alt="Cathay A350 climbout" width="1920" height="1080">
    </figure>
    <figure role="group" aria-roledescription="slide" aria-label="2 of 3">
      <img src="./fireworks.jpg" alt="Victoria Harbour fireworks" width="1920" height="1080">
    </figure>
    <figure role="group" aria-roledescription="slide" aria-label="3 of 3">
      <img src="./bird.jpg" alt="Bali Myna perched on branch" width="1920" height="1080">
    </figure>
  </div>

  <p class="visually-hidden" role="status" aria-live="polite"></p>
  <nav class="snap-markers" aria-label="Choose a slide"></nav>
</section>`
      },
      {
        id: "snap-css",
        label: "CSS",
        filename: "scroll-carousel.css",
        code: `.snap-track {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  /* Keep horizontal overscroll inside the carousel without blocking vertical page scroll */
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  touch-action: manipulation;
}

@media (prefers-reduced-motion: no-preference) {
  .snap-track {
    scroll-behavior: smooth;
  }
}

.snap-track > figure {
  flex: 0 0 100%;
  margin: 0;
  scroll-snap-align: center;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 12px;
}

.snap-track img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Active marker uses both size and color (never color alone) */
.snap-markers button[aria-current="true"] {
  width: 24px;
  background: currentColor;
}`
      },
      {
        id: "snap-js",
        label: "JavaScript",
        filename: "scroll-carousel.js",
        code: `const track = document.querySelector(".snap-track");
const slides = [...track.children];
const markers = document.querySelector(".snap-markers");
const status = document.querySelector(".snap-carousel [role='status']");

// Build one accessible marker button per slide
const dots = slides.map((_, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-label", \`Go to slide \${idx + 1}\`);
  btn.addEventListener("click", () => goTo(idx));
  markers.append(btn);
  return btn;
});

function currentIndex() {
  const mid = track.scrollLeft + track.clientWidth / 2;
  let best = 0, bestDist = Infinity;
  slides.forEach((el, i) => {
    const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });
  return best;
}

function goTo(idx) {
  const target = slides[(idx + slides.length) % slides.length];
  track.scrollTo({ left: target.offsetLeft });
  syncDots(idx);
}

function syncDots(idx) {
  dots.forEach((d, i) => d.setAttribute("aria-current", i === idx ? "true" : "false"));
}

let settled = 0;
function onSettle() {
  const idx = currentIndex();
  syncDots(idx);
  if (idx !== settled) {
    settled = idx;
    status.textContent = \`Slide \${idx + 1} of \${slides.length}\`;
  }
}

// Use scrollend where supported, debounced scroll fallback otherwise
if ("onscrollend" in window) {
  track.addEventListener("scrollend", onSettle);
} else {
  let timer;
  track.addEventListener("scroll", () => {
    clearTimeout(timer);
    timer = setTimeout(onSettle, 140);
  }, { passive: true });
}

document.querySelectorAll(".snap-controls [data-dir]").forEach((btn) => {
  btn.addEventListener("click", () => goTo(currentIndex() + Number(btn.dataset.dir)));
});
syncDots(0);`
      }
    ]
  },

  copyButton: {
    id: "guide-copy-button",
    category: "sliders",
    tabs: [
      {
        id: "copy-html",
        label: "HTML",
        filename: "copy-box.html",
        code: `<div class="code-box">
  <div class="code-box-head">
    <span class="mono">snippet.sh</span>
    <span class="copy-wrap">
      <!-- Custom Invoker Command points directly to the code element ID -->
      <button type="button" class="copy-btn" command="--copy" commandfor="my-snippet">
        Copy snippet
      </button>
      <!-- Live region outside the button announces "Copied" to screen readers too -->
      <span class="copy-tip" role="status"></span>
    </span>
  </div>
  <pre tabindex="0"><code id="my-snippet">docker compose up -d</code></pre>
</div>`
      },
      {
        id: "copy-js",
        label: "JavaScript",
        filename: "copy-box.js",
        code: `const timers = new WeakMap();
let lastAnnouncement = "";

function reportCopy(button, ok) {
  const tip = button.nextElementSibling;
  clearTimeout(timers.get(button));
  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");

  let msg = ok ? "Copied" : "Copy failed";
  // Append non-breaking space on repeat so VoiceOver re-announces it
  if (msg === lastAnnouncement) msg += "\\u00A0";
  lastAnnouncement = msg;

  if (tip) tip.textContent = "";
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");
  requestAnimationFrame(() => { if (tip) tip.textContent = msg; });

  timers.set(button, setTimeout(() => {
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");
    if (tip) tip.textContent = "";
  }, 2000));
}

async function copyTarget(button, target) {
  const text = target.matches("input, textarea") ? target.value : target.innerText.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    reportCopy(button, true);
  } catch {
    reportCopy(button, false);
  }
}

document.addEventListener("command", (e) => {
  if (e.command === "--copy") copyTarget(e.source, e.target);
}, true);

// Fallback for browsers without Invoker Commands
if (!("CommandEvent" in window)) {
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented) return;
    const btn = e.target.closest('button[command="--copy"]');
    const target = btn && document.getElementById(btn.getAttribute("commandfor"));
    if (target) copyTarget(btn, target);
  });
}`
      }
    ]
  },

  serverHosting: {
    id: "guide-server-hosting",
    category: "servers",
    tabs: [
      {
        id: "srv-caddy",
        label: "Caddyfile",
        filename: "Caddyfile",
        code: `# Automatic HTTPS + fast static hosting for a Parcel dist/ folder
alberttalkstech.com {
  root * /srv/alberttalkstech/dist
  encode zstd gzip
  file_server

  # Cache hashed Parcel JS, CSS, font, and JPG bundles aggressively
  @hashed path_regexp \\.[0-9a-f]{8}\\.(css|js|jpg|woff2)$
  header @hashed Cache-Control "public, max-age=31536000, immutable"

  # Keep HTML fresh so updates show up immediately
  @html path *.html /
  header @html Cache-Control "no-cache"
}

# Local-only reverse proxy for a homelab dashboard
monitor.lab.internal {
  tls internal
  reverse_proxy 127.0.0.1:3001
}`
      },
      {
        id: "srv-compose",
        label: "docker-compose.yml",
        filename: "docker-compose.yml",
        code: `services:
  caddy:
    image: caddy:2-alpine
    container_name: lab-proxy
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - ./dist:/srv/alberttalkstech/dist:ro
      - caddy_data:/data
      - caddy_config:/config
    networks:
      - lab_net

volumes:
  caddy_data:
  caddy_config:

networks:
  lab_net:
    driver: bridge`
      },
      {
        id: "srv-nginx",
        label: "nginx.conf",
        filename: "nginx.conf",
        code: `server {
  listen 80;
  server_name alberttalkstech.com;
  root /var/www/alberttalkstech/dist;
  index index.html;

  gzip on;
  gzip_types text/plain text/css application/javascript image/svg+xml;

  # Serve clean multi-page static HTML routes
  location / {
    try_files $uri $uri.html $uri/ =404;
  }

  # Long cache on content-hashed Parcel assets
  location ~* \\.[0-9a-f]{8}\\.(css|js|jpg|woff2)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
  }
}`
      },
      {
        id: "srv-backup",
        label: "RAW Backup Script",
        filename: "backup-raw.sh",
        code: `#!/usr/bin/env bash
# Safe SD card -> Homelab NAS archive script (keeps originals intact)
set -euo pipefail

SRC="/mnt/sd-card/DCIM/100CANON/"
DEST="albert@nas.lab.internal:/mnt/vault/photos/$(date +%Y-%m-%d)/"

# Run with --dry-run first to inspect what will copy
rsync -avh --progress --ignore-existing "$SRC" "$DEST"
echo "Archive complete: $DEST"`
      }
    ]
  },

  esp32Starter: {
    id: "guide-esp32-starter",
    category: "hardware",
    tabs: [
      {
        id: "esp32-ino",
        label: "ESP32 Sketch",
        filename: "desk-sensor.ino",
        code: `#include <WiFi.h>
#include <PubSubClient.h>

const char* WIFI_SSID = "homelab-iot";
const char* WIFI_PASS = "change-me";
const char* MQTT_HOST = "192.168.10.20";

WiFiClient net;
PubSubClient mqtt(net);

void connectAll() {
  if (WiFi.status() != WL_CONNECTED) {
    WiFi.begin(WIFI_SSID, WIFI_PASS);
    while (WiFi.status() != WL_CONNECTED) delay(250);
  }
  while (!mqtt.connected()) {
    mqtt.connect("esp32-desk-sensor");
    delay(500);
  }
}

void setup() {
  Serial.begin(115200);
  mqtt.setServer(MQTT_HOST, 1883);
  connectAll();
}

void loop() {
  connectAll();
  mqtt.loop();
  // Publish lightweight JSON heartbeat every 30 seconds
  String payload = "{\\"node\\":\\"desk-esp32\\",\\"rssi\\":" + String(WiFi.RSSI()) + "}";
  mqtt.publish("homelab/desk/status", payload.c_str(), true);
  delay(30000);
}`
      }
    ]
  }
};

/* ------------------------------------------------------------------------
   Accessible Copy Button Engine (Invoker Commands + Fallback)
   ------------------------------------------------------------------------ */
const copyTimers = new WeakMap();
let lastAnnouncement = "";

function legacyCopy(text) {
  const prev = document.activeElement;
  const field = Object.assign(document.createElement("textarea"), { value: text });
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    prev?.focus({ preventScroll: true });
  }
}

function reportCopy(button, ok) {
  const tip = button.nextElementSibling;
  clearTimeout(copyTimers.get(button));
  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");

  let message = ok ? "Copied" : "Copy failed";
  if (message === lastAnnouncement) message += "\u00A0";
  lastAnnouncement = message;

  if (tip) tip.textContent = "";
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");
  requestAnimationFrame(() => {
    if (tip) tip.textContent = message;
  });

  if (ok) {
    toast("Copied to clipboard", { icon: "check", duration: 1800 });
  }

  copyTimers.set(button, setTimeout(() => {
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");
    if (tip) tip.textContent = "";
  }, 2000));
}

async function copyFromTarget(button, target) {
  if (!button || !target) return;
  const text = target.matches("input, textarea") ? target.value : target.textContent.trim();
  if (!text) return;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else if (!legacyCopy(text)) {
      throw new Error("Copy failed");
    }
    reportCopy(button, true);
  } catch {
    if (legacyCopy(text)) {
      reportCopy(button, true);
    } else {
      reportCopy(button, false);
    }
  }
}

let copyWired = false;
export function initCopyEngine() {
  if (copyWired) return;
  copyWired = true;

  document.addEventListener("command", (event) => {
    if (event.command === "--copy") {
      copyFromTarget(event.source, event.target);
    }
  }, true);

  if (!("CommandEvent" in window)) {
    document.addEventListener("click", (event) => {
      if (event.defaultPrevented) return;
      const button = event.target.closest('button[command="--copy"]');
      if (!button) return;
      const targetId = button.getAttribute("commandfor");
      const target = targetId ? document.getElementById(targetId) : null;
      if (target) copyFromTarget(button, target);
    });
  }
}

function makeCopySvg(isDone) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "14");
  svg.setAttribute("height", "14");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add(isDone ? "copy-icon-done" : "copy-icon-default");

  if (isDone) {
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M20 6 9 17l-5-5");
    svg.append(path);
  } else {
    const rect = document.createElementNS(ns, "rect");
    rect.setAttribute("x", "9");
    rect.setAttribute("y", "9");
    rect.setAttribute("width", "13");
    rect.setAttribute("height", "13");
    rect.setAttribute("rx", "2");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1");
    svg.append(rect, path);
  }
  return svg;
}

export function hydrateCodeBoxes() {
  initCopyEngine();

  document.querySelectorAll("[data-code-guide]").forEach((host) => {
    const key = host.dataset.codeGuide;
    const guide = CODE_GUIDES[key];
    if (!guide || !guide.tabs.length) return;

    host.replaceChildren();
    const box = document.createElement("div");
    box.className = "code-box";

    const head = document.createElement("div");
    head.className = "code-box-head";

    const tabsWrap = document.createElement("div");
    tabsWrap.className = "code-box-tabs";
    tabsWrap.setAttribute("role", "tablist");
    tabsWrap.setAttribute("aria-label", "Code files");

    const rightControls = document.createElement("div");
    rightControls.className = "code-box-actions";

    const filenameEl = document.createElement("span");
    filenameEl.className = "code-box-file mono";

    const copyWrap = document.createElement("span");
    copyWrap.className = "copy-wrap";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "copy-btn";
    copyBtn.setAttribute("command", "--copy");

    const copyLabel = document.createElement("span");
    copyLabel.className = "copy-btn-label";

    copyBtn.append(makeCopySvg(false), makeCopySvg(true), copyLabel);

    const tip = document.createElement("span");
    tip.className = "copy-tip";
    tip.setAttribute("role", "status");

    copyWrap.append(copyBtn, tip);
    rightControls.append(filenameEl, copyWrap);
    head.append(tabsWrap, rightControls);

    const panelsWrap = document.createElement("div");
    panelsWrap.className = "code-box-panels";

    const tabButtons = [];
    const panelEls = [];

    function activateTab(idx) {
      const tab = guide.tabs[idx];
      if (!tab) return;
      tabButtons.forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
        btn.tabIndex = active ? 0 : -1;
      });
      panelEls.forEach((pre, i) => {
        pre.hidden = i !== idx;
      });
      filenameEl.textContent = tab.filename;
      copyBtn.setAttribute("commandfor", `code-${tab.id}`);
      copyLabel.textContent = `Copy ${tab.label}`;
    }

    guide.tabs.forEach((tab, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-tab-btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-controls", `panel-${tab.id}`);
      btn.textContent = tab.label;
      btn.addEventListener("click", () => activateTab(idx));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const next = (idx + 1) % guide.tabs.length;
          activateTab(next);
          tabButtons[next].focus();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = (idx - 1 + guide.tabs.length) % guide.tabs.length;
          activateTab(prev);
          tabButtons[prev].focus();
        }
      });
      tabButtons.push(btn);
      tabsWrap.append(btn);

      const pre = document.createElement("pre");
      pre.id = `panel-${tab.id}`;
      pre.className = "code-box-pre";
      pre.setAttribute("role", "tabpanel");
      pre.tabIndex = 0;

      const codeEl = document.createElement("code");
      codeEl.id = `code-${tab.id}`;
      codeEl.textContent = tab.code;
      pre.append(codeEl);

      panelEls.push(pre);
      panelsWrap.append(pre);
    });

    activateTab(0);
    box.append(head, panelsWrap);
    host.append(box);
  });
}

/* ------------------------------------------------------------------------
   Live Mini-Demos on Guides Page (Compare Slider, Mini Arch, Scroll-Snap)
   ------------------------------------------------------------------------ */
export function initGuideDemos(photos) {
  // 1. Guide filter tabs (All / UI Sliders / Carousels / Self-Hosting)
  const filterBtns = document.querySelectorAll("[data-guide-filter]");
  const guideArticles = document.querySelectorAll("[data-guide-cat]");
  if (filterBtns.length && guideArticles.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.guideFilter;
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        guideArticles.forEach((article) => {
          article.hidden = target !== "all" && article.dataset.guideCat !== target;
        });
      });
    });
  }

  // 2. Live Mini Compare Slider Demo
  const demoStage = document.getElementById("demo-compare-stage");
  const demoRange = document.getElementById("demo-compare-range");
  const demoVal = document.getElementById("demo-compare-val");
  if (demoStage && demoRange) {
    const sync = () => {
      demoStage.style.setProperty("--pos", `${demoRange.value}%`);
      if (demoVal) demoVal.textContent = `--pos: ${demoRange.value}%`;
    };
    demoRange.addEventListener("input", sync);
    sync();
  }

  // 3. Live Mini Arch Carousel Demo
  const miniArchStage = document.getElementById("demo-arch-stage");
  const miniArchPrev = document.getElementById("demo-arch-prev");
  const miniArchNext = document.getElementById("demo-arch-next");
  const miniArchReadout = document.getElementById("demo-arch-readout");
  if (miniArchStage && photos?.length >= 5) {
    const sample = photos.slice(0, 5);
    let idx = 0;
    const cards = sample.map((p, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "arch-card mini-arch-card";
      const img = document.createElement("img");
      img.src = p.src;
      img.alt = p.alt;
      img.loading = "lazy";
      btn.append(img);
      btn.addEventListener("click", () => {
        idx = i;
        updateMiniArch();
      });
      miniArchStage.append(btn);
      return btn;
    });

    function updateMiniArch() {
      const total = cards.length;
      cards.forEach((card, i) => {
        let diff = i - idx;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        const abs = Math.abs(diff);
        card.style.setProperty("--offset", String(Math.max(-2, Math.min(2, diff))));
        card.style.setProperty("--abs", String(Math.min(2, abs)));
        card.classList.toggle("is-center", diff === 0);
        card.classList.toggle("is-hidden-card", abs > 2);
        card.setAttribute("aria-label", `Focus ${sample[i].title}`);
      });
      if (miniArchReadout) {
        miniArchReadout.textContent = `active = ${idx} (${sample[idx].title})`;
      }
    }

    miniArchPrev?.addEventListener("click", () => {
      idx = (idx - 1 + cards.length) % cards.length;
      updateMiniArch();
    });
    miniArchNext?.addEventListener("click", () => {
      idx = (idx + 1) % cards.length;
      updateMiniArch();
    });
    updateMiniArch();
  }

  // 4. Live Native Scroll-Snap Carousel Demo (Modern Web Guidance)
  const snapCarousel = document.getElementById("demo-snap-carousel");
  if (snapCarousel && photos?.length >= 3) {
    const track = snapCarousel.querySelector(".snap-demo-track");
    const markers = snapCarousel.querySelector(".snap-demo-markers");
    const status = snapCarousel.querySelector("[role='status']");
    const prevBtn = snapCarousel.querySelector("[data-snap-dir='-1']");
    const nextBtn = snapCarousel.querySelector("[data-snap-dir='1']");
    const trio = [
      photos.find((p) => p.category === "planes") || photos[0],
      photos.find((p) => p.category === "fireworks") || photos[1],
      photos.find((p) => p.category === "birds") || photos[2]
    ];

    if (track && markers) {
      track.replaceChildren();
      markers.replaceChildren();

      const slides = trio.map((photo, i) => {
        const fig = document.createElement("figure");
        fig.className = "snap-demo-slide";
        fig.setAttribute("role", "group");
        fig.setAttribute("aria-roledescription", "slide");
        fig.setAttribute("aria-label", `${i + 1} of ${trio.length}`);
        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.alt;
        img.loading = "lazy";
        const cap = document.createElement("figcaption");
        cap.textContent = `${photo.title} (${photo.exif.focal}, ${photo.exif.aperture})`;
        fig.append(img, cap);
        track.append(fig);
        return fig;
      });

      const dots = slides.map((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "snap-demo-dot";
        dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
        dot.addEventListener("click", () => scrollToSlide(i));
        markers.append(dot);
        return dot;
      });

      let settledIdx = 0;
      let pendingIdx = null;
      let rafPending = false;

      function nearestSlide() {
        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        slides.forEach((s, i) => {
          const dist = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid);
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
        });
        return best;
      }

      function syncDots(activeIdx) {
        dots.forEach((d, i) => d.setAttribute("aria-current", i === activeIdx ? "true" : "false"));
      }

      function scrollToSlide(targetIdx) {
        const wrapped = ((targetIdx % slides.length) + slides.length) % slides.length;
        pendingIdx = wrapped;
        syncDots(wrapped);
        track.scrollTo({ left: slides[wrapped].offsetLeft });
      }

      function handleSettle() {
        const idx = nearestSlide();
        pendingIdx = null;
        syncDots(idx);
        if (idx !== settledIdx) {
          settledIdx = idx;
          if (status) status.textContent = `Slide ${idx + 1} of ${slides.length}`;
        }
      }

      track.addEventListener("scroll", () => {
        if (pendingIdx !== null || rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          syncDots(nearestSlide());
        });
      }, { passive: true });

      if ("onscrollend" in window) {
        track.addEventListener("scrollend", handleSettle);
      } else {
        let timer;
        track.addEventListener("scroll", () => {
          clearTimeout(timer);
          timer = setTimeout(handleSettle, 150);
        }, { passive: true });
      }

      prevBtn?.addEventListener("click", () => {
        const base = pendingIdx !== null ? pendingIdx : nearestSlide();
        scrollToSlide(base - 1);
      });
      nextBtn?.addEventListener("click", () => {
        const base = pendingIdx !== null ? pendingIdx : nearestSlide();
        scrollToSlide(base + 1);
      });
      syncDots(0);
    }
  }
}
