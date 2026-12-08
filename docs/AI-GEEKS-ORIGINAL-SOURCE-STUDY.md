# AI GEEKS — Original Source Code Study & Baseline Audit

> **Phase:** Part 1–3 Controlled Source-Code Study (Pre-Approval Audit)
> **Workspace Root:** `c:\Users\Phanindra\OneDrive\Desktop\CODING PROJECTS\AI GEEKS`
> **Git Branch:** `main` | **HEAD Commit:** `6847800` | **Original Pre-DevFest-Overwrite Commit:** `8760e75`
> **Live Dev Server Inspected:** `http://localhost:3000/` (21+ inner routes + `/` full mode + `/?lite=1` desktop & mobile)

---

## A. Original & Current Application Architecture

### A.1 Core Stack (`package.json`)
- **Framework:** Next.js `^16.4.6` (App Router under `src/app/`, `next dev` running `16.5.0` Turbopack), React `^19.0.0`, React DOM `^19.0.0`.
- **Language:** TypeScript `^5.7.3` (`strict: true`, `@/* -> ./src/*`).
- **Styling:** Tailwind CSS `^4.3.5` (`@tailwindcss/postcss`), `clsx` `^2.1.1`, `tailwind-merge` `^3.0.1`, `src/styles/tokens.css`, `src/app/globals.css`.
- **Animation & 3D:** `three` `^0.185.1` (`@types/three` `^0.185.4`), `gsap` `^3.15.1`, `@gsap/react` `^2.1.2`, `lenis` `^1.3.28`, `framer-motion` `^12.4.7`, `lucide-react` `^0.475.0`.
- **Validation & Tooling:** `zod` `^4.6.7`, `fontkit` `^2.0.4`, `@opencode/cli` `^2.3.2`.
- **Build & Verification Scripts:** `npm run dev`, `npm run build`, `npm run start`, `npm run typecheck`, `npm run audit:site`, `npm run verify:clone`, `npm run verify:readme`, `npm run verify:admin`, `npm run verify:build`, `npm run verify:all`.

### A.2 Project Structure & Routing
- **Single source of routes (`src/lib/routes.ts`):**
  - `siteRoutes` (`inNav: true`): `/`, `/live`, `/agenda` (gated by `AGENDA_READY`), `/speakers`, `/events`, `/hackathon-showcase`, `/tickets`, `/memories`, `/games`.
  - `siteRoutes` (`inNav: false`): `/my-agenda`, `/forum`, `/team-portal`, `/team`, `/contact`, `/profile`.
  - `unlistedPublicRoutes`: `/tickets/select`, `/partner`, `/creators`, `/sponsor`, `/about`, `/join`, `/past-speakers`, `/gallery`, `/platforms`.
  - Additional routes in `src/app/`: `/admin`, `/admin/hackathons`, `/admin/hackathons/[id]`, `/admin/hackathons/[id]/[tab]`, `/admin/halls`, `/admin/users`, `/code-of-conduct`, `/coc`, `/settings`, `/signin`, `/socials`, `/llms.txt`, `/md/*`, `/event-agenda`, plus `/devfest/*` redirects in `next.config.mjs`.
- **Backend & Persistence:**
  - Zero-config Node file-backed runtime store (`src/lib/local-store.ts` -> `.data/aigeeks-runtime.json`) + `src/lib/hackathonEngine.ts` + `src/data/hackathonStore.ts`.
  - API routes under `src/app/api/`:
    - `admin/hackathons`, `admin/halls`, `admin/session-status`, `admin/users/role`
    - `auth/session`, `auth/[...nextauth]`
    - `content`, `content/[kind]`
    - `events`, `favorites`
    - `games/content`, `games/scores`, `games/scores/me`, `games/session`, `games/session/[action]`
    - `hackathon`, `halls`, `halls/availability`, `halls/dev`, `push/subscribe`
- **Authentication & RBAC:**
  - `src/auth.ts`: Cookie-based (`ag_session_uid`) zero-config local session resolver (`builder` / `organiser` demo or custom name/email) used by `/signin`, `/profile`, `/my-agenda`, `/games`, `/admin`.
  - `src/components/providers/InternalAccessProvider.tsx`: 7-role RBAC (`Super Administrator` down to `Public Visitor`) governing `/settings`, `/team-portal`, `/admin/hackathons`, and `x-ag-rbac-role` API checks.

