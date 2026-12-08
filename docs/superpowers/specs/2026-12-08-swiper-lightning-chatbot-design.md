# XPortfolio Cinematic Swiper, Fly-In Star & Lightning Cards, and AI Project-Search Chatbot Design

**Date:** 2026-12-08
**Branch:** `feat/xportfolio-my-journey` (backed up at `backup/pre-swiper-lightning-20261208` / tag `pre-swiper-lightning-20261208`)

---

## 1. Overview & Goals

Upgrade XPortfolio site-wide with three cohesive upgrades that elevate visual drama, tactile interaction, and project discoverability without sacrificing accessibility or 60fps performance:

1. **Off-Screen Fly-In Scroll Engine (`FlyInCard`)**: Cards sweep smoothly into view from outside the viewport (left, right, diagonal arcs, or deep Z-zoom) with subtle 3D rotation and blur-to-sharp settling as the user scrolls down.
2. **Star & Lightning Trail Card Wrapper (`StarLightningCard`)**: Every featured card across Home, `/ux`, `/motion`, `/gallery`, and `/gallery/[slug]` carries animated electric SVG lightning border/arrival arcs plus shooting-star (`✦`) and micro-spark trails on scroll-entry and pointer hover/drag.
3. **3D Coverflow & Card-Deck Swipers (`CinematicSwiper`)**: Interactive `swiper` carousels (`EffectCoverflow` & `EffectCards`) on Home (`HomeDirectoryHub`) and spoke pages (`/ux`, `/motion`, `/gallery/[slug]`), integrated with `StarLightningCard` and existing modals/deep links.
4. **Hybrid AI Project-Search Chatbot (`FloatingAssistant` + `portfolioSearch`)**: Upgrades `FloatingAssistant` from 6 hardcoded `if` checks to a full-portfolio search concierge indexing all UI/UX case studies, 13 creative rooms, every individual artwork, 10 motion/VFX reels, and portfolio sections—returning clickable visual project cards with thumbnails, tool tags, and direct jump/shortlist actions, backed by live `/api/ai` responses and instant local fallback.

---

## 2. Global Constraints

- **Motion & Accessibility Respect**: Every animation honors `prefers-reduced-motion` and `PortfolioContext` `preferences.motion` (`full` / `subtle` / `off`). When reduced/off, cards render immediately without off-screen displacement or particle loops.
- **No Horizontal Scrollbar Leaks**: Off-screen fly-in wrappers must clip or translate inside `overflow-x-clip` containers so mobile and desktop viewports (`375px`, `768px`, `1280px`, `1440px`) maintain zero unintended horizontal overflow.
- **GPU-Friendly Rendering**: Use CSS transforms, opacity, and lightweight SVG `stroke-dashoffset` / CSS-animated star particles (`<= 8` sparks per active card; reduced on mobile/touch) rather than spawning per-card WebGL canvases.
- **Static Export & Server Compatibility**: `portfolioSearch` must run 100% client-side in `< 20ms` with zero network dependency; `/api/ai` enhances conversational replies when available and falls back cleanly when offline or statically exported.
- **Existing Links & Modals Preserved**: Grid views remain toggleable or intact alongside Swiper decks so deep links (`/ux?project=...`, `/gallery/[slug]?item=...`) and shortlist actions continue working identically.

---

## 3. Architecture & Components

### 3.1 `src/components/motion/FlyInCard.tsx`
- Replaces static vertical-only reveals on card grids with directional off-screen entrances.
- **Directions**: `"left" | "right" | "diagonal-left" | "diagonal-right" | "bottom" | "auto"` (where `"auto"` alternates direction based on `index` so adjacent cards fly in from opposite edges).
- Uses `framer-motion` `whileInView` with `viewport={{ once: true, amount: 0.12 }}` and spring physics (`stiffness: 140, damping: 20, mass: 0.9`).
- Emits a brief arrival callback/state (`hasArrived`) to trigger the lightning arrival flash in `StarLightningCard`.

### 3.2 `src/components/motion/StarLightningCard.tsx`
- Enhances and supersedes basic `TiltCard` usage on project/gallery cards (while keeping `TiltCard.tsx` backwards-compatible or delegating).
- **Visual Layers**:
  1. **3D Pointer Tilt + Specular Sheen**: Smooth spring `rotateX` / `rotateY` tracking pointer coordinates plus radial spotlight glow.
  2. **SVG Electric Lightning Trail**: Dual-layer SVG `<path>` overlays around the card perimeter and diagonal entry corners (`strokeDasharray` + glowing drop-shadow) that crackle during scroll-arrival and intensify on hover/focus, tinted by `accentColor` (cyan `#00E5FF`, gold `#F5BA42`, violet `#A855F7`, pink `#EC4899`, or emerald `#10B981`).
  3. **Shooting Star & Spark Trail**: 5–8 lightweight animated star (`✦`) & electric spark nodes positioned along the entry corner and trailing the pointer on hover, using GPU `transform`/`opacity` animations.
