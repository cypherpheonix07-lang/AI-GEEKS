# Frontend UI/UX & Motion Architecture Specification — AI Geeks Chennai

> Complete, codebase-verified UI/UX engineering specification for the unified **AI Geeks Chennai** platform (`Next.js 16.4.6` App Router, `React 19`, `TypeScript 5`, `Tailwind CSS v4`, `GSAP 3.15.1`, `Three.js 0.185.1`, `Lenis 1.3.28`, `Framer Motion 12`).

---

## 1. Dual-Mode Experience Philosophy (`?lite=0` vs `?lite=1`)

The frontend operates cleanly across two first-paint synchronized visual tiers resolved **pre-paint** by the inline `#intro-bridge` script in `src/app/layout.tsx` (`strategy="beforeInteractive"`) without hydration flashes:

| Mode | Trigger Condition | HTML Root Class | Navigation Pattern | Hero & Motion Experience |
| :--- | :--- | :--- | :--- | :--- |
| **Full Visual Experience** | `?lite=0` or default on capable devices | `html:not(.lite)` | `.nav-hamburger-only` (floating top-right circular GlowButtons + radial `clip-path` fullscreen drawer) | `#boot-preloader` -> 4-dot `Loader` morph -> `usePhotoHallway` 3D flythrough -> `CurvedMarqueeHero` (Three.js panoramic photo ring + 3D extruded `AI Geeks Chennai`) + fixed `BracketsField` |
| **Static / Lite Baseline** | `?lite=1`, `prefers-reduced-motion: reduce`, `saveData`, slow 2G, or crawlers | `html.lite` + `html.no-boot` | `.nav-lite-only` (desktop centered pill navbar `Header.tsx`; mobile zero-JS `<details>` disclosure drawer) | Immediate `StaticHero` (`Eyebrow`, `<h1>`, 4 `.glow-btn` CTAs), `ExpectCarousel`, static `VenueReveal`, static `FooterBrackets`, wrapped partner logos |

### Pre-Paint Boot & Connection Adaptation
- **Inline `#boot-preloader` (`src/app/layout.tsx`):** Fixed fullscreen white overlay (`z-index: 995`) with 4 brand dots bouncing via CSS `@keyframes boot-bounce` (`1.25s ease-in-out infinite`, staggered `0s / 0.12s / 0.24s / 0.36s`).
- **Slow-Load Guard (`4000ms` threshold):** Both inline `#boot-lite-prompt` and `useAssetsLoaded.ts` (`SLOW_AFTER = 4000`) offer a one-click escape hatch (`"Switch to Lite →"`) if assets stall past 4 seconds, falling back cleanly under a `15000ms` hard ceiling (`MAX_DURATION`).
- **Software Rasterizer Gate (`src/lib/gpu.ts`):** `hasHardwareGpu()` probes `WEBGL_debug_renderer_info` against `/swiftshader|llvmpipe|virtualbox|microsoft basic render|softpipe|gdi generic|apple software|mesa offscreen/i`. Software renderers force `pixelRatio: 1, antialias: false, canvasDpr: 1`, skipping GPU-heavy compositor hints (`html.gpu`, `gsap.config({ force3D })`).
- **DPR Caps (`gpuQuality()`):** Mobile/coarse-pointer devices cap `pixelRatio` at `1.5` (low-power) or `1.75` (standard hardware GPU) with `antialias: true` to prevent edge aliasing while preserving mobile fill-rate.

---

## 2. Design Tokens, Color System & Theme Interpolation