---

## B. Existing Design System (Dual-System Split Observed)

A critical architectural finding from inspecting `src/styles/tokens.css`, `src/app/globals.css`, `src/app/layout.tsx`, and all 21+ routes is that **two separate visual design systems currently coexist**:

### B.1 System A — AI GEEKS Original Sky Metallic Glass Blue (`src/styles/tokens.css`)
Used by **14 community/hackathon routes** (`/about`, `/events`, `/past-speakers`, `/gallery`, `/forum`, `/team`, `/sponsor`, `/join`, `/platforms`, `/code-of-conduct`, `/settings`, `/team-portal`, `/admin/hackathons`, `/hackathon-showcase`):
- **Palette CSS Variables (`src/styles/tokens.css`):**
  - `--ag-bg-abyss`: `#020813` (primary dark canvas)
  - `--ag-bg-void`: `#051020` (secondary section canvas)
  - `--ag-bg-obsidian`: `#091B32` (card base)
  - `--ag-bg-cyber`: `#0F2744` (elevated glass surface)
  - `--ag-blue-imperial`: `#163B63`
  - `--ag-blue-sapphire`: `#2B6CB0`
  - `--ag-blue-azure`: `#4DA8DA`
  - `--ag-cyan-electric`: `#80D8FF`
  - `--ag-sky-frost`: `#C4EEFF`
  - `--ag-neutral-carbon`: `#16202C`
- **Gradients & Surfaces:**
  - `--ag-gradient-cta`: `linear-gradient(135deg, #80D8FF 0%, #4DA8DA 38%, #2B6CB0 78%, #163B63 100%)`
  - `--ag-gradient-card`: `linear-gradient(145deg, rgba(196, 238, 255, 0.08) 0%, rgba(77, 168, 218, 0.12) 28%, rgba(15, 39, 68, 0.75) 65%, rgba(5, 16, 32, 0.95) 100%)`
  - `--ag-gradient-text`: `linear-gradient(90deg, #C4EEFF 0%, #80D8FF 45%, #4DA8DA 100%)`
  - `.glass-panel`: `backdrop-filter: blur(20px) saturate(160%)`, `border: none`, `box-shadow: var(--ag-shadow-glass)`
  - `.ag-btn-primary`, `.ag-btn-secondary`, `.ag-badge-cyan`, `.ag-text-gradient`, `.ag-input-metallic`

### B.2 System B — GDG DevFest Chennai 2026 Theme (`src/app/globals.css` & `src/app/layout.tsx`)
Used by **Root shell (`layout.tsx`, `Header`, `HamburgerMenu`, `Footer`), Homepage (`/`), and 7 DevFest routes** (`/agenda`, `/speakers`, `/tickets`, `/games`, `/memories`, `/live`, `/socials`, plus `/partner`, `/creators`, `/contact`, `/profile`, `/signin`, `/my-agenda`):
- **Palette CSS Variables (`src/app/globals.css`):**
  - `--ink`: `color-mix(in srgb, #000, #ffffff calc(var(--theme) * 100%))` (`#000000` at `--theme: 0`)
  - `--paper`: `color-mix(in srgb, #f0f0f0, #000 calc(var(--theme) * 100%))` (`#f0f0f0` at `--theme: 0`)
  - `--orig-black`: `#131313` (lite mode backdrop `html.lite`)
  - `--surface` / `--surface-raised`: `color-mix(..., transparent 18%)` (0.82 opacity occluding cards)
  - **Google Core Colors:** `--blue: #4285f4`, `--green: #34a853`, `--yellow: #f9ab00`, `--red: #ea4335`, `--purple: #a136f7`, `--bronze: #cd7f32`
  - **Halftones & Pastels:** `--blue-halftone: #57caff`, `--blue-pastel: #c3ecf6`, `--green-pastel: #ccf6c5`, `--yellow-pastel: #ffe7a5`, `--red-pastel: #f8d8d8`, `--purple-pastel: #e2c0fd`
