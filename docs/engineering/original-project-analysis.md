# Phase A — Original AI GEEKS Project Analysis & Baseline

> Generated as part of **Phase A (Workspace Reconnaissance, Functionality Inventory & Baseline Preservation)** before source-level merging with `devfest26-web-main`.

---

## 1. Repository & Baseline Snapshot Metadata

- **Workspace Root:** `c:\Users\Phanindra\OneDrive\Desktop\CODING PROJECTS\AI GEEKS`
- **Git Branch:** `main`
- **Baseline HEAD Commit:** `24ad79f` (`fix: add use client directive to DevFest partner page and commit Next.js dev artifacts`)
- **Upstream Remote:** `https://github.com/cypherpheonix07-lang/AI-GEEKS.git`
- **Archived Original Snapshot Preserved On Disk:** `AI-GEEKS-ORIGINAL/` (plus recoverable snapshots `AI-GEEKS-ENHANCED/`, `ai-geeks-community-v2/`)
- **Package Manifest:** `package.json` (`ai-geeks-community-platform@1.0.0`, `"private": true`)
- **Baseline Build Status:** `npm run build` previously succeeded (64 routes compiled & prerendered under Next.js 16.4.6 Turbopack; `tsc --noEmit` exited `0`).

### Baseline SHA-256 File Checksums (Key Entrypoints & Core Stores)

| File Path | SHA-256 Digest |
| :--- | :--- |
| `package.json` | `2B6063B86D39C3ADA672FD4FCA1B3E6E395D9A49C6FE5D7F2A3C6AAEB333A56D` |
| `next.config.mjs` | `B793F014668AE67299B5684C3F88EE65C6D88CA6BB376503C40DB6DBEF371C76` |
| `tsconfig.json` | `6E43EE6B75B1AB7F25324E56E295125BDC0BA65AAA1FFABF2BA0C10EE31F2C22` |
| `src/app/page.tsx` | `55AB7E856F8F966E829E448B2D4BD71EF53F6632FB926F3403FC1D686D5015FA` |
| `src/app/layout.tsx` | `DFE4DA9A247E2534AA72A950CD4ACAAD021187B50A3C45F9EA6738B34A9A40D4` |
| `src/data/hackathonStore.ts` | `99CB4260324276DEEEE8025C14C3ACC50037B555E5F0105B9F27911711401743` |
| `src/app/api/hackathon/route.ts` | `B8612E79757EBDBC1376FEAFA3AA455EBCAC31025DB39D4974DB6336ADE6C5BE` |

---

## 2. Actual Technology Stack (Determined from Source Inspection)

- **Framework:** Next.js `^16.4.6` (App Router under `src/app/`) with React `^19.0.0` & React DOM `^19.0.0`. (Note: Legacy Vite artifacts `index.html`, `vite.config.ts`, `tsconfig.node.json`, `src/App.tsx`, `src/main.tsx`, `src/index.css` remain in the tree excluded via `tsconfig.json`.)
- **Language:** TypeScript `^5.7.3` (`strict: true`, path alias `@/* -> ./src/*`).
- **Styling:** Tailwind CSS `^4.3.5` (`@tailwindcss/postcss`) + `src/styles/tokens.css` (Dark & Light Sky Metallic Glass Blue palette) + `src/app/globals.css`.
- **Animation & UI Libraries:** `gsap` `^3.12.5`, `@gsap/react` `^2.1.1`, `lenis` `^1.1.20`, `framer-motion` `^12.4.7`, `lucide-react` `^0.475.0`.
- **Verification Scripts:** `scripts/verify-clone.mjs`, `scripts/verify-readme.mjs`, `scripts/verify-admin-routes.mjs`, `scripts/verify-app-and-build.mjs`, `scripts/audit-full-site.mjs`.

---

## 3. Workspace Hygiene & Structural Defects Identified

