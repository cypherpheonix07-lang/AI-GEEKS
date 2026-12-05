# Phase B — `devfest26-web-main` Source-Code Analysis & Reverse Engineering

> Verification against upstream `https://github.com/gdgchennai/devfest26-web` (`HEAD: eef26c05628fac51ecdf7eaedc37b91d2bb9feee`) and full white-box architectural teardown of `devfest26-web-main/devfest26-web-main/`.

---

## 1. Completeness Verification vs Upstream GitHub

- **Imported Folder Location:** `devfest26-web-main/devfest26-web-main/`
- **Upstream Repository:** `https://github.com/gdgchennai/devfest26-web.git`
- **Upstream HEAD Checked:** `eef26c05628fac51ecdf7eaedc37b91d2bb9feee`
- **Completeness Assessment:** Complete source snapshot containing all application routes (`app/`), motion & UI components (`components/`), utilities & data validation (`lib/`, `content/`), D1 SQL migrations (`migrations/`), Cloudflare Workers (`workers/hall-live/`, `workers/ticketing/`), font builder scripts (`scripts/`), architecture specs (`devfest-2026-site-architecture.md`), `LICENSE` (MIT Copyright 2026 GDG Chennai), and full static assets (`public/`).

---

## 2. Core Technical Architecture & Dependency Stack

- **Runtime & Framework:** Next.js `^16.3.3` (App Router), React `19.2.4`, TypeScript `^5`, Tailwind CSS `^4`.
- **Animation & 3D Stack:**
  - `three` `^0.185.1` (`SVGLoader`, `FontLoader`, `TextGeometry`, `ExtrudeGeometry`, custom GLSL vertex/fragment shaders for panoramic curve bending & cover-crop UV mapping).
  - `gsap` `^3.15.0` + `@gsap/react` `^2.1.2` (`ScrollTrigger`, `SplitText`, `DrawSVGPlugin`).
  - `lenis` `^1.3.25` smooth scrolling synced with `ScrollTrigger.update` and `gsap.ticker`.
- **Configuration & Content Single Source of Truth:**
  - `site.config.ts`: Centralises `siteConfig` (date, venue, tracks, floors, KonfHub ticket tiers & windows, subEvents, CFP/volunteer/contact links, `whatYoullGet` cards) and `uiCopy`.
  - `lib/routes.ts`: Single source of truth for nav routes, `unlistedPublicRoutes` (`/tickets/select`, `/partner`, `/creators`), `notFound()` rescue grid, typo Levenshtein helper (`lib/nearest-route.ts`), and `AGENDA_READY`.
  - `lib/schemas.ts`: Strict Zod schemas (`agendaSessionSchema`, `speakerSchema`, `archivePhotoSchema`).
  - `lib/content.ts`: Reads from Cloudflare D1 if bound (with `2000ms` timeout) and cleanly falls back to static `content/*.json`.
- **Platform-Specific Cloud Dependencies:**
  - `@opennextjs/cloudflare`, `next-auth@5.0.0-beta.32` (Google OAuth + D1), `@block65/webcrypto-web-push`, `posthog-js`, `@next/third-parties` GA4, Cloudflare Workers (`workers/hall-live`, `workers/ticketing`).
  - **Key Compatibility Discovery:** Games sessions (`lib/game-sessions.ts`) and content loading (`lib/content.ts`) ALREADY support graceful local in-memory / JSON fallbacks in Node.js dev/production when Cloudflare D1 bindings are absent (with a minor `NODE_ENV === "production"` check in `lib/game-sessions.ts` & `lib/leaderboard.ts` we will adapt for unified Node Next.js deployments!).

---

## 3. Interaction -> Component -> Animation -> DOM Architecture Flow

