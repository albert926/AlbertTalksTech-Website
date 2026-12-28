/*
 * AlbertTalksTech — Interactive Canon EOS R Viewfinder Lab
 * Two playable mini-games built around Albert's real Hong Kong photos:
 *   1. Solar Transit Timing (500mm, 1/640s) — fire the shutter dead-center over the sun disc
 *   2. Victoria Harbour 3.2s Long Exposure (24mm, f/6.3) — press & hold to stack firework trails
 * GPU-friendly canvas loops auto-pause via IntersectionObserver when scrolled off-screen.
 */

export function initCameraPlay(photos = [], { reducedMotionQuery } = {}) {
  const root = document.getElementById("camera-play");
  if (!root) return;

  const transitPhoto = photos.find((p) => p.id === "sunset-solar-transit");
  const fireworksPhoto = photos.find((p) => p.id === "victoria-harbour-fireworks");

  const modeBtns = root.querySelectorAll("[data-play-mode]");
  const transitPane = document.getElementById("play-pane-transit");
  const harbourPane = document.getElementById("play-pane-harbour");

  let activeMode = "transit";
  let isInView = false;

  // ========================================================================
  // MODE 1: SOLAR TRANSIT TIMING GAME (500mm · 1/640s)
  // ========================================================================
  const tCanvas = document.getElementById("transit-canvas");
  const tCtx = tCanvas?.getContext("2d");
  const tShutterBtn = document.getElementById("transit-shutter");
  const tRetryBtn = document.getElementById("transit-retry");
  const tPrompt = document.getElementById("transit-prompt");
  const tVerdict = document.getElementById("transit-verdict");
  const tVerdictTitle = document.getElementById("transit-verdict-title");
  const tVerdictSub = document.getElementById("transit-verdict-sub");
  const tUserShot = document.getElementById("transit-user-shot");
  const tAlbertShot = document.getElementById("transit-albert-shot");
  const tFlash = document.getElementById("transit-flash");
  const tScoreEl = document.getElementById("transit-best");

  if (tAlbertShot && transitPhoto) tAlbertShot.src = transitPhoto.src;

  const TW = 960;
  const TH = 540;
  const SUN_X = TW * 0.5;
  const SUN_Y = TH * 0.52;
  const SUN_R = 112;

  let jetX = -120;
  let jetY = SUN_Y;
  let jetSpeed = 310; // px/sec
  let jetDir = 1;
  let transitFrozen = false;
  let transitRaf = 0;
  let lastT = 0;
  let bestDeltaMs = Infinity;

  function resetJet() {
    transitFrozen = false;
    jetDir = Math.random() < 0.85 ? 1 : -1;
    jetX = jetDir === 1 ? -110 : TW + 110;
    jetY = SUN_Y + (Math.random() - 0.5) * 44;
    jetSpeed = 270 + Math.random() * 140;
    if (tVerdict) tVerdict.hidden = true;
    if (tShutterBtn) tShutterBtn.disabled = false;
    if (tPrompt) tPrompt.textContent = "Fire the shutter the instant the jet crosses the center of the sun.";
    startTransitLoop();
  }

  function drawJetSilhouette(ctx, x, y, dir) {
    ctx.save();
    ctx.translate(x, y);
    if (dir < 0) ctx.scale(-1, 1);
    ctx.fillStyle = "#140806";
    // Crisp side-profile widebody jetliner silhouette
    ctx.beginPath();
    ctx.moveTo(44, 0);
    ctx.quadraticCurveTo(38, -5.5, 22, -6);
    ctx.lineTo(-26, -5.5);
    ctx.lineTo(-42, -22);
    ctx.lineTo(-47, -22);
    ctx.lineTo(-39, -4.5);
    ctx.lineTo(-46, -2.5);
    ctx.lineTo(-46, 2.5);
    ctx.lineTo(-36, 4.5);
    ctx.lineTo(24, 5.5);
    ctx.quadraticCurveTo(39, 5, 44, 0);
    ctx.closePath();
    ctx.fill();

    // Swept near wing + underwing nacelle
    ctx.beginPath();
    ctx.moveTo(8, 2);
    ctx.lineTo(-14, 15);
    ctx.lineTo(-20, 14);
    ctx.lineTo(-6, 3);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(2, 8.5, 7, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawTransitFrame() {
    if (!tCtx) return;
    // Deep crimson Hong Kong sunset sky
    const sky = tCtx.createLinearGradient(0, 0, 0, TH);
    sky.addColorStop(0, "#1c080a");
    sky.addColorStop(0.45, "#5c1412");
    sky.addColorStop(0.82, "#a32f14");
    sky.addColorStop(1, "#2b0c09");
    tCtx.fillStyle = sky;
    tCtx.fillRect(0, 0, TW, TH);

    // Subtle atmospheric haze bands
    tCtx.fillStyle = "rgba(255, 168, 92, 0.08)";
    tCtx.fillRect(0, SUN_Y + 34, TW, 24);
    tCtx.fillRect(0, SUN_Y - 62, TW, 14);

    // Glowing solar disc + soft corona
    const corona = tCtx.createRadialGradient(SUN_X, SUN_Y, SUN_R * 0.65, SUN_X, SUN_Y, SUN_R * 2.15);
    corona.addColorStop(0, "rgba(255, 214, 130, 0.55)");
    corona.addColorStop(0.5, "rgba(232, 92, 36, 0.18)");
    corona.addColorStop(1, "rgba(232, 92, 36, 0)");
    tCtx.fillStyle = corona;
    tCtx.beginPath();
    tCtx.arc(SUN_X, SUN_Y, SUN_R * 2.15, 0, Math.PI * 2);
    tCtx.fill();

    const disc = tCtx.createRadialGradient(SUN_X, SUN_Y - 18, 12, SUN_X, SUN_Y, SUN_R);
    disc.addColorStop(0, "#fff8e0");
    disc.addColorStop(0.75, "#ffd078");
    disc.addColorStop(1, "#f48830");
    tCtx.fillStyle = disc;
    tCtx.beginPath();
    tCtx.arc(SUN_X, SUN_Y, SUN_R, 0, Math.PI * 2);
    tCtx.fill();

    // Jet silhouette
    drawJetSilhouette(tCtx, jetX, jetY, jetDir);

    // Canon EOS R center AF reticle
    tCtx.save();
    tCtx.strokeStyle = "rgba(255, 255, 255, 0.42)";
    tCtx.lineWidth = 1.5;
    const b = 22;
    const g = 8;
    tCtx.beginPath();
    tCtx.moveTo(SUN_X - b, SUN_Y - g); tCtx.lineTo(SUN_X - b, SUN_Y - b); tCtx.lineTo(SUN_X - g, SUN_Y - b);
    tCtx.moveTo(SUN_X + g, SUN_Y - b); tCtx.lineTo(SUN_X + b, SUN_Y - b); tCtx.lineTo(SUN_X + b, SUN_Y - g);
    tCtx.moveTo(SUN_X + b, SUN_Y + g); tCtx.lineTo(SUN_X + b, SUN_Y + b); tCtx.lineTo(SUN_X + g, SUN_Y + b);
    tCtx.moveTo(SUN_X - g, SUN_Y + b); tCtx.lineTo(SUN_X - b, SUN_Y + b); tCtx.lineTo(SUN_X - b, SUN_Y + g);
    tCtx.stroke();
    tCtx.restore();
  }

  function stepTransit(now) {
    if (!isInView || activeMode !== "transit" || transitFrozen) {
      transitRaf = 0;
      return;
    }
    if (!lastT) lastT = now;
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;

    if (!reducedMotionQuery?.matches) {
      jetX += jetSpeed * jetDir * dt;
      if (jetDir === 1 && jetX > TW + 130) {
        jetX = -110;
        jetY = SUN_Y + (Math.random() - 0.5) * 44;
      } else if (jetDir === -1 && jetX < -130) {
        jetX = TW + 110;
        jetY = SUN_Y + (Math.random() - 0.5) * 44;
      }
    } else {
      jetX = SUN_X - 18;
    }

    drawTransitFrame();
    transitRaf = requestAnimationFrame(stepTransit);
  }

  function startTransitLoop() {
    if (transitRaf || transitFrozen || !isInView || activeMode !== "transit") return;
    lastT = 0;
    transitRaf = requestAnimationFrame(stepTransit);
  }

  function fireTransitShutter() {
    if (transitFrozen || !tCanvas) return;
    transitFrozen = true;
    cancelAnimationFrame(transitRaf);
    transitRaf = 0;

    // Tactile shutter blink
    if (tFlash) {
      tFlash.classList.remove("is-flash");
      void tFlash.offsetWidth;
      tFlash.classList.add("is-flash");
    }

    const dx = (jetX - SUN_X) * jetDir; // negative = early, positive = late
    const dist = Math.hypot(jetX - SUN_X, jetY - SUN_Y);
    const deltaSec = dx / jetSpeed;
    const absMs = Math.round(Math.abs(deltaSec) * 1000);

    if (tUserShot) tUserShot.src = tCanvas.toDataURL("image/jpeg", 0.85);

    let headline = "";
    let detail = "";
    if (dist <= 26) {
      headline = `Dead center! (${(absMs / 1000).toFixed(2)}s off)`;
      detail = "Clean solar transit — right across the disc, just like Albert's 500mm burst.";
    } else if (dist <= SUN_R) {
      headline = `${Math.abs(deltaSec).toFixed(2)}s ${deltaSec < 0 ? "early" : "late"} — clipped the sun`;
      detail = "You caught the jet inside the disc! Try firing a split-second closer to the AF box.";
    } else {
      headline = `${Math.abs(deltaSec).toFixed(2)}s ${deltaSec < 0 ? "early" : "late"} — outside the disc`;
      detail = "Jet wasn't over the sun yet. Watch the fuselage nose enter the corona and fire.";
    }

    if (dist <= SUN_R && absMs < bestDeltaMs) {
      bestDeltaMs = absMs;
      if (tScoreEl) tScoreEl.textContent = `Best: ±${(bestDeltaMs / 1000).toFixed(2)}s`;
    }

    if (tVerdictTitle) tVerdictTitle.textContent = headline;
    if (tVerdictSub) tVerdictSub.textContent = detail;
    if (tVerdict) tVerdict.hidden = false;
    if (tShutterBtn) tShutterBtn.disabled = true;
  }

  if (tShutterBtn) tShutterBtn.addEventListener("click", fireTransitShutter);
  if (tRetryBtn) tRetryBtn.addEventListener("click", resetJet);

  // ========================================================================
  // MODE 2: VICTORIA HARBOUR 3.2s LONG-EXPOSURE FIREWORKS (24mm · f/6.3)
  // ========================================================================
  const hCanvas = document.getElementById("harbour-canvas");
  const hCtx = hCanvas?.getContext("2d");
  const hHoldBtn = document.getElementById("harbour-shutter");
  const hSkipBtn = document.getElementById("harbour-skip");
  const hResetBtn = document.getElementById("harbour-reset");
  const hTimerEl = document.getElementById("harbour-timer");
  const hRing = document.getElementById("harbour-ring");
  const hFeedback = document.getElementById("harbour-feedback");
  const hReveal = document.getElementById("harbour-reveal");
  const hRealImg = document.getElementById("harbour-real-img");

  if (hRealImg && fireworksPhoto) hRealImg.src = fireworksPhoto.src;

  const TARGET_SEC = 3.2;
  const RING_CIRC = 2 * Math.PI * 26;
  if (hRing) {
    hRing.style.strokeDasharray = `${RING_CIRC}`;
    hRing.style.strokeDashoffset = `${RING_CIRC}`;
  }

  let holding = false;
  let elapsedSec = 0;
  let harbourComplete = false;
  let harbourRaf = 0;
  let harbourLastT = 0;
  let nextBurstAt = 0.22;
  let sparks = [];

  const SKYLINE = [
    [0, 120], [55, 118], [55, 86], [92, 86], [92, 128], [138, 128], [138, 62],
    [168, 62], [168, 110], [218, 110], [218, 72], [254, 72], [254, 120], [312, 120],
    [312, 42], [344, 42], [344, 102], [410, 102], [410, 74], [452, 74], [452, 126],
    [520, 126], [520, 54], [556, 54], [556, 114], [618, 114], [618, 82], [662, 82],
    [662, 124], [730, 124], [730, 68], [768, 68], [768, 116], [835, 116], [835, 88],
    [885, 88], [885, 126], [960, 126]
  ];

  function drawHarbourBase(clearAll = true) {
    if (!hCtx) return;
    if (clearAll) {
      const bg = hCtx.createLinearGradient(0, 0, 0, TH);
      bg.addColorStop(0, "#080d1a");
      bg.addColorStop(0.68, "#101b33");
      bg.addColorStop(0.76, "#0c1528");
      bg.addColorStop(1, "#050912");
      hCtx.fillStyle = bg;
      hCtx.fillRect(0, 0, TW, TH);
    }

    // Hong Kong Island skyline silhouette
    hCtx.fillStyle = "#090c14";
    hCtx.beginPath();
    hCtx.moveTo(0, TH * 0.78);
    SKYLINE.forEach(([x, h]) => hCtx.lineTo(x, TH * 0.78 - (140 - h) * 1.15));
    hCtx.lineTo(TW, TH * 0.78);
    hCtx.lineTo(TW, TH);
    hCtx.lineTo(0, TH);
    hCtx.closePath();
    hCtx.fill();

    // Subtle waterfront glow line
    hCtx.fillStyle = "rgba(255, 184, 122, 0.25)";
    hCtx.fillRect(0, TH * 0.78, TW, 1.5);
  }

  function spawnShell() {
    const cx = TW * (0.2 + Math.random() * 0.6);
    const cy = TH * (0.16 + Math.random() * 0.34);
    const palette = ["#ff5c8a", "#ff8fab", "#ffd166", "#ff4d6d", "#ffb703"];
    const color = palette[Math.floor(Math.random() * palette.length)];
    const count = 46;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
      const spd = 70 + Math.random() * 140;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        color,
        life: 0.9 + Math.random() * 0.5,
        age: 0
      });
    }
  }

  function updateHarbourHud() {
    const pct = Math.min(1, elapsedSec / TARGET_SEC);
    if (hTimerEl) hTimerEl.textContent = `${elapsedSec.toFixed(1)}s / 3.2s`;
    if (hRing) hRing.style.strokeDashoffset = `${(RING_CIRC * (1 - pct)).toFixed(1)}`;
  }

  function finishHarbourExposure() {
    holding = false;
    harbourComplete = true;
    elapsedSec = TARGET_SEC;
    updateHarbourHud();
    cancelAnimationFrame(harbourRaf);
    harbourRaf = 0;
    if (hReveal) hReveal.classList.add("is-visible");
    if (hFeedback) hFeedback.textContent = "3.2s complete — here's Albert's real October 1 shot from the Victoria Harbour waterfront.";
  }

  function resetHarbour() {
    holding = false;
    harbourComplete = false;
    elapsedSec = 0;
    nextBurstAt = 0.15;
    sparks = [];
    cancelAnimationFrame(harbourRaf);
    harbourRaf = 0;
    if (hReveal) hReveal.classList.remove("is-visible");
    if (hFeedback) hFeedback.textContent = "Press and hold the shutter for 3.2 seconds to stack firework trails over Victoria Harbour.";
    drawHarbourBase(true);
    updateHarbourHud();
  }

  function stepHarbour(now) {
    if (!holding || harbourComplete) {
      harbourRaf = 0;
      return;
    }
    if (!harbourLastT) harbourLastT = now;
    const dt = Math.min(0.05, (now - harbourLastT) / 1000);
    harbourLastT = now;
    elapsedSec = Math.min(TARGET_SEC, elapsedSec + dt);
    updateHarbourHud();

    if (elapsedSec >= nextBurstAt) {
      spawnShell();
      nextBurstAt += 0.42;
    }

    if (hCtx) {
      // Very slight trail fade so long-exposure firework arcs stack naturally!
      hCtx.fillStyle = "rgba(8, 13, 26, 0.06)";
      hCtx.fillRect(0, 0, TW, TH * 0.78);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const px = s.x;
        const py = s.y;
        s.age += dt;
        s.vx *= 0.985;
        s.vy = s.vy * 0.985 + 52 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        const alpha = Math.max(0, 1 - s.age / s.life);
        hCtx.strokeStyle = s.color;
        hCtx.globalAlpha = alpha * 0.85;
        hCtx.lineWidth = 2.1;
        hCtx.beginPath();
        hCtx.moveTo(px, py);
        hCtx.lineTo(s.x, s.y);
        hCtx.stroke();

        // Faint water reflection
        if (s.y < TH * 0.76) {
          const ry = TH * 0.78 + (TH * 0.78 - s.y) * 0.25;
          hCtx.globalAlpha = alpha * 0.18;
          hCtx.fillStyle = s.color;
          hCtx.fillRect(s.x - 1.5, ry, 3, 2);
        }

        if (s.age >= s.life) sparks.splice(i, 1);
      }
      hCtx.globalAlpha = 1;
      drawHarbourBase(false);
    }

    if (elapsedSec >= TARGET_SEC) {
      finishHarbourExposure();
      return;
    }
    harbourRaf = requestAnimationFrame(stepHarbour);
  }

  function startHold(e) {
    if (harbourComplete) return;
    if (e?.type === "pointerdown") e.preventDefault();
    holding = true;
    harbourLastT = 0;
    if (hHoldBtn) hHoldBtn.classList.add("is-holding");
    if (hFeedback) hFeedback.textContent = "Shutter open — keep holding steady...";
    if (!harbourRaf) harbourRaf = requestAnimationFrame(stepHarbour);
  }

  function endHold() {
    if (!holding) return;
    holding = false;
    if (hHoldBtn) hHoldBtn.classList.remove("is-holding");
    cancelAnimationFrame(harbourRaf);
    harbourRaf = 0;
    if (!harbourComplete && elapsedSec < TARGET_SEC) {
      if (hFeedback) {
        hFeedback.textContent = `Released at ${elapsedSec.toFixed(1)}s — needs more light. Hold all the way to 3.2s.`;
      }
    }
  }

  if (hHoldBtn) {
    hHoldBtn.addEventListener("pointerdown", startHold);
    window.addEventListener("pointerup", endHold);
    window.addEventListener("pointercancel", endHold);
    hHoldBtn.addEventListener("keydown", (e) => {
      if ((e.key === " " || e.key === "Enter") && !e.repeat) {
        e.preventDefault();
        startHold(e);
      }
    });
    hHoldBtn.addEventListener("keyup", (e) => {
      if (e.key === " " || e.key === "Enter") endHold();
    });
  }
  if (hSkipBtn) hSkipBtn.addEventListener("click", finishHarbourExposure);
  if (hResetBtn) hResetBtn.addEventListener("click", resetHarbour);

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
    if (transitPane) transitPane.hidden = mode !== "transit";
    if (harbourPane) harbourPane.hidden = mode !== "harbour";

    if (mode === "transit") {
      endHold();
      drawTransitFrame();
      startTransitLoop();
    } else {
      cancelAnimationFrame(transitRaf);
      transitRaf = 0;
      if (!harbourComplete && elapsedSec === 0) drawHarbourBase(true);
    }
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.playMode));
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      isInView = Boolean(entries[0]?.isIntersecting);
      if (isInView && activeMode === "transit") startTransitLoop();
      else {
        cancelAnimationFrame(transitRaf);
        transitRaf = 0;
      }
    }, { threshold: 0.05 });
    io.observe(root);
  } else {
    isInView = true;
  }

  drawTransitFrame();
  drawHarbourBase(true);
}
