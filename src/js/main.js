/*
 * AlbertTalksTech — Sky & Beacon Editorial Lab (Main ES Module)
 */
import "@fontsource-variable/newsreader";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/ibm-plex-sans/latin-700.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import { SITE_CONTENT as CONTENT } from "./content.js";
import { initFlightGlobe } from "./globe.js";
import { initFlightScroll } from "./flight-scroll.js";
import { initCameraPlay } from "./camera-play.js";
import { initZoomShowcase } from "./zoom-showcase.js";
import { initAlbumsPage } from "./albums.js";
import { hydrateCodeBoxes, initGuideDemos } from "./guides.js";
import { toast } from "../lib/components.js";
import { initI18n, t, localizePhoto, localizeObsessions, localizeBench, localizeHomelab, localizeQa } from "./i18n.js";

const SCHEME_KEY = "color-scheme";
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ------------------------------------------------------------------------
   1. Two-state Light / Dark Mode Toggle (synced with Bootstrap 6 data-bs-theme)
   ------------------------------------------------------------------------ */
const metaScheme = document.querySelector('meta[name="color-scheme"]');
const themeToggleBtn = document.getElementById("theme-toggle");
const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");

function getSystemScheme() {
  return darkMedia.matches ? "dark" : "light";
}

function getStoredScheme() {
  try {
    const val = localStorage.getItem(SCHEME_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function getActiveScheme() {
  const attr = document.documentElement.dataset.bsTheme;
  if (attr === "light" || attr === "dark") return attr;
  return getStoredScheme() || getSystemScheme();
}

function applyScheme(stored) {
  if (metaScheme) metaScheme.content = stored || "light dark";
  if (stored === "light" || stored === "dark") {
    document.documentElement.dataset.bsTheme = stored;
    const tc = stored === "dark" ? "#131210" : "#f7f5f0";
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => { m.content = tc; });
  } else {
    delete document.documentElement.dataset.bsTheme;
    const lightMeta = document.querySelector('meta[name="theme-color"][media*="light"]');
    const darkMeta = document.querySelector('meta[name="theme-color"][media*="dark"]');
    if (lightMeta) lightMeta.content = "#f7f5f0";
    if (darkMeta) darkMeta.content = "#131210";
  }
}

let globeCtrl = null;

function setExplicitScheme(target) {
  if (target !== "light" && target !== "dark") return;
  const system = getSystemScheme();
  try {
    if (target === system) {
      localStorage.removeItem(SCHEME_KEY);
      applyScheme(null);
    } else {
      localStorage.setItem(SCHEME_KEY, target);
      applyScheme(target);
    }
  } catch {
    applyScheme(target === system ? null : target);
  }
  globeCtrl?.redraw();
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const target = getActiveScheme() === "dark" ? "light" : "dark";
    setExplicitScheme(target);
  });
}

darkMedia.addEventListener("change", () => {
  globeCtrl?.redraw();
});

window.addEventListener("storage", (e) => {
  if (e.key === SCHEME_KEY) {
    applyScheme(e.newValue === "light" || e.newValue === "dark" ? e.newValue : null);
    globeCtrl?.redraw();
  }
});

/* ------------------------------------------------------------------------
   3. Photo Gallery (Arch, Grid & Filmstrip) + EXIF Lightbox
   ------------------------------------------------------------------------ */
const photoGrid = document.getElementById("photo-grid");
const archGallery = document.getElementById("arch-gallery");
const archStage = document.getElementById("arch-stage");
const archTitleEl = document.getElementById("arch-title");
const archExifEl = document.getElementById("arch-exif");
const archPrevBtn = document.getElementById("arch-prev");
const archNextBtn = document.getElementById("arch-next");
const archInspectBtn = document.getElementById("arch-inspect");
const filmstripView = document.getElementById("filmstrip-view");
const filmstripMainImg = document.getElementById("filmstrip-main-img");
const filmstripTitle = document.getElementById("filmstrip-title");
const filmstripStory = document.getElementById("filmstrip-story");
const filmstripInspect = document.getElementById("filmstrip-inspect");
const filmstripBar = document.getElementById("filmstrip-bar");
const galleryViewSeg = document.getElementById("gallery-view-seg");
const photoFilterBtns = document.querySelectorAll("[data-photo-filter]");

function syncBackdropCopies(stageSelector, src) {
  if (!src) return;
  document.querySelectorAll(`${stageSelector} .lg-surface__glass img`).forEach((img) => {
    if (img.getAttribute("src") !== src) img.src = src;
  });
}
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbTitle = document.getElementById("lightbox-title");
const lbStory = document.getElementById("lightbox-story");
const lbCat = document.getElementById("lightbox-category");
const lbCounter = document.getElementById("lightbox-counter");
const lbExif = document.getElementById("lightbox-exif");
const lbPrev = document.getElementById("lightbox-prev");
const lbNext = document.getElementById("lightbox-next");

let activePhotoFilter = "all";
let visiblePhotos = [...CONTENT.photos];
let activeArchIndex = 0;
let activeStripIndex = 0;
let currentLightboxIndex = 0;
let archCards = [];
let filmstripThumbs = [];
let archSwipeMoved = false;

function formatCategory(cat) {
  if (cat === "planes") return t("catPlanes");
  if (cat === "birds") return t("catBirds");
  if (cat === "fireworks") return t("catFireworks");
  return cat;
}

function computeArchDiff(idx, activeIdx, total) {
  let diff = idx - activeIdx;
  if (total > 2) {
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
  }
  return diff;
}