1. **Duplicate / Legacy Folder Bloat in Root:**
   - Multiple historical/intermediate directories live directly in workspace root: `AI-GEEKS-ORIGINAL/`, `AI-GEEKS-ENHANCED/`, `ai-geeks-community-v2/`, `AI-GEEKS-DOCUMENTATION/`, `integrations/`, `integration-reports/`, `integration-router/`, `dist/`, plus legacy Vite files (`vite.config.ts`, `index.html`, `src/App.tsx`, `src/main.tsx`).
2. **Siloed DevFest Architecture Instead of Unified Site:**
   - Previously, DevFest features were placed in a separate `/devfest/*` namespace using simplified custom components rather than merging the actual high-craft components from `devfest26-web-main/` into the cohesive AI GEEKS Chennai architecture.
3. **Broken / Fake Image Placeholders & Real Third-Party Photographs:**
   - `public/images/explorer/photo-01..06.jpg`, `public/images/moments/moment-01..14.jpg`, `public/images/speakers/speaker-01..03.jpg`, `public/images/team/member-01..17.jpg`, and `public/website_main/...` are ~1.2 KB XML SVG text files saved with `.jpg`/`.png` extensions — incompatible with WebGL texture loading and image optimization.
   - `public/archive/*.webp`, `public/people/*.webp`, `public/banner/*.webp`, and `public/venue.webp` are actual DevFest Chennai / third-party photographs that must be replaced with valid, high-resolution, locally hosted sample images before final rebranding.
4. **Inconsistent Design Tokens & Duplicate Global Wrappers:**
   - Mix of Chennai React parallax components, ad-hoc card styles, custom cursor, sticky marquee navbar, and DevFest dark/neon styling inside `/devfest/*`.

---

## 4. Existing Business Logic & Functionality Inventory (Must Be Preserved)

| Feature Area | Routes / Entry Points | Data & API Modules | Status |
| :--- | :--- | :--- | :--- |
| **Hackathon Management & Admin Console** | `/admin/hackathons`, `/admin/hackathons/[id]`, `/admin/hackathons/[id]/[tab]` | `src/app/api/admin/hackathons/route.ts`, `src/lib/hackathonEngine.ts`, `src/components/admin/AdminHackathonsConsole.tsx` | **Operational** — 12 lifecycle statuses, analytics, problem breakdown, team management, submission reviews, Core Team CMS, audit history |
| **Problem Statement Selection & Control** | `/team-portal`, `/events`, `/hackathon-showcase` | `src/app/api/hackathon/route.ts`, `src/data/hackathonStore.ts`, `src/components/hackathon/HackathonControlCenter.tsx`, `WinnerCertificateModule.tsx` | **Operational** — Transactional problem selection with capacity checks, rubric scoring, CSV/JSON report export (`src/utils/exportReports.ts`), winners podium |
| **RBAC & Access Policy Controls** | `/settings`, global `InternalAccessProvider` | `src/components/providers/InternalAccessProvider.tsx` | **Operational** — 7 roles (`Super Administrator` down to `Public Visitor`), localStorage-persisted session & policy toggles |
| **Community Events & Luma Feed** | `/events`, `UpcomingEvents` | `src/app/api/events/route.ts`, `src/data/communityData.ts` | **Operational** — Upcoming/past event filter + resilient 503 fallback test mode |
| **AI Builder Q&A Forum** | `/forum` | `FORUM_THREADS` in `src/data/communityData.ts` | **Operational** — Category filters, thread creation, upvotes, accepted answers |
| **Community Pages & Onboarding** | `/about`, `/team`, `/past-speakers`, `/gallery`, `/sponsor`, `/join`, `/platforms`, `/socials`, `/code-of-conduct`, `/coc` | `src/data/communityData.ts`, `src/data/platformsData.ts` | **Operational** — Sponsor tiers, speaker CFP form, 17-member team grid, 40 past speakers directory, gallery lightbox, regional hubs |
| **Global Utilities** | Global Cmd+K palette (`CommandPalette.tsx`), `sitemap.ts`, `robots.ts` | `src/app/layout.tsx` | **Operational** |