- **Typography (`src/app/layout.tsx` & `src/app/globals.css`):**
  - Currently loads `"Google Sans"` (`https://fonts.googleapis.com/css2?family=Google+Sans:opsz,wght@17..18,400..700&display=swap`) as `--font-sans` and `body` font-family.
  - Note: Original `8760e75` used `'Inter', system-ui, sans-serif`, while the AI GEEKS design standard specifies **Plus Jakarta Sans + JetBrains Mono** (currently `font-mono` falls back to browser default monospace because no JetBrains Mono font is loaded in `layout.tsx`).
- **Signature UI Controls:**
  - `.glow-btn`: 1.5px conic-gradient rotating border (`--red`, `--yellow`, `--green`, `--blue`) + `.glow-btn__corners` radial blooms + `.glow-btn--burst` press animation.

---

## C. Existing Component Inventory

| Component | Source File | Current Purpose | Current Condition | Action |
|---|---|---|---|---|
| `RootLayout` | `src/app/layout.tsx` | Root HTML shell, pre-paint `#intro-bridge`, `#boot-preloader`, providers, `Header`/`HamburgerMenu`/`Footer` | **Legacy DevFest Branding** (loads `Google Sans`, renders 4 Google-colored `#4285f4/#ea4335/#f9ab00/#34a853` dots in `#boot-preloader`, `bg-ink`) | **Refine** (load Plus Jakarta Sans + JetBrains Mono, rebrand `#boot-preloader` to AI GEEKS palette & mascot handoff, unify `#020813` base) |
| `Header` | `src/components/Header.tsx` | Lite-mode (`html.lite`) pill navbar + mobile `<details>` menu | **Complete (Lite Nav)**; styled with `--surface` / `--paper` / `bg-red` dot | **Refine** tokens to match AI GEEKS sky-metallic surface while keeping `.nav-lite-only` contract |
| `HamburgerMenu` | `src/components/HamburgerMenu.tsx` | Full-mode circular `clip-path` drawer + top bar (`glow-btn`) | **Complete (Full Nav)**; uses 4-color `.glow-btn`; top-left home spacer invisible (`opacity-0`) on `/` | **Refine** `.glow-btn` palette to AI GEEKS sky-cyan/cobalt accents |
| `Footer` & `FooterLogo` & `FooterBrackets` | `src/components/Footer.tsx`, `FooterLogo.tsx`, `FooterBrackets.tsx` | Brand lockup (`{ AI Geeks } Chennai`), 6 social `GlowButton`s, legal links, `LiteToggle` | **Legacy DevFest Brackets** (`FooterBrackets` draws yellow DevFest brackets `--yellow`; `BracketsField` settles amber brackets onto `#footer-logo`) | **Refine** (remove DevFest brackets if replaced or re-skin to AI GEEKS metallic blue, keep `LiteToggle` & updated social URLs) |
| `Navbar` & `layout/Footer` | `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx` | Original `8760e75` sticky marquee navbar & Napier Bridge 2-col footer | **Unused / Legacy** (not mounted in `layout.tsx`; `layout/Footer.tsx` had `chennaireact` URLs just updated for the 4 socials) | **Investigate / Preserve on disk** (do not delete without approval; keep unmounted so no duplicate nav/footer) |
| `FluidCustomCursor` & `SmoothScrollProvider` & `PageTransitionWrapper` | `src/components/layout/FluidCustomCursor.tsx`, `src/components/providers/SmoothScrollProvider.tsx`, `PageTransitionWrapper.tsx` | Original `8760e75` cursor & Lenis wrapper | **Unused / Legacy** (superseded by `MotionProvider.tsx`) | **Leave untouched / unmounted** (prevents duplicate Lenis instances) |
| `HomeBody` | `src/components/motion/HomeBody.tsx` | Homepage section orchestrator (`BracketsField` + 10 sections) | **Complete Structure**, mixed DevFest/AI GEEKS visuals | **Refine** (integrate 3D Mascot intro/section, unify theme colors, preserve `CommunityHackathonBridge` & scroll cues) |
| `Loader` | `src/components/motion/Loader.tsx` | Full-screen white intro overlay: 4 Google dots bounce -> spiral morph into Google `> <` brackets -> hole-mask zoom | **Legacy Google/DevFest Branding** (white `#fff` screen + 4 Google colors + `> <` brackets) | **Replace intro visual** (keep asset-loading/slow-prompt/escape mechanics, replace Google symbol/white screen with `#020813` + original 3D AI GEEKS Digital Explorer mascot reveal) |
| `HeroSection` / `HeroMotion` / `CurvedMarqueeHero` | `src/components/motion/HeroSection.tsx`, `HeroMotion.tsx`, `CurvedMarqueeHero.tsx` | Photo hallway flythrough -> Three.js curved marquee + 3D `AI Geeks Chennai` text | **Complete Motion**, contains `GOOGLE_RED = 0xea4335` on `"ai"` of Chennai | **Refine** (`GOOGLE_RED` -> AI GEEKS electric cyan `#80d8ff` / `#4da8da`, preserve 3D text & Tamil `"சென்னை"` flip) |
| `StaticHero` | `src/components/motion/StaticHero.tsx` | Lite / reduced-motion / SSR / ErrorBoundary hero | **Complete** | **Preserve / Refine** palette alignment |
| `BracketsField` | `src/components/motion/BracketsField.tsx` | Fixed `z-0` Three.js extruded `left_bracket.svg` / `right_bracket.svg` cycling `[0x4285f4, 0xea4335, 0xf9ab00, 0x34a853]` | **Legacy DevFest Brackets & Google Colors** | **Refine** (re-theme palette to AI GEEKS metallic blues `#163B63`, `#2B6CB0`, `#4DA8DA`, `#80D8FF`, `#C4EEFF` or replace brackets with AI Geeks geometric shapes to remove DevFest brackets) |
| `ReadySection` & `SeeYouThereSection` | `src/components/motion/ReadySection.tsx`, `SeeYouThereSection.tsx` | `SplitText` line-mask wipe reveals | **Complete**, uses `bg-yellow` (`#f9ab00`) wipe bars | **Refine** wipe bar color to AI GEEKS `--ag-cyan-electric` / `--ag-blue-azure` |
| `ExpectShowcase` | `src/components/motion/ExpectShowcase.tsx` | Horizontal scroll-scrubbed GSAP track + `ExpectCarousel` fallback | **Complete** | **Preserve** (align surface colors) |
| `VenueReveal` & `ParticleCover` | `src/components/motion/VenueReveal.tsx`, `ParticleCover.tsx` | `DrawSVGPlugin` campus line-art -> photo -> `--theme` scrub -> particle vortex overlay | **Complete** (complex ScrollTrigger pin + Lenis lock) | **Refine carefully** (unify `--page-bg` settled color to `#020813` instead of `#000` if global dark canvas shifts to `#020813`, preserve pin math) |
| `MoodSection` & `ShowMoodSection` | `src/components/motion/MoodSection.tsx`, `ShowMoodSection.tsx` | Scrubbed marquee + diagonal `clip-path` split (`Speak & Demo` / `Hack & Compete`) | **Complete** | **Preserve / Refine** colors |
| `CommunityHackathonBridge` | `src/components/CommunityHackathonBridge.tsx` | Homepage bridge to `/hackathon-showcase`, `/team-portal`, `/admin/hackathons`, `/forum`, `/team`, `/events` | **Complete** | **Refine** card surface to `.glass-panel` / `#091B32` consistency |
| `SponsorsSection` & `PartnersMarquee` | `src/components/SponsorsSection.tsx`, `PartnersMarquee.tsx` | Sample sponsor tiers & partner marquee | **Complete** | **Preserve** |
| `DevFestPillars` & `DevFestAgenda` & `DevFestBadgeStudio` | `src/components/events/DevFestPillars.tsx`, `DevFestAgenda.tsx`, `src/components/DevFestBadgeStudio.tsx` | Rendered on `/events` | **Legacy Copy** (`DevFestPillars` heading says `"About DevFest."` & `"GDG Chennai"`; `DevFestBadgeStudio` works) | **Refine** copy in `DevFestPillars.tsx` to AI GEEKS Chennai |
| `AdminHackathonsConsole` & `HackathonControlCenter` & `HackathonLeaderboard` | `src/components/admin/AdminHackathonsConsole.tsx`, `src/components/hackathon/HackathonControlCenter.tsx`, `src/components/events/HackathonLeaderboard.tsx` | Full hackathon lifecycle, problem locks, RBAC, analytics, certificates | **Complete & Operational** | **Preserve 100%** |
| `AgendaBoard`, `AgendaList`, `AgendaTrackTabs`, `SpeakerWall`, `TicketsList`, `TicketSelector`, `GamesHub`, `HallLive` | `src/components/...` | Summit schedules, speakers, tickets, 4 mini-games, live hall status | **Operational, DevFest Visual Theme** (`AgendaTrackTabs` clips first/last tab on `/agenda` at 1440px) | **Refine** styling to AI GEEKS palette + fix `/agenda` tab clipping |
| `CommandPalette` | `src/components/layout/CommandPalette.tsx` | `Cmd+K` / `Ctrl+K` global search across routes, events, speakers, forum | **Complete** | **Preserve** |

