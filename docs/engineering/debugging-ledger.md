# Integration Debugging & Root-Cause Resolution Ledger

> Chronological ledger of bugs uncovered during unified Next.js 16 build, Node backend adaptation, and live Chromium CDP verification, along with their exact root causes and applied fixes.

---

### Bug 1 — Turbopack Build Failure Across 260 Modules (`Specified module format CommonJs`)
- **Symptoms:** `npm run build` initially failed with 260 Turbopack errors: `Specified module format (CommonJs) is not matching the module format of the source code (EcmaScript Modules)`. Next.js also logged warnings about a parent lockfile outside the repo (`C:\Users\Phanindra\package-lock.json`).
- **Root Cause:**
  1. `package.json` explicitly declared `"type": "commonjs"` and `"main": "postcss.config.js"`, causing Turbopack to expect CommonJS syntax inside ESM `.ts`/`.tsx` files.
  2. Next.js walked above the project directory looking for lockfiles when `turbopack.root` was unset.
- **Fix:** Removed `"type": "commonjs"` and `"main": "postcss.config.js"` from `package.json` (matching standard Next 16 project configuration while letting `postcss.config.js` remain CJS) and added `turbopack: { root: __dirname }` in `next.config.mjs`.
- **Verification:** `npm run build` exited code `0` compiling and generating all `85/85` routes.

---

### Bug 2 — Missing Hero Characters & NBSP Line Split in `CurvedMarqueeHero`
- **Symptoms:** `CurvedMarqueeHero.tsx` splits `heroCopy.title` on `" "` (space) to stack two rows of 3D WebGL text, and needs `\u00A0` (non-breaking space) inside `"AI\u00A0Geeks Chennai"` plus all ASCII glyphs to render `"AI Geeks"` cleanly above `"Chennai"`.
- **Root Cause:** Hand-built subsets miss ASCII punctuation or `\u00A0` glyphs in `typeface.json`.
- **Fix:** Generated `public/fonts/google-sans-bold.typeface.json` with complete ASCII `32..126` + `\u00A0` coverage via `fontkit` (`scripts/generate-sample-assets.mjs`) and set `siteConfig.shortName = "AI\u00A0Geeks Chennai"`.
- **Verification:** Live `?lite=0` screenshot confirmed extruded 3D `"AI Geeks"` stacked cleanly over `"Chenn[ai]"` with Google Red `"ai"`.

---

### Bug 3 — `/_next/image` 404 Errors in Preloader & 3D Textures Under `images.unoptimized: true`
- **Symptoms:** Live Chromium CDP network logs reported `404` on `/_next/image?url=%2Fimages%2Fevents%2Fevent-01.webp&w=1200&q=75` during `?lite=0` boot and texture loading.
- **Root Cause:** `next.config.mjs` enables `images: { unoptimized: true }` (disabling `/_next/image`), while `src/components/motion/useAssetsLoaded.ts` (`optimizedSrc` & `optimizedSrcSet`) still manually constructed `/_next/image?...` URLs for Three.js `TextureLoader` and flythrough warming.
- **Fix:** Updated `optimizedSrc(src)` in `src/components/motion/useAssetsLoaded.ts` to return `src` directly and warmed `img.src = src` directly for `sizedAssets`.
- **Verification:** Zero `/_next/image` requests and zero 404 network errors across `?lite=0` in Chrome CDP.

---

### Bug 4 — `404 /api/halls/availability` Across Every Route
- **Symptoms:** Chrome CDP logged `404 http://localhost:3000/api/halls/availability` on all 25 routes.
- **Root Cause:** `HallAvailability.tsx` checks `/api/halls/availability` on mount (`hall-availability-client.ts`), which had not been created during initial port because the upstream architecture served it via a Worker route.
- **Fix:** Created `src/app/api/halls/availability/route.ts` returning `{ enabled: hallLiveEnabled({ HALL_LIVE_ENABLED: process.env.HALL_LIVE_ENABLED }), checkedAt }` and fixed TS2559 `ProcessEnv` strictness check.
- **Verification:** `GET /api/halls/availability` returns HTTP `200` (`{"enabled":true,...}`), eliminating all 404 console errors site-wide.

---

### Bug 5 — Missing `/archive/2025-attend.webp` in `ShowMoodSection.tsx`
- **Symptoms:** `ShowMoodSection` logged `404 /archive/2025-attend.webp` because `public/archive/` was purged during sample asset replacement.
- **Root Cause:** Stale path constant `IMAGE_RIGHT = "/archive/2025-attend.webp"` in `src/components/motion/ShowMoodSection.tsx`.
- **Fix:** Updated `IMAGE_RIGHT` to `"/images/events/event-08.webp"`.
- **Verification:** `ShowMoodSection` panels render both halves cleanly with zero failed image requests.

---

### Bug 6 — Jarring `"INITIALIZING AI GEEKS VIEW..."` Block in `src/app/loading.tsx`
- **Symptoms:** Captured `desktop-lite1` screenshot surfaced an intermediate `min-h-[60vh] bg-[#020813]` navy fallback banner with `"INITIALIZING AI GEEKS VIEW..."` above the footer during transition.
- **Root Cause:** Legacy App Router `src/app/loading.tsx` styled with an opaque navy panel contrasted sharply with `#000`/`#131313` summit surfaces and `MotionProvider`'s transition curtain.
- **Fix:** Simplified `src/app/loading.tsx` to an accessible transparent subtle container (`aria-busy="true"`, `sr-only`).

---

### Bug 7 — `VenueReveal` Campus Line SVG Alignment & SetState-in-Render Legacy File
- **Symptoms:** Old `DevFestBracketsBackground.tsx` triggered React `Cannot update Router while rendering` warnings on dev load, and `VenueReveal.tsx` carried upstream crop offsets specific to the original campus photo.
- **Root Cause:** Stale legacy homepage component + unaligned transform offsets.
- **Fix:** Replaced homepage with unified `HomeBody` + `BracketsField`; aligned `svgHostRef` transforms (`xPercent: 0, yPercent: 0, scaleX: 1, scaleY: 1, rotation: 0`) to match `1773x1167` `campus-lines.svg`; archived unreferenced `src/App.tsx`, `src/main.tsx`, `src/index.css`, `DevFestNavbar.tsx`, and legacy home components cleanly into `_archive/`.

---

### Bug 8 — React Hydration Mismatch on `#boot-lite-prompt` Under Slow Initial Load
- **Symptoms:** Next.js 16 dev overlay reported a hydration mismatch on `<div id="boot-lite-prompt">` showing `- style={{display:"flex"}}` when React hydrated after >4000ms.
- **Root Cause:** The pre-hydration inline `<script>` in `src/app/layout.tsx` toggled visibility via direct DOM mutation (`b.style.display='flex'` / `'none'`) on `<div id="boot-lite-prompt">` rather than using a root `html` class like `#boot-preloader` does.
- **Fix:** Moved visibility toggling to `document.documentElement.classList.add/remove('boot-lite-prompt-open')` paired with `html.boot-lite-prompt-open #boot-lite-prompt{display:flex}` in inline styles so `<div id="boot-lite-prompt">` remains attribute-identical between SSR and client hydration.
