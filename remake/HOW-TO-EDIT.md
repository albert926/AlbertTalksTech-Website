# How to Edit & Host AlbertTalksTech

> **Note:** This folder holds the Astro redesign preview with 3 switchable designs (`flightdeck`, `editorial`, `neo`). Run every command from inside `remake/`:
> ```bash
> cd remake && npm install && npm run preview
> ```
> Then open `http://localhost:4100/` and switch designs via `?design=flightdeck|editorial|neo` or the bottom-left pill.

Built with **Astro**, typed **8-language i18n**, and responsive **AVIF / WebP** photography powered by `sharp`. Static output goes into `dist/` and deploys to both your Cloudflare Worker and your homelab (`server.mjs`).

## 1. Run, Check, and Build
- Dev server: `npm run dev`
- Type and Astro checks: `npm run check`
- Build static output to `dist/`: `npm run build`
- Build and serve locally on port 4100: `npm run preview`
- Check internal links after building: `node tools/check-links.mjs`
- Deploy to Cloudflare Workers: `npm run deploy`

## 2. Where Content Lives
- **Photos & EXIF:** `src/data/photos.ts` (web JPGs live in `src/assets/photos/web/`, untouched original URLs are imported with `?url` so EXIF stays intact, RAW files stay local in `src/assets/photos/` and are gitignored).
- **Homelab nodes:** `src/data/homelab.ts`
- **Builds (Now / Next, 3D printing & hardware tabs):** `src/data/builds.ts`
- **FAQ items:** `src/data/qa.ts`
- **Social links & creator metadata:** `src/data/socials.ts`

## 3. Adding or Editing Translations (8 Languages)
Supported locales: `en`, `zh-Hant`, `zh-Hans`, `ja`, `ko`, `es`, `fr`, `de`.
- **UI strings:** `src/i18n/dict/*.ts` (`common`, `home`, `photos`, `homelab`, `builds`, `guides`, `ask`). TypeScript enforces that every locale has the exact same keys as `en`.
- **Content overlays (photos, homelab, builds, FAQ):** `src/i18n/content/*.ts`.
- **Copy rule:** keep Albert's first-person voice. Avoid AI filler, em dashes, semicolons, and invented stats.

## 4. Adding a Photo
1. Export a 16:9 JPG (`1920x1080`) with EXIF intact into `src/assets/photos/web/`.
2. Import both the default asset and its `?url` variant in `src/data/photos.ts`, then append a `PhotoItem`.
3. Optionally add localized `title`, `location`, and `story` entries under each locale in `src/i18n/content/photos.ts`.
4. Run `npm run check && npm run build`.

## 5. Switching or Removing the Temporary Design Switcher
This remake ships three switchable designs on the same markup:
- `flightdeck` (default, dark-first cinematic HUD)
- `editorial` (warm paper & charcoal serif)
- `neo` (light-first bold bento with ink borders)

Preview any design via the floating bottom-left switcher or `?design=flightdeck|editorial|neo`.
Once you pick a final design:
1. Delete `src/components/DesignSwitcher.astro` and its import in `src/layouts/Base.astro`.
2. Remove the unused two files under `src/styles/designs/` and their imports in `Base.astro`.
3. Lock `data-design` in `Base.astro` (and remove the design switcher logic from `src/scripts/prefs.ts`).

## 6. Ask Form Backend
`POST /api/ask` is handled by `worker/index.js` (Cloudflare) and `server.mjs` (homelab). Accepted `topic` values are `"Aviation"`, `"Homelab"`, `"3D & Hardware"`, and `"General"`.