---

## D. Existing Route Inventory (All Verified Live at `http://localhost:3000`)

| Route | Existing Implementation | Functionality | Visual Condition | Required Action |
|---|---|---|---|---|
| `/` | `src/app/page.tsx` -> `HomeBody` (`BracketsField` + 10 motion/bridge sections) | Loads full 3D WebGL (`?lite=0`) & static (`?lite=1`); 0 broken imgs; **2 console errors** (`Uncaught (in promise) Object`) | **Mixed / Legacy Intro**: Google 4-color dots + `> <` brackets intro, `#000` DevFest theme | **Refine**: Replace Google intro symbol with 3D AI GEEKS Digital Explorer mascot; align `#020813` sky-blue palette; fix console error |
| `/about` | `src/app/about/page.tsx` | Static/client info, stats, 3 pillars, 4 FAQs | **Complete** (`#020813` navy sky-blue glassmorphism) | **Preserve** (unify global header/footer shell around it) |
| `/events` | `src/app/events/page.tsx` | Luma events filter, `DevFestPillars`, `DevFestAgenda`, `DevFestBadgeStudio`, `HackathonLeaderboard`, `HackathonControlCenter` | **Needs refinement**: `#020813` theme, but `DevFestPillars` says `"About DevFest."`; **2 console errors** | **Refine**: Rebrand `DevFestPillars` copy to AI GEEKS, fix console errors, preserve all functionality |
| `/past-speakers` | `src/app/past-speakers/page.tsx` | 40 speakers directory, search, topic filter, gallery/list toggle | **Complete** (`#020813` navy sky-blue) | **Preserve** (add label/id a11y attributes on search input) |
| `/gallery` | `src/app/gallery/page.tsx` | Photo & video sliders + lightbox modal | **Complete** (`#020813` navy sky-blue) | **Preserve** |
| `/forum` | `src/app/forum/page.tsx` | Category filters, thread detail, create thread, replies, upvotes | **Complete** (`#020813` navy sky-blue) | **Preserve** (add form `id`/`label` a11y) |
| `/team` | `src/app/team/page.tsx` | 17-member core team grid + department filters | **Complete** (`#020813` navy sky-blue) | **Preserve** |
| `/sponsor` | `src/app/sponsor/page.tsx` | Sponsor tiers, inquiry modal, Speaker CFP application form | **Complete** (`#020813` navy sky-blue) | **Preserve** (add form `id`/`label` a11y) |
| `/join` | `src/app/join/page.tsx` | 3-step onboarding checklist, category filters, copy/join cards | **Complete** (`#020813` navy sky-blue); newly updated Discord/YT/IG/LI copy | **Preserve** |
| `/platforms` | `src/app/platforms/page.tsx` | Searchable directory of event/campus & social/dev platforms | **Complete** (`#020813` navy sky-blue) | **Preserve** |
| `/socials` | `src/app/socials/page.tsx` | Social link-in-bio hub reading `SOCIAL_LINKS` | **Needs refinement**: uses `var(--ag-*)` on `#131313` DevFest backdrop | **Refine** backdrop to `#020813` consistency |
| `/code-of-conduct` (+ `/coc`) | `src/app/code-of-conduct/page.tsx` | Community CoC, photo mosaic, reporting contacts | **Complete** (`#020813` navy sky-blue) | **Preserve** |
| `/settings` | `src/app/settings/page.tsx` | RBAC role switcher, module links, website access policy toggles | **Complete** (`#020813` navy sky-blue) | **Preserve** (add form `id`/`label` a11y) |
| `/team-portal` | `src/app/team-portal/page.tsx` | 12-stage hackathon lifecycle, problem lock/transfer, team roster | **Complete** (`#020813` navy sky-blue) | **Preserve** (add form `id`/`label` a11y) |
| `/admin/hackathons` (+ `[id]/[tab]`) | `src/app/admin/hackathons/page.tsx` | RBAC-gated hackathon command console, analytics, submissions, Core Team CMS | **Complete** (`#020813` navy sky-blue) | **Preserve 100%** |
| `/hackathon-showcase` | `src/app/hackathon-showcase/page.tsx` | Live hackathon leaderboard & podium | **Needs minor a11y**: missing `<h1>` (`h1: null`), `#020813` theme | **Refine** (add accessible `<h1>`, preserve leaderboard) |
| `/agenda` (+ `/my-agenda`) | `src/app/agenda/page.tsx` | Multi-track schedule (`AgendaBoard` 3D columns / `AgendaList`), `AgendaTrackTabs` | **Needs refinement**: `#131313` DevFest theme; left/right clipping on `AgendaTrackTabs` at 1440px; **2 console errors** | **Refine**: Fix `AgendaTrackTabs` padding/mask clipping, align `#020813` sky-blue surfaces, fix console error |
| `/speakers` (+ `/speakers/[slug]`) | `src/app/speakers/page.tsx` | 29 speakers `SlotGrid` + individual profile pages | **Needs refinement**: `#131313` DevFest theme + `Frame` halftone panels | **Refine** surface tokens to AI GEEKS palette |
| `/tickets` (+ `/tickets/select`) | `src/app/tickets/page.tsx` | 3D fanned event deck (`TicketsList`) + torn pass selector (`TicketSelector`) | **Needs refinement**: `#131313` DevFest theme | **Refine** surface tokens to AI GEEKS palette |
| `/games` | `src/app/games/page.tsx` | Jigsaw, Crossword, Memory Matrix, Speed Typer + server-scored leaderboard | **Needs refinement**: `#131313` DevFest theme | **Refine** surface tokens to AI GEEKS palette; preserve server scoring |
| `/memories` | `src/app/memories/page.tsx` | `MemoriesHallway` 3D Z-axis archive explorer + year grids | **Needs refinement**: `#131313` DevFest theme | **Refine** backdrop to `#020813` |
| `/live` | `src/app/live/page.tsx` | Real-time hall occupancy grid (`HallLive`) | **Needs refinement**: `#131313` DevFest theme | **Refine** surface tokens |
| `/partner`, `/creators`, `/contact`, `/signin`, `/profile` | `src/app/*/page.tsx` | Partnership, creators, contact, local demo sign-in, profile | **Needs refinement**: `#131313` DevFest theme (`SignInButton` uses `bg-blue`) | **Preserve auth/data**, align tokens to AI GEEKS palette |

