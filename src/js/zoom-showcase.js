/*
 * AlbertTalksTech — Real Camera 24mm to 500mm Zoom Ring Showcase (photos.html)
 * Features a sliding Canon L-series zoom barrel that physically swaps lenses between
 * 105mm and 135mm:
 *   - 24mm–105mm: Matte Black Canon EF 24-105mm f/4L IS USM barrel
 *   - 135mm–500mm: Pearl White Canon RF 100-500mm f/4.5-7.1L IS USM telephoto barrel
 * Supports scroll scrubbing, direct grab-and-drag on the zoom ring, tick clicks, and EXIF lightbox.
 */

import { t, localizePhoto } from "./i18n.js";

function parseFocalMm(photo) {
  const m = String(photo?.exif?.focal || "").match(/(\d+)/);
  return m ? Number(m[1]) : 50;
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const ANCHORS = [
  [0.22, 0.20],
  [0.78, 0.17],
  [0.76, 0.24],
  [0.60, 0.12],
  [0.20, 0.16],
  [0.24, 0.20],
  [0.17, 0.30],
  [0.82, 0.74],
  [0.86, 0.13],
  [0.17, 0.72],
  [0.80, 0.20]
];

export function initZoomShowcase(photos = [], { openLightbox, reducedMotionQuery } = {}) {
  const root = document.getElementById("zoom-showcase");
  if (!root || !photos.length) return;

  const stage = root.querySelector(".zoom-stage");
  const world = root.querySelector(".zoom-world");
  const mmWrap = document.getElementById("zoom-mm-wrap");
  const mmEl = document.getElementById("zoom-mm-val");
  const lensNameEl = document.getElementById("zoom-lens-name");
  const swapBanner = document.getElementById("zoom-swap-banner");
  const swapText = document.getElementById("zoom-swap-text");
  const titleEl = document.getElementById("zoom-title");
  const metaEl = document.getElementById("zoom-meta");
  const counterEl = document.getElementById("zoom-counter");
  const inspectBtn = document.getElementById("zoom-inspect");
  const prevBtn = document.getElementById("zoom-prev");
  const nextBtn = document.getElementById("zoom-next");
  const barrelShell = document.getElementById("zoom-barrel-shell");
  const barrelStrip = document.getElementById("zoom-barrel");
  if (!stage || !world || !barrelStrip) return;

  const SMALL = 0.17;
  const ordered = [...photos]
    .map((p, idx) => ({ ...p, mm: parseFocalMm(p), origIdx: idx }))
    .sort((a, b) => a.mm - b.mm || a.origIdx - b.origIdx);
  const N = ordered.length;

  const imgs = ordered.map((p) => {
    const img = new Image();
    img.alt = "";
    img.decoding = "async";
    img.hidden = true;
    img.className = "zoom-frame-img";
    world.append(img);
    return img;
  });

  function scrollToIndex(idx) {
    const targetIdx = clamp(idx, 0, N - 1);
    const maxScroll = Math.max(1, root.offsetHeight - stage.clientHeight);
    const targetTop = root.offsetTop + (targetIdx / (N - 1)) * maxScroll;
    window.scrollTo({
      top: targetTop,
      behavior: reducedMotionQuery?.matches ? "auto" : "smooth"
    });
  }

  barrelStrip.replaceChildren();
  const ticks = ordered.map((p, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "zoom-tick mono";
    btn.dataset.lensMark = p.mm >= 120 ? "rf" : "ef";
    btn.textContent = String(p.mm);
    btn.setAttribute("aria-label", `${p.title}, ${p.mm}mm`);
    btn.addEventListener("click", () => {
      if (barrelDragged) return;
      scrollToIndex(idx);
    });
    barrelStrip.append(btn);
    return btn;
  });

  let W = 0;
  let H = 0;
  let iw = 0;
  let ih = 0;
  let shownIndex = -1;
  let activeLens = "ef";
  let swapTimer = null;
  let targetRaw = 0;
  let currentRaw = 0;
  let rafId = 0;

  function ensureLoaded(idx) {
    const im = imgs[idx];
    const p = ordered[idx];
    if (im && !im.src && p) {
      if (p.srcset) {
        im.srcset = p.srcset;
        im.sizes = "(max-width: 900px) 100vw, 1920px";
      }
      im.src = p.src;
    }
  }

  function measure() {
    W = stage.clientWidth;
    H = stage.clientHeight;
    iw = Math.min(W, H * (16 / 9));
    ih = iw * (9 / 16);
    imgs.forEach((im) => {
      im.style.width = `${iw}px`;
      im.style.height = `${ih}px`;
    });
  }

  function readTargetRaw() {
    const denom = Math.max(1, root.offsetHeight - stage.clientHeight);
    const progress = clamp((window.scrollY - root.offsetTop) / denom, 0, 1);
    return progress * (N - 1);
  }

  function triggerLensSwap(nextLens) {
    activeLens = nextLens;
    root.dataset.lens = nextLens;
    if (lensNameEl) {
      lensNameEl.textContent = nextLens === "rf"
        ? "RF 100-500mm f/4.5-7.1L"
        : "EF 24-105mm f/4L";
    }
    if (swapBanner && swapText) {
      swapText.textContent = nextLens === "rf"
        ? t("zoomSwapToRf")
        : t("zoomSwapToEf");
      swapBanner.hidden = false;
      swapBanner.classList.remove("is-show");
      void swapBanner.offsetWidth;
      swapBanner.classList.add("is-show");
      clearTimeout(swapTimer);
      swapTimer = setTimeout(() => {
        swapBanner.classList.remove("is-show");
        swapTimer = setTimeout(() => { swapBanner.hidden = true; }, 220);
      }, 1500);
    }
  }

  function syncShownMeta() {
    const idx = Math.max(0, shownIndex);
    const p = ordered[idx];
    if (!p) return;
    const lp = localizePhoto(p);
    if (titleEl) titleEl.textContent = lp.title;
    if (metaEl) metaEl.textContent = t("zoomMeta", lp.location, p.exif.shutter, p.exif.aperture, p.exif.iso);
    if (swapText) {
      swapText.textContent = activeLens === "rf" ? t("zoomSwapToRf") : t("zoomSwapToEf");
    }
    ticks.forEach((btn, i) => {
      const tp = ordered[i];
      if (tp) btn.setAttribute("aria-label", `${localizePhoto(tp).title}, ${tp.mm}mm`);
    });
  }

  function render(rawVal) {
    const i = Math.min(N - 2, Math.floor(rawVal));
    const rest = rawVal - i;
    const e = clamp((rest - 0.16) / 0.68, 0, 1);
    const f = e * e * (3 - 2 * e);

    const s = Math.pow(1 / SMALL, f);
    const k = (1 - Math.pow(SMALL, f)) / (1 - SMALL);
    const anchorAt = (n) => {
      const [ax, ay] = ANCHORS[n] || [0.5, 0.5];
      return [(ax - 0.5) * iw, (ay - 0.5) * ih];
    };
    const [ax, ay] = anchorAt(i);
    const cx = ax * k;
    const cy = ay * k;
    const up = W <= 860 ? -H * 0.06 : -H * 0.03;

    imgs.forEach((im, n) => {
      const visible = n >= i - 1 && n <= i + 2;
      im.hidden = !visible;
      if (!visible) return;
      ensureLoaded(n);

      let scale = s;
      let x = -cx * s;
      let y = -cy * s;
      let op = 1;

      if (n === i + 1) {
        scale = s * SMALL;
        x = (ax - cx) * s;
        y = (ay - cy) * s;
        op = clamp((f - 0.02) / 0.16, 0, 1);
      } else if (n === i + 2) {
        const [bx, by] = anchorAt(i + 1);
        scale = s * SMALL * SMALL;
        x = (ax - cx) * s + bx * s * SMALL;
        y = (ay - cy) * s + by * s * SMALL;
        op = 0;
      } else if (n === i - 1) {
        if (f > 0.3) {
          im.hidden = true;
          return;
        }
        const [bx, by] = anchorAt(i - 1);
        scale = s / SMALL;
        x -= bx * scale;
        y -= by * scale;
      }

      im.style.transform = `translate3d(${x.toFixed(1)}px, ${(y + up).toFixed(1)}px, 0) scale(${scale.toFixed(4)}) translate(-50%, -50%)`;
      im.style.opacity = op.toFixed(3);
      im.style.zIndex = String(n + 1);
    });

    // Logarithmic focal length readout + dynamic optical zoom stretch on the giant mm number
    const focal = Math.exp(Math.log(ordered[i].mm) * (1 - f) + Math.log(ordered[i + 1].mm) * f);
    const focalRound = Math.round(focal);
    if (mmEl) mmEl.textContent = String(focalRound);
    if (mmWrap) {
      const zoomNorm = clamp((Math.log(focal) - Math.log(24)) / (Math.log(500) - Math.log(24)), 0, 1);
      const sx = 0.88 + zoomNorm * 0.24;
      const sy = 0.94 + zoomNorm * 0.14;
      mmWrap.style.transform = `scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
    }

    // Physical lens swap when crossing between 105mm (EF 24-105mm Black) and 135mm (RF 100-500mm White)
    const desiredLens = focal >= 120 ? "rf" : "ef";
    if (desiredLens !== activeLens) {
      triggerLensSwap(desiredLens);
    }

    // Slide the real camera lens barrel smoothly past the fixed center needle
    const tickWidth = ticks[0]?.offsetWidth || 136;
    barrelStrip.style.transform = `translate3d(${(-(i + f + 0.5) * tickWidth).toFixed(1)}px, 0, 0)`;

    const activeIdx = f > 0.5 ? i + 1 : i;
    if (activeIdx !== shownIndex) {
      shownIndex = activeIdx;
      const p = ordered[activeIdx];
      syncShownMeta();
      if (counterEl) counterEl.textContent = `${activeIdx + 1} / ${N}`;
      if (inspectBtn) inspectBtn.dataset.zoomPhotoId = p.id;
      ticks.forEach((btn, idx) => {
        const cur = idx === activeIdx;
        btn.classList.toggle("is-active", cur);
        btn.setAttribute("aria-current", cur ? "true" : "false");
      });
    }
  }

  function tick() {
    const diff = targetRaw - currentRaw;
    if (Math.abs(diff) < 0.0012 || reducedMotionQuery?.matches) {
      currentRaw = targetRaw;
      render(currentRaw);
      rafId = 0;
      return;
    }
    currentRaw += diff * 0.16;
    render(currentRaw);
    rafId = requestAnimationFrame(tick);
  }

  function onScroll() {
    targetRaw = readTargetRaw();
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  // Direct grab-and-drag on the camera zoom barrel (1:1 tracking, pointer capture, Apple momentum projection)
  let activePointerId = null;
  let barrelDragged = false;
  let dragStartX = 0;
  let dragStartScrollY = 0;
  let velocitySamples = [];
  let glideRafId = 0;

  function cancelGlide() {
    if (glideRafId) {
      cancelAnimationFrame(glideRafId);
      glideRafId = 0;
    }
  }

  function startMomentumGlide(initialVelocityPxPerMs, scrollPerPx) {
    if (reducedMotionQuery?.matches || Math.abs(initialVelocityPxPerMs) < 0.08) return;
    const maxScroll = Math.max(1, root.offsetHeight - stage.clientHeight);
    let velocityScroll = -initialVelocityPxPerMs * scrollPerPx; // px/ms in scrollY
    let lastTs = performance.now();

    const step = (now) => {
      const dt = Math.min(32, Math.max(1, now - lastTs));
      lastTs = now;
      // Exponential decay matching Apple's 0.992/ms deceleration feel
      velocityScroll *= Math.pow(0.992, dt);
      const nextY = clamp(window.scrollY + velocityScroll * dt, root.offsetTop, root.offsetTop + maxScroll);
      window.scrollTo({ top: nextY, behavior: "auto" });

      if (Math.abs(velocityScroll) < 0.02 || nextY <= root.offsetTop || nextY >= root.offsetTop + maxScroll) {
        glideRafId = 0;
        return;
      }
      glideRafId = requestAnimationFrame(step);
    };
    glideRafId = requestAnimationFrame(step);
  }

  if (barrelShell) {
    barrelShell.addEventListener("pointerdown", (e) => {
      if (activePointerId !== null) return; // ignore extra touch points
      cancelGlide(); // interruptible: catch mid-glide
      activePointerId = e.pointerId;
      barrelDragged = false;
      dragStartX = e.clientX;
      dragStartScrollY = window.scrollY;
      velocitySamples = [{ x: e.clientX, t: performance.now() }];
      try { barrelShell.setPointerCapture(e.pointerId); } catch {}
      barrelShell.classList.add("is-grabbing");
    });

    barrelShell.addEventListener("pointermove", (e) => {
      if (e.pointerId !== activePointerId) return;
      const now = performance.now();
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 5) barrelDragged = true;
      velocitySamples.push({ x: e.clientX, t: now });
      while (velocitySamples.length > 2 && now - velocitySamples[0].t > 90) {
        velocitySamples.shift();
      }
      if (!barrelDragged) return;
      const tickWidth = ticks[0]?.offsetWidth || 136;
      const maxScroll = Math.max(1, root.offsetHeight - stage.clientHeight);
      const scrollPerPx = maxScroll / ((N - 1) * tickWidth);
      window.scrollTo({
        top: clamp(dragStartScrollY - dx * scrollPerPx, root.offsetTop, root.offsetTop + maxScroll),
        behavior: "auto"
      });
    });

    const endDrag = (e) => {
      if (e.pointerId !== activePointerId) return;
      activePointerId = null;
      barrelShell.classList.remove("is-grabbing");
      try { barrelShell.releasePointerCapture(e.pointerId); } catch {}

      if (barrelDragged && velocitySamples.length >= 2) {
        const first = velocitySamples[0];
        const last = velocitySamples[velocitySamples.length - 1];
        const dt = Math.max(1, last.t - first.t);
        if (performance.now() - last.t < 80) {
          const velocityPxPerMs = (last.x - first.x) / dt;
          const tickWidth = ticks[0]?.offsetWidth || 136;
          const maxScroll = Math.max(1, root.offsetHeight - stage.clientHeight);
          const scrollPerPx = maxScroll / ((N - 1) * tickWidth);
          startMomentumGlide(velocityPxPerMs, scrollPerPx);
        }
      }
      velocitySamples = [];
      setTimeout(() => { barrelDragged = false; }, 60);
    };

    barrelShell.addEventListener("pointerup", endDrag);
    barrelShell.addEventListener("pointercancel", endDrag);
  }

  if (inspectBtn) {
    inspectBtn.addEventListener("click", () => {
      const id = inspectBtn.dataset.zoomPhotoId || ordered[Math.max(0, shownIndex)]?.id;
      if (id && openLightbox) openLightbox(id);
    });
  }
  if (prevBtn) prevBtn.addEventListener("click", () => scrollToIndex(Math.max(0, shownIndex) - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => scrollToIndex(Math.max(0, shownIndex) + 1));

  measure();
  ensureLoaded(0);
  ensureLoaded(1);
  targetRaw = readTargetRaw();
  currentRaw = targetRaw;
  render(currentRaw);

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    measure();
    render(currentRaw);
  }, { passive: true });
  window.addEventListener("att:langchange", syncShownMeta);
}
