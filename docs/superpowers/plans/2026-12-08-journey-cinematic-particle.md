# THE JOURNEY Cinematic Particle Documentary Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or inline execution. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade `/journey` into a scroll-choreographed 5-chapter cinematic particle documentary with 5 custom 3D WebP illustrations, P-monogram particle opening & final convergence, GSAP ScrollTrigger + Canvas 2D `ParticleReveal`, floating `CHAPTER 0X / 05` navigator, animated counters, and preserved verified credential/experience archives.

**Architecture:** Generate 5 cohesive 16:9 illustrations via `nanobanana-mcp`, optimize desktop/mobile `.webp` files and precompute Sobel/luminance particle target maps with Python Pillow, build modular particle & chapter components under `src/components/journey/`, refactor `src/data/journey/journeyData.ts` to the 5 documentary chapters while keeping all 17+ verified records, wire `/journey` links into `About.tsx` and `CareerTimeline.tsx`, and verify via `tsc`, `lint`, `build`, and Playwright E2E + chapter screenshots.

**Tech Stack:** Next.js 16.2.9, React 19, TypeScript 5, Tailwind CSS 4, GSAP 3.15 (`ScrollTrigger`), Framer Motion 12, HTML5 Canvas 2D, Python Pillow, Playwright.

## Global Constraints

- Preserve all existing pages, routes, projects, authentic artwork, and verified dates/employers/certificates — never invent milestones or fake screenshots.
- Honor `prefers-reduced-motion` and `usePortfolio().preferences.motion` (`"full" | "reduced" | "minimal"`): render static illustrations and smooth opacity fades with zero particle loops or scroll pinning when reduced/minimal.
- Never hijack native scrolling or create horizontal overflow (`overflow-x-clip`) on `375px`, `768px`, `1440px`, or `1920px` viewports.
- Pause particle loops when canvases are off-screen (`IntersectionObserver`) or `document.hidden === true`.

---

### Task 1: Generate 5 Custom 16:9 Illustrations & Precompute WebP + Particle Maps

**Files:**
- Create: `public/images/journey/chapter-01-foundation.webp` (+ `-mobile.webp`, `chapter-01-particles.json`)
- Create: `public/images/journey/chapter-02-educator.webp` (+ `-mobile.webp`, `chapter-02-particles.json`)
- Create: `public/images/journey/chapter-03-creative-evolution.webp` (+ `-mobile.webp`, `chapter-03-particles.json`)
- Create: `public/images/journey/chapter-04-product-thinker.webp` (+ `-mobile.webp`, `chapter-04-particles.json`)
- Create: `public/images/journey/chapter-05-builder.webp` (+ `-mobile.webp`, `chapter-05-particles.json`)

- [ ] **Step 1: Generate all 5 16:9 illustrations via `nanobanana-mcp` (`gemini_generate_image`)** using a shared `conversation_id` (`"xportfolio-journey-3d"`) and `use_image_history: true` after Chapter 01 for visual continuity.
- [ ] **Step 2: Optimize desktop WebP (`1600x900`), mobile WebP (`900x506`), and precomputed edge/luminance particle JSON maps (`~1,400` sorted points `[xNorm, yNorm, r, g, b, lum]`)** via Python Pillow script.
- [ ] **Step 3: Inspect generated images visually (`read_file`) to confirm zero text/watermarks/defects.**

---

### Task 2: Refactor `src/data/journey/journeyData.ts` to 5 Documentary Chapters + Preserved Verified Archives

**Files:**
- Modify: `src/data/journey/journeyData.ts`

- [ ] **Step 1: Align `JOURNEY_CHAPTERS` to the exact 5 documentary chapters (`01 The Foundation`, `02 The Educator`, `03 The Creative Evolution`, `04 The Product Thinker`, `05 The Builder`)** referencing `/images/journey/chapter-0X-*.webp` and `chapter-0X-particles.json`, real project IDs, and verified `recordIds`.
- [ ] **Step 2: Keep 100% of all 17 verified `JOURNEY_RECORDS` (`edu-cbse-12`, `deg-be-mech`, `deg-mtech-vtu`, `emp-cosmos`, `teach-sigma`, `emp-msm`, `teach-airforce`, `freelance-arcsi`, `teach-redwhite`, `emp-ducat`, `proj-veronixx`, `proj-ux-suite`, and all 14 tech/design certificates), `JOURNEY_ROADMAP_PHASES`, and expand `CREATIVE_MILESTONE_PROJECTS` to include real portfolio projects (`DeepAstro`, `TradeX Pro`, `PresentX`, `SecureX`, `VS VERONIXX`, `FutureMind`, `CosmosX`, `DesignOS` + `JobOS` sketch).**

---

### Task 3: Build `ParticleCanvas`, `ParticleReveal`, `ChapterIllustration`, and `JourneyHero` (Chapter 00 Opening)