function buildArchCards() {
  if (!archStage) return;
  archCards = [];
  archStage.replaceChildren();
  if (!visiblePhotos.length) return;

  visiblePhotos.forEach((photo, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "arch-card";
    card.dataset.archIdx = String(idx);

    const img = document.createElement("img");
    img.src = photo.src;
    if (photo.srcset) {
      img.srcset = photo.srcset;
      img.sizes = "(max-width: 632px) 76vw, 480px";
    }
    img.alt = photo.alt;
    img.width = 1920;
    img.height = 1080;
    const diff = computeArchDiff(idx, activeArchIndex, visiblePhotos.length);
    if (Math.abs(diff) <= 1) {
      img.decoding = "sync";
    } else {
      img.loading = "lazy";
      img.decoding = "async";
    }
    img.draggable = false;
    card.append(img);

    card.addEventListener("click", () => {
      if (archSwipeMoved) {
        archSwipeMoved = false;
        return;
      }
      const diff = computeArchDiff(idx, activeArchIndex, visiblePhotos.length);
      if (diff === 0) {
        openLightbox(photo.id);
      } else {
        activeArchIndex = idx;
        updateArchPositions(false);
      }
    });

    archCards.push(card);
    archStage.append(card);
  });

  updateArchPositions(true);
}

function updateArchPositions(instant = false) {
  if (!archCards.length || !visiblePhotos.length) return;
  const total = visiblePhotos.length;
  activeArchIndex = ((activeArchIndex % total) + total) % total;

  const focused = localizePhoto(visiblePhotos[activeArchIndex]);
  if (archTitleEl) archTitleEl.textContent = focused.title;
  if (archExifEl) archExifEl.textContent = `${focused.exif.focal}, ${focused.exif.aperture}`;

  const wrapped = [];

  archCards.forEach((card, idx) => {
    const photo = visiblePhotos[idx];
    const diff = computeArchDiff(idx, activeArchIndex, total);
    const abs = Math.abs(diff);
    const prevDiff = card.dataset.prevDiff !== undefined ? Number(card.dataset.prevDiff) : diff;
    const didWrap = !instant && Math.abs(diff - prevDiff) > 2;

    if (instant || didWrap) {
      card.classList.add("no-transition");
      wrapped.push(card);
    }

    card.classList.toggle("is-center", diff === 0);
    card.classList.toggle("is-hidden-card", abs > 2);
    card.style.setProperty("--offset", String(Math.max(-2, Math.min(2, diff))));
    card.style.setProperty("--abs", String(Math.min(2, abs)));
    card.dataset.prevDiff = String(diff);
    card.setAttribute("aria-label", diff === 0 ? `Inspect ${photo.title}` : `Show ${photo.title}`);
  });

  if (wrapped.length) {
    void archStage.offsetWidth;
    requestAnimationFrame(() => {
      wrapped.forEach((card) => card.classList.remove("no-transition"));
    });
  }
}

function stepArch(delta) {
  if (!visiblePhotos.length) return;
  activeArchIndex = (activeArchIndex + delta + visiblePhotos.length) % visiblePhotos.length;
  updateArchPositions(false);
}

if (archStage) {
  let swipeStartX = 0;
  let swiping = false;
  archStage.addEventListener("pointerdown", (e) => {
    swiping = true;
    archSwipeMoved = false;
    swipeStartX = e.clientX;
  });
  archStage.addEventListener("pointerup", (e) => {
    if (!swiping) return;
    swiping = false;
    const dx = e.clientX - swipeStartX;
    if (Math.abs(dx) >= 42) {
      archSwipeMoved = true;
      stepArch(dx < 0 ? 1 : -1);
    }
  });
  archStage.addEventListener("pointercancel", () => {
    swiping = false;
  });
}

function buildFilmstripThumbs() {
  if (!filmstripBar) return;
  filmstripThumbs = [];
  filmstripBar.replaceChildren();
  visiblePhotos.forEach((photo, idx) => {
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "filmstrip-thumb";
    thumb.setAttribute("aria-label", `Select ${photo.title}`);

    const img = document.createElement("img");
    img.src = photo.src;
    if (photo.srcset) {
      img.srcset = photo.srcset;
      img.sizes = "(max-width: 720px) 25vw, 180px";
    }
    img.alt = "";
    img.width = 1920;
    img.height = 1080;
    img.loading = "lazy";
    img.decoding = "async";
    thumb.append(img);

    thumb.addEventListener("click", () => {
      activeStripIndex = idx;
      updateFilmstripFrame();
    });
    filmstripThumbs.push(thumb);
    filmstripBar.append(thumb);
  });
  updateFilmstripFrame();
}

function updateFilmstripFrame() {
  if (!visiblePhotos.length) return;
  activeStripIndex = Math.min(activeStripIndex, visiblePhotos.length - 1);
  const current = localizePhoto(visiblePhotos[activeStripIndex]);
  if (filmstripMainImg) {
    if (filmstripMainImg.src !== current.src) filmstripMainImg.src = current.src;
    if (current.srcset) {
      filmstripMainImg.srcset = current.srcset;
      filmstripMainImg.sizes = "(max-width: 1420px) 100vw, 1420px";
    }
    filmstripMainImg.alt = current.alt;
    syncBackdropCopies(".filmstrip-stage", current.src);
  }
  if (filmstripTitle) filmstripTitle.textContent = current.title;
  if (filmstripStory) filmstripStory.textContent = `${current.exif.focal}, ${current.exif.aperture}, ${current.exif.shutter}. ${current.story}`;
  filmstripThumbs.forEach((thumb, idx) => {
    const active = idx === activeStripIndex;
    thumb.classList.toggle("is-active", active);
    thumb.setAttribute("aria-pressed", String(active));
  });
}

