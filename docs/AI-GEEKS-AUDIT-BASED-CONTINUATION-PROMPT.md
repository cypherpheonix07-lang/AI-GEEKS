# AI GEEKS — Audit-Based Continuation Prompt (Implementation Blueprint)

> **Status:** Generated from verified source study (`docs/AI-GEEKS-ORIGINAL-SOURCE-STUDY.md`), GDG reference mapping (`docs/GDG-REFERENCE-TECHNIQUE-MAPPING.md`), requirement mapping (`docs/PREVIOUS-PROMPT-REQUIREMENT-MAPPING.md`), and live inspection of `http://localhost:3000`.
> **Approval Gate:** Do not execute code edits until the user approves this plan.

---

## 1. Mission & Strict Boundaries

Complete the AI GEEKS Chennai platform by:
1. Unifying the visual design system onto AI GEEKS' existing **Dark & Light Sky Metallic Glass Blue (`#020813`–`#C4EEFF`)** + **Plus Jakarta Sans + JetBrains Mono** typography without rebuilding the website or breaking working pages.
2. Removing the decorative **Google 4-color dots, Google `> <` brackets morph, `GOOGLE_RED`, and DevFest `{ }` bracket branding** from the intro, backdrop, and footer.
3. Implementing an **original 3D AI GEEKS "Digital Explorer" mascot** in Three.js (`src/components/mascot/`) with PBR materials, metallic sky-blue & ice-cyan styling, 10 animation clips, intro integration, and scroll/lite/reduced-motion fallbacks (explicitly noting Blender is not installed on this system, so a Three.js procedural 3D character + GLB export script is built as the verified runtime implementation).
4. Fixing the verified defects found in live QA: `2` unhandled promise rejections (`Uncaught (in promise) Object`) on `/`, `/?lite=1`, `/events`, `/agenda`; `/agenda` `AgendaTrackTabs` edge clipping; `DevFestPillars.tsx` legacy `"About DevFest."` copy; missing `<h1>` on `/hackathon-showcase`; and minor form `id`/`label` accessibility warnings.

---

## 2. Exact Files That MUST NOT Be Changed (Zero-Regression Protected List)

- **Backend, Auth, RBAC & Stores:** `src/auth.ts`, `src/lib/hackathonEngine.ts`, `src/data/hackathonStore.ts`, `src/lib/local-store.ts`, `src/lib/game-rules.ts`, `src/lib/game-sessions.ts`, `src/lib/leaderboard.ts`, `src/lib/admin.ts`, `src/lib/hall-availability.ts`, `src/app/api/**`, `src/components/providers/InternalAccessProvider.tsx`.
- **User's Current Uncommitted Social Updates:** `src/data/communityData.ts`, `src/data/platformsData.ts`, `src/app/socials/page.tsx`, `src/site.config.ts` (keep the newly updated Discord, YouTube, Instagram, and LinkedIn links/descriptions intact; only add `uiCopy` keys if non-breaking), `src/components/layout/Footer.tsx`.
- **Operational Inner Routes & Consoles (Preserve Functionality 100%):** `src/app/admin/**`, `src/components/admin/AdminHackathonsConsole.tsx`, `src/app/team-portal/page.tsx`, `src/components/hackathon/**`, `src/app/about/page.tsx`, `src/app/past-speakers/page.tsx`, `src/app/gallery/page.tsx`, `src/app/forum/page.tsx`, `src/app/team/page.tsx`, `src/app/sponsor/page.tsx`, `src/app/join/page.tsx`, `src/app/platforms/page.tsx`, `src/app/code-of-conduct/page.tsx`, `src/app/settings/page.tsx`.
- **Core Scroll/GPU Infrastructure:** `src/components/motion/MotionProvider.tsx` (except resetting to `#020813` default if needed), `src/components/motion/usePhotoHallway.ts`, `src/lib/gpu.ts`, `src/lib/motion-prefs.ts`, `src/components/layout/CommandPalette.tsx`.
- **Unused Legacy Files on Disk:** Do NOT delete `src/components/layout/Navbar.tsx`, `src/components/layout/FluidCustomCursor.tsx`, `src/components/providers/SmoothScrollProvider.tsx`, `src/components/providers/PageTransitionWrapper.tsx` without explicit user approval; simply leave them unmounted.

