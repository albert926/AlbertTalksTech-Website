import type { LightboxPhotoData } from "./lightbox";

export function initGallery(
  photos: LightboxPhotoData[],
  openLightbox: (id: string, trigger?: HTMLElement | null) => void
) {
  const grid = document.getElementById("gallery-grid");
  const archWrap = document.getElementById("gallery-arch");
  const archStage = document.getElementById("arch-stage");
  const archTitle = document.getElementById("arch-title");
  const archExif = document.getElementById("arch-exif");
  const archInspect = document.getElementById("arch-inspect");
  const archPrev = document.getElementById("arch-prev");
  const archNext = document.getElementById("arch-next");
  const cityBadge = document.getElementById("gallery-city-active");

  if (!grid || !archWrap || !archStage) return { setCity: (_c: string) => {} };

  const catBtns = [...document.querySelectorAll<HTMLButtonElement>("[data-cat-filter]")];
  const viewBtns = [...document.querySelectorAll<HTMLButtonElement>("[data-gallery-view]")];

  const initParams = new URLSearchParams(location.search);
  let activeCat = initParams.get("cat") || "all";
  let activeCity = initParams.get("city") || "all";
  let activeView: "grid" | "arch" = initParams.get("view") === "arch" ? "arch" : "grid";
  let archActiveIdx = 0;
  let archCards: HTMLButtonElement[] = [];

  function syncUrl() {
    const params = new URLSearchParams(location.search);
    if (activeCat === "all") params.delete("cat");
    else params.set("cat", activeCat);
    if (activeCity === "all") params.delete("city");
    else params.set("city", activeCity);
    if (activeView === "grid") params.delete("view");
    else params.set("view", activeView);
    const qs = params.toString();
    history.replaceState(null, "", qs ? `${location.pathname}?${qs}` : location.pathname);
  }

  function getFiltered() {
    return photos.filter((p) => {
      const catOk = activeCat === "all" || p.category === activeCat;
      const cityOk = activeCity === "all" || p.city === activeCity;
      return catOk && cityOk;
    });
  }

  function circularDiff(idx: number, current: number, total: number): number {
    let diff = idx - current;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  }

  function updateArchPositions(filtered: LightboxPhotoData[]) {
    const total = archCards.length;
    if (!total) return;
    archActiveIdx = ((archActiveIdx % total) + total) % total;
    archCards.forEach((card, idx) => {
      const diff = circularDiff(idx, archActiveIdx, total);
      const abs = Math.abs(diff);
      const clamped = Math.max(-2, Math.min(2, diff));
      card.style.setProperty("--offset", String(clamped));
      card.style.setProperty("--abs", String(Math.min(2, abs)));
      card.classList.toggle("is-hidden-card", abs > 2);
      card.classList.toggle("is-active", idx === archActiveIdx);
      card.setAttribute("aria-pressed", String(idx === archActiveIdx));
    });
    const cur = filtered[archActiveIdx];
    if (cur) {
      if (archTitle) archTitle.textContent = cur.title;
      if (archExif) archExif.textContent = `${cur.exif.focal}, ${cur.exif.aperture}, ${cur.location}`;
      if (archInspect) archInspect.dataset.openPhoto = cur.id;
    }
  }

  function renderArch(filtered: LightboxPhotoData[]) {
    archStage!.replaceChildren();
    archCards = filtered.map((p, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "arch-card";
      btn.setAttribute("aria-label", p.title);
      const img = document.createElement("img");
      img.src = p.src;
      img.alt = p.alt;
      img.width = 1920;
      img.height = 1080;
      img.loading = "lazy";
      btn.append(img);
      btn.addEventListener("click", () => {
        if (idx === archActiveIdx) {
          openLightbox(p.id, btn);
        } else {
          archActiveIdx = idx;
          updateArchPositions(filtered);
        }
      });
      archStage!.append(btn);
      return btn;
    });
    archActiveIdx = 0;
    updateArchPositions(filtered);
  }

  function applyFilter() {
    const filtered = getFiltered();
    const visibleIds = new Set(filtered.map((p) => p.id));

    grid!.querySelectorAll<HTMLElement>("[data-photo-id]").forEach((el) => {
      el.hidden = !visibleIds.has(el.dataset.photoId || "");
    });

    catBtns.forEach((btn) => {
      const match = btn.dataset.catFilter === activeCat;
      btn.setAttribute("aria-pressed", String(match));
    });

    viewBtns.forEach((btn) => {
      const match = btn.dataset.galleryView === activeView;
      btn.setAttribute("aria-pressed", String(match));
    });

    if (cityBadge) {
      if (activeCity === "all") {
        cityBadge.hidden = true;
      } else {
        cityBadge.hidden = false;
        const label = activeCity === "hong-kong"
          ? cityBadge.dataset.hkLabel || "Hong Kong"
          : cityBadge.dataset.xmLabel || "Xiamen";
        const span = cityBadge.querySelector("span");
        if (span) span.textContent = label;
      }
    }

    grid!.hidden = activeView !== "grid";
    archWrap!.hidden = activeView !== "arch";
    if (activeView === "arch") renderArch(filtered);
    syncUrl();
  }

  catBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.catFilter || "all";
      applyFilter();
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeView = btn.dataset.galleryView === "arch" ? "arch" : "grid";
      applyFilter();
    });
  });

  cityBadge?.addEventListener("click", () => {
    activeCity = "all";
    applyFilter();
  });

  const stepArch = (delta: number) => {
    const filtered = getFiltered();
    if (!filtered.length) return;
    archActiveIdx = (archActiveIdx + delta + filtered.length) % filtered.length;
    updateArchPositions(filtered);
  };

  archPrev?.addEventListener("click", () => stepArch(-1));
  archNext?.addEventListener("click", () => stepArch(1));

  let dragStartX: number | null = null;
  archStage.addEventListener("pointerdown", (e) => {
    dragStartX = e.clientX;
  });
  archStage.addEventListener("pointerup", (e) => {
    if (dragStartX === null) return;
    const dx = e.clientX - dragStartX;
    dragStartX = null;
    if (Math.abs(dx) > 40) stepArch(dx < 0 ? 1 : -1);
  });

  archWrap.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepArch(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepArch(1);
    }
  });

  applyFilter();

  return {
    setCity(city: string) {
      activeCity = city;
      applyFilter();
      document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
    }
  };
}
