/*
 * AlbertTalksTech — Place Albums & Field Journals (albums.html)
 * Loads album metadata from src/data/albums.json and pulls photos by unique ID
 * directly from https://cdn.alberttalkstech.com/albums/<id>.webp (never stored in GitHub).
 */

import albumsData from "../data/albums.json";
import { t } from "./i18n.js";

function cdnUrl(photo, thumb = false) {
  const base = (albumsData.cdnBase || "https://cdn.alberttalkstech.com/albums").replace(/\/+$/, "");
  const ext = photo.ext || "webp";
  const suffix = thumb && photo.hasThumb ? "-sm" : "";
  return `${base}/${encodeURIComponent(photo.id)}${suffix}.${ext}`;
}

function getCoverPhoto(album) {
  if (!album?.photos?.length) return null;
  if (album.coverId) {
    const found = album.photos.find((p) => p.id === album.coverId);
    if (found) return found;
  }
  return album.photos[0];
}

function renderProse(container, rawText) {
  container.replaceChildren();
  const blocks = String(rawText || "")
    .trim()
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  for (const block of blocks) {
    if (block.startsWith("## ")) {
      const h = document.createElement("h2");
      h.className = "album-prose-heading";
      h.textContent = block.slice(3).trim();
      container.append(h);
    } else if (block.startsWith("### ")) {
      const h = document.createElement("h3");
      h.className = "album-prose-sub";
      h.textContent = block.slice(4).trim();
      container.append(h);
    } else {
      const p = document.createElement("p");
      p.textContent = block;
      container.append(p);
    }
  }
}