if (filmstripInspect) {
  filmstripInspect.addEventListener("click", () => {
    const photo = visiblePhotos[activeStripIndex] || visiblePhotos[0];
    if (photo) openLightbox(photo.id);
  });
}

function setGalleryView(view) {
  if (galleryViewSeg && galleryViewSeg.value !== view) {
    galleryViewSeg.value = view;
  }
  if (archGallery) archGallery.hidden = view !== "arch";
  if (photoGrid) photoGrid.hidden = view !== "grid";
  if (filmstripView) filmstripView.hidden = view !== "strip";
  if (view === "strip") updateFilmstripFrame();
}

if (galleryViewSeg) {
  galleryViewSeg.addEventListener("change", (e) => {
    const view = e.detail?.value || galleryViewSeg.value;
    if (view) setGalleryView(view);
  });
}

if (archPrevBtn) archPrevBtn.addEventListener("click", () => stepArch(-1));
if (archNextBtn) archNextBtn.addEventListener("click", () => stepArch(1));
if (archInspectBtn) {
  archInspectBtn.addEventListener("click", () => {
    const photo = visiblePhotos[activeArchIndex] || visiblePhotos[0];
    if (photo) openLightbox(photo.id);
  });
}
if (archGallery) {
  archGallery.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepArch(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepArch(1);
    }
  });
}

// Before / After RAW vs Final Edit Slider
const compareStage = document.getElementById("compare-stage");
const compareRange = document.getElementById("compare-range");
const compareBeforeImg = document.getElementById("compare-before-img");
const compareAfterImg = document.getElementById("compare-after-img");
const comparePresetBtns = document.querySelectorAll("[data-compare-id]");

if (compareStage && compareRange) {
  const syncComparePos = () => {
    compareStage.style.setProperty("--pos", `${compareRange.value}%`);
  };
  compareRange.addEventListener("input", syncComparePos);
  syncComparePos();
}

comparePresetBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const photo = CONTENT.photos.find((p) => p.id === btn.dataset.compareId);
    if (!photo) return;
    comparePresetBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    if (compareBeforeImg) {
      compareBeforeImg.src = photo.rawSrc || photo.src;
      if (photo.rawSrcset || photo.srcset) {
        compareBeforeImg.srcset = photo.rawSrcset || photo.srcset;
        compareBeforeImg.sizes = "(max-width: 1420px) 100vw, 1420px";
      }
    }
    if (compareAfterImg) {
      compareAfterImg.src = photo.src;
      if (photo.srcset) {
        compareAfterImg.srcset = photo.srcset;
        compareAfterImg.sizes = "(max-width: 1420px) 100vw, 1420px";
      }
      compareAfterImg.alt = `Edited final color grade of ${photo.title}`;
      syncBackdropCopies("#compare-stage", photo.src);
    }
  });
});

function getGridSpanClass(idx, total) {
  if (total === 1) return "is-span-12";
  if (total === 2 || total === 4) return "is-span-6";
  if (total === 3) return "is-span-4";
  // 2-3-2-3-2 editorial rhythm for 7 or 12 items so every row sums cleanly to 12 columns
  const mod = idx % 5;
  return (mod === 0 || mod === 1) ? "is-span-6" : "is-span-4";
}

function renderGallery() {
  visiblePhotos = activePhotoFilter === "all"
    ? [...CONTENT.photos]
    : CONTENT.photos.filter((p) => p.category === activePhotoFilter);
  activeArchIndex = 0;
  activeStripIndex = 0;
  buildArchCards();
  buildFilmstripThumbs();

  if (!photoGrid) return;
  photoGrid.replaceChildren();
  visiblePhotos.forEach((rawPhoto, idx) => {
    const photo = localizePhoto(rawPhoto);
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = `photo-tile ${getGridSpanClass(idx, visiblePhotos.length)}`;
    tile.setAttribute("aria-label", `Inspect ${photo.title}`);

    const media = document.createElement("div");
    media.className = "photo-tile-media";
    const img = document.createElement("img");
    img.src = photo.src;
    if (photo.srcset) {
      img.srcset = photo.srcset;
      const span = getGridSpanClass(idx, visiblePhotos.length);
      img.sizes = span === "is-span-6"
        ? "(max-width: 720px) 100vw, (max-width: 1420px) 50vw, 700px"
        : "(max-width: 720px) 100vw, (max-width: 1420px) 34vw, 460px";
    }
    img.alt = photo.alt;
    img.width = 1920;
    img.height = 1080;
    img.loading = "lazy";
    img.decoding = "async";
    media.append(img);

    const meta = document.createElement("div");
    meta.className = "photo-tile-meta";
    const title = document.createElement("h3");
    title.className = "photo-title";
    title.textContent = photo.title;
    const exifTag = document.createElement("span");
    exifTag.className = "photo-exif-tag mono";
    exifTag.textContent = `${photo.exif.focal}, ${photo.exif.aperture}`;
    meta.append(title, exifTag);

    tile.append(media, meta);
    tile.addEventListener("click", () => openLightbox(photo.id));
    photoGrid.append(tile);
  });
}

