import { copyText } from "./copy";
import { showToast } from "./toast";

export interface LightboxPhotoData {
  id: string;
  src: string;
  midSrc?: string;
  originalUrl: string;
  alt: string;
  title: string;
  category: string;
  categoryLabel: string;
  city: string;
  location: string;
  story: string;
  exif: {
    camera: string;
    focal: string;
    focalMm: number;
    aperture: string;
    shutter: string;
    iso: string;
    gear: string;
  };
}

export function initLightbox(photos: LightboxPhotoData[]) {
  const dialog = document.getElementById("lightbox") as HTMLDialogElement | null;
  if (!dialog || !photos.length) return { open: (_id: string) => {} };

  const imgEl = document.getElementById("lightbox-img") as HTMLImageElement | null;
  const titleEl = document.getElementById("lightbox-title");
  const storyEl = document.getElementById("lightbox-story");
  const catEl = document.getElementById("lightbox-category");
  const countEl = document.getElementById("lightbox-counter");
  const exifEl = document.getElementById("lightbox-exif");
  const origLink = document.getElementById("lightbox-original") as HTMLAnchorElement | null;
  const copyBtn = document.getElementById("lightbox-copy-link") as HTMLButtonElement | null;
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  let activeIdx = 0;
  let lastTrigger: HTMLElement | null = null;
  let pointerStartX: number | null = null;

  function preload(idx: number) {
    const p = photos[(idx + photos.length) % photos.length];
    if (!p) return;
    const im = new Image();
    im.src = p.src;
  }

  function render() {
    const p = photos[activeIdx];
    if (!p) return;
    if (imgEl) {
      imgEl.src = p.src;
      imgEl.alt = p.alt;
    }
    if (titleEl) titleEl.textContent = p.title;
    if (storyEl) storyEl.textContent = p.story;
    if (catEl) catEl.textContent = p.categoryLabel;
    if (countEl) countEl.textContent = `${activeIdx + 1} / ${photos.length}`;
    if (origLink) origLink.href = p.originalUrl;
    if (exifEl) {
      const ds = exifEl.dataset;
      const rows = [
        [ds.lCamera || "Camera", p.exif.camera],
        [ds.lFocal || "Focal length", p.exif.focal],
        [ds.lAperture || "Aperture", p.exif.aperture],
        [ds.lShutter || "Shutter", p.exif.shutter],
        [ds.lIso || "ISO", p.exif.iso],
        [ds.lLocation || "Location", p.location],
        [ds.lGear || "Gear", p.exif.gear]
      ];
      exifEl.replaceChildren();
      for (const [label, value] of rows) {
        const wrap = document.createElement("div");
        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.textContent = value;
        wrap.append(dt, dd);
        exifEl.append(wrap);
      }
    }
    history.replaceState(null, "", `#photo-${p.id}`);
    preload(activeIdx - 1);
    preload(activeIdx + 1);
  }

  function open(photoId: string, trigger?: HTMLElement | null) {
    const idx = photos.findIndex((p) => p.id === photoId);
    if (idx === -1) return;
    activeIdx = idx;
    lastTrigger = trigger ?? (document.activeElement as HTMLElement | null);
    render();
    if (!dialog!.open) dialog!.showModal();
  }

  function step(delta: number) {
    activeIdx = (activeIdx + delta + photos.length) % photos.length;
    render();
  }

  prevBtn?.addEventListener("click", () => step(-1));
  nextBtn?.addEventListener("click", () => step(1));

  copyBtn?.addEventListener("click", async () => {
    const p = photos[activeIdx];
    if (!p) return;
    const url = `${location.origin}${location.pathname}#photo-${p.id}`;
    const ok = await copyText(url);
    if (ok) showToast(copyBtn.dataset.copiedLabel || "Link copied");
  });

  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  });

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener("pointerdown", (e) => {
    pointerStartX = e.clientX;
  });

  dialog.addEventListener("pointerup", (e) => {
    if (pointerStartX === null) return;
    const dx = e.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(dx) > 55) step(dx < 0 ? 1 : -1);
  });

  dialog.addEventListener("close", () => {
    if (location.hash.startsWith("#photo-")) {
      history.replaceState(null, "", location.pathname + location.search);
    }
    lastTrigger?.focus?.();
  });

  document.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-open-photo]");
    if (!btn) return;
    const id = btn.dataset.openPhoto;
    if (id) {
      e.preventDefault();
      open(id, btn);
    }
  });

  // Auto-open on deep link #photo-<id>
  if (location.hash.startsWith("#photo-")) {
    const id = location.hash.slice("#photo-".length);
    window.setTimeout(() => open(id), 80);
  }

  return { open };
}