### 2.1 Registered Houdini Scroll-Driven Properties (`src/app/globals.css`)
```css
@property --theme { syntax: "<number>"; inherits: true; initial-value: 0; }
@property --page-bg { syntax: "<color>"; inherits: true; initial-value: #000000; }
@property --brackets-opacity { syntax: "<number>"; inherits: true; initial-value: 1; }
@property --glow-angle { syntax: "<angle>"; inherits: true; initial-value: 0deg; }
```
Animating `--theme` dynamically (`0 -> 1`) flips the foreground/background ramp automatically across sections using `color-mix(in srgb, ...)`:
- `--ink`: `color-mix(in srgb, var(--black), #ffffff calc(var(--theme) * 100%))` (`#000000` at dark mode `0`; `#ffffff` at light mode `1`).
- `--paper`: `color-mix(in srgb, #f0f0f0, var(--black) calc(var(--theme) * 100%))` (`#f0f0f0` at dark mode `0`; `#000000` at light mode `1`). Using pure `#000` on the light end preserves `>= 5.74:1` contrast even on muted `text-paper/60` labels.
- `--page-bg`: Driven to `var(--ink)` (`#000`) by default, `var(--orig-black)` (`#131313`) under `html.lite`, and `#c3ecf6` (`--blue-pastel`) during `VenueReveal`.

### 2.2 Translucent Occluding Surface Math
Floating cards sit above `BracketsField`'s fixed 3D layer (`z-0`). To preserve subtle 3D depth without dropping text contrast below WCAG AA:
- `--surface`: `color-mix(in srgb, color-mix(in srgb, var(--paper) 3%, var(--ink)), transparent 18%)`
- `--surface-raised`: `color-mix(in srgb, color-mix(in srgb, var(--paper) 5%, var(--ink)), transparent 18%)`
- **Measured 18% bleed (`0.82` opacity)** yields **`5.67:1` worst-case text contrast** against bright gold 3D brackets passing behind cards (1 full point above the `4.67:1` / `29%` AA ceiling).

### 2.3 Brand Palette & Secondary Portal Tokens

#### Summit & Showcase Brand Ramp (`src/app/globals.css` + `@theme inline`)
| Role | Token | Hex Value | Usage |
| :--- | :--- | :--- | :--- |
| Core Brand | `--blue`, `--green`, `--yellow`, `--red`, `--purple` | `#4285f4`, `#34a853`, `#f9ab00`, `#ea4335`, `#a136f7` | Dots, conic ring borders, 3D brackets orbit, `Chennai` `"ai"` red highlight, settle gold brackets |
| Leaderboard Bronze | `--bronze` | `#cd7f32` | Third-place medal ring on `/games` leaderboard |
| Base Neutrals | `--black`, `--orig-black` | `#000`, `#131313` | Full-mode canvas void vs lite-mode backdrop |
| Halftones | `--*-halftone` (blue/green/yellow/red/purple) | `#57caff`, `#5cdb6d`, `#ffd427`, `#ff7daf`, `#9559c7` | Mid-tone `<Frame>` fallback panels legible under `--ink` text (`7.0–11.7:1`) |
| Pastels | `--*-pastel` (blue/green/yellow/red/purple) | `#c3ecf6`, `#ccf6c5`, `#ffe7a5`, `#f8d8d8`, `#e2c0fd` | `VenueReveal` backdrop (`#c3ecf6`), ticket selector cards, light surface highlights |

#### Community & Hackathon Portal Ramp (`src/styles/tokens.css`)
Imported immediately after `@import "tailwindcss";` to unify inner developer tools (`/events`, `/team-portal`, `/admin/hackathons`, `/hackathon-showcase`, `/forum`, `/team`, `/sponsor`, `/about`, `/join`, `/gallery`, `/settings`):
- **9-Shade Blue Scale:** `--ag-bg-abyss` (`#020813`) -> `--ag-bg-midnight` (`#051020`) -> `--ag-surface-card` (`#091B32`) -> `--ag-surface-elev` (`#0F2744`) -> `--ag-border-steel` (`#163B63`) -> `--ag-blue-core` (`#2B6CB0`) -> `--ag-blue-bright` (`#4DA8DA`) -> `--ag-cyan-glow` (`#80D8FF`) -> `--ag-sky-frost` (`#C4EEFF`).
- **Utility Primitives:** `.glass-panel` (`rgba(5,16,32,0.72)` + `blur(16px)`), `.ag-btn-primary`, `.ag-btn-secondary`, `.ag-badge-cyan`, `.ag-text-gradient`, `.ag-input-metallic`.

---

## 3. Typography & Typeface Asset Architecture