export function initAlbumsPage() {
  const indexView = document.getElementById("albums-index-view");
  const detailView = document.getElementById("album-detail-view");
  const gridEl = document.getElementById("albums-grid");
  if (!indexView || !detailView || !gridEl) return;

  const albums = Array.isArray(albumsData.albums) ? albumsData.albums : [];

  const backLink = document.getElementById("album-back-link");
  const detailMeta = document.getElementById("album-detail-meta");
  const detailLoc = document.getElementById("album-detail-location");
  const detailTitle = document.getElementById("album-detail-title");
  const detailSummary = document.getElementById("album-detail-summary");
  const heroWrap = document.getElementById("album-hero-wrap");
  const heroImg = document.getElementById("album-hero-img");
  const heroCap = document.getElementById("album-hero-cap");
  const proseEl = document.getElementById("album-prose");
  const photosGrid = document.getElementById("album-photos-grid");
  const photosCount = document.getElementById("album-photos-count");
  const photosEmpty = document.getElementById("album-photos-empty");

  // Lightbox elements
  const lb = document.getElementById("album-lightbox");
  const lbImg = document.getElementById("album-lb-img");
  const lbTitle = document.getElementById("album-lb-title");
  const lbMeta = document.getElementById("album-lb-meta");
  const lbPrev = document.getElementById("album-lb-prev");
  const lbNext = document.getElementById("album-lb-next");
  const lbClose = document.getElementById("album-lb-close");

  let activeAlbum = null;
  let activePhotoIdx = 0;

  function openAlbumLightbox(idx) {
    if (!lb || !activeAlbum?.photos?.length) return;
    activePhotoIdx = (idx + activeAlbum.photos.length) % activeAlbum.photos.length;
    const photo = activeAlbum.photos[activePhotoIdx];
    if (lbImg) {
      lbImg.src = cdnUrl(photo, false);
      lbImg.alt = photo.caption || activeAlbum.title;
    }
    if (lbTitle) lbTitle.textContent = photo.caption || activeAlbum.title;
    if (lbMeta) {
      const parts = [
        `${activePhotoIdx + 1} / ${activeAlbum.photos.length}`,
        photo.exif || "",
        activeAlbum.location || ""
      ].filter(Boolean);
      lbMeta.textContent = parts.join(" · ");
    }
    if (!lb.open) lb.showModal();
  }

  lbPrev?.addEventListener("click", () => openAlbumLightbox(activePhotoIdx - 1));
  lbNext?.addEventListener("click", () => openAlbumLightbox(activePhotoIdx + 1));
  lbClose?.addEventListener("click", () => lb?.close());
  lb?.addEventListener("click", (e) => {
    if (e.target === lb) lb.close();
  });
  lb?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") openAlbumLightbox(activePhotoIdx - 1);
    else if (e.key === "ArrowRight") openAlbumLightbox(activePhotoIdx + 1);
  });

  function renderIndex() {
    gridEl.replaceChildren();
    if (!albums.length) {
      const empty = document.createElement("p");
      empty.className = "album-empty-note";
      empty.textContent = t("albumsEmpty");
      gridEl.append(empty);
      return;
    }

    for (const album of albums) {
      const card = document.createElement("a");
      card.className = "album-card";
      card.href = `./albums.html?place=${encodeURIComponent(album.slug)}`;
      card.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigateToPlace(album.slug);
      });

      const media = document.createElement("div");
      media.className = "album-card-media";
      const cover = getCoverPhoto(album);
      if (cover) {
        const img = document.createElement("img");
        img.src = cdnUrl(cover, true);
        img.alt = cover.caption || album.title;
        img.loading = "lazy";
        img.decoding = "async";
        if (cover.w && cover.h) {
          img.width = cover.w;
          img.height = cover.h;
        }
        media.append(img);
      } else {
        media.classList.add("is-placeholder");
        const stamp = document.createElement("span");
        stamp.className = "album-card-stamp mono";
        stamp.textContent = album.location || album.slug;
        media.append(stamp);
      }

      const body = document.createElement("div");
      body.className = "album-card-body";

      const meta = document.createElement("div");
      meta.className = "album-card-meta mono";
      const countLabel = t("albumPhotoCount", album.photos?.length || 0);
      meta.textContent = [album.location, album.date, countLabel].filter(Boolean).join(" · ");

      const title = document.createElement("h3");
      title.className = "album-card-title";
      title.textContent = album.title;

      const summary = document.createElement("p");
      summary.className = "album-card-summary";
      summary.textContent = album.summary || "";

      body.append(meta, title, summary);
      card.append(media, body);
      gridEl.append(card);
    }
  }

  function renderDetail(album) {
    activeAlbum = album;
    if (backLink) backLink.textContent = t("albumBackAll");
    if (detailLoc) detailLoc.textContent = album.location || "";
    if (detailTitle) detailTitle.textContent = album.title;
    if (detailSummary) detailSummary.textContent = album.summary || "";
    if (detailMeta) {
      detailMeta.textContent = [album.date, t("albumPhotoCount", album.photos?.length || 0)].filter(Boolean).join(" · ");
    }

    const cover = getCoverPhoto(album);
    if (heroWrap && heroImg && cover) {
      heroImg.src = cdnUrl(cover, false);
      heroImg.alt = cover.caption || album.title;
      if (heroCap) heroCap.textContent = [cover.caption, cover.exif].filter(Boolean).join(" · ");
      heroWrap.hidden = false;
    } else if (heroWrap) {
      heroWrap.hidden = true;
    }

    if (proseEl) renderProse(proseEl, album.body);

    const photos = album.photos || [];
    if (photosCount) photosCount.textContent = t("albumPhotoCount", photos.length);
    if (photosGrid) {
      photosGrid.replaceChildren();
      photos.forEach((photo, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "album-photo-tile";
        btn.setAttribute("aria-label", photo.caption || `${album.title} #${idx + 1}`);
        btn.addEventListener("click", () => openAlbumLightbox(idx));

        const img = document.createElement("img");
        img.src = cdnUrl(photo, true);
        img.alt = photo.caption || album.title;
        img.loading = "lazy";
        img.decoding = "async";
        if (photo.w && photo.h) {
          img.width = photo.w;
          img.height = photo.h;
        }
        btn.append(img);

        if (photo.caption || photo.exif) {
          const cap = document.createElement("span");
          cap.className = "album-photo-cap";
          cap.textContent = photo.caption || photo.exif;
          btn.append(cap);
        }

        photosGrid.append(btn);
      });
    }
    if (photosEmpty) {
      photosEmpty.textContent = t("albumNoPhotos");
      photosEmpty.hidden = photos.length > 0;
    }

    document.title = `${album.title} | AlbertTalksTech`;
  }

  function syncRoute() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("place");
    const match = slug ? albums.find((a) => a.slug === slug) : null;
    if (match) {
      indexView.hidden = true;
      detailView.hidden = false;
      renderDetail(match);
    } else {
      activeAlbum = null;
      detailView.hidden = true;
      indexView.hidden = false;
      renderIndex();
      document.title = t("titleAlbums");
    }
  }

  function navigateToPlace(slug) {
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set("place", slug);
    else url.searchParams.delete("place");
    window.history.pushState({ place: slug || null }, "", url.toString());
    syncRoute();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  backLink?.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigateToPlace(null);
  });

  window.addEventListener("popstate", syncRoute);
  window.addEventListener("att:langchange", syncRoute);

  syncRoute();
}