---

## E. Existing Animation Inventory

- **Libraries Installed:** `gsap` `3.15.1` (with `ScrollTrigger`, `SplitText`, `DrawSVGPlugin`, `CustomEase`), `@gsap/react` `2.1.2`, `lenis` `1.3.28`, `three` `0.185.1`, `framer-motion` `12.4.7`.
- **Smooth Scrolling & Route Transitions (`src/components/motion/MotionProvider.tsx`):**
  - Single root `Lenis` instance (`autoRaf: false`, `syncTouch: true`), driven by `gsap.ticker.add((time) => instance?.raf(time * 1000))` and synced via `instance.on("scroll", ScrollTrigger.update)`.
  - Skipped entirely under `shouldUseStaticBaseline()` (`?lite=1` or `prefers-reduced-motion: reduce`).
  - Route transition curtain (`EASE_CURTAIN`) resets scrubbed `<html>` CSS properties (`--theme`, `--page-bg`, `--brackets-opacity`).
- **3D & WebGL Scenes:**
  - `BracketsField.tsx`: Dynamic `import("three")` + `SVGLoader`; scroll-only rendering (no RAF clock); extrudes `left_bracket.svg` & `right_bracket.svg`; settles onto `#footer-logo`.
  - `CurvedMarqueeHero.tsx`: Dynamic `import("three")` + `FontLoader` + `TextGeometry`; custom GLSL parabolic bend shader on 8 curved photo planes; 3D `"AI Geeks Chennai"` with Tamil `"சென்னை"` flip (`noto-sans-tamil-chennai.typeface.json`); IntersectionObserver pauses RAF when offscreen; 65deg scroll coin-flip tilt.
