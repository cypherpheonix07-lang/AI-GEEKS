# AI Geeks Chennai — Community Platform, Hackathons & Summit Experience

A unified, zero-config **Next.js 16 (App Router)** web platform uniting **AI Geeks Chennai**'s live developer community ecosystem, **Hackathon Problem-Statement Portal & Admin Console**, and the full interactive **Three.js + GSAP + Lenis** summit architecture at `http://localhost:3000/`.

---

## Key Capabilities & Unified Routes

- **Flagship Homepage (`/`):**
  - Dual-mode pre-paint experience: full 3D WebGL + GSAP ScrollTrigger + Lenis experience (`?lite=0`) and accessible static/low-bandwidth baseline (`?lite=1` or `prefers-reduced-motion`).
  - Four-dot CSS/GSAP morph preloader (`Loader`), 3D archive flythrough (`usePhotoHallway`), panoramic GLSL curved photo marquee + 3D extruded `"AI Geeks Chennai"` typography with interactive Tamil `"சென்னை"` flip (`CurvedMarqueeHero`), scroll-scrubbed light theme flip & 75-path Sobel campus sketch (`VenueReveal`), diagonal split showcase (`ShowMoodSection`), live `CommunityHackathonBridge`, sample sponsor/partner showcases, perforated `TicketStub`, and 3D gold brackets settling around `#footer-logo` (`BracketsField`).
- **Summit & Community Pages:**
  - `/agenda` — 3D spatial column agenda (`AgendaBoard`) & tabular schedule (`AgendaList`) across 9 tracks, plus `/my-agenda`.
  - `/speakers` & `/speakers/[slug]` — 29 speaker roster cards & individual session profiles (plus `/past-speakers`).
  - `/tickets` & `/tickets/select` — Fanned 3D event deck and interactive perforated pass configurator.
  - `/games` — Archive Jigsaw, Tech Crosswords, Memory Matrix, Speed Typer, and live ranked leaderboard.
  - `/memories` & `/gallery` — 3D Z-axis archive explorer & community gallery.
  - `/live` — Live track status & occupancy monitor (`/api/halls/availability`, `/api/halls`).
- **AI Geeks Builder & Hackathon Ecosystem:**
  - `/team-portal` — 12-stage hackathon lifecycle tracker, problem statement catalog, atomic slot selection & transfer.
  - `/admin/hackathons` & `/admin/hackathons/[id]/[tab]` — RBAC admin & organizer command consoles, team verification, analytics, and certificates.
  - `/hackathon-showcase` — Live leaderboard & build sprints.
  - `/events`, `/forum`, `/team`, `/sponsor`, `/partner`, `/creators`, `/about`, `/join`, `/contact`, `/code-of-conduct`, `/settings`, `/signin`, `/profile`.
- **Machine-Readable Endpoints:** `/llms.txt`, `/md`, `/md/*`, `/api/*`.

---

## Tech Stack

- **Framework:** Next.js `16.4.6` (App Router, Turbopack), React `19`, TypeScript `5.7`
- **Styling & UI:** Tailwind CSS `v4` (`@tailwindcss/postcss`), custom CSS Houdini `@property` theme tokens (`src/app/globals.css`), 9-shade metallic blue portal tokens (`src/styles/tokens.css`), `lucide-react`
- **Motion & 3D:** `three` `0.185.1`, `gsap` `3.15.1` (`ScrollTrigger`, `SplitText`, `DrawSVGPlugin`), `@gsap/react`, `lenis` `1.3.28`, `framer-motion` `12`
- **Validation & Persistence:** `zod` `4.x`, zero-config Node file-backed runtime persistence (`src/lib/local-store.ts` -> `.data/aigeeks-runtime.json`)

---

## Local Development & Scripts

```bash
# Start development server
npm run dev

# Typecheck and build production bundle
npm run typecheck
npm run build

# Start production server on http://localhost:3000
npm run start

# Verify visual asset integrity & hackathon scenarios
node scripts/audit-visual-assets.mjs
node scripts/verify-17-scenarios.mjs
```

---

## Documentation Index

- **[Frontend UI/UX & Motion Architecture Specification](./docs/engineering/frontend-ui-ux-specification.md)** — Complete design token system, color math, typography, `.glow-btn` shaders, 3D WebGL/GSAP pipelines, responsiveness, and accessibility specification.
- **[Asset Replacement Inventory](./docs/engineering/asset-replacement-inventory.md)** — Local sample assets, SVG line-art tracing, typeface generation, and brand cleanup inventory.
- **[Debugging & Root-Cause Ledger](./docs/engineering/debugging-ledger.md)** — Recorded bugs and verified fixes across build, image preloading, and browser QA.
- **[Final Acceptance Report](./docs/engineering/final-acceptance-report.md)** — Complete build, API, and multi-viewport Chrome QA results.

---

## License

Dual MIT License (`LICENSE`): retains upstream `Copyright (c) 2026 GDG Chennai` attribution from `devfest26-web` alongside `Copyright (c) 2026 AI Geeks Chennai`.