function hydrateStaticMedia() {
  const heroImg = document.getElementById("hero-main-img");
  const makerImg = document.getElementById("maker-bench-img");
  const lead = CONTENT.photos.find((p) => p.featured) || CONTENT.photos[0];
  if (heroImg && lead) {
    if (heroImg.src !== lead.src) heroImg.src = lead.src;
    if (lead.srcset && !heroImg.srcset) heroImg.srcset = lead.srcset;
    syncBackdropCopies(".hero-frame", lead.src);
  }
  if (compareBeforeImg && lead) {
    const rawTarget = lead.rawSrc || lead.src;
    if (compareBeforeImg.src !== rawTarget) compareBeforeImg.src = rawTarget;
    if ((lead.rawSrcset || lead.srcset) && !compareBeforeImg.srcset) compareBeforeImg.srcset = lead.rawSrcset || lead.srcset;
  }
  if (compareAfterImg && lead) {
    if (compareAfterImg.src !== lead.src) compareAfterImg.src = lead.src;
    if (lead.srcset && !compareAfterImg.srcset) compareAfterImg.srcset = lead.srcset;
    syncBackdropCopies("#compare-stage", lead.src);
  }
  if (makerImg && CONTENT.siteMedia?.bench && makerImg.src !== CONTENT.siteMedia.bench) {
    makerImg.src = CONTENT.siteMedia.bench;
  }
  const demoAfter = document.getElementById("demo-compare-after");
  const demoBefore = document.getElementById("demo-compare-before");
  if (demoAfter && lead && demoAfter.src !== lead.src) demoAfter.src = lead.src;
  if (demoBefore && lead) {
    const rawTarget = lead.rawSrc || lead.src;
    if (demoBefore.src !== rawTarget) demoBefore.src = rawTarget;
  }
}

function updateLightboxContent() {
  const list = visiblePhotos.length ? visiblePhotos : CONTENT.photos;
  const photo = localizePhoto(list[currentLightboxIndex]);
  if (!photo) return;

  lbImg.src = photo.src;
  lbImg.alt = photo.alt;
  lbTitle.textContent = photo.title;
  lbStory.textContent = photo.story;
  lbCat.textContent = formatCategory(photo.category);
  lbCounter.textContent = `${currentLightboxIndex + 1} / ${list.length}`;

  lbExif.replaceChildren();
  const entries = [
    [t("exifFocal"), photo.exif.focal],
    [t("exifAperture"), photo.exif.aperture],
    [t("exifShutter"), photo.exif.shutter],
    [t("exifIso"), photo.exif.iso],
    [t("exifLocation"), photo.location],
    [t("exifGear"), photo.exif.camera ? `${photo.exif.camera} · ${photo.exif.gear}` : photo.exif.gear]
  ];
  entries.forEach(([label, value]) => {
    const cell = document.createElement("div");
    cell.className = "exif-cell";
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    cell.append(dt, dd);
    lbExif.append(cell);
  });
}

function openLightbox(photoId) {
  if (!lightbox) return;
  let idx = visiblePhotos.findIndex((p) => p.id === photoId);
  if (idx === -1) {
    visiblePhotos = [...CONTENT.photos];
    idx = visiblePhotos.findIndex((p) => p.id === photoId);
  }
  currentLightboxIndex = Math.max(0, idx);
  updateLightboxContent();
  if (!lightbox.open) lightbox.showModal();
}

function stepLightbox(delta) {
  const list = visiblePhotos.length ? visiblePhotos : CONTENT.photos;
  currentLightboxIndex = (currentLightboxIndex + delta + list.length) % list.length;
  updateLightboxContent();
}

photoFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activePhotoFilter = btn.dataset.photoFilter;
    photoFilterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderGallery();
  });
});

document.querySelectorAll("[data-open-photo]").forEach((btn) => {
  btn.addEventListener("click", () => openLightbox(btn.dataset.openPhoto));
});

function wireDialogFallback(dialogEl) {
  if (!dialogEl || "closedBy" in HTMLDialogElement.prototype) return;
  const outside = (e) => {
    const r = dialogEl.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  dialogEl.addEventListener("pointerdown", (e) => { pressedOutside = outside(e); });
  dialogEl.addEventListener("pointerup", (e) => {
    if (pressedOutside && outside(e)) dialogEl.close();
  });
}

if (lbPrev) lbPrev.addEventListener("click", () => stepLightbox(-1));
if (lbNext) lbNext.addEventListener("click", () => stepLightbox(1));

if (lightbox) {
  lightbox.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepLightbox(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepLightbox(1);
    }
  });
  lightbox.addEventListener("close", () => { lightbox.returnValue = ""; });
  wireDialogFallback(lightbox);
}

/* ------------------------------------------------------------------------
   4. Editorial About Rail, Workbench Tabs & Build Notes
   ------------------------------------------------------------------------ */
function renderObsessions(key) {
  const listEl = document.getElementById("obs-list");
  const headingEl = document.getElementById("obs-heading");
  if (!listEl) return;
  const items = localizeObsessions(key, CONTENT.bento.obsessions[key] || []);
  if (headingEl) headingEl.textContent = key === "now" ? t("rightNow") : t("upNext");
  listEl.replaceChildren();
  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "ruled-item";
    const label = document.createElement("span");
    label.className = "ruled-label";
    label.textContent = item.label;
    const text = document.createElement("span");
    text.className = "ruled-text";
    text.textContent = item.text;
    li.append(label, text);
    listEl.append(li);
  });
}

const benchTopics = {
  functional: CONTENT.bento.printing.functional,
  camera: CONTENT.bento.printing.camera,
  rack: CONTENT.bento.printing.rack,
  esp32: CONTENT.bento.hardware.esp32,
  pcb: CONTENT.bento.hardware.pcb,
  solder: CONTENT.bento.hardware.solder
};