- Respects `usePortfolio().preferences.motion` and `useReducedMotion()`.

### 3.3 `src/components/motion/CinematicSwiper.tsx`
- Built on `swiper/react` + `swiper/modules` (`EffectCoverflow`, `EffectCards`, `Navigation`, `Pagination`, `Autoplay`, `Keyboard`, `A11y`).
- Supports two primary variants:
  - `"coverflow"`: Centered 3D perspective carousel (`rotate: 22`, `stretch: 0`, `depth: 140`, `modifier: 1.15`, `slideShadows: false`) for wide multi-card showcases (`HomeDirectoryHub`, `/ux`, `/motion`, `/gallery/[slug]`).
  - `"cards"`: Stacked 3D card deck (`EffectCards`) for compact interactive spotlights.
- Includes custom glassmorphic Prev/Next electric buttons, pagination dots, and autoplay-pause-on-hover.

### 3.4 Site-Wide Card & Swiper Integration
1. **`src/components/HomeDirectoryHub.tsx`**:
   - Adds a **Grid / 3D Swiper** toggle on **Selected UI/UX Work** and **Explore All Disciplines**.
   - Wraps flagship cards and 12 discipline cards in `FlyInCard` + `StarLightningCard` with alternating left/right/diagonal fly-ins and matching accent bolts.
2. **`src/components/SmartProjectFinder.tsx`**:
   - Wraps dynamically filtered recommendation cards in `FlyInCard` + `StarLightningCard` so switching tracks triggers a staggered lightning fly-in.
3. **`src/components/ProjectShowcase.tsx` (`/ux`)**:
   - Adds a top **Featured Case Studies 3D Coverflow Swiper** synced with the active filter and click-to-open `UXCaseStudyModal`, plus wraps showcase grid cards in `FlyInCard` + `StarLightningCard`.
4. **`src/components/MotionLab.tsx` (`/motion`)**:
   - Adds a **4K Showreel 3D Swiper** selector synced with the active reel player, and wraps motion project cards in `FlyInCard` + `StarLightningCard`.
5. **`src/app/gallery/page.tsx` & `src/components/GalleryCategoryClient.tsx` (`/gallery` & `/gallery/[slug]`)**:
   - Wraps the 13 exhibition room cards (`/gallery`) and individual artwork cards (`/gallery/[slug]`) in `FlyInCard` + `StarLightningCard`.
   - Adds a **Curated Highlights 3D Swiper** strip at the top of `/gallery/[slug]` that opens `CinematicCategoryGalleryModal` at the clicked slide index.

### 3.5 Hybrid AI Project-Search Chatbot (`src/lib/portfolioSearch.ts` + `src/components/FloatingAssistant.tsx`)
- **`src/lib/portfolioSearch.ts`**:
  - Unifies `uxProjectsList`, `CREATIVE_CATEGORIES` (rooms + all artworks), `motionItems` (extracted/shared with `searchIndex.ts`), and portfolio sections (`journey`, `about`, `experiments`, `recruiter`, `contact`) into a single typed `PortfolioSearchResult` catalog with `image`, `category`, `categoryLabel`, `tools`, `href`, `shortlistId`, and `badge`.
  - `searchPortfolio(query: string, categoryFilter?: SearchCategoryFilter, limit?: number)` scores matches across title, discipline, tools, tags, description, and synonyms (e.g., `"fintech"` → TradeX, `"vfx"` / `"trailer"` → Motion Lab, `"poster"` → Movie Posters, `"pos"` / `"store"` → Veronixx).
- **`src/app/api/ai/route.ts`**:
  - Switches to standard dynamic server handling (`export const dynamic = "force-dynamic"` when not static export, or clean `route.ts` without blocking `POST`) so Vercel live deployments process `POST /api/ai` requests.
- **`src/components/FloatingAssistant.tsx`**:
  - Glassmorphic electric-accent chat drawer with star/lightning header badge, live search input, category quick-filter pills (`All`, `UI/UX`, `Posters & Art`, `Motion & VFX`, `Branding`, `Sections`), and `Ctrl+/` / `⌘/` shortcut.
  - Renders **rich interactive project cards** inside bot replies (thumbnail preview, badge, tool chips, **Open** link, and **Save to Shortlist** button).
  - Hybrid flow: runs `searchPortfolio()` immediately to attach matching cards + deterministic summary, and optionally calls `POST /api/ai` with top matched project context for a tailored natural-language answer, keeping zero-latency fallback if `/api/ai` fails or is unconfigured.