- **Primary UI Font:** `"Google Sans"` loaded via Google Fonts variable CSS (`opsz,wght@17..18,400..700`) and mapped to `--font-sans` in `@theme inline`.
- **Tabular Metrics:** `.tabular-nums` (`font-variant-numeric: tabular-nums`) on agenda hours (`.agenda-board-hour` floor `0.875rem`), countdowns, game timers/scores, and hackathon counters.
- **Scale & Headings:** Fluid `clamp()` sizing on showcase headings (`text-[clamp(1.75rem,8vw,5rem)]` / `text-[clamp(2rem,6vw,4rem)]`) for edge-to-edge scaling from `390px` mobile to `1440px+` desktop.
- **WebGL 3D Extruded Typefaces (`public/fonts/`):**
  - `google-sans-bold.typeface.json`: Generated from Segoe UI Bold via `fontkit` (`scripts/generate-sample-assets.mjs`), providing ASCII glyphs `32..126` plus `\u00A0` (non-breaking space) so `"AI\u00A0Geeks Chennai"` splits cleanly into top row `"AI Geeks"` and bottom row `"Chennai"`.
  - `noto-sans-tamil-chennai.typeface.json`: Pre-shaped single ligature glyph at Private Use Area codepoint `\uE000` rendering `"சென்னை"` in Three.js `TextGeometry`.

---

## 4. UI Component Patterns & Signature Interactions

### 4.1 `.glow-btn` Conic Shader Button (`src/components/GlowButton.tsx`, `src/app/globals.css`)
- **Structure:** Outer `.glow-btn` wrapper + `.glow-btn__corners` + inner `.glow-btn__surface`.
- **Conic Ring (`::before`):** `padding: 1.5px` + `background: conic-gradient(from var(--glow-angle), var(--red), var(--yellow), var(--green), var(--blue), var(--red))` masked with `-webkit-mask-composite: xor` / `mask-composite: exclude`, rotating continuously via `@keyframes glow-rotate` (`6s linear infinite`, disabled under `prefers-reduced-motion`).
- **Corner Radial Pooling (`.glow-btn__corners`):** Four `closest-side` radial gradients positioned at corners (`0% 0%`, `100% 0%`, `100% 100%`, `0% 100%`), `filter: blur(12px)`, `mix-blend-mode: screen`.
- **Click Burst (`.glow-btn--burst`):** Uses `contain: layout` (not `paint`, preserving ambient bleed!) while triggering `glow-burst 900ms ease-in-out` on `::after` halo and `corner-burst 650ms` on `.glow-btn__corners`.
- **Variants:** `shape: "box" | "pill" | "circle"`, `size: "sm" | "md" | "lg"`.

### 4.2 `<Button>` & Contrast Engineering (`src/components/Button.tsx`)
- Polymorphic element resolution (`<button>` for `onClick`, Next `<Link>` for `/` or `#`, `<a>` `target="_blank"` for external).
- **Primary (`bg-blue text-ink`):** Uses dark `--ink` text over `#4285f4` instead of light `--paper` because white/off-white on `#4285f4` measures only `3.56:1`, whereas `--ink` measures **`5.89:1`** (passes WCAG AA small text).
- **Secondary (`border border-paper/45 text-paper`):** Uses `45%` alpha border (`3.94:1` non-text contrast) passing WCAG 1.4.11 (`>= 3:1`).

### 4.3 `<TicketStub>`, `<TiltCard>` & Torn Ticket Selector (`src/components/TicketStub.tsx`, `TicketSelector.tsx`)
- **Pointer Tilt (`TiltCard.tsx`):** Updates `--tilt-x`, `--tilt-y` (`maxTilt = 3.5deg`), `--sheen-x`, `--sheen-y`, `--sheen-on` directly on DOM node refs (zero React re-renders on `pointermove`). Disabled on touch (`hover: hover`) and `prefers-reduced-motion`.
- **Perforated Seam:** `.ticket-stub__perf` punches edge notches in `var(--page-bg)`, matching the scrolled backdrop beneath; `.ticket-tier-card__perf::before` stamps a repeated `radial-gradient` row of `3px` holes (`11px` spacing) that split vertically on mobile and horizontally on `sm+` (`>= 640px`).
- **3D Tear & Flip Checkout (`/tickets/select`):** `.ticket-tier-card__end-flip` uses `transform-style: preserve-3d` and `backface-visibility: hidden` white backface card so clicking "Reserve pass" tears the right stub away and flips `180deg`.

