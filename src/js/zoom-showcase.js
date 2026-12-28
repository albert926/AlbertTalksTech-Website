/*
 * AlbertTalksTech — Continuous 24mm to 500mm Optical Zoom Showcase (photos.html)
 * Sorts all 12 Canon EOS R photos by focal length and zooms smoothly from 24mm to 500mm
 * as you scroll, with a Canon RF focal barrel, "Skip to all photos" button, and EXIF inspect.
 */

function parseFocalMm(photo) {
  const m = String(photo?.exif?.focal || "").match(/(\d+)/);
  return m ? Number(m[1]) : 50;
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// Clean framing anchor inside each frame (empty sky / open foliage) where the next longer focal length emerges
const ANCHORS = [
  [0.24, 0.22],
  [0.76, 0.18],
  [0.75, 0.25],
  [0.62, 0.14],
  [0.22, 0.18],
  [0.25, 0.22],
  [0.19, 0.30],
  [0.80, 0.72],
  [0.84, 0.15],
  [0.18, 0.70],
  [0.78, 0.22]
];

export function initZoomShowcase(photos = [], { openLightbox, reducedMotionQuery } = {}) {
  const root = document.getElementById("zoom-showcase");
  if (!root || !photos.length) return;

  const stage = root.querySelector(".zoom-stage");
  const world = root.querySelector(".zoom-world");
  const mmEl = document.getElementById("zoom-mm-val");
  const titleEl = document.getElementById("zoom-title");
  const metaEl = document.getElementById("zoom-meta");
  const counterEl = document.getElementById("zoom-counter");
  const inspectBtn = document.getElementById("zoom-inspect");
  const prevBtn = document.getElementById("zoom-prev");
  const nextBtn = document.getElementById("zoom-next");
  const barrelEl = document.getElementById("zoom-barrel");
  if (!stage || !world) return;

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

  const ticks = [];
  if (barrelEl) {
    barrelEl.replaceChildren();
    ordered.forEach((p, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "zoom-tick mono";
      btn.textContent = `${p.mm}`;
      btn.setAttribute("aria-label", `Jump to ${p.title} (${p.mm}mm)`);
      btn.addEventListener("click", () => scrollToIndex(idx));
      barrelEl.append(btn);
      ticks.push(btn);
    });
  }

  let W = 0;
  let H = 0;
  let iw = 0;
  let ih = 0;
  let shownIndex = -1;
  let targetRaw = 0;
  let currentRaw = 0;
  let rafId = 0;

  function ensureLoaded(idx) {
    const im = imgs[idx];
    if (im && !im.src && ordered[idx]) im.src = ordered[idx].src;
  }

  function measure() {
    W = stage.clientWidth;
    H = stage.clientHeight;
    iw = Math.min(W * 0.94, H * 0.78 * (16 / 9));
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

  function render(rawVal) {
    const i = Math.min(N - 2, Math.floor(rawVal));
    const rest = rawVal - i;
    // Brief dwell at each focal length before zooming into the next frame
    const e = clamp((rest - 0.14) / 0.72, 0, 1);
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
        op = clamp((f - 0.03) / 0.18, 0, 1);
      } else if (n === i + 2) {
        const [bx, by] = anchorAt(i + 1);
        scale = s * SMALL * SMALL;
        x = (ax - cx) * s + bx * s * SMALL;
        y = (ay - cy) * s + by * s * SMALL;
        op = 0;
      } else if (n === i - 1) {
        if (f > 0.28) {
          im.hidden = true;
          return;
        }
        const [bx, by] = anchorAt(i - 1);
        scale = s / SMALL;
        x -= bx * scale;
        y -= by * scale;
      }

      im.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) translate(-50%, -50%)`;
      im.style.opacity = op.toFixed(3);
      im.style.zIndex = String(n + 1);
    });

    // Logarithmic focal length interpolation (24mm -> 500mm)
    const focal = Math.exp(Math.log(ordered[i].mm) * (1 - f) + Math.log(ordered[i + 1].mm) * f);
    if (mmEl) mmEl.textContent = String(Math.round(focal));

    const activeIdx = f > 0.5 ? i + 1 : i;
    if (activeIdx !== shownIndex) {
      shownIndex = activeIdx;
      const p = ordered[activeIdx];
      if (titleEl) titleEl.textContent = p.title;
      if (metaEl) metaEl.textContent = `${p.location} · ${p.exif.shutter} · ${p.exif.aperture} · ${p.exif.iso}`;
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
    if (Math.abs(diff) < 0.0015 || reducedMotionQuery?.matches) {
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
}