```mermaid
flowchart TD
    Root[RootLayout + Inline Intro Bridge] -->|sets html.lite or html.no-boot pre-paint| Boot[Boot Preloader #boot-preloader]
    Root --> Auth[Auth/Access Provider + MotionProvider]
    MotionProvider -->|Lenis + Route Curtain + GPU detect| Main[Main Viewport]

    subgraph HomepageMotion["Homepage Full Visual Mode (?lite=0)"]
        Brackets[BracketsField: Fixed z-0 Three.js 3D Extruded Brackets + Footer Lockup]
        Hero[HeroSection -> HeroMotion -> Loader Dots-to-Mark Morph -> PhotoHallway Flythrough -> CurvedMarqueeHero WebGL Shader + 3D Text]
        Ready[ReadySection: SplitText lines mask + yellow box wipe reveal]
        Expect[ExpectShowcase: Pinned GSAP ScrollTrigger horizontal card track]
        Venue[VenueReveal: Pinned Venue Line Art DrawSVG -> Neon Wash -> Photo Reveal -> --theme 0 to 1 Scrub -> Black Dissolve]
        Mood[MoodSection: Pinned horizontal text marquee + resets --theme to 0]
        ShowMood[ShowMoodSection: Diagonal CSS clip-path Present vs Attend reveal]
        Sponsors[SponsorsSection] --> Partners[PartnersMarquee CSS infinite loop] --> SYT[SeeYouThereSection]
        Footer[FooterLogo + FooterBrackets: 3D Brackets settle onto id=footer-logo]
    end

    subgraph LiteBaseline["Lightweight & Reduced Motion Mode (?lite=1)"]
        PillNav[Header .nav-lite-only Pill Navbar]
        StaticHero[StaticHero: Eyebrow + H1 + GlowButton CTAs]
        ExpectCarousel[ExpectCarousel: Accessible tap/click slider]
        VenueStatic[Static Venue Card]
    end
```

### CSS Design Token Architecture (`app/globals.css`)
- **Scroll-Driven Dynamic Theme Variables:**
  - `@property --theme`: Number `0 -> 1` animated by `VenueReveal.tsx` (`0` = dark mode ink `#000000` / paper `#f0f0f0`, `1` = light pastel mode `#c3ecf6` / `#000000`).
  - `@property --page-bg`: Color driven directly onto `<html>` (`--ink` in dark, `#c3ecf6` during VenueReveal scroll).
  - `--surface` & `--surface-raised`: Opaque `color-mix` surfaces so 3D fixed brackets behind panels subtly bleed (`0.82` alpha) without breaking WCAG contrast.
  - **Brand Accent Palette:** `--blue: #4285f4`, `--green: #34a853`, `--yellow: #f9ab00`, `--red: #ea4335`, `--purple: #a136f7`, plus matching `-halftone` and `-pastel` ramps.
  - **GlowButton Signature:** Conic-gradient 1.5px XOR mask ring (`::before`) with `@property --glow-angle` rotating over 6s + `.glow-btn__corners` radial corner blooms + `.glow-btn--burst` click feedback!
  - **Ticket Stubs & Tear Animation:** `.ticket-stub` (4-color edge + radial foil sheen + punched side notches) and `.ticket-tier-card` (pastel torn perforated edges + 3D Y-flip backface transition).

---

## 4. Module Inventory Inside `devfest26-web-main`

- **Homepage & Motion System (`components/motion/`):** `MotionProvider`, `BootPreloaderRelease`, `BracketsField`, `HeroSection`, `HeroMotion`, `CurvedMarqueeHero`, `HeroCopy`, `StaticHero`, `Loader`, `usePhotoHallway`, `useAssetsLoaded`, `ReadySection`, `ExpectShowcase`, `VenueReveal`, `ParticleCover`, `MoodSection`, `ShowMoodSection`, `SeeYouThereSection`, `MemoriesHallway`, `RollingText`, `ScrollCue`, `ScrollProgress`, `LiteToggle`.
- **UI & Chrome (`components/`):** `Header`, `HamburgerMenu`, `HeaderTitleContext`, `Footer`, `FooterLogo`, `FooterBrackets`, `GlowButton`, `ArrowGlyph`, `Button`, `Card`, `Eyebrow`, `Frame`, `TiltCard`, `SlotGrid`, `SectionBoundary`, `SectionDivider`, `SocialIcon`.
- **Domain Pages & Interactive Features:**
  - **Agenda:** `AgendaView`, `AgendaBoard` (3D perspective blurred columns + hour ruler drag), `AgendaList`, `AgendaTrackTabs`, `SessionDescriptionModal`, `FavoriteButton`.
  - **Speakers:** `SpeakerWall`, `SpeakerTalks`, `/speakers/[slug]`.
  - **Ticketing / Events Deck:** `TicketsList` (3D fanned carousel deck of events), `TicketSelector` (interactive sentence dropdowns + fanned pastel ticket stubs with 3D tear/flip checkout), `TicketStub`.
  - **Games Arcade (`/games`):** `GamesHub`, `JigsawGame`, `CrosswordGame`, `MemoryGame`, `TypingGame`, `LeaderboardView`, `ScoreModal`, `GameSettingsModal`.
  - **Live Hall Radar (`/live`):** `HallLive`, `HallAvailability`, `HallDialogs`.
  - **Supporting Routes:** `/memories` (with `MemoriesHallway`), `/partner`, `/creators`, `/contact`, `/profile`, `/not-found` (Levenshtein `NotFoundRecovery` + 4 signal dots).