---

## 3. Exact Files Planned for Creation & Modification

### 3.1 New Files to Create (Original 3D Mascot Module)

| File Path | Purpose | Validation |
|---|---|---|
| `src/components/mascot/DigitalExplorerModel.ts` | Three.js procedural 3D builder for **AI GEEKS — The Digital Explorer**: articulated head/visor, expressive LED eyes & brows, antenna beacon, torso core with subtle circuit trim, articulated arms/hands, thruster/base ring; PBR `MeshStandardMaterial` (`#091B32` navy chassis, `#4DA8DA` metallic sky-blue armor, `#80D8FF`/`#C4EEFF` emissive visor/core), procedural `AnimationClip`s (`Idle`, `Blink`, `Wave`, `LookAround`, `Think`, `Point`, `Celebrate`, `Turn`, `IntroReveal`, `ScrollTransition`) + clean resource disposal. | `tsc --noEmit` + Three.js WebGL render check in Chrome |
| `src/components/mascot/MascotStage.tsx` | Dynamic Three.js canvas component (`ssr: false` / dynamic `import("three")`), gated by `gpuQuality()` & `shouldUseStaticBaseline()`, studio 3-point lighting, pointer gaze tilt, `IntersectionObserver` pause when offscreen, `AnimationMixer` state machine, and static fallback `<Image src="/images/brand/aigeeks-3d-mascot.png" />` under `?lite=1` / reduced-motion / software-GL failure. | Desktop + mobile + `?lite=1` + reduced-motion browser test |
| `scripts/export-mascot-glb.mjs` (optional if approved) | Node/Three.js `GLTFExporter` script exporting `public/mascot/models/ai-geeks-mascot.glb` from the shared geometry spec (clearly documented as procedural Three.js export since Blender is unavailable). | Generates valid `.glb` loaded cleanly by `GLTFLoader` |
| `docs/mascot-design-spec.md`, `docs/mascot-model-hierarchy.md`, `docs/mascot-animation-spec.md`, `docs/mascot-asset-pipeline.md` | Complete 3D mascot specification, bone/node hierarchy, 10 animation clip timelines, and Blender-replacement instructions. | Documentation review |

---

### 3.2 Surgical Modifications to Existing Files

#### File 1: `src/app/layout.tsx`
- **Current implementation:** Loads `Google Sans` (`GOOGLE_SANS_CSS`), renders `#boot-preloader` on `#fff` with 4 Google-colored dots (`#4285f4`, `#ea4335`, `#f9ab00`, `#34a853`), sets `themeColor: "#000000"`.
- **Problem identified:** Google branding in pre-paint loader and Google Sans typography instead of AI GEEKS `#020813` + Plus Jakarta Sans + JetBrains Mono.
- **Required modification:** Load `Plus_Jakarta_Sans` (`--font-jakarta`) and `JetBrains_Mono` (`--font-jetbrains`) via `next/font/google` (or font stylesheet); update `#boot-preloader` background to `#020813`, replace 4 Google dots with an AI GEEKS sky-cyan orbital/pulse preloader mark (`#80D8FF`, `#4DA8DA`, `#2B6CB0`, `#C4EEFF`) and dark-surface `#boot-lite-prompt`; set `themeColor: "#020813"`.
- **Expected result:** First paint matches `#020813` AI GEEKS identity with zero Google dots flash.
- **Dependencies:** `next/font/google` (built into Next.js 16).
- **Regression risks:** Hydration mismatch if `#intro-bridge` inline script or `#boot-preloader` CSS selectors (`html.no-boot`, `html.boot-done`, `html.lite`) are altered. Keep selector IDs/classes identical.
- **Validation:** Hard reload `/` in Chrome; verify `#boot-preloader` appears in `#020813` sky-blue and dismisses cleanly when `boot-done` is added.