- **GSAP ScrollTrigger & Timeline Sections:**
  - `usePhotoHallway.ts`: Scrubbed proxy tween driving 3D perspective corridor (`HeroMotion` & `MemoriesHallway`).
  - `ReadySection.tsx` & `SeeYouThereSection.tsx`: `SplitText` (`type: "lines", mask: "lines"`) + `scaleX` cover wipe reveal.
  - `ExpectShowcase.tsx`: Pinned horizontal track (`?lite=0`) / `ExpectCarousel` (`?lite=1`).
  - `VenueReveal.tsx`: `DrawSVGPlugin` 75-path sketch -> photo bloom -> Lenis-locked `"Location"`/`"Save the Date"` swap -> `ParticleCover` 2D canvas overlay.
  - `MoodSection.tsx`: Pinned horizontal scroll-scrubbed marquee resetting `--theme: 0`.
  - `ShowMoodSection.tsx`: Diagonal CSS `clip-path` split (`seamCalc()` helper).
- **GPU & Accessibility Gating (`src/lib/gpu.ts`, `src/lib/motion-prefs.ts`):**
  - `hasHardwareGpu()` detects SwiftShader/WARP/llvmpipe and disables `force3D`, `will-change`, MSAA, and caps DPR at `1`.
  - `shouldUseStaticBaseline()` gates all motion paths cleanly.