function renderBenchDetail(key) {
  const data = localizeBench(key, benchTopics[key]);
  if (!data) return;
  const titleEl = document.getElementById("bench-title");
  const copyEl = document.getElementById("bench-copy");
  const tagsEl = document.getElementById("bench-tags");
  if (titleEl) titleEl.textContent = data.title;
  if (copyEl) copyEl.textContent = data.copy;
  if (tagsEl) tagsEl.textContent = (data.tags || data.specs || []).join(" · ");
}

function wireTabGroup(selector, attrName, onSelect) {
  const buttons = document.querySelectorAll(selector);
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      onSelect(btn.getAttribute(attrName));
    });
  });
}

wireTabGroup("[data-obs-tab]", "data-obs-tab", renderObsessions);
wireTabGroup("[data-bench-tab]", "data-bench-tab", renderBenchDetail);

/* ------------------------------------------------------------------------
   5. Open-Ground Homelab Rack Inspector (no nested cards or wire animations)
   ------------------------------------------------------------------------ */
const rackTabsEl = document.getElementById("rack-tabs");
const rackPanelEl = document.getElementById("rack-panel");
const topoNodeBtns = document.querySelectorAll("[data-topo-node]");
let activeRackId = CONTENT.homelab[0]?.id;
let rackButtons = [];

function syncTopoHighlight(activeNodeObj) {
  if (!topoNodeBtns.length) return;
  const activeKey = activeNodeObj?.node || activeNodeObj?.id;
  topoNodeBtns.forEach((btn) => {
    const active = btn.dataset.topoNode === activeKey;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function selectRackById(id) {
  const target = CONTENT.homelab.find((n) => n.id === id);
  if (!target) return;
  activeRackId = target.id;
  syncRackSelection();
  renderRackPanel(target);
  syncTopoHighlight(target);
}

function renderRackPanel(rawNode) {
  const node = localizeHomelab(rawNode);
  if (!rackPanelEl || !node) return;
  rackPanelEl.setAttribute("aria-labelledby", `rack-tab-${node.id}`);
  rackPanelEl.replaceChildren();

  const head = document.createElement("div");
  head.className = "rack-panel-head";
  const role = document.createElement("span");
  role.className = "rack-panel-role";
  role.textContent = node.badge;
  const status = document.createElement("span");
  status.className = "rack-status-text";
  status.textContent = node.statusText;
  head.append(role, status);

  const title = document.createElement("h3");
  title.className = "rack-panel-title";
  title.textContent = node.name;

  const summary = document.createElement("p");
  summary.className = "body-prose";
  summary.textContent = node.summary;

  const whyBox = document.createElement("div");
  whyBox.className = "rack-why";
  const whyLabel = document.createElement("span");
  whyLabel.className = "rack-why-label";
  whyLabel.textContent = t("whyIRunIt");
  const whyText = document.createElement("span");
  whyText.className = "rack-why-text";
  whyText.textContent = node.why;
  whyBox.append(whyLabel, whyText);

  const specs = document.createElement("p");
  specs.className = "inline-specs mono";
  specs.textContent = node.specs.join(" · ");

  rackPanelEl.append(head, title, summary, whyBox, specs);
}

function syncRackSelection() {
  rackButtons.forEach(({ id, btn }) => {
    const selected = id === activeRackId;
    btn.setAttribute("aria-selected", String(selected));
    btn.tabIndex = selected ? 0 : -1;
  });
}

function initRackTabs() {
  if (!rackTabsEl) return;
  rackButtons = [];
  rackTabsEl.replaceChildren();
  CONTENT.homelab.forEach((rawNode, idx) => {
    const node = localizeHomelab(rawNode);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = `rack-tab-${node.id}`;
    btn.className = "rack-row";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-controls", "rack-panel");

    const textWrap = document.createElement("span");
    textWrap.className = "rack-row-text";
    const name = document.createElement("span");
    name.className = "rack-row-name";
    name.textContent = node.name;
    const role = document.createElement("span");
    role.className = "rack-row-role";
    role.textContent = node.role;
    textWrap.append(name, role);

    const status = document.createElement("span");
    status.className = "rack-row-status";
    status.textContent = node.statusText;

    btn.append(textWrap, status);
    btn.addEventListener("click", () => {
      if (activeRackId === node.id) return;
      selectRackById(node.id);
    });
    btn.addEventListener("keydown", (e) => {
      let nextIdx = idx;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") nextIdx = (idx + 1) % CONTENT.homelab.length;
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") nextIdx = (idx - 1 + CONTENT.homelab.length) % CONTENT.homelab.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = CONTENT.homelab.length - 1;
      else return;

      e.preventDefault();
      const targetNode = CONTENT.homelab[nextIdx];
      selectRackById(targetNode.id);
      rackButtons[nextIdx]?.btn.focus();
    });

    rackButtons.push({ id: node.id, btn });
    rackTabsEl.append(btn);
  });
  const initialNode = CONTENT.homelab.find((n) => n.id === activeRackId) || CONTENT.homelab[0];
  syncRackSelection();
  renderRackPanel(initialNode);
  syncTopoHighlight(initialNode);

  topoNodeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.rackTarget;
      if (targetId) selectRackById(targetId);
    });
  });
}

/* ------------------------------------------------------------------------
   6. Hairline Q&A Accordion + Accessible Ask Albert Form
   ------------------------------------------------------------------------ */
const qaListEl = document.getElementById("qa-list");
const qaFilterBtns = document.querySelectorAll("[data-qa-filter]");
let activeQaFilter = "all";