#### File 2: `src/app/globals.css`
- **Current implementation:** Defines `--black: #000`, `--orig-black: #131313`, `--ink` (`#000`), `--paper` (`#f0f0f0`), Google 4-color core tokens (`--blue: #4285f4`, `--green: #34a853`, `--yellow: #f9ab00`, `--red: #ea4335`), `--font-sans: "Google Sans"`, `.glow-btn` 4-color conic gradient, `.agenda-track-tabs` overflow/fade rules.
- **Problem identified:** Creates visual clash with `src/styles/tokens.css` (`#020813`, `#051020`, `#091B32`, `#4DA8DA`, `#80D8FF`, `#C4EEFF`); DevFest utility routes render `#131313` instead of `#020813`/`#051020`; `.agenda-track-tabs` clips first/last tab on `/agenda`.
- **Required modification:**
  1. Set `--black: #020813` and `--orig-black: #051020` so `var(--ink)` and `var(--page-bg)` resolve to AI GEEKS `#020813`/`#051020` across all routes.
  2. Map `--font-sans` to `var(--font-jakarta), "Plus Jakarta Sans", system-ui, sans-serif` and `--font-mono` to `var(--font-jetbrains), "JetBrains Mono", monospace`.
  3. Update `.glow-btn` conic border & radial corner blooms to AI GEEKS sky-metallic cyan/cobalt (`#80D8FF`, `#4DA8DA`, `#2B6CB0`, `#C4EEFF`) while keeping the exact `mask-composite: exclude` ring architecture and `--glow-angle` rotation.
  4. Re-map `--blue`, `--blue-pastel`, `--surface`, `--surface-raised` accents cleanly onto `#2B6CB0` / `#4DA8DA` / `#80D8FF` / `#C4EEFF` / `#091B32` (preserving >= 4.5:1 AA text contrast).
  5. Fix `.agenda-track-tabs` horizontal padding/overflow so `"AI Keynotes"` and `"Workshops"` do not clip at `1440px`.
  6. Keep standard `backdrop-filter` rules free of duplicate `-webkit-backdrop-filter` conflicts per `devfest26-web` CSS build note.
- **Expected result:** Unified `#020813` AI GEEKS aesthetic across `/` and all 21+ inner routes; clean `/agenda` tabs.
- **Regression risks:** `VenueReveal` `--theme` interpolation (`color-mix`) or `Button` contrast on solid blue fills. Test contrast on `Button.tsx` and `VenueReveal`.
- **Validation:** `npm run build` + visual check on `/`, `/?lite=1`, `/agenda`, `/tickets`, `/games`, `/events`, `/team-portal`.

#### File 3: `src/components/motion/Loader.tsx`
- **Current implementation:** White `#fff` fullscreen overlay morphing 4 Google dots into Google 4-color `> <` DevFest brackets, then punching a `buildHoleMask` cutout into the hallway.
- **Problem identified:** Explicitly displays the decorative Google/DevFest symbol requested to be removed.
- **Required modification:** Replace the white field + 4 Google dots + `> <` SVG morph with an `#020813` atmospheric intro stage hosting `<MascotStage mode="intro" />` (the 3D Digital Explorer mascot performing `IntroReveal` -> `Wave` -> `Idle`), followed by AI GEEKS branding + `"Enter AI Geeks Experience →"` (`RollingText`) + `"Switch to Fast Lite View →"`, transitioning cleanly via radial scale/fade into `HeroMotion`'s hallway/hero while preserving `loadingComplete`, `playIntro`, `slowLoad`, `onEnter`, `onReveal`, `onDismiss`, `aria-busy`, and `INTRO_SEEN_KEY` contracts.
- **Expected result:** Original 3D Digital Explorer mascot leads the first-visit intro with zero Google/DevFest symbol.
- **Dependencies:** `MascotStage.tsx`, `useAssetsLoaded.ts`.
- **Regression risks:** Scroll-lock (`overflow: hidden`, `lenisRef.current?.stop()`) not releasing if mascot load stalls. Mitigate via `useAssetsLoaded` budget + `onDismiss` escape hatch.
- **Validation:** Clear `sessionStorage`, load `/`, verify 3D mascot intro plays, click Enter CTA, verify scroll unlocks and hero settles.

