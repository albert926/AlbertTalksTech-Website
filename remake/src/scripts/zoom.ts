import type { LightboxPhotoData } from "./lightbox";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const ANCHORS: readonly [number, number][] = [
  [0.22, 0.2], [0.78, 0.17], [0.76, 0.24], [0.6, 0.12],
  [0.2, 0.16], [0.24, 0.2], [0.17, 0.3], [0.82, 0.74],
  [0.86, 0.13], [0.17, 0.72], [0.8, 0.2], [0.5, 0.5]
];

export function initZoomShowcase(
  photos: LightboxPhotoData[],
  openLightbox: (id: string) => void
): void {
  const root = document.getElementById("zoom-showcase");
  if (!root || !photos.length) return;

  const stage = root.querySelector<HTMLElement>(".zoom-stage");
  const world = root.querySelector<HTMLElement>(".zoom-world");
  const mmEl = document.getElementById("zoom-mm-val");
  const lensNameEl = document.getElementById("zoom-lens-name");
  const swapBanner = document.getElementById("zoom-swap-banner");
  const titleEl = document.getElementById("zoom-title");
  const metaEl = document.getElementById("zoom-meta");
  const counterEl = document.getElementById("zoom-counter");
  const inspectBtn = document.getElementById("zoom-inspect");
  const prevBtn = document.getElementById("zoom-prev");
  const nextBtn = document.getElementById("zoom-next");
  const barrelShell = document.getElementById("zoom-barrel-shell");
  const barrelStrip = document.getElementById("zoom-barrel");

  if (!stage || !world || !barrelStrip) return;

  const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ordered = [...photos].sort((a, b) => a.exif.focalMm - b.exif.focalMm);
  const N = ordered.length;
  const SMALL = 0.18;

  const imgs = ordered.map(() => {
    const img = new Image();
    img.alt = "";
    img.decoding = "async";
    img.hidden = true;
    img.className = "zoom-frame-img";
    world.append(img);
    return img;
  });

  barrelStrip.replaceChildren();
  let barrelDragged = false;
  const ticks = ordered.map((p, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "zoom-tick mono";
    btn.dataset.lensMark = p.exif.focalMm >= 120 ? "rf" : "ef";
    btn.textContent = String(p.exif.focalMm);
    btn.setAttribute("aria-label", `${p.title}, ${p.exif.focalMm}mm`);
    btn.addEventListener("click", () => {
      if (!barrelDragged) scrollToIndex(idx);
    });
    barrelStrip.append(btn);
    return btn;
  });

  let W = 0;
  let H = 0;
  let iw = 0;
  let ih = 0;
  let shownIndex = -1;
  let activeLens: "ef" | "rf" = "ef";
  let swapTimer = 0;
  let targetRaw = 0;
  let currentRaw = 0;
  let rafId = 0;

  let nearViewport = false;
  function ensureLoaded(idx: number) {
    if (!nearViewport) return;
    const im = imgs[idx];
    const p = ordered[idx];
    if (im && !im.src && p) {
      im.src = window.innerWidth <= 900 && p.midSrc ? p.midSrc : p.src;
    }
  }

  function measure() {
    W = stage!.clientWidth;
    H = stage!.clientHeight;
    iw = Math.min(W, H * (16 / 9));
    ih = iw * (9 / 16);
    imgs.forEach((im) => {
      im.style.width = `${iw}px`;
      im.style.height = `${ih}px`;
    });
  }

  function scrollToIndex(idx: number) {
    const targetIdx = clamp(idx, 0, N - 1);
    const maxScroll = Math.max(1, root!.offsetHeight - stage!.clientHeight);
    const top = root!.offsetTop + (targetIdx / Math.max(1, N - 1)) * maxScroll;
    window.scrollTo({ top, behavior: reducedMq.matches ? "auto" : "smooth" });
  }

  function readTargetRaw() {
    const denom = Math.max(1, root!.offsetHeight - stage!.clientHeight);
    const progress = clamp((window.scrollY - root!.offsetTop) / denom, 0, 1);
    return progress * (N - 1);
  }

  function triggerSwap(next: "ef" | "rf") {
    activeLens = next;
    root!.dataset.lens = next;
    if (lensNameEl) {
      lensNameEl.textContent = next === "rf" ? "RF 100-500mm f/4.5-7.1L" : "EF 24-105mm f/4L";
    }
    if (swapBanner) {
      swapBanner.textContent = next === "rf"
        ? (swapBanner.dataset.toRf || "Swapped to RF 100-500mm")
        : (swapBanner.dataset.toEf || "Swapped to EF 24-105mm");
      swapBanner.hidden = false;
      window.clearTimeout(swapTimer);
      swapTimer = window.setTimeout(() => { swapBanner.hidden = true; }, 1600);
    }
  }

  function render(rawVal: number) {
    const i = Math.min(Math.max(0, N - 2), Math.floor(rawVal));
    const rest = rawVal - i;
    const e = clamp((rest - 0.16) / 0.68, 0, 1);
    const f = e * e * (3 - 2 * e);

    const s = Math.pow(1 / SMALL, f);
    const k = (1 - Math.pow(SMALL, f)) / (1 - SMALL);
    const anchorAt = (n: number): [number, number] => {
      const [ax, ay] = ANCHORS[n] ?? [0.5, 0.5];
      return [(ax - 0.5) * iw, (ay - 0.5) * ih];
    };
    const [ax, ay] = anchorAt(i);
    const cx = ax * k;
    const cy = ay * k;
    const up = W <= 860 ? -H * 0.05 : -H * 0.02;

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

    const aMm = ordered[i]?.exif.focalMm ?? 24;
    const bMm = ordered[i + 1]?.exif.focalMm ?? aMm;
    const focal = Math.exp(Math.log(aMm) * (1 - f) + Math.log(bMm) * f);
    if (mmEl) mmEl.textContent = String(Math.round(focal));

    const desired: "ef" | "rf" = focal >= 120 ? "rf" : "ef";
    if (desired !== activeLens) triggerSwap(desired);

    const tickW = ticks[0]?.offsetWidth || 120;
    barrelStrip!.style.transform = `translate3d(${(-(i + f + 0.5) * tickW).toFixed(1)}px, 0, 0)`;

    const activeIdx = f > 0.5 ? Math.min(N - 1, i + 1) : i;
    if (activeIdx !== shownIndex) {
      shownIndex = activeIdx;
      const p = ordered[activeIdx];
      if (p) {
        if (titleEl) titleEl.textContent = p.title;
        if (metaEl) metaEl.textContent = `${p.location}, ${p.exif.shutter} at ${p.exif.aperture}, ${p.exif.iso}`;
        if (counterEl) counterEl.textContent = `${activeIdx + 1} / ${N}`;
        if (inspectBtn) inspectBtn.dataset.zoomPhotoId = p.id;
      }
      ticks.forEach((btn, idx) => {
        btn.classList.toggle("is-active", idx === activeIdx);
        btn.setAttribute("aria-current", idx === activeIdx ? "true" : "false");
      });
    }
  }

  function tick() {
    const diff = targetRaw - currentRaw;
    if (Math.abs(diff) < 0.0015 || reducedMq.matches) {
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

  let activePtr: number | null = null;
  let dragX = 0;
  let dragScrollY = 0;
  barrelShell?.addEventListener("pointerdown", (e) => {
    if (activePtr !== null) return;
    activePtr = e.pointerId;
    barrelDragged = false;
    dragX = e.clientX;
    dragScrollY = window.scrollY;
    try { barrelShell.setPointerCapture(e.pointerId); } catch {}
    barrelShell.classList.add("is-grabbing");
  });
  barrelShell?.addEventListener("pointermove", (e) => {
    if (e.pointerId !== activePtr) return;
    const dx = e.clientX - dragX;
    if (Math.abs(dx) > 5) barrelDragged = true;
    if (!barrelDragged) return;
    const tickW = ticks[0]?.offsetWidth || 120;
    const maxScroll = Math.max(1, root!.offsetHeight - stage!.clientHeight);
    const scrollPerPx = maxScroll / ((N - 1) * tickW);
    window.scrollTo({
      top: clamp(dragScrollY - dx * scrollPerPx, root!.offsetTop, root!.offsetTop + maxScroll),
      behavior: "auto"
    });
  });
  const endDrag = (e: PointerEvent) => {
    if (e.pointerId !== activePtr) return;
    activePtr = null;
    barrelShell?.classList.remove("is-grabbing");
    window.setTimeout(() => { barrelDragged = false; }, 60);
  };
  barrelShell?.addEventListener("pointerup", endDrag);
  barrelShell?.addEventListener("pointercancel", endDrag);

  inspectBtn?.addEventListener("click", () => {
    const id = inspectBtn.dataset.zoomPhotoId || ordered[Math.max(0, shownIndex)]?.id;
    if (id) openLightbox(id);
  });
  prevBtn?.addEventListener("click", () => scrollToIndex(Math.max(0, shownIndex) - 1));
  nextBtn?.addEventListener("click", () => scrollToIndex(Math.max(0, shownIndex) + 1));

  measure();
  targetRaw = readTargetRaw();
  currentRaw = targetRaw;
  render(currentRaw);

  const io = new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) {
      nearViewport = true;
      ensureLoaded(Math.max(0, shownIndex));
      ensureLoaded(Math.max(0, shownIndex) + 1);
      render(currentRaw);
    }
  }, { rootMargin: "400px 0px" });
  io.observe(root);

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    measure();
    render(currentRaw);
  }, { passive: true });
}