function renderQa() {
  if (!qaListEl) return;
  const items = activeQaFilter === "all"
    ? CONTENT.qa
    : CONTENT.qa.filter((item) => item.category === activeQaFilter);

  qaListEl.replaceChildren();
  items.forEach((rawItem, idx) => {
    const item = localizeQa(rawItem);
    const details = document.createElement("details");
    details.className = "qa-row";
    if (idx === 0) details.open = true;

    const summary = document.createElement("summary");
    const qText = document.createElement("span");
    qText.textContent = item.question;
    const sign = document.createElement("span");
    sign.className = "qa-sign";
    sign.setAttribute("aria-hidden", "true");
    sign.textContent = "+";
    summary.append(qText, sign);

    const ans = document.createElement("p");
    ans.className = "qa-answer";
    ans.textContent = item.answer;

    details.append(summary, ans);
    qaListEl.append(details);
  });
}

qaFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeQaFilter = btn.dataset.qaFilter;
    qaFilterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderQa();
  });
});

const askForm = document.getElementById("ask-form");
const askFormFields = document.getElementById("ask-form-fields");
const askConfirm = document.getElementById("ask-confirm");
const askConfirmDetail = document.getElementById("ask-confirm-detail");
const askConfirmSummary = document.getElementById("ask-confirm-summary");
const askConfirmBar = document.getElementById("ask-confirm-bar");
const askAnotherBtn = document.getElementById("ask-another");
const askStatus = document.getElementById("ask-status");
const askSubmitBtn = document.getElementById("ask-submit");

