# How to Edit & Host AlbertTalksTech

Multi-page personal showcase in **Sky & Beacon — Editorial Lab**, built with **Bootstrap 6 (`oklch()` color system)** and **Parcel**. Outputs a plain static `dist/` folder for your homelab (Caddy, Nginx, or Docker) or GitHub Pages.

> **Astro remake preview:** The redesigned Astro version with 3 switchable designs lives in [`remake/`](./remake/HOW-TO-EDIT.md).

## 1. Run Locally & Build
- Live dev server (all 6 pages):
  ```bash
  npm start
  ```
- Build static output into `dist/`:
  ```bash
  npm run build
  ```

## 2. Site Pages
- `src/index.html` — Home hero, 3D Antarctica flight globe, featured photo trio, topic directory, and links.
- `src/photos.html` — Full 12-photo Canon EOS R gallery (`Planes`, `Birds`, `Fireworks`) with Arch/Grid/Strip views, EXIF lightbox, and real RAW vs. Final Edit compare slider.
- `src/guides.html` — Interactive code & server tutorials with live demos and copy-and-paste code boxes (RAW compare slider, fanned arch carousel, scroll-snap carousel, copy button, and Caddy/Docker/Nginx/RAW backup configs).
- `src/homelab.html` — Desk mini-rack overview, interactive service inspector, and copy-and-paste server configs.
- `src/builds.html` — About Albert, 3D printing & hardware tabs, and copy-and-paste ESP32 starter sketch.
- `src/ask.html` — Filterable Q&A accordion, Ask Albert form, and social links.

## 3. Photos & EXIF Metadata
- Web-ready `1920x1080` (16:9) exports live inside `src/assets/photos/web/` with embedded camera EXIF, copyright metadata, and a subtle `© AlbertTalksTech` watermark.
- `.parcelrc` disables Parcel's default JPEG optimizer so `npm run build` keeps all EXIF and copyright metadata intact in `dist/`.
- Original RAW (`.CR3`, `.dng`, `.xmp`, `.acr`) files remain untouched inside `src/assets/photos/`.

## 4. Customize Content & Code Snippets
- **Photos, EXIF, homelab notes, Q&As:** Edit `src/js/content.js`.
- **Code tutorials, server configs, and copy boxes:** Edit `src/js/guides.js`.
- **Warm paper & charcoal ground:** Configured inside `src/scss/styles.scss` (`$theme-bgs`, `$theme-fgs`, `$theme-borders`).
- **Email / contact form (`worker/index.js` + `wrangler.jsonc`):** The Ask form posts to `/api/ask`, which sends from `noreply@alberttalkstech.com` to `albert@alberttalkstech.com` and emails a confirmation if the sender enters an email address.
  - **iCloud+ Custom Email Domain (App-Specific Password):**
    ```powershell
    npx wrangler secret put ICLOUD_USER          # your primary Apple ID email (e.g. albertwu926@icloud.com)
    npx wrangler secret put ICLOUD_APP_PASSWORD  # xxxx-xxxx-xxxx-xxxx from account.apple.com
    npx wrangler deploy
    ```
  - Make sure `noreply@alberttalkstech.com` is created as an address under your iCloud+ Custom Email Domain (or change `FROM_EMAIL` in `wrangler.jsonc` to `albert@alberttalkstech.com`).

## 5. SEO & Performance
- **Static SEO files (`static/`):** `robots.txt`, `sitemap.xml`, `_headers` (1-year immutable cache for hashed JS/CSS/woff2/jpg/jpeg assets), and `og-cathay-a350-v1.jpg` (1200x630 social preview image) are copied into `dist/` by `scripts/copy-static.mjs` at the end of `npm run build`.
- **Responsive thumbnails:** Display images use Parcel image transformer query params (`?width=640|960|1280&quality=82` via `sharp@^0.33.5`) alongside the untouched `1920px` originals, so phones download small thumbnails while the lightbox keeps the original EXIF-intact JPG.
- **Updating the OG image:** Replace `static/og-cathay-a350-v1.jpg` (prefer bumping the filename version, e.g. `-v2.jpg`, and updating `og:image`/`twitter:image` in `src/*.html` so caches refresh immediately).