### 4.4 `<Frame>` Resilient Media Container (`src/components/Frame.tsx`)
- Computes deterministic halftone panel color (`blue | red | yellow | green`) avoiding adjacent collisions via `fallbackColorFor(title, previousColor)`.
- Renders an SVG brand-shape CSS mask watermark (`/brand-shapes/{double_slash,angle,left_bracket,dot}.svg`) at `18%` ink opacity while decoding or in `saveData` mode, cross-fading (`duration-250`) to `<Image className="object-cover" />` on load.

### 4.5 `<RollingText>` Kinetic Hover Typography (`src/components/motion/RollingText.tsx`)
- Duplicates the label into `[data-roll="top"]` and `[data-roll="bottom"]` (`aria-hidden`) inside an `overflow-hidden` container and splits characters with GSAP `SplitText`, sliding bottom characters from `yPercent: 100` -> `0` (`duration: 0.5`, `ease: "power4.inOut"`, `stagger: 0.025`).

### 4.6 `<SectionDivider>` Scroll-Driven Rule (`src/components/SectionDivider.tsx`)
- Zero-JS CSS scroll-driven divider (`animation-timeline: view()`) drawing cleanly across section transitions without hydration overhead.

---

## 5. 3D WebGL & Motion Scroll Choreography

### 5.1 Homepage Section Sequence (`src/components/motion/HomeBody.tsx`)
1. **`BracketsField` (Fixed `z-0` backdrop across `/`, `/agenda`, `/tickets`, `/games`):**
   - Extrudes `left_bracket.svg` & `right_bracket.svg` (`ExtrudeGeometry`) reacting purely to scroll position (`BRACKET_REVOLVE = 1.25 turns`, `BRACKET_SPIN = 1.5 turns`, pseudo-random `fbm()` drift) and cycling `[0x4285f4, 0xea4335, 0xf9ab00, 0x34a853]`.
   - At the bottom of the page, docks the two brackets in settle gold (`0xf9ab00`) around `#footer-logo` (`1370x531` viewBox math: `SETTLE_LEFT_CX = -169.25`, `SETTLE_RIGHT_CX = 1537.8`).
2. **`HeroSection` -> `HeroMotion` -> `Loader` + `usePhotoHallway` + `CurvedMarqueeHero`:**
   - First session visit plays the 4-dot bounce -> spiral morph (`2.6s`, `2 turns`, smootherstep) into `"Enter AI Geeks Experience →"` button (`type="button"`).
   - Clicking **Enter** launches `usePhotoHallway` autoplay (`AUTOPLAY_TO = 0.8`, `TUNNEL_END = 0.72`, `HANDOFF_END = 0.90`, `MOBILE_FLY_COUNT = 6`), flying sample photography past the camera into `CurvedMarqueeHero`.
   - `CurvedMarqueeHero` builds 8 cylindrical curved photo planes (`ShaderMaterial` vertex quadratic stretch `curve: 14`, `speed: 22`, `gap: 24`, mobile scale `1.45x`) behind extruded 3D text (`AI Geeks` / `Chenn[ai]`), with click-to-flip `chennaiPivot` rotating to `"சென்னை"` and forward `65deg` coin-flip tilt on downward scroll.