#### File 4: `src/components/motion/HeroMotion.tsx` & `src/components/motion/HomeBody.tsx`
- **Current implementation:** `HeroMotion` orchestrates `Loader` -> `usePhotoHallway` -> `CurvedMarqueeHero`; `HomeBody` renders `BracketsField` + 10 sections (`CommunityHackathonBridge` included).
- **Problem identified:** `HomeBody` lacks an interactive scroll-linked / post-hero beat showcasing the 3D Digital Explorer mascot's `ScrollTransition` & interactive mood states (`Think`, `Point`, `Celebrate`, `Wave`) inside the `#020813` experience.
- **Required modification:**
  - Integrate `<MascotStage mode="showcase" />` cleanly into `HomeBody` (or beside hero/showcase with `SectionBoundary` + `StaticHero`/poster fallback) so the 3D Digital Explorer responds to scroll (`ScrollTransition`) and user mood triggers without creating duplicate `Lenis` or competing RAF loops.
  - Update `CommunityHackathonBridge.tsx` surface styling from generic `border-paper/10 bg-surface` to match `.glass-panel` `#091B32`/`#0F2744` consistency while keeping all links/data intact.
- **Expected result:** Cohesive `#020813` homepage preserving `CurvedMarqueeHero`, `ReadySection`, `ExpectShowcase`, `VenueReveal`, `MoodSection`, `ShowMoodSection`, `CommunityHackathonBridge`, `SponsorsSection`, `PartnersMarquee`, `SeeYouThereSection` + live 3D Digital Explorer mascot.
- **Validation:** Full scroll walkthrough from top to footer at `1440px` and `390px`, plus `?lite=1`.

#### File 5: `src/components/motion/CurvedMarqueeHero.tsx`
- **Current implementation:** Extrudes 3D `"AI Geeks Chennai"` with `GOOGLE_RED = 0xea4335` on `"ai"` of Chennai.
- **Problem identified:** Uses Google Red accent instead of AI GEEKS cyan/azure.
- **Required modification:** Change `GOOGLE_RED` constant to AI GEEKS electric cyan (`0x80d8ff` / `0x4da8da`) so the `"ai"` highlight in `"Chennai"` glows in AI GEEKS brand cyan; preserve curved shader, Tamil `"சென்னை"` flip, and 65deg scroll tilt.
- **Validation:** Visual check of 3D hero title at `http://localhost:3000`.

#### File 6: `src/components/motion/BracketsField.tsx` & `src/components/FooterBrackets.tsx`
- **Current implementation:** `BracketsField` extrudes DevFest `left_bracket.svg`/`right_bracket.svg` cycling `[0x4285f4, 0xea4335, 0xf9ab00, 0x34a853]` and settling in `0xf9ab00` (yellow) around `#footer-logo`; `FooterBrackets` renders yellow DevFest `< >` brackets in static/inner routes.
- **Problem identified:** Explicitly displays DevFest brackets & Google 4-color cycling across `/` and footer.
- **Required modification:** Remove DevFest Google-color bracket cycling; re-theme `BracketsField` to subtle AI GEEKS sky-blue geometric accents (`0x163B63`, `0x2B6CB0`, `0x4DA8DA`, `0x80D8FF`) or remove the yellow DevFest `{ }` bracket lockup from `FooterBrackets` / `FooterLogo` so the footer showcases the clean AI GEEKS Chennai brand mark.
- **Validation:** Scroll to footer on `/` and `/agenda`; verify zero yellow DevFest brackets or Google colors remain.

#### File 7: `src/components/motion/ReadySection.tsx` & `src/components/motion/SeeYouThereSection.tsx`
- **Current implementation:** Uses `bg-yellow` (`#f9ab00`) wipe bars over `SplitText` lines.
- **Problem identified:** Google Yellow `#f9ab00` clashes with AI GEEKS metallic sky-blue palette.
- **Required modification:** Change wipe bar class from `bg-yellow` to `bg-[#4DA8DA]` (or `bg-blue` mapped to `#4DA8DA`/`#80D8FF`).
- **Validation:** Scroll through `ReadySection` and `SeeYouThereSection` on `/` (`?lite=0`).