if (askForm) {
  const announcer = document.createElement("div");
  announcer.setAttribute("aria-live", "polite");
  announcer.classList.add("visually-hidden");
  document.body.append(announcer);

  let announceTimer;
  let announcedField;
  const flagged = new WeakSet();
  const announced = new WeakSet();
  const dirtyState = new WeakMap();
  const supportsUserInvalid = typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  };

  const spokenText = (node) => node.textContent.replace(/\s+/g, " ").trim();

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])} ` : "";
    clearTimeout(announceTimer);
    announcer.textContent = "";
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const isFieldInvalid = (el) => (
    supportsUserInvalid ? el.matches(":user-invalid") : el.classList.contains("user-invalid-fallback")
  );

  const syncAria = (el, announce = false) => {
    if (!el.matches?.("input, select, textarea") || el.name === "website") return;
    const invalid = isFieldInvalid(el);
    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute("aria-invalid", "true");
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
      el.setAttribute("aria-invalid", "false");
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = "";
      }
    }
  };

  askForm.querySelectorAll("input, select, textarea").forEach((el) => {
    if (el.name !== "website") syncAria(el);
  });

  if (!supportsUserInvalid) {
    const updateFallback = (input) => {
      if (!input.checkValidity || input.name === "website") return;
      const ok = input.validity.valid;
      input.classList.toggle("user-invalid-fallback", !ok);
      input.classList.toggle("user-valid-fallback", ok);
      syncAria(input, !ok);
    };
    askForm.addEventListener("blur", (e) => {
      const state = dirtyState.get(e.target) || { interacted: false, blurred: false };
      state.blurred = true;
      dirtyState.set(e.target, state);
      if (state.interacted) updateFallback(e.target);
    }, true);
    askForm.addEventListener("input", (e) => {
      const state = dirtyState.get(e.target) || { interacted: false, blurred: false };
      state.interacted = true;
      dirtyState.set(e.target, state);
      if (state.blurred) updateFallback(e.target);
    });
    askForm.addEventListener("invalid", (e) => {
      dirtyState.set(e.target, { interacted: true, blurred: true });
      updateFallback(e.target);
    }, true);
  } else {
    askForm.addEventListener("blur", (e) => syncAria(e.target, true), true);
    askForm.addEventListener("input", (e) => {
      if (e.target.hasAttribute("aria-invalid")) syncAria(e.target);
    });
    askForm.addEventListener("change", (e) => syncAria(e.target, true), true);
    askForm.addEventListener("invalid", (e) => {
      announced.add(e.target);
      syncAria(e.target);
    }, true);
  }

  askForm.addEventListener("reset", () => {
    setTimeout(() => {
      askForm.querySelectorAll("input, select, textarea").forEach((el) => {
        dirtyState.delete(el);
        el.classList.remove("user-invalid-fallback", "user-valid-fallback");
        if (el.name !== "website") syncAria(el);
      });
    });
  });

  function showStatusCard({ heading, body, formatted, showCopy, mailtoUrl }) {
    askStatus.replaceChildren();
    const title = document.createElement("strong");
    title.textContent = heading;
    const desc = document.createElement("span");
    desc.textContent = body;
    desc.style.fontSize = "0.9375rem";
    desc.style.color = "var(--label-secondary)";
    askStatus.append(title, desc);

    if (formatted) {
      const pre = document.createElement("pre");
      pre.className = "status-preview";
      pre.textContent = formatted;
      askStatus.append(pre);
    }

    const actions = document.createElement("div");
    actions.className = "status-actions";

    if (mailtoUrl && CONTENT.socials.email) {
      const emailLink = document.createElement("a");
      emailLink.className = "status-btn primary";
      emailLink.href = mailtoUrl;
      emailLink.textContent = "Email Albert";
      actions.append(emailLink);
    }

    if (showCopy && formatted) {
      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = mailtoUrl ? "status-btn" : "status-btn primary";
      copyBtn.textContent = "Copy message";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(formatted);
          copyBtn.textContent = "Copied";
          toast("Message copied", { icon: "check", duration: 2200 });
        } catch {
          copyBtn.textContent = "Select text above";
        }
      });
      actions.append(copyBtn);
    }

    const igLink = document.createElement("a");
    igLink.className = "status-btn";
    igLink.href = CONTENT.socials.instagram.url;
    igLink.target = "_blank";
    igLink.rel = "noopener noreferrer";
    igLink.textContent = "Instagram";
    actions.append(igLink);

    const ghLink = document.createElement("a");
    ghLink.className = "status-btn";
    ghLink.href = CONTENT.socials.github.url;
    ghLink.target = "_blank";
    ghLink.rel = "noopener noreferrer";
    ghLink.textContent = "GitHub";
    actions.append(ghLink);

    askStatus.append(actions);
    askStatus.hidden = false;
  }

  let confirmResetTimer = null;
  let cooldownInterval = null;
  let isSubmitting = false;
  const COOLDOWN_KEY = "att-ask-cooldown-until";

  function getCooldownRemainingSec() {
    try {
      const until = Number(localStorage.getItem(COOLDOWN_KEY) || "0");
      return Math.max(0, Math.ceil((until - Date.now()) / 1000));
    } catch {
      return 0;
    }
  }

  function startCooldown(seconds) {
    const until = Date.now() + seconds * 1000;
    try {
      localStorage.setItem(COOLDOWN_KEY, String(until));
    } catch {}
    syncCooldownUi();
  }

  function syncCooldownUi() {
    clearInterval(cooldownInterval);
    const tick = () => {
      const rem = getCooldownRemainingSec();
      if (!askSubmitBtn) return;
      if (isSubmitting) return;
      if (rem > 0) {
        askSubmitBtn.disabled = true;
        askSubmitBtn.textContent = t("cooldownWait", rem);
      } else {
        askSubmitBtn.disabled = false;
        askSubmitBtn.textContent = t("sendQuestion");
        clearInterval(cooldownInterval);
      }
    };
    tick();
    if (getCooldownRemainingSec() > 0) {
      cooldownInterval = setInterval(tick, 1000);
    }
  }

  syncCooldownUi();

  function returnToEmptyForm() {
    clearTimeout(confirmResetTimer);
    confirmResetTimer = null;
    askForm.reset();
    if (askStatus) askStatus.hidden = true;
    if (askConfirm) {
      askConfirm.classList.remove("is-active");
      askConfirm.hidden = true;
    }
    if (askFormFields) askFormFields.hidden = false;
    syncCooldownUi();
  }

  function showPaymentConfirmation({ topic, contact, question, confirmationSent }) {
    if (!askConfirm || !askFormFields) return;
    clearTimeout(confirmResetTimer);
    if (askStatus) askStatus.hidden = true;
    if (askConfirmDetail) {
      askConfirmDetail.textContent = confirmationSent
        ? t("confirmWithEmail", contact)
        : t("confirmNoEmail", contact);
    }
    if (askConfirmSummary) {
      askConfirmSummary.textContent = `[${topic}] ${question}`;
    }
    askFormFields.hidden = true;
    askConfirm.hidden = false;
    askConfirm.classList.remove("is-active");
    if (askConfirmBar) {
      askConfirmBar.style.animation = "none";
      void askConfirmBar.offsetWidth;
      askConfirmBar.style.animation = "";
    }
    void askConfirm.offsetWidth;
    askConfirm.classList.add("is-active");
    toast(t("toastSent"), { icon: "check", duration: 3000 });

    confirmResetTimer = setTimeout(() => {
      returnToEmptyForm();
    }, 6000);
  }

  if (askAnotherBtn) {
    askAnotherBtn.addEventListener("click", returnToEmptyForm);
  }

  askForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (askForm.elements.website?.value.trim()) return;

    const rem = getCooldownRemainingSec();
    if (rem > 0) {
      syncCooldownUi();
      toast(`Please wait ${rem}s before sending another`, { icon: "alert", duration: 2200 });
      return;
    }

    if (!askForm.checkValidity()) {
      const firstInvalid = askForm.querySelector(":invalid");
      if (firstInvalid) {
        if (!supportsUserInvalid) {
          firstInvalid.classList.add("user-invalid-fallback");
          syncAria(firstInvalid, false);
        }
        firstInvalid.focus();
      }
      return;
    }

    const name = askForm.elements.name.value.trim() || "Anonymous";
    const contact = askForm.elements.contact ? askForm.elements.contact.value.trim() : "";
    const topic = askForm.elements.topic.value;
    const question = askForm.elements.question.value.trim();
    const formatted = `Topic: ${topic}\nFrom: ${name}\nReply to: ${contact}\n\n${question}`;
    const emailAddr = CONTENT.socials.email ? CONTENT.socials.email.handle : "albert@alberttalkstech.com";
    const mailtoUrl = `mailto:${emailAddr}?subject=${encodeURIComponent(`[${topic}] Question from ${name}`)}&body=${encodeURIComponent(formatted)}`;

    if (CONTENT.formEndpoint) {
      isSubmitting = true;
      askSubmitBtn.disabled = true;
      askSubmitBtn.classList.add("is-sending");
      askSubmitBtn.textContent = t("sendingToAlbert");
      if (askStatus) askStatus.hidden = true;
      try {
        const res = await fetch(CONTENT.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, contact, topic, question, website: "" })
        });
        const data = await res.json().catch(() => ({}));
        if (res.status === 429 || data.rateLimited) {
          const waitSec = Number(data.retryAfter) || 45;
          startCooldown(waitSec);
          showStatusCard({
            heading: "Slow down a bit",
            body: data.error || `Please wait ${waitSec}s before sending another question.`,
            formatted: null,
            showCopy: false,
            mailtoUrl: null
          });
          toast(`Please wait ${waitSec}s`, { icon: "alert", duration: 2500 });
          return;
        }
        if (!res.ok || !data.ok) throw new Error(data.error || "Request failed");
        startCooldown(60);
        showPaymentConfirmation({
          topic,
          contact,
          question,
          confirmationSent: Boolean(data.confirmationSent)
        });
      } catch {
        showStatusCard({
          heading: "Couldn't send automatically right now",
          body: "Email or copy your question below and I'll still get it.",
          formatted,
          showCopy: true,
          mailtoUrl
        });
      } finally {
        isSubmitting = false;
        askSubmitBtn.classList.remove("is-sending");
        syncCooldownUi();
      }
    } else {
      showStatusCard({
        heading: "Ready to send",
        body: "Open this in your email app or copy it into an Instagram DM.",
        formatted,
        showCopy: true,
        mailtoUrl
      });
      askForm.reset();
    }
  });
}

/* ------------------------------------------------------------------------
   7. Initial Boot
   ------------------------------------------------------------------------ */
const urlParams = new URLSearchParams(window.location.search);
const qpScheme = urlParams.get("scheme");
const hashCategory = window.location.hash.replace(/^#/, "").toLowerCase();
const qpCategory = urlParams.get("category") || hashCategory;
if (qpScheme === "light" || qpScheme === "dark") applyScheme(qpScheme);

if (qpCategory && ["all", "planes", "birds", "fireworks"].includes(qpCategory)) {
  activePhotoFilter = qpCategory;
  photoFilterBtns.forEach((b) => {
    const active = b.dataset.photoFilter === qpCategory;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-pressed", String(active));
  });
}

hydrateStaticMedia();
renderGallery();
renderObsessions("now");
renderBenchDetail("functional");
initRackTabs();
renderQa();
hydrateCodeBoxes();
initGuideDemos(CONTENT.photos);
globeCtrl = (document.getElementById("flight-globe") && window.innerWidth >= 960)
  ? initFlightGlobe({ reducedMotionQuery })
  : null;

/* ------------------------------------------------------------------------
   8. Editorial Scroll Motion (HKIS-inspired progressive reveals + progress bar)
   ------------------------------------------------------------------------ */
function initScrollMotion() {
  // Subtle hairline reading progress bar tucked under the sticky header
  const header = document.querySelector(".site-header");
  if (header && !document.getElementById("scroll-progress")) {
    const bar = document.createElement("div");
    bar.id = "scroll-progress";
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    header.append(bar);

    if (!CSS.supports("animation-timeline", "scroll()")) {
      let ticking = false;
      const syncBar = () => {
        ticking = false;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max))})`;
      };
      window.addEventListener("scroll", () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(syncBar);
        }
      }, { passive: true });
      syncBar();
    }
  }

  if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) return;

  const REVEAL_CONFIG = [
    { selector: ".hero-media-wrap, .arch-gallery, .filmstrip-view, .compare-stage, .play-card, .homelab-stage, .workbench-figure, .guide-demo", variant: "reveal-scale" },
    { selector: ".about-rail, .qa-column", variant: "reveal-left" },
    { selector: ".photos-controls, .about-main, .form-panel", variant: "reveal-right" },
    { selector: ".topic-dir-row, .link-row, .topo-node, .topo-mesh-bar, .qa-row, .photo-tile", variant: "reveal-row" },
    { selector: ".section-head-copy > *, .compare-head, .editorial-banner-inner > *, .guide-article, .guide-callout, .rack-inspector, .site-footer", variant: "" }
  ];

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("is-revealed");
        el.addEventListener("transitionend", () => el.classList.add("is-settled"), { once: true });
        io.unobserve(el);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

  // Batch all geometry reads before mutating classes to prevent layout thrashing
  const vh = window.innerHeight || 900;
  const candidates = [];
  const seen = new Set();

  REVEAL_CONFIG.forEach(({ selector, variant }) => {
    document.querySelectorAll(selector).forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      const rect = el.getBoundingClientRect();
      if (rect.top > vh * 0.92 && rect.height > 0) {
        candidates.push({ el, variant });
      }
    });
  });

  // Non-uniform shrinking-gap stagger (choreograph rule: wave, not metronome; capped < 200ms)
  const STAGGER_MS = [0, 50, 90, 120, 145, 165];
  const parentCounts = new Map();
  candidates.forEach(({ el, variant }) => {
    const parent = el.parentElement;
    const idx = parentCounts.get(parent) || 0;
    parentCounts.set(parent, idx + 1);
    el.classList.add("reveal-ready");
    if (variant) el.classList.add(variant);
    if (idx > 0) {
      const delay = STAGGER_MS[Math.min(idx, STAGGER_MS.length - 1)];
      el.style.setProperty("--reveal-delay", `${delay}ms`);
    }
    io.observe(el);
  });
}

initScrollMotion();
initFlightScroll({ reducedMotionQuery });
initCameraPlay(CONTENT.photos, { reducedMotionQuery });
initZoomShowcase(CONTENT.photos, { openLightbox, reducedMotionQuery });
initAlbumsPage();

window.addEventListener("att:langchange", () => {
  renderGallery();
  const activeObs = document.querySelector("[data-obs-tab].is-active")?.dataset.obsTab || "now";
  renderObsessions(activeObs);
  const activeBench = document.querySelector("[data-bench-tab].is-active")?.dataset.benchTab || "functional";
  renderBenchDetail(activeBench);
  initRackTabs();
  renderQa();
  if (lightbox?.open) updateLightboxContent();
  if (askSubmitBtn && !askSubmitBtn.classList.contains("is-sending") && !askSubmitBtn.disabled) {
    askSubmitBtn.textContent = t("sendQuestion");
  }
});

initI18n();