3. **`ReadySection`:** Pinned height beat using GSAP `SplitText` (`mask: "lines"`, bottom padding `0.2em` for descenders) wiped cleanly in/out by `bg-yellow` reveal bars.
4. **`ExpectShowcase`:** Horizontal scroll-scrubbed GSAP track of `siteConfig.whatYoullGet` cards on `?lite=0` (with arrow `ScrollCue` jumping card-to-card at `1400 px/s`); swaps to button-controlled `ExpectCarousel` in lite/reduced-motion mode.
5. **`VenueReveal` (`HOLD_VH: 20` + `SWAP_VH: 35` + `OVERLAY_VH: 70`):**
   - Scrubs `--theme` `0 -> 1` and `--page-bg` `#000 -> #c3ecf6`, fades brackets (`--brackets-opacity`), reveals `campus-lines.svg` (`1773x1167`, 75 Sobel paths) via `DrawSVGPlugin` into `campus-sample.webp` photo.
   - At `SWAP_AT`, locks Lenis temporarily (`force: true` glide) and swaps `"Location"` -> `"Save the Date"` cleanly forward/backward via `SplitText`.
   - `OVERLAY_VH` rises the `.venue-overlay-dissolve` mask with `ParticleCover` (72 swirling brand shapes on 2D DPR-scaled canvas) before flipping `--page-bg` back to `#000`.
6. **`MoodSection`:** Full-width right-to-left scrubbed heading (`"Pick your build track"`) resetting `--theme` reversibly to `0` (`near-white --paper`).
7. **`ShowMoodSection`:** Asymmetric diagonal `polygon()` clip-path showcase (`DESKTOP_SEAM_TOP: 60%`, `DESKTOP_SEAM_BOTTOM: 40%`, `GAP_PX: 4`; stacked `55%/45%` on narrow screens via `.seamCalc()` avoiding production string folding issues) contrasting `Speak & Demo` vs `Hack & Compete`.
8. **`CommunityHackathonBridge`:** Clean `.bg-surface` portal card bridging the summit visual flow directly to live `/hackathon-showcase`, `/team-portal`, `/admin/hackathons`, `/forum`, `/team`, metrics, and featured Luma events.
9. **`SponsorsSection` & `PartnersMarquee`:** White-on-transparent sample tier grid + CSS-only seamless marquee (`40s linear infinite`, pause on hover; converts to centered wrapped rows under `html.lite`).
10. **`SeeYouThereSection` & `Footer`:** Closing heading, `.glow-btn` links, `TicketStub`, and `FooterLogo` + `FooterBrackets` + `LiteToggle`.

### 5.2 Custom Motion Easing Curves (`src/components/motion/eases.ts` + Lenis Sync)
- `devfestSettle`: `CustomEase("0.16, 1, 0.3, 1")`
- `devfestCurtain`: `CustomEase("0.76, 0, 0.24, 1")` (route-change fullscreen overlay)
- `devfestFacts`: `CustomEase("0.22, 1, 0.36, 1")`
- `MotionProvider` couples a single root `Lenis` instance (`autoRaf: false`) directly to `gsap.ticker.add` (`time * 1000`) and `ScrollTrigger.update`, preserving native scroll restoration on browser back/forward while scrolling to `0` on forward link navigations.

---

## 6. Navigation, Search & Multi-Route UI Patterns

### 6.1 Navigation & Wayfinding
- **`HamburgerMenu.tsx` (`?lite=0`):** Circular `.glow-btn` menu button computes `coverRadius(x, y)` to the farthest viewport corner and animates `clip-path: circle()` outward (`0.7s power3.inOut`), staggering menu items left-to-right (`-48 -> 0`, `0.08s` stagger) plus contextual page title and `AvatarButton` / `AuthButton`.
- **`Header.tsx` (`?lite=1`):** Fixed translucent frosted pill bar (`backdrop-blur-sm bg-surface`) switching below `sm` (`<640px`) to a zero-JS native `<details>` dropdown menu.
- **`CommandPalette.tsx` (`Ctrl+K` / `Cmd+K`):** Unified search modal indexing all Routes, Luma Events, Speakers, and Forum Q&A threads with keyboard selection.
- **`ScrollProgress.tsx` & `ScrollCue.tsx`:** Fixed 4px bottom rainbow progress indicator + contextual next/prev circular arrows that hide during active scrolling (`SETTLE_MS = 150ms`).
- **`not-found.tsx` Rescue System:** Signal dots `.signal-dots` animation + Levenshtein route matcher (`lib/nearest-route.ts`) suggesting close typo fixes + rescue grid + link to 3D `MemoriesHallway`.