---

## F. Existing Mascot and Intro Inventory

1. **Current Intro Implementation (`src/app/layout.tsx` + `src/components/motion/Loader.tsx`):**
   - `layout.tsx` lines 66–105: Full-screen white `#boot-preloader` (`background: #fff`) with **4 Google-colored bouncing dots** (`#4285f4`, `#ea4335`, `#f9ab00`, `#34a853`).
   - `Loader.tsx` lines 51–57 & 266–291: Takes over the white field, runs the 4 Google dots through a 2.6s spiral orbit into the **Google Developer `< >` brackets** (`RED`, `BLUE`, `YELLOW`, `GREEN`), then punches a `buildHoleMask` cutout to zoom into the photo hallway.
   - **Verified visually** in live browser screenshots `steps/33/media_0.png` and `steps/50/media_0.png`.
2. **Existing AI GEEKS Mascot Assets on Disk:**
   - `public/images/brand/aigeeks-3d-mascot.png` and `public/images/brand/aigeeks-3d-mascot.svg` (2D raster/SVG only; not a rigged 3D GLB model).
   - `public/images/brand/aigeeks-logo.svg` and `public/brand-assets/aigeeks-logo-wo-brackets-dark.svg`.
3. **Historical Mascot Code in Git (`8760e75`, deleted in `1c525c3`):**
   - `8760e75:src/components/home/DevFestBot3DMascot.tsx` (599 lines) + `MascotPlaygroundSection.tsx` (214 lines) implemented an interactive CSS-3D-tilting SVG/DOM robot (`DEVFESTBOT V2.4`) with pointer gaze tracking, Web Audio chimes, and 5 mood states (`idle`, `excited`, `thinking`, `celebrate`, `sleep`). It was **not** a Three.js WebGL 3D mesh/GLB character.
