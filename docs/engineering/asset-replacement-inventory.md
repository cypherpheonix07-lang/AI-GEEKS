# Asset Replacement & Visual Hygiene Inventory

> Full audit of sample asset generation, DevFest/GDG/KonfHub brand scrubbing, and binary image verification.

---

## 1. Corrupted & Disallowed Upstream Asset Remediation

1. **Corrupted SVG-disguised-as-JPG stubs fixed:** Replaced invalid XML SVG files saved under `.jpg` extensions in `public/images/` and `public/website_main/` with real binary `.jpg` raster images.
2. **Removed real attendee photographs & DevFest/GDG logos:** Cleared upstream photography and event brand marks from `public/archive/`, `public/people/`, `public/banner/`, and `public/sponsors/` so zero unverified human faces or third-party conference marks ship with the platform.
3. **Preserved brand geometry shapes:** Retained neutral geometric vector primitives in `public/brand-shapes/` (`left_bracket.svg`, `right_bracket.svg`, `dot.svg`, `angle.svg`, `double_slash.svg`, `dash.svg`) used by `BracketsField` and `Frame` watermarks.

---

## 2. Generated Local Sample Assets (`scripts/generate-sample-assets.mjs`)

| Asset Path Pattern | Count | Dimensions / Format | Consumer |
| :--- | :---: | :--- | :--- |
| `public/brand-assets/aigeeks-logo-wo-brackets-dark.svg` | 1 | `1370x531` SVG outlined paths (`#F0F0F0` + `#FFFFFF` pill) | `FooterLogo.tsx` & `BracketsField.tsx` 3D `SVGLoader` footer extrusion |
| `public/fonts/google-sans-bold.typeface.json` | 1 | ASCII `32..126` + `\u00A0` Three.js typeface JSON | `CurvedMarqueeHero.tsx` (`AI Geeks Chennai`) |
| `public/fonts/noto-sans-tamil-chennai.typeface.json` | 1 | Tamil PUA `\uE000` (`சென்னை`) Three.js typeface JSON | `CurvedMarqueeHero.tsx` interactive click-flip |
| `public/images/venue/campus-sample.webp` + `public/venue.webp` | 2 | `1773x1167` WebP | `VenueReveal.tsx`, `siteConfig.venue.photo` |
| `public/images/venue/campus-lines.svg` + `public/venue-lines.svg` | 2 | `1773x1167` 75-path Sobel line-art SVG (`#venueSvg`) | `VenueReveal.tsx` `DrawSVGPlugin` sketch reveal |
| `public/images/events/event-01..15.webp` | 15 | `1920x1280` (3:2) WebP | `archive.json`, `jigsaw-photos.json`, `usePhotoHallway`, `CurvedMarqueeHero`, `ExpectShowcase`, `ShowMoodSection` |
| `public/images/banners/*.webp` | 7 | `1600x900` WebP (`main`, `blue`, `green`, `red`, `yellow`, `purple`, `on-campus`) | `siteConfig.subEvents`, `TicketsList.tsx` |
| `public/images/speakers/speaker-01..29.webp` (+ `01..03.jpg`) | 32 | `800x800` stylized monogram avatars | `speakers.json`, `SpeakerWall.tsx` |
| `public/images/sponsors/*.svg` | 5 | White-on-transparent sample sponsor SVGs (`coromandel-compute`, `madras-cloud`, `tidel-systems`, `bay-foundry`, `marina-devtools`) | `SponsorsSection.tsx`, `communityData.ts` |
| `public/images/partners/*.svg` | 8 | White-on-transparent sample community SVGs (`ai-geeks`, `chennai-react`, `ai-for-science`, `foss-chennai`, `chennai-py`, `ml-chennai`, `cloud-builders`, `systems-guild`) | `PartnersMarquee.tsx`, `communityData.ts` |
| `public/images/team/member-01..17.jpg`, `public/images/explorer/*.jpg`, `public/images/moments/*.jpg`, `public/website_main/**` | 48+ | Valid JPEG/PNG rasters | `/team`, `/gallery`, `/events` |

---

## 3. Binary & Path Integrity Verification

- `node scripts/audit-visual-assets.mjs`: **207 static files** verified in `public/`; zero missing file references across `275` source files in `src/`.
- Live Chrome CDP check across all 25 routes confirmed **0 broken `<img>` elements** on rendered routes after fixing `/_next/image` unoptimized routing and `ShowMoodSection` `/archive/2025-attend.webp`.
