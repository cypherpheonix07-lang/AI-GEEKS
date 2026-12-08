# AI GEEKS — Original Colour Inventory & Preservation Lock

> **Source-of-Truth Baseline:** `src/styles/tokens.css` (unchanged across `8760e75`, `6847800`, and current working tree), `src/app/globals.css`, `src/app/layout.tsx`, and live shell components on `http://localhost:3000/`.

## 1. Locked AI GEEKS Original Colour System (`src/styles/tokens.css`)

| Category | Actual Original Value | Source File & Line | Current Usage | Preservation Status |
|---|---|---|---|---|
| Main Background | `#020813` (`--ag-bg-abyss`, `--black`, `--page-bg` initial) | `src/styles/tokens.css:5`, `src/app/globals.css:25,126` | Primary dark sky canvas across site & inner routes | **LOCKED (Unchanged)** |
| Secondary Background | `#051020` (`--ag-bg-void`, `--orig-black`) | `src/styles/tokens.css:6`, `src/app/globals.css:127` | Section canvas, lite backdrop (`html.lite`), input wells | **LOCKED (Unchanged)** |
| Midnight Navy Surface | `#091B32` (`--ag-bg-obsidian`) | `src/styles/tokens.css:7` | Card base, heavy glass (`rgba(9,27,50,0.84)`), boot orb base | **LOCKED (Unchanged)** |
| Elevated Glass Surface | `#0F2744` (`--ag-bg-cyber`) | `src/styles/tokens.css:8` | Dark sky glass cards (`rgba(15,39,68,0.62)`) | **LOCKED (Unchanged)** |
| Imperial & Sapphire Cobalt | `#163B63` (`--ag-blue-imperial`), `#2B6CB0` (`--ag-blue-sapphire`) | `src/styles/tokens.css:9-10` | Button/pill fills, brackets, gradient anchors | **LOCKED (Unchanged)** |
| Primary Brand Blue | `#4DA8DA` (`--ag-blue-azure`, `--blue`) | `src/styles/tokens.css:11`, `src/app/globals.css:119` | Primary luminous metallic sky blue & focus outlines | **LOCKED (Unchanged)** |
| Secondary Brand Highlight | `#80D8FF` (`--ag-cyan-electric`, `--blue-halftone`) | `src/styles/tokens.css:12`, `src/app/globals.css:130` | Bright cyan highlights, `"ai"` hero accent, focus rings | **LOCKED (Unchanged)** |
| Ice Frost Specular | `#C4EEFF` (`--ag-sky-frost`, `--blue-pastel`) | `src/styles/tokens.css:13`, `src/app/globals.css:137` | Badges, shimmer text gradient stops, VenueReveal light wash | **LOCKED (Unchanged)** |
| Neutral Carbon | `#16202C` (`--ag-neutral-carbon`) | `src/styles/tokens.css:14` | Metallic gunmetal divider & code surfaces | **LOCKED (Unchanged)** |
| Text Primary | `#F0F0F0` (`--paper` @ `--theme: 0`), `#FFFFFF`, `#F8FAFC` | `src/app/globals.css:65-67`, `src/styles/tokens.css:137` | Primary headings and body copy on dark backgrounds | **LOCKED (Unchanged)** |
| Text Secondary | `#CBD5E1` (`slate-300`), `#94A3B8` (`slate-400`), `var(--paper)/70` | Route components, `Footer.tsx:31` | Supporting paragraphs and captions | **LOCKED (Unchanged)** |
| Borders & Focus | `transparent` (glass edges), `2px solid var(--blue)` (`#4DA8DA`), `rgba(128,216,255,0.35)` | `src/styles/tokens.css:22-25,144`, `src/app/globals.css:792` | Borderless glass cards & accessible focus indicators | **LOCKED (Unchanged)** |
| Glow Colours | `rgba(77,168,218,0.45)`, `rgba(128,216,255,0.65)`, `rgba(2,8,19,0.85)` | `src/styles/tokens.css:45-47` | `.glass-panel`, `.ag-btn-primary`, `.ag-btn-secondary` shadows | **LOCKED (Unchanged)** |
| Brand Gradients | `--ag-gradient-cta` (`#80D8FF -> #4DA8DA -> #2B6CB0 -> #163B63`), `--ag-gradient-card`, `--ag-gradient-text` (`#C4EEFF -> #80D8FF -> #4DA8DA`) | `src/styles/tokens.css:28-43` | Buttons, glass panels, highlight headings, `.glow-btn`, `.ticket-stub` | **LOCKED (Unchanged)** |

---

## 2. Scoped Exceptions (Mascot & Localized Intro Only)
Per the strict colour preservation policy:
- **Untouched globally:** `src/styles/tokens.css`, `src/app/globals.css`, `src/app/layout.tsx`, navigation (`Header.tsx`, `HamburgerMenu.tsx`), `Footer.tsx`, `CurvedMarqueeHero.tsx`, `BracketsField.tsx`, `VenueReveal.tsx`, `ReadySection.tsx`, `SeeYouThereSection.tsx`, `CommunityHackathonBridge.tsx`, and all inner page surfaces remain 100% locked to the palette above.
- **Scoped additions only:** Three restrained accent colours — **Signal Coral (`#FF6B61`)**, **Solar Amber (`#FFC247`)**, and **Quantum Jade (`#2ECF9B`)** — are introduced **exclusively** inside the Digital Explorer 3D rig (`DigitalExplorerModel.ts` / `.glb`), its pulse/lighting controller (`MascotStage.tsx`), its static vector preview (`public/mascot/previews/digital-explorer-static.svg`), and its localized intro/showcase badge & halo (`Loader.tsx`, `MascotShowcaseSection.tsx`).