### 6.2 Inner Domain Experiences
| Route | UI Architecture Highlights |
| :--- | :--- |
| `/agenda` | **Motion Mode (`AgendaBoard.tsx`):** 3D perspective CSS track columns (`scale(1)` centered active vs `scale(0.78) blur(5px)` adjacent), synchronized draggable `.agenda-board-ruler` hour scrubber, `useTrackSwipe` touch/wheel navigation, `FavoriteButton` stars, session detail modal. **Lite Mode (`AgendaView` + `AgendaList`):** Instant flat tabbed schedule. |
| `/speakers` & `/speakers/[slug]` | `SlotGrid` (`2 -> 3` cols) with `1/1` halftone-backed `Frame` portraits (`speaker-01..29.webp`), individual speaker profile pages, and session links. |
| `/past-speakers` | Unified gallery/list switcher with category filters (`All`, `AI Agents`, `Frontend & React`, `Infrastructure`, `Architecture`). |
| `/tickets` & `/tickets/select` | Fanned 3D card deck (`TicketsList.tsx`) + natural-language dropdown pass configurator (`I'm a ___ and I identify as ___`) fanning 4 pastel tickets (`TicketSelector.tsx`). |
| `/games` | 4-game interactive suite (Archive Jigsaw, Tech Crosswords, Memory Matrix, Speed Typer) + global `.lb-ring` leaderboard highlighting Top 3 medals (`gold`, `silver`, `bronze`) and signed-in player (`conic-gradient` rotating rainbow ring). |
| `/live` | Live hall occupancy status grid (`[data-hall-cards]`: responsive 3:1 desktop/mobile card split) with `hallLiveEnabled` circuit-breaker check (`/api/halls/availability`). |
| `/memories` & `/gallery` | `MemoriesHallway` 3D Z-axis archive explorer (`/memories`) + filterable community gallery lightbox (`/gallery`). |
| `/team-portal`, `/admin/hackathons`, `/hackathon-showcase` | 9-shade metallic blue `.glass-panel` workspaces: 12-stage hackathon lifecycle tracker, atomic problem-statement lock & transfer workflow, RBAC role switcher (`Team Leader`, `Team Member`, `Admin`, `SuperAdmin`, etc.), masked contact emails, Bar/Donut/Trend analytics, printable certificates. |
| `/events`, `/forum`, `/team`, `/sponsor`, `/about`, `/join`, `/partner`, `/creators`, `/contact`, `/code-of-conduct`, `/settings`, `/signin`, `/profile`, `/my-agenda` | Full feature parity across Luma calendar directory, Badge Studio, AI Builder Q&A forum, Core Team department filters, Sponsorship & CFP portals, CoC, Demo Sign-In, Personal Agenda & Saved Sessions. |

---

## 7. Responsive & Accessibility QA Verification Summary (Live Chrome CDP)

Verified against live production build (`npm run build` -> `npm run start` on `http://localhost:3000/`):
- **Viewports Tested (`?lite=1` across Desktop/Tablet/Mobile; `?lite=0` and 24 inner routes at `1440x900`):**
  - Desktop `1440x900`: `scrollWidth === 1440` (Zero horizontal overflow)
  - Tablet `768x1024`: `scrollWidth === 768` (Zero horizontal overflow)
  - Mobile `390x844`: `scrollWidth === 390` (Zero horizontal overflow)
- **Accessibility Controls:** `.skip-link` (`Top: -100% -> 0.5rem`), `:focus-visible` `2px solid var(--blue)`, WCAG AA contrast checks documented inline per component (`5.89:1` primary button, `5.74:1` light muted text, `5.67:1` translucent bleed floor, `3.94:1` border controls), `aria-current="page"`, `aria-expanded`, keyboard `Escape`/`Arrow`/`Ctrl+K` support.
- **25-Route Production Health:** Zero `console.error`, zero HTTP `>= 400` responses, zero missing static assets across `public/` (`207` verified files).
