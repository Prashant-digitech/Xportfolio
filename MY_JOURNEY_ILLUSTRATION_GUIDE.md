# XPortfolio — My Journey Illustration Guide

## 1. Visual Art Direction & Recurring Character Specification

All seven illustrations created for `/journey` live in `public/illustrations/journey/` as clean, scalable, pure vector SVGs with zero embedded raster images and zero watermarks or text clutter.

- **Palette:** `#06070A` (Base), `#111827` (Secondary Surface), `#1A1F2B` (Card/Coat Surface), `#00E5FF` (Primary Cyan Beacon), `#3B82F6` (Electric Blue), `#F8FAFC` / `#E2E8F0` (Highlights), `#94A3B8` (Secondary Contours), and restrained `#D4AF37` / `#F5BA42` warm horizon accents.
- **Recurring Explorer Character:** Consistent silhouette across all 7 scenes—midnight tailored coat (`#1A1F2B`) with a crisp `#00E5FF` cyan collar line, field backpack (`#111827`) featuring a vertical `#00E5FF` glowing beacon bar, and consistent head/hair geometry (`#E2E8F0` + `#0B1220`).

---

## 2. SVG Asset Inventory

| File | Scene | ViewBox | Layer Groups | Accessibility `<title>` & `<desc>` |
| :--- | :--- | :--- | :--- | :--- |
| `public/illustrations/journey/journey-hero.svg` | Twilight mountain landscape, winding luminous cyan/gold trail, 6 milestone nodes, explorer on right ridge | `0 0 1440 760` | `jh-bg`, `jh-mountains-far`, `jh-mountains-mid`, `jh-luminous-path`, `jh-foreground-ridge`, `jh-explorer` | Present (`jh-title`, `jh-desc`) |
| `public/illustrations/journey/journey-foundations.svg` | Chapter 01: Sunlit study desk, books, sphere, window overlooking sunrise mountains, seated explorer | `0 0 1200 675` | `jf-bg`, `jf-window`, `jf-bookshelf`, `jf-desk-and-explorer` | Present (`jf-title`, `jf-desc`) |
| `public/illustrations/journey/journey-education.svg` | Chapter 02: University colonnade facade, pediment crest, geometric blueprints, explorer carrying study volumes | `0 0 1200 675` | `je-bg`, `je-campus`, `je-floating-geometry`, `je-explorer` | Present (`je-title`, `je-desc`) |
| `public/illustrations/journey/journey-professional.svg` | Chapter 03: Modern IT consulting glass studio, dusk skyline, wide telemetry + vertical displays, explorer at workstation | `0 0 1200 675` | `jp-bg-layer`, `jp-workstation`, `jp-explorer` | Present (`jp-title`, `jp-desc`) |
| `public/illustrations/journey/journey-mentoring.svg` | Chapter 04: Digital design classroom, presentation wall with Bezier/grid diagrams, two learner desks, mentoring explorer | `0 0 1200 675` | `jm-bg-layer`, `jm-presentation-wall`, `jm-students`, `jm-explorer-mentor` | Present (`jm-title`, `jm-desc`) |
| `public/illustrations/journey/journey-creative-universe.svg` | Chapter 05: Multidisciplinary studio with vector/swatch panel, UI system panel, NLE motion timeline/waveform, explorer | `0 0 1200 675` | `jc-bg-layer`, `jc-studio-screens`, `jc-studio-desk`, `jc-explorer-creator` | Present (`jc-title`, `jc-desc`) |
| `public/illustrations/journey/journey-future.svg` | Chapter 06: Mountain summit viewpoint, luminous arrival trail, rising horizon sun, distant futuristic creative skyline | `0 0 1200 675` | `jfut-bg`, `jfut-distant-city`, `jfut-summit-viewpoint`, `jfut-explorer` | Present (`jfut-title`, `jfut-desc`) |

## 3. SVG Hygiene Verification

- Zero duplicated SVG IDs across the 7 files (namespaced cleanly with `jh-`, `jf-`, `je-`, `jp-`, `jm-`, `jc-`, `jfut-`).
- Zero embedded raster `<image>` payloads.
- All 7 SVG illustrations verified loaded (`complete === true`, `naturalWidth > 0`) in headless Chromium during `verify_journey.mjs`.