4. **3D Authoring Tooling Check:**
   - `three` (`^0.185.1`) and `@types/three` (`^0.185.4`) are already installed in `package.json`.
   - **Blender is NOT installed** on this Windows system (`Get-Command blender` failed and `C:\Program Files\Blender Foundation` does not exist).
   - Therefore, per Part 5.3 & Rule 4, we must explicitly report that Blender is unavailable to create an `.blend` file locally, and propose a **genuine Three.js 3D WebGL procedural character prototype** (multi-part articulated 3D geometry, PBR `MeshStandardMaterial` / `MeshPhysicalMaterial`, emissive ice-cyan `#80D8FF`/`#C4EEFF` visor/core, studio lighting, `THREE.AnimationMixer` / procedural skeletal clips for all 10 required animations, optional `GLTFExporter` export to `public/mascot/models/ai-geeks-mascot.glb`), clearly labeled as a Three.js procedural 3D prototype rather than a Blender `.blend` sculpt.

---

## G. Source Code Differences (`8760e75` vs `1c525c3` vs `6847800` vs Working Tree)

1. **`8760e75` (Original AI GEEKS Platform, Nov 24, 2026):**
   - Pure `#020813` Dark & Light Sky Metallic Glass Blue (`src/styles/tokens.css`).
   - `layout.tsx` used `SmoothScrollProvider`, `Navbar` (top ticker + glassmorphic pill), `CommandPalette`, `FluidCustomCursor`, `Footer` (Napier Bridge SVG + 2-column socials).
   - `page.tsx` rendered 14 `src/components/home/*` sections (`ChennaiReactParallaxHero`, `MascotPlaygroundSection`, `DevFestBot3DMascot`, `InteractiveStickers`, `UpcomingEvents`, `DevFestFeaturedSpeakers`, `CommunityExplorer`, `MetroCrossing`, `AceternitySocialMarquee`, `VitStyleTeamSection`, `DevFestSponsorsShowcase`, `ContributionAndPartners`, `DevFestBracketsBackground`).
2. **`8e0d54e` -> `1c525c3` -> `6847800` (DevFest Chennai 2026 Port & HEAD):**
   - Replaced `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`, and deleted 14 `src/components/home/*` files, installing `devfest26-web`'s `HomeBody`, `Loader`, `BracketsField`, `CurvedMarqueeHero`, `VenueReveal`, `Header`, `HamburgerMenu`, `Footer`, and 12 DevFest routes (`/agenda`, `/speakers`, `/tickets`, `/games`, `/memories`, `/live`, etc.).
   - Preserved `src/styles/tokens.css`, all 14 AI GEEKS community/hackathon routes, `hackathonEngine.ts`, `hackathonStore.ts`, and API routes intact, adding `CommunityHackathonBridge.tsx` on `/`.
   - **Unintended regressions introduced by `1c525c3`:**
     - Left Google 4-color `#boot-preloader` and Google `> <` brackets `Loader.tsx` on `/`.
     - Left `BracketsField.tsx` and `FooterBrackets.tsx` using DevFest brackets + Google colors (`#4285f4`, `#ea4335`, `#f9ab00`, `#34a853`).
     - Left `GOOGLE_RED` on `"ai"` in `CurvedMarqueeHero.tsx` and `Google Sans` font in `layout.tsx`.
     - Created a visible theme split between `#000`/`#131313` DevFest pages and `#020813` AI GEEKS pages.
     - Left `AgendaTrackTabs` clipping on `/agenda`, missing `<h1>` on `/hackathon-showcase`, `"About DevFest."` copy in `DevFestPillars.tsx`, and `2` unhandled promise rejections (`Uncaught (in promise) Object`) on `/`, `/?lite=1`, `/events`, and `/agenda`.
3. **Current Uncommitted Working Tree (User-Requested Social Updates):**
   - 5 files modified (`src/app/socials/page.tsx`, `src/components/layout/Footer.tsx`, `src/data/communityData.ts`, `src/data/platformsData.ts`, `src/site.config.ts`) updating Discord, YouTube, Instagram, and LinkedIn URLs/handles/descriptions. Must be preserved untouched.