#### File 8: `src/components/events/DevFestPillars.tsx`
- **Current implementation:** Heading reads `About DevFest.` and subtitle cites `hosted in partnership with GDG Chennai & AI GEEKS`.
- **Problem identified:** Legacy DevFest branding inside `/events`.
- **Required modification:** Update heading & copy to `About AI Geeks.` / AI GEEKS Chennai community pillars while preserving the 6-card grid and icon layout.
- **Validation:** Inspect `/events` visually.

#### File 9: `src/app/hackathon-showcase/page.tsx` + Accessibility & Console Error Fixes
- **Current implementation:**
  - `/hackathon-showcase` has no `<h1>` (`h1: null` in browser audit).
  - `/`, `/?lite=1`, `/events`, `/agenda` log `2` console errors (`Uncaught (in promise) Object`).
  - Form inputs on `/events`, `/past-speakers`, `/forum`, `/sponsor`, `/platforms`, `/settings`, `/team-portal`, `/admin/hackathons` trigger browser `label`/`id` audit warnings.
- **Required modification:**
  - Add an accessible visible (or section-header) `<h1>` on `/hackathon-showcase`.
  - Trace and fix the `2` unhandled promise rejections (`Uncaught (in promise) Object`) — inspect `HallAvailability`, `CrosswordPreloader`, `useAssetsLoaded`, `PushPrompt`, or `MotionProvider` async calls in Chrome DevTools during implementation.
  - Add matching `id` + `aria-label` / `<label htmlFor>` attributes on unlabelled inputs without changing component behavior or state.
- **Validation:** Re-run browser audit across all 21+ routes and confirm `0` console errors, `0` broken images, and clean headings/labels.

#### File 10: `src/components/motion/VenueReveal.tsx` & `src/components/motion/MoodSection.tsx`
- **Current implementation:** `VenueReveal` interpolates `--page-bg` between `--ink` (`#000`) and `--blue-pastel` (`#c3ecf6`) and settles to `--black` (`#000`).
- **Problem identified:** If `--black` / `--ink` become `#020813` in `globals.css`, `resolveColor("var(--black)")` automatically resolves to `#020813`! Only verify `MoodSection` and `VenueReveal` handle `#020813` cleanly without any hardcoded `#000` mismatch (`.venue-overlay-dissolve` `background-color: #000` -> `var(--ink)` / `#020813`).
- **Validation:** Scroll through `VenueReveal` -> `MoodSection` -> `ShowMoodSection` and check for zero seam/color jumps.

---

## 4. Testing & Verification Protocol (Post-Approval, Part 10)

1. `npm run typecheck` (`tsc --noEmit`) — must exit `0`.
2. `npm run build` — production Next.js Turbopack build must compile all routes cleanly.
3. `node scripts/audit-visual-assets.mjs` & `node scripts/verify-17-scenarios.mjs` (if server/build ready) — verify zero broken assets and all 17 hackathon/RBAC scenarios intact.
4. Live browser QA (`npm run start` or `npm run dev` on `http://localhost:3000`):
   - Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`).
   - Full mode (`?lite=0`), Lite mode (`?lite=1`), and `prefers-reduced-motion: reduce`.
   - Verify 3D Digital Explorer mascot loads, animates (`IntroReveal`, `Idle`, `Wave`, `Think`, `Celebrate`, `ScrollTransition`, etc.), falls back cleanly in lite/reduced-motion, and logs `0` console errors.
   - Verify all 21+ routes, auth (`/signin`), `/team-portal`, `/admin/hackathons`, `/events`, `/agenda` (no tab clipping), `/games`, `/live`, `/join`, `/socials`.
   - Capture after-screenshots and compare against baseline screenshots from Part 2.
5. Produce `docs/AI-GEEKS-IMPLEMENTATION-REPORT.md`.
