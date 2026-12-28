/*
 * AlbertTalksTech — Original Canon EOS R Field Lab
 * Two 100% original playable photography challenges using Albert's real photos:
 *   1. Spot the Bird (500mm Canopy Hunt) — scan Hong Kong Park foliage with a live telephoto lens to lock Eye-AF on 3 hidden birds
 *   2. Runway Panning (1/125s Tracking) — pan the AF reticle smoothly with a climbing jet to nail a sharp motion-blur panning shot
 */

import { t, localizePhoto } from "./i18n.js";

export function initCameraPlay(photos = [], { reducedMotionQuery } = {}) {
  const root = document.getElementById("camera-play");
  if (!root) return;

  const birdPool = [
    photos.find((p) => p.id === "red-billed-leiothrix"),
    photos.find((p) => p.id === "black-hooded-oriole"),
    photos.find((p) => p.id === "scimitar-babbler"),
    photos.find((p) => p.id === "bali-myna-perch")
  ].filter(Boolean);

  const railPlane = photos.find((p) => p.id === "shandong-737-highspeed-rail")
    || photos.find((p) => p.id === "cathay-a350-climbout");

  const modeBtns = root.querySelectorAll("[data-play-mode]");
  const birdPane = document.getElementById("play-pane-bird");
  const panPane = document.getElementById("play-pane-pan");

  const W = 960;
  const H = 540;
  let activeMode = "bird";
  let isInView = false;

  // ========================================================================
  // MODE 1: SPOT THE BIRD — 500mm HONG KONG PARK CANOPY HUNT
  // ========================================================================
  const bCanvas = document.getElementById("bird-canvas");
  const bCtx = bCanvas?.getContext("2d");
  const bHintBtn = document.getElementById("bird-hint");
  const bSnapBtn = document.getElementById("bird-snap");
  const bNextBtn = document.getElementById("bird-next");
  const bRoundEl = document.getElementById("bird-round");
  const bAfEl = document.getElementById("bird-af-state");
  const bPrompt = document.getElementById("bird-prompt");
  const bFlash = document.getElementById("bird-flash");
  const bReveal = document.getElementById("bird-reveal");
  const bRevealImg = document.getElementById("bird-reveal-img");
  const bRevealTitle = document.getElementById("bird-reveal-title");
  const bRevealMeta = document.getElementById("bird-reveal-meta");

  let birdIndex = 0;
  let birdFound = false;
  let birdHintActive = false;
  let lastBirdElapsed = "0.0";
  let birdPos = { x: 640, y: 260 };
  let lensPos = { x: W * 0.5, y: H * 0.5 };
  let birdStartTime = 0;
  let hintPulse = 0;
  let birdRaf = 0;
  let leaves = [];
  const birdImages = new Map();

  birdPool.forEach((p) => {
    const img = new Image();
    img.src = p.src;
    birdImages.set(p.id, img);
  });

  function generateCanopy() {
    leaves = [];
    // Layered dark & mid forest leaves for depth
    for (let i = 0; i < 150; i++) {
      const layer = i < 95 ? 0 : 1; // 0 = behind bird, 1 = foreground framing leaves
      leaves.push({
        x: Math.random() * W,
        y: Math.random() * H,
        rx: 26 + Math.random() * 44,
        ry: 10 + Math.random() * 18,
        angle: Math.random() * Math.PI * 2,
        hue: 108 + Math.random() * 34,
        sat: 28 + Math.random() * 24,
        lit: layer === 0 ? 11 + Math.random() * 12 : 16 + Math.random() * 14,
        alpha: layer === 0 ? 0.92 : 0.68,
        layer
      });
    }
  }

  function updateBirdRoundLabel() {
    const current = birdPool[birdIndex];
    const lp = current ? localizePhoto(current) : null;
    if (bRoundEl) bRoundEl.textContent = `${t("birdLabel")} ${birdIndex + 1} / ${birdPool.length} · ${lp?.title || "Songbird"}`;
  }

  function updateBirdRevealText() {
    const current = birdPool[birdIndex];
    if (!current) return;
    const lp = localizePhoto(current);
    if (bRevealTitle) bRevealTitle.textContent = t("birdSpottedIn", lp.title, lastBirdElapsed);
    if (bRevealMeta) {
      bRevealMeta.textContent = `${current.exif.focal} · ${current.exif.aperture} · ${current.exif.shutter} · ${current.exif.iso} · ${lp.location}`;
    }
  }

  function setupBirdRound(idx) {
    birdIndex = idx % Math.max(1, birdPool.length);
    birdFound = false;
    birdHintActive = false;
    hintPulse = 0;
    birdStartTime = performance.now();
    // Place bird away from center and edges so scanning feels rewarding
    const side = Math.random() < 0.5 ? 0 : 1;
    birdPos = {
      x: side === 0 ? 150 + Math.random() * 240 : 570 + Math.random() * 240,
      y: 120 + Math.random() * 270
    };
    generateCanopy();
    updateBirdRoundLabel();
    if (bReveal) bReveal.classList.remove("is-visible");
    if (bSnapBtn) bSnapBtn.disabled = true;
    if (bPrompt) bPrompt.textContent = t("birdPrompt");
    drawBirdScene(performance.now());
    startBirdLoop();
  }

  function getBirdDistance() {
    return Math.hypot(lensPos.x - birdPos.x, lensPos.y - birdPos.y);
  }

  function drawBirdScene(now) {
    if (!bCtx) return;
    const current = birdPool[birdIndex];
    const dist = getBirdDistance();
    const locked = dist < 58;
    const warm = dist < 135;

    // Update HUD state
    if (bAfEl) {
      bAfEl.textContent = locked ? t("birdLocked") : warm ? t("birdTracking") : t("birdScanning");
      bAfEl.classList.toggle("is-locked", locked);
    }
    if (bSnapBtn && !birdFound) bSnapBtn.disabled = !locked;

    // Forest dappled background
    const bg = bCtx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#102015");
    bg.addColorStop(0.55, "#19301f");
    bg.addColorStop(1, "#0d1810");
    bCtx.fillStyle = bg;
    bCtx.fillRect(0, 0, W, H);

    // Dappled sunlight bokeh circles
    for (let i = 0; i < 10; i++) {
      const bx = ((i * 197 + 60) % W);
      const by = ((i * 131 + 40) % H);
      const rad = 45 + (i % 4) * 24;
      const g = bCtx.createRadialGradient(bx, by, 4, bx, by, rad);
      g.addColorStop(0, "rgba(220, 245, 175, 0.14)");
      g.addColorStop(1, "rgba(220, 245, 175, 0)");
      bCtx.fillStyle = g;
      bCtx.beginPath();
      bCtx.arc(bx, by, rad, 0, Math.PI * 2);
      bCtx.fill();
    }

    // Back canopy leaves
    const sway = reducedMotionQuery?.matches ? 0 : Math.sin(now * 0.0014) * 0.03;
    for (const lf of leaves) {
      if (lf.layer !== 0) continue;
      bCtx.save();
      bCtx.translate(lf.x, lf.y);
      bCtx.rotate(lf.angle + sway);
      bCtx.fillStyle = `hsla(${lf.hue}, ${lf.sat}%, ${lf.lit}%, ${lf.alpha})`;
      bCtx.beginPath();
      bCtx.ellipse(0, 0, lf.rx, lf.ry, 0, 0, Math.PI * 2);
      bCtx.fill();
      bCtx.restore();
    }

    // Hidden bird (clipped softly inside a feathered circle so it sits naturally in the foliage!)
    const birdImg = current ? birdImages.get(current.id) : null;
    if (birdImg && birdImg.complete && birdImg.naturalWidth > 0) {
      bCtx.save();
      bCtx.beginPath();
      bCtx.arc(birdPos.x, birdPos.y, 44, 0, Math.PI * 2);
      bCtx.clip();
      // Draw center crop of the real bird photo
      const sw = birdImg.naturalWidth;
      const sh = birdImg.naturalHeight;
      const crop = Math.min(sw, sh) * 0.52;
      bCtx.drawImage(
        birdImg,
        (sw - crop) * 0.5,
        (sh - crop) * 0.44,
        crop,
        crop,
        birdPos.x - 46,
        birdPos.y - 46,
        92,
        92
      );
      bCtx.restore();
    }

    // Foreground leaves (partially camouflage the bird outside the lens!)
    for (const lf of leaves) {
      if (lf.layer !== 1) continue;
      // Keep direct center of bird readable when lens is over it
      const dToBird = Math.hypot(lf.x - birdPos.x, lf.y - birdPos.y);
      if (dToBird < 32) continue;
      bCtx.save();
      bCtx.translate(lf.x, lf.y);
      bCtx.rotate(lf.angle - sway * 1.4);
      bCtx.fillStyle = `hsla(${lf.hue}, ${lf.sat}%, ${lf.lit}%, ${lf.alpha})`;
      bCtx.beginPath();
      bCtx.ellipse(0, 0, lf.rx, lf.ry, 0, 0, Math.PI * 2);
      bCtx.fill();
      bCtx.restore();
    }

    // Dark optical vignette outside the 500mm telephoto spotlight
    bCtx.save();
    const mask = bCtx.createRadialGradient(lensPos.x, lensPos.y, 76, lensPos.x, lensPos.y, 185);
    mask.addColorStop(0, "rgba(7, 12, 9, 0)");
    mask.addColorStop(0.58, "rgba(7, 12, 9, 0.52)");
    mask.addColorStop(1, "rgba(7, 12, 9, 0.88)");
    bCtx.fillStyle = mask;
    bCtx.fillRect(0, 0, W, H);
    bCtx.restore();

    // Hint ripple if requested
    if (hintPulse > 0) {
      hintPulse = Math.max(0, hintPulse - 0.018);
      const r = 36 + (1 - hintPulse) * 95;
      bCtx.save();
      bCtx.strokeStyle = `rgba(255, 209, 102, ${hintPulse * 0.85})`;
      bCtx.lineWidth = 2;
      bCtx.beginPath();
      bCtx.arc(birdPos.x, birdPos.y, r, 0, Math.PI * 2);
      bCtx.stroke();
      bCtx.restore();
    }

    // Telephoto lens ring + Canon EOS R Eye-AF bracket
    bCtx.save();
    bCtx.strokeStyle = locked ? "#34d399" : warm ? "#fbbf24" : "rgba(255, 255, 255, 0.52)";
    bCtx.lineWidth = locked ? 2.4 : 1.5;
    bCtx.beginPath();
    bCtx.arc(lensPos.x, lensPos.y, 82, 0, Math.PI * 2);
    bCtx.stroke();

    // Corner AF brackets
    const bx = locked ? birdPos.x : lensPos.x;
    const by = locked ? birdPos.y : lensPos.y;
    const s = locked ? 28 : 20;
    const g = 9;
    bCtx.beginPath();
    bCtx.moveTo(bx - s, by - g); bCtx.lineTo(bx - s, by - s); bCtx.lineTo(bx - g, by - s);
    bCtx.moveTo(bx + g, by - s); bCtx.lineTo(bx + s, by - s); bCtx.lineTo(bx + s, by - g);
    bCtx.moveTo(bx + s, by + g); bCtx.lineTo(bx + s, by + s); bCtx.lineTo(bx + g, by + s);
    bCtx.moveTo(bx - g, by + s); bCtx.lineTo(bx - s, by + s); bCtx.lineTo(bx - s, by + g);
    bCtx.stroke();
    bCtx.restore();
  }

  function stepBird(now) {
    if (!isInView || activeMode !== "bird" || birdFound) {
      birdRaf = 0;
      return;
    }
    drawBirdScene(now);
    birdRaf = requestAnimationFrame(stepBird);
  }

  function startBirdLoop() {
    if (birdRaf || birdFound || !isInView || activeMode !== "bird") return;
    birdRaf = requestAnimationFrame(stepBird);
  }

  function snapBird() {
    if (birdFound || getBirdDistance() >= 66) return;
    birdFound = true;
    cancelAnimationFrame(birdRaf);
    birdRaf = 0;

    lastBirdElapsed = ((performance.now() - birdStartTime) / 1000).toFixed(1);
    const current = birdPool[birdIndex];

    if (bFlash) {
      bFlash.classList.remove("is-flash");
      void bFlash.offsetWidth;
      bFlash.classList.add("is-flash");
    }

    if (bRevealImg && current) {
      if (current.srcset) {
        bRevealImg.srcset = current.srcset;
        bRevealImg.sizes = "(max-width: 1000px) 100vw, 960px";
      }
      bRevealImg.src = current.src;
      bRevealImg.alt = current.alt;
    }
    updateBirdRevealText();
    if (bReveal) bReveal.classList.add("is-visible");
  }

  function updateLensFromEvent(e) {
    if (!bCanvas || birdFound) return;
    const rect = bCanvas.getBoundingClientRect();
    lensPos.x = Math.max(40, Math.min(W - 40, ((e.clientX - rect.left) / rect.width) * W));
    lensPos.y = Math.max(40, Math.min(H - 40, ((e.clientY - rect.top) / rect.height) * H));
    if (reducedMotionQuery?.matches) drawBirdScene(performance.now());
  }

  if (bCanvas) {
    bCanvas.addEventListener("pointermove", updateLensFromEvent);
    bCanvas.addEventListener("pointerdown", (e) => {
      updateLensFromEvent(e);
      if (getBirdDistance() < 66) snapBird();
    });
  }
  if (bSnapBtn) bSnapBtn.addEventListener("click", snapBird);
  if (bHintBtn) {
    bHintBtn.addEventListener("click", () => {
      hintPulse = 1;
      birdHintActive = true;
      if (bPrompt) bPrompt.textContent = t("birdHintMsg");
      if (reducedMotionQuery?.matches) drawBirdScene(performance.now());
    });
  }
  if (bNextBtn) bNextBtn.addEventListener("click", () => setupBirdRound(birdIndex + 1));

  // ========================================================================
  // MODE 2: RUNWAY PANNING — 1/125s TRACKING CHALLENGE
  // ========================================================================
  const pCanvas = document.getElementById("pan-canvas");
  const pCtx = pCanvas?.getContext("2d");
  const pStartBtn = document.getElementById("pan-start");
  const pRetryBtn = document.getElementById("pan-retry");
  const pScoreEl = document.getElementById("pan-sharpness");
  const pPrompt = document.getElementById("pan-prompt");
  const pReveal = document.getElementById("pan-reveal");
  const pRevealImg = document.getElementById("pan-reveal-img");
  const pRevealTitle = document.getElementById("pan-reveal-title");
  const pRevealMeta = document.getElementById("pan-reveal-meta");

  if (pRevealImg && railPlane) {
    if (railPlane.srcset) {
      pRevealImg.srcset = railPlane.srcset;
      pRevealImg.sizes = "(max-width: 1000px) 100vw, 960px";
    }
    pRevealImg.src = railPlane.src;
  }

  let panRunning = false;
  let panFinished = false;
  let lastPanPct = 0;
  let panPlaneX = -80;
  let panPlaneY = 330;
  let panCursor = { x: 200, y: 310 };
  let panTicks = 0;
  let panLockedTicks = 0;
  let panRaf = 0;
  let panLastT = 0;

  function drawPanBackdrop(bgShift = 0) {
    if (!pCtx) return;
    // Golden-hour runway sky
    const sky = pCtx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#102840");
    sky.addColorStop(0.55, "#265882");
    sky.addColorStop(0.82, "#d89252");
    sky.addColorStop(1, "#2a2724");
    pCtx.fillStyle = sky;
    pCtx.fillRect(0, 0, W, H);

    // Motion-blurred speed streaks simulating a 1/125s panning shot
    pCtx.strokeStyle = "rgba(255, 240, 210, 0.14)";
    pCtx.lineWidth = 2;
    for (let i = 0; i < 18; i++) {
      const y = 70 + i * 24;
      const x = ((i * 190 - bgShift * (1 + (i % 3) * 0.4)) % (W + 240) + (W + 240)) % (W + 240) - 120;
      pCtx.beginPath();
      pCtx.moveTo(x, y);
      pCtx.lineTo(x + 95, y);
      pCtx.stroke();
    }

    // Distant Lantau ridge silhouette
    pCtx.fillStyle = "#1c2836";
    pCtx.beginPath();
    pCtx.moveTo(0, H * 0.78);
    pCtx.lineTo(180, H * 0.62);
    pCtx.lineTo(420, H * 0.7);
    pCtx.lineTo(680, H * 0.56);
    pCtx.lineTo(W, H * 0.68);
    pCtx.lineTo(W, H);
    pCtx.lineTo(0, H);
    pCtx.closePath();
    pCtx.fill();

    // Runway apron
    pCtx.fillStyle = "#181818";
    pCtx.fillRect(0, H * 0.78, W, H * 0.22);
    pCtx.strokeStyle = "rgba(255,255,255,0.4)";
    pCtx.setLineDash([28, 22]);
    pCtx.lineWidth = 3;
    pCtx.beginPath();
    pCtx.moveTo(-(bgShift % 50), H * 0.87);
    pCtx.lineTo(W + 50, H * 0.87);
    pCtx.stroke();
    pCtx.setLineDash([]);
  }

  function drawPanJet(x, y, pitchDeg) {
    if (!pCtx) return;
    pCtx.save();
    pCtx.translate(x, y);
    pCtx.rotate((pitchDeg * Math.PI) / 180);
    // Crisp white/teal widebody climbout silhouette
    pCtx.fillStyle = "#f7f5f0";
    pCtx.beginPath();
    pCtx.moveTo(56, 0);
    pCtx.quadraticCurveTo(46, -8, 26, -8.5);
    pCtx.lineTo(-34, -8);
    pCtx.lineTo(-54, -30);
    pCtx.lineTo(-60, -30);
    pCtx.lineTo(-50, -6.5);
    pCtx.lineTo(-58, -3);
    pCtx.lineTo(-58, 3.5);
    pCtx.lineTo(-44, 6.5);
    pCtx.lineTo(28, 7.5);
    pCtx.quadraticCurveTo(48, 7, 56, 0);
    pCtx.closePath();
    pCtx.fill();

    // Wing + engine
    pCtx.fillStyle = "#c8d4df";
    pCtx.beginPath();
    pCtx.moveTo(10, 3);
    pCtx.lineTo(-18, 20);
    pCtx.lineTo(-26, 19);
    pCtx.lineTo(-8, 4);
    pCtx.closePath();
    pCtx.fill();

    pCtx.fillStyle = "#0d6fa8";
    pCtx.beginPath();
    pCtx.ellipse(2, 11, 9, 4.2, 0, 0, Math.PI * 2);
    pCtx.fill();
    pCtx.restore();
  }

  function drawPanReticle(locked) {
    if (!pCtx) return;
    pCtx.save();
    pCtx.strokeStyle = locked ? "#34d399" : "rgba(255, 255, 255, 0.72)";
    pCtx.lineWidth = locked ? 2.5 : 1.6;
    const s = 34;
    const g = 11;
    const { x, y } = panCursor;
    pCtx.beginPath();
    pCtx.moveTo(x - s, y - g); pCtx.lineTo(x - s, y - s); pCtx.lineTo(x - g, y - s);
    pCtx.moveTo(x + g, y - s); pCtx.lineTo(x + s, y - s); pCtx.lineTo(x + s, y - g);
    pCtx.moveTo(x + s, y + g); pCtx.lineTo(x + s, y + s); pCtx.lineTo(x + g, y + s);
    pCtx.moveTo(x - g, y + s); pCtx.lineTo(x - s, y + s); pCtx.lineTo(x - s, y + g);
    pCtx.stroke();
    pCtx.restore();
  }

  function updatePanRevealText() {
    if (pScoreEl) pScoreEl.textContent = t("panSharpness", lastPanPct);
    const verdict = lastPanPct >= 70
      ? t("panVerdictSharp", lastPanPct)
      : lastPanPct >= 40
        ? t("panVerdictDecent", lastPanPct)
        : t("panVerdictMiss", lastPanPct);
    if (pRevealTitle) pRevealTitle.textContent = verdict;
    if (pRevealMeta && railPlane) {
      const lp = localizePhoto(railPlane);
      pRevealMeta.textContent = `${lp.title} · ${railPlane.exif.focal}, ${railPlane.exif.aperture}, ${railPlane.exif.shutter}`;
    }
  }

  function finishPanRun() {
    panRunning = false;
    panFinished = true;
    cancelAnimationFrame(panRaf);
    panRaf = 0;
    lastPanPct = panTicks ? Math.round((panLockedTicks / panTicks) * 100) : 0;
    updatePanRevealText();
    if (pReveal) pReveal.classList.add("is-visible");
  }

  function stepPan(now) {
    if (!panRunning) {
      panRaf = 0;
      return;
    }
    if (!panLastT) panLastT = now;
    const dt = Math.min(0.05, (now - panLastT) / 1000);
    panLastT = now;

    panPlaneX += 310 * dt;
    const progress = Math.max(0, Math.min(1, panPlaneX / W));
    // Smooth takeoff rotation & climb
    const lift = progress > 0.35 ? Math.pow((progress - 0.35) / 0.65, 1.55) * 210 : 0;
    panPlaneY = 390 - lift;
    const pitch = progress > 0.35 ? -14 : 0;

    const dist = Math.hypot(panCursor.x - panPlaneX, panCursor.y - panPlaneY);
    const locked = dist < 74;
    if (panPlaneX > 40 && panPlaneX < W - 40) {
      panTicks++;
      if (locked) panLockedTicks++;
    }
    const pct = panTicks ? Math.round((panLockedTicks / panTicks) * 100) : 0;
    if (pScoreEl) pScoreEl.textContent = t("panTracking", pct);

    drawPanBackdrop(panPlaneX * 1.4);
    drawPanJet(panPlaneX, panPlaneY, pitch);
    drawPanReticle(locked);

    if (panPlaneX > W + 90) {
      finishPanRun();
      return;
    }
    panRaf = requestAnimationFrame(stepPan);
  }

  function startPanRun() {
    panRunning = true;
    panFinished = false;
    panPlaneX = -70;
    panPlaneY = 390;
    panTicks = 0;
    panLockedTicks = 0;
    panLastT = 0;
    if (pReveal) pReveal.classList.remove("is-visible");
    if (pPrompt) pPrompt.textContent = t("panActivePrompt");
    if (pStartBtn) pStartBtn.hidden = true;
    panRaf = requestAnimationFrame(stepPan);
  }

  function resetPanIdle() {
    panRunning = false;
    panFinished = false;
    cancelAnimationFrame(panRaf);
    panRaf = 0;
    if (pReveal) pReveal.classList.remove("is-visible");
    if (pStartBtn) pStartBtn.hidden = false;
    if (pScoreEl) pScoreEl.textContent = t("panMode");
    if (pPrompt) pPrompt.textContent = t("panPrompt");
    drawPanBackdrop(0);
    drawPanJet(190, 390, 0);
  }

  if (pCanvas) {
    const syncPanCursor = (e) => {
      const rect = pCanvas.getBoundingClientRect();
      panCursor.x = ((e.clientX - rect.left) / rect.width) * W;
      panCursor.y = ((e.clientY - rect.top) / rect.height) * H;
    };
    pCanvas.addEventListener("pointermove", syncPanCursor);
    pCanvas.addEventListener("pointerdown", syncPanCursor);
  }
  if (pStartBtn) pStartBtn.addEventListener("click", startPanRun);
  if (pRetryBtn) pRetryBtn.addEventListener("click", startPanRun);

  // ========================================================================
  // MODE SWITCHING & VIEWPORT AUTO-PAUSE
  // ========================================================================
  function setMode(mode) {
    activeMode = mode;
    modeBtns.forEach((btn) => {
      const active = btn.dataset.playMode === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    if (birdPane) birdPane.hidden = mode !== "bird";
    if (panPane) panPane.hidden = mode !== "pan";

    if (mode === "bird") {
      cancelAnimationFrame(panRaf);
      panRaf = 0;
      startBirdLoop();
    } else {
      cancelAnimationFrame(birdRaf);
      birdRaf = 0;
      resetPanIdle();
    }
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.playMode));
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      isInView = Boolean(entries[0]?.isIntersecting);
      if (isInView && activeMode === "bird") startBirdLoop();
      else {
        cancelAnimationFrame(birdRaf);
        birdRaf = 0;
      }
    }, { threshold: 0.05 });
    io.observe(root);
  } else {
    isInView = true;
  }

  function syncCameraLocale() {
    updateBirdRoundLabel();
    if (bPrompt) bPrompt.textContent = birdHintActive ? t("birdHintMsg") : t("birdPrompt");
    if (birdFound) updateBirdRevealText();
    else drawBirdScene(performance.now());

    if (panFinished) {
      updatePanRevealText();
    } else if (!panRunning) {
      if (pScoreEl) pScoreEl.textContent = t("panMode");
      if (pPrompt) pPrompt.textContent = t("panPrompt");
    } else if (pPrompt) {
      pPrompt.textContent = t("panActivePrompt");
    }
  }

  window.addEventListener("att:langchange", syncCameraLocale);

  setupBirdRound(0);
  resetPanIdle();
}
