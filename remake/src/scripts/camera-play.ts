import type { LightboxPhotoData } from "./lightbox";

export function initCameraPlay(photos: LightboxPhotoData[]): void {
  const root = document.getElementById("camera-play");
  if (!root) return;

  const birdPool = [
    photos.find((p) => p.id === "red-billed-leiothrix"),
    photos.find((p) => p.id === "black-hooded-oriole"),
    photos.find((p) => p.id === "scimitar-babbler"),
    photos.find((p) => p.id === "bali-myna-perch")
  ].filter((p): p is LightboxPhotoData => Boolean(p));

  const railPlane = photos.find((p) => p.id === "shandong-737-highspeed-rail") ?? photos[0];
  const modeBtns = [...root.querySelectorAll<HTMLButtonElement>("[data-play-mode]")];
  const birdPane = document.getElementById("play-pane-bird");
  const panPane = document.getElementById("play-pane-pan");
  const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

  const W = 960;
  const H = 540;
  let activeMode: "bird" | "pan" = "bird";
  let inView = false;

  // ---- Mode 1: Spot the Bird ----
  const bCanvas = document.getElementById("bird-canvas") as HTMLCanvasElement | null;
  const bCtx = bCanvas?.getContext("2d");
  const bHintBtn = document.getElementById("bird-hint");
  const bSnapBtn = document.getElementById("bird-snap") as HTMLButtonElement | null;
  const bNextBtn = document.getElementById("bird-next");
  const bRoundEl = document.getElementById("bird-round");
  const bAfEl = document.getElementById("bird-af-state");
  const bPrompt = document.getElementById("bird-prompt");
  const bReveal = document.getElementById("bird-reveal");
  const bRevealImg = document.getElementById("bird-reveal-img") as HTMLImageElement | null;
  const bRevealTitle = document.getElementById("bird-reveal-title");
  const bRevealMeta = document.getElementById("bird-reveal-meta");

  const ds = root.dataset;
  const strScanning = ds.scanning || "SCANNING CANOPY";
  const strTracking = ds.tracking || "AF TRACKING";
  const strLocked = ds.locked || "AF LOCK · EYE";
  const strHintMsg = ds.hintMsg || "Watch the golden rustle in the canopy.";

  let birdIdx = 0;
  let birdFound = false;
  let birdPos = { x: 640, y: 260 };
  let lensPos = { x: W * 0.5, y: H * 0.5 };
  let birdStart = 0;
  let hintPulse = 0;
  let birdRaf = 0;
  let leaves: { x: number; y: number; rx: number; ry: number; angle: number; hue: number; sat: number; lit: number; alpha: number; layer: number }[] = [];

  const birdImgs = new Map<string, HTMLImageElement>();
  birdPool.forEach((p) => {
    const im = new Image();
    im.src = p.src;
    birdImgs.set(p.id, im);
  });

  function genLeaves() {
    leaves = Array.from({ length: 140 }, (_, i) => {
      const layer = i < 90 ? 0 : 1;
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        rx: 26 + Math.random() * 44,
        ry: 10 + Math.random() * 18,
        angle: Math.random() * Math.PI * 2,
        hue: 108 + Math.random() * 34,
        sat: 28 + Math.random() * 24,
        lit: layer === 0 ? 11 + Math.random() * 12 : 16 + Math.random() * 14,
        alpha: layer === 0 ? 0.92 : 0.66,
        layer
      };
    });
  }

  function birdDist() {
    return Math.hypot(lensPos.x - birdPos.x, lensPos.y - birdPos.y);
  }

  function drawBird(now: number) {
    if (!bCtx) return;
    const cur = birdPool[birdIdx];
    const dist = birdDist();
    const locked = dist < 58;
    const warm = dist < 135;

    if (bAfEl) {
      bAfEl.textContent = locked ? strLocked : warm ? strTracking : strScanning;
      bAfEl.classList.toggle("is-locked", locked);
    }
    if (bSnapBtn && !birdFound) bSnapBtn.disabled = !locked;

    const bg = bCtx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#102015");
    bg.addColorStop(0.55, "#19301f");
    bg.addColorStop(1, "#0d1810");
    bCtx.fillStyle = bg;
    bCtx.fillRect(0, 0, W, H);

    const sway = reducedMq.matches ? 0 : Math.sin(now * 0.0014) * 0.03;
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

    const im = cur ? birdImgs.get(cur.id) : null;
    if (im && im.complete && im.naturalWidth > 0) {
      bCtx.save();
      bCtx.beginPath();
      bCtx.arc(birdPos.x, birdPos.y, 44, 0, Math.PI * 2);
      bCtx.clip();
      const crop = Math.min(im.naturalWidth, im.naturalHeight) * 0.52;
      bCtx.drawImage(im, (im.naturalWidth - crop) * 0.5, (im.naturalHeight - crop) * 0.44, crop, crop, birdPos.x - 46, birdPos.y - 46, 92, 92);
      bCtx.restore();
    }

    for (const lf of leaves) {
      if (lf.layer !== 1 || Math.hypot(lf.x - birdPos.x, lf.y - birdPos.y) < 32) continue;
      bCtx.save();
      bCtx.translate(lf.x, lf.y);
      bCtx.rotate(lf.angle - sway * 1.4);
      bCtx.fillStyle = `hsla(${lf.hue}, ${lf.sat}%, ${lf.lit}%, ${lf.alpha})`;
      bCtx.beginPath();
      bCtx.ellipse(0, 0, lf.rx, lf.ry, 0, 0, Math.PI * 2);
      bCtx.fill();
      bCtx.restore();
    }

    const mask = bCtx.createRadialGradient(lensPos.x, lensPos.y, 76, lensPos.x, lensPos.y, 185);
    mask.addColorStop(0, "rgba(7,12,9,0)");
    mask.addColorStop(0.6, "rgba(7,12,9,0.52)");
    mask.addColorStop(1, "rgba(7,12,9,0.88)");
    bCtx.fillStyle = mask;
    bCtx.fillRect(0, 0, W, H);

    if (hintPulse > 0) {
      hintPulse = Math.max(0, hintPulse - 0.018);
      bCtx.strokeStyle = `rgba(255, 209, 102, ${hintPulse * 0.85})`;
      bCtx.lineWidth = 2;
      bCtx.beginPath();
      bCtx.arc(birdPos.x, birdPos.y, 36 + (1 - hintPulse) * 95, 0, Math.PI * 2);
      bCtx.stroke();
    }

    bCtx.strokeStyle = locked ? "#34d399" : warm ? "#fbbf24" : "rgba(255,255,255,0.56)";
    bCtx.lineWidth = locked ? 2.4 : 1.5;
    bCtx.beginPath();
    bCtx.arc(lensPos.x, lensPos.y, 82, 0, Math.PI * 2);
    bCtx.stroke();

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
  }

  function stepBird(now: number) {
    if (!inView || activeMode !== "bird" || birdFound) {
      birdRaf = 0;
      return;
    }
    drawBird(now);
    birdRaf = requestAnimationFrame(stepBird);
  }

  function startBird() {
    if (!birdRaf && !birdFound && inView && activeMode === "bird") {
      birdRaf = requestAnimationFrame(stepBird);
    }
  }

  function setupBird(idx: number) {
    birdIdx = idx % Math.max(1, birdPool.length);
    birdFound = false;
    hintPulse = 0;
    birdStart = performance.now();
    const left = Math.random() < 0.5;
    birdPos = { x: left ? 150 + Math.random() * 240 : 570 + Math.random() * 240, y: 120 + Math.random() * 270 };
    genLeaves();
    const cur = birdPool[birdIdx];
    if (bRoundEl && cur) bRoundEl.textContent = `${birdIdx + 1} / ${birdPool.length} · ${cur.title}`;
    bReveal?.classList.remove("is-visible");
    if (bSnapBtn) bSnapBtn.disabled = true;
    drawBird(performance.now());
    startBird();
  }

  function snapBird() {
    if (birdFound || birdDist() >= 66) return;
    birdFound = true;
    cancelAnimationFrame(birdRaf);
    birdRaf = 0;
    const elapsed = ((performance.now() - birdStart) / 1000).toFixed(1);
    const cur = birdPool[birdIdx];
    if (bRevealImg && cur) {
      bRevealImg.src = cur.src;
      bRevealImg.alt = cur.alt;
    }
    if (bRevealTitle && cur) bRevealTitle.textContent = `${cur.title} (${elapsed}s)`;
    if (bRevealMeta && cur) bRevealMeta.textContent = `${cur.exif.focal}, ${cur.exif.aperture}, ${cur.exif.shutter}, ${cur.location}`;
    bReveal?.classList.add("is-visible");
  }

  bCanvas?.addEventListener("pointermove", (e) => {
    if (birdFound) return;
    const rect = bCanvas.getBoundingClientRect();
    lensPos.x = Math.max(40, Math.min(W - 40, ((e.clientX - rect.left) / rect.width) * W));
    lensPos.y = Math.max(40, Math.min(H - 40, ((e.clientY - rect.top) / rect.height) * H));
    if (reducedMq.matches) drawBird(performance.now());
  });
  bCanvas?.addEventListener("pointerdown", () => {
    if (birdDist() < 66) snapBird();
  });
  bCanvas?.addEventListener("keydown", (e) => {
    if (birdFound) return;
    const step = 28;
    if (e.key === "ArrowLeft") { e.preventDefault(); lensPos.x = Math.max(40, lensPos.x - step); }
    else if (e.key === "ArrowRight") { e.preventDefault(); lensPos.x = Math.min(W - 40, lensPos.x + step); }
    else if (e.key === "ArrowUp") { e.preventDefault(); lensPos.y = Math.max(40, lensPos.y - step); }
    else if (e.key === "ArrowDown") { e.preventDefault(); lensPos.y = Math.min(H - 40, lensPos.y + step); }
    else if (e.key === " ") { e.preventDefault(); snapBird(); return; }
    else return;
    drawBird(performance.now());
  });

  bSnapBtn?.addEventListener("click", snapBird);
  bHintBtn?.addEventListener("click", () => {
    hintPulse = 1;
    if (bPrompt) bPrompt.textContent = strHintMsg;
    if (reducedMq.matches) drawBird(performance.now());
  });
  bNextBtn?.addEventListener("click", () => setupBird(birdIdx + 1));

  // ---- Mode 2: Runway Panning ----
  const pCanvas = document.getElementById("pan-canvas") as HTMLCanvasElement | null;
  const pCtx = pCanvas?.getContext("2d");
  const pStartBtn = document.getElementById("pan-start");
  const pRetryBtn = document.getElementById("pan-retry");
  const pScoreEl = document.getElementById("pan-sharpness");
  const pReveal = document.getElementById("pan-reveal");
  const pRevealImg = document.getElementById("pan-reveal-img") as HTMLImageElement | null;
  const pRevealTitle = document.getElementById("pan-reveal-title");
  const pRevealMeta = document.getElementById("pan-reveal-meta");

  if (pRevealImg && railPlane) pRevealImg.src = railPlane.src;

  let panRunning = false;
  let panX = -70;
  let panY = 390;
  let panCursor = { x: 200, y: 310 };
  let panTicks = 0;
  let panLocked = 0;
  let panRaf = 0;
  let panLastT = 0;

  function drawPanBackdrop(shift: number) {
    if (!pCtx) return;
    const sky = pCtx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#102840");
    sky.addColorStop(0.55, "#265882");
    sky.addColorStop(0.82, "#d89252");
    sky.addColorStop(1, "#2a2724");
    pCtx.fillStyle = sky;
    pCtx.fillRect(0, 0, W, H);

    pCtx.strokeStyle = "rgba(255,240,210,0.14)";
    pCtx.lineWidth = 2;
    for (let i = 0; i < 16; i++) {
      const y = 70 + i * 24;
      const x = ((i * 190 - shift * (1 + (i % 3) * 0.4)) % (W + 240) + (W + 240)) % (W + 240) - 120;
      pCtx.beginPath();
      pCtx.moveTo(x, y);
      pCtx.lineTo(x + 95, y);
      pCtx.stroke();
    }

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

    pCtx.fillStyle = "#181818";
    pCtx.fillRect(0, H * 0.78, W, H * 0.22);
    pCtx.strokeStyle = "rgba(255,255,255,0.4)";
    pCtx.setLineDash([28, 22]);
    pCtx.lineWidth = 3;
    pCtx.beginPath();
    pCtx.moveTo(-(shift % 50), H * 0.87);
    pCtx.lineTo(W + 50, H * 0.87);
    pCtx.stroke();
    pCtx.setLineDash([]);
  }

  function drawJet(x: number, y: number, pitchDeg: number) {
    if (!pCtx) return;
    pCtx.save();
    pCtx.translate(x, y);
    pCtx.rotate((pitchDeg * Math.PI) / 180);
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
    pCtx.fillStyle = "#0d6fa8";
    pCtx.beginPath();
    pCtx.ellipse(2, 11, 9, 4.2, 0, 0, Math.PI * 2);
    pCtx.fill();
    pCtx.restore();
  }

  function drawReticle(locked: boolean) {
    if (!pCtx) return;
    pCtx.strokeStyle = locked ? "#34d399" : "rgba(255,255,255,0.75)";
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
  }

  function finishPan() {
    panRunning = false;
    cancelAnimationFrame(panRaf);
    panRaf = 0;
    const pct = panTicks ? Math.round((panLocked / panTicks) * 100) : 0;
    if (pScoreEl) pScoreEl.textContent = `SHARPNESS: ${pct}%`;
    if (pRevealTitle) pRevealTitle.textContent = pct >= 70 ? `Tack-sharp pan (${pct}%)` : pct >= 40 ? `Decent track (${pct}%)` : `Keep on the nose (${pct}%)`;
    if (pRevealMeta && railPlane) pRevealMeta.textContent = `${railPlane.title}, ${railPlane.exif.focal}, ${railPlane.exif.shutter}`;
    pReveal?.classList.add("is-visible");
  }

  function stepPan(now: number) {
    if (!panRunning) {
      panRaf = 0;
      return;
    }
    if (!panLastT) panLastT = now;
    const dt = Math.min(0.05, (now - panLastT) / 1000);
    panLastT = now;
    panX += 300 * dt;
    const prog = Math.max(0, Math.min(1, panX / W));
    panY = 390 - (prog > 0.35 ? Math.pow((prog - 0.35) / 0.65, 1.55) * 210 : 0);
    const pitch = prog > 0.35 ? -14 : 0;
    const locked = Math.hypot(panCursor.x - panX, panCursor.y - panY) < 76;
    if (panX > 40 && panX < W - 40) {
      panTicks++;
      if (locked) panLocked++;
    }
    if (pScoreEl) pScoreEl.textContent = `TRACKING: ${panTicks ? Math.round((panLocked / panTicks) * 100) : 0}%`;
    drawPanBackdrop(panX * 1.4);
    drawJet(panX, panY, pitch);
    drawReticle(locked);
    if (panX > W + 90) {
      finishPan();
      return;
    }
    panRaf = requestAnimationFrame(stepPan);
  }

  function startPan() {
    panRunning = true;
    panX = -70;
    panY = 390;
    panTicks = 0;
    panLocked = 0;
    panLastT = 0;
    pReveal?.classList.remove("is-visible");
    if (pStartBtn) pStartBtn.hidden = true;
    panRaf = requestAnimationFrame(stepPan);
  }

  function resetPan() {
    panRunning = false;
    cancelAnimationFrame(panRaf);
    panRaf = 0;
    pReveal?.classList.remove("is-visible");
    if (pStartBtn) pStartBtn.hidden = false;
    drawPanBackdrop(0);
    drawJet(190, 390, 0);
  }

  pCanvas?.addEventListener("pointermove", (e) => {
    const rect = pCanvas.getBoundingClientRect();
    panCursor.x = ((e.clientX - rect.left) / rect.width) * W;
    panCursor.y = ((e.clientY - rect.top) / rect.height) * H;
  });
  pCanvas?.addEventListener("keydown", (e) => {
    const step = 30;
    if (e.key === "ArrowLeft") { e.preventDefault(); panCursor.x = Math.max(40, panCursor.x - step); }
    else if (e.key === "ArrowRight") { e.preventDefault(); panCursor.x = Math.min(W - 40, panCursor.x + step); }
    else if (e.key === "ArrowUp") { e.preventDefault(); panCursor.y = Math.max(40, panCursor.y - step); }
    else if (e.key === "ArrowDown") { e.preventDefault(); panCursor.y = Math.min(H - 40, panCursor.y + step); }
    else if (e.key === " " && !panRunning) { e.preventDefault(); startPan(); }
  });
  pStartBtn?.addEventListener("click", startPan);
  pRetryBtn?.addEventListener("click", startPan);

  function setMode(mode: "bird" | "pan") {
    activeMode = mode;
    modeBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.playMode === mode)));
    if (birdPane) birdPane.hidden = mode !== "bird";
    if (panPane) panPane.hidden = mode !== "pan";
    if (mode === "bird") {
      cancelAnimationFrame(panRaf);
      panRaf = 0;
      startBird();
    } else {
      cancelAnimationFrame(birdRaf);
      birdRaf = 0;
      resetPan();
    }
  }

  modeBtns.forEach((b) => {
    b.addEventListener("click", () => setMode(b.dataset.playMode === "pan" ? "pan" : "bird"));
  });

  const io = new IntersectionObserver(([entry]) => {
    inView = Boolean(entry?.isIntersecting);
    if (inView && activeMode === "bird") startBird();
    else {
      cancelAnimationFrame(birdRaf);
      birdRaf = 0;
    }
  }, { threshold: 0.05 });
  io.observe(root);

  setupBird(0);
  resetPan();
}