**Files:**
- Create: `src/components/journey/ParticleCanvas.tsx`
- Create: `src/components/journey/ParticleReveal.tsx`
- Modify: `src/components/journey/JourneyIllustration.tsx`
- Modify: `src/components/journey/JourneyHero.tsx`

- [ ] **Step 1: Build `ParticleCanvas.tsx`** supporting modes (`"opening-monogram"`, `"chapter-assembly"`, `"convergence-monogram"`), adaptive particle budgets (`1400` desktop / `600` tablet / `200` mobile), `IntersectionObserver` + `visibilitychange` pausing, DPR capping (`<= 2`), and precomputed P-monogram / chapter silhouette coordinates.
- [ ] **Step 2: Build `ParticleReveal.tsx`** integrating GSAP `ScrollTrigger` (`scrub: true`) to drive `progress` (`0..1`) through `Approach -> Assembly -> Revelation -> Connection -> Transition` without React re-renders per frame (using a `MutableRefObject<number>` progress ref read inside `requestAnimationFrame`!).
- [ ] **Step 3: Update `JourneyIllustration.tsx`** to pair `ParticleReveal` + responsive desktop/mobile `.webp` + subtle parallax/depth layers, with clean static fade fallback when reduced motion is active.
- [ ] **Step 4: Upgrade `JourneyHero.tsx`** to **Chapter 00: Cinematic Opening** (single cyan particle -> orbit -> P monogram -> `THE PRASHANT EXPERIENCE` -> `EVERY CHAPTER BUILT THE DESIGNER.` -> `10+ YEARS OF EXPERIENCE` -> `SCROLL TO EXPLORE MY JOURNEY` + animated arrow + `AchievementCounter` stats).

---

### Task 4: Build Documentary Chapters, `AchievementCounter`, `JourneyTimelineNavigator`, `FinalConvergence`, & Credential Modal Zoom

**Files:**
- Create: `src/components/journey/AchievementCounter.tsx`
- Create: `src/components/journey/JourneyTimelineNavigator.tsx`
- Create: `src/components/journey/FinalConvergence.tsx`
- Modify: `src/components/journey/JourneyChapterCard.tsx`
- Modify: `src/components/journey/JourneyStoryTimeline.tsx`
- Modify: `src/components/journey/JourneyChapterNavigation.tsx`
- Modify: `src/components/journey/JourneyPageClient.tsx`
- Modify: `src/components/journey/JourneyFinalCTA.tsx`
- Modify: `src/components/About.tsx` & `src/components/CareerTimeline.tsx` (add `/journey` links)

- [ ] **Step 1: Build `AchievementCounter.tsx`** (once-triggered smooth counter respecting reduced motion).
- [ ] **Step 2: Build `JourneyTimelineNavigator.tsx`** (desktop floating vertical glowing spine showing `CHAPTER 0X / 05` + overall progress % + completed/upcoming dot states, plus compact mobile bar with expandable chapter drawer).
- [ ] **Step 3: Upgrade `JourneyChapterCard.tsx` & `JourneyStoryTimeline.tsx`** to support the 5 alternating chapter layouts (Ch.01 Right, Ch.02 Left, Ch.03 Wide Cinematic with real graphic/motion previews, Ch.04 Right with real UX case study previews, Ch.05 Full-Width Digital Ecosystem showcasing real Builder projects).
- [ ] **Step 4: Build `FinalConvergence.tsx`** (5-stream particle convergence into unified `P` monogram constellation + `"NOT JUST A CAREER. A CONTINUOUS EVOLUTION."` + `EXPLORE MY WORK` & `LET'S CONNECT`).
- [ ] **Step 5: Enhance `JourneyPageClient.tsx`** with zoom controls in the certificate modal and connect `JourneyTimelineNavigator` + `FinalConvergence`, plus add `/journey` CTA links in `About.tsx` and `CareerTimeline.tsx`.

---

### Task 5: Full QA, Playwright Visual & Functional Tests, Screenshots of All 5 Chapters, and Verification Report

**Files:**
- Create: `tests/journey_cinematic.spec.ts`

- [ ] **Step 1: Run `cmd /c "npx tsc --noEmit"`, `cmd /c "npm run lint"`, and `cmd /c "npm run build"`.**
- [ ] **Step 2: Write and run `tests/journey_cinematic.spec.ts`** testing:
  - Opening P-monogram hero & zero scroll blocking
  - All 5 chapters load + forward/reverse scrolling + chapter navigator jumps
  - Desktop (`1440px`, `1920px`), Tablet (`768px`), Mobile (`375px`) zero horizontal overflow & zero console errors
  - Reduced-motion fallback (`emulateMedia({ reducedMotion: "reduce" })`)
  - Certificate modal open/zoom/Escape + project links
  - Capture screenshots of Chapter 00 Opening, all 5 Chapters, and Final Convergence into the artifact directory and inspect them visually!
- [ ] **Step 3: Commit cleanly and summarize changed files, test report, and Git checkpoint.**
