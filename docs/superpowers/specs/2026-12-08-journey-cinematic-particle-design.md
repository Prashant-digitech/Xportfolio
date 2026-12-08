# THE JOURNEY — THE PRASHANT EXPERIENCE: Cinematic Career Documentary & Particle Storytelling Engine Design

**Date:** 2026-12-08
**Route:** `/journey`
**Branch:** `feat/xportfolio-my-journey` (backed up at `backup/pre-journey-cinematic-20261208` / tag `pre-journey-cinematic-20261208`, commit `d43d70c`)

---

## 1. Overview & Creative Direction

Transform `/journey` into a Luxury Futurism × Cinematic Documentary career experience anchored on the theme **"EVERY CHAPTER BUILT THE DESIGNER."**, while preserving 100% of existing XPortfolio routes, verified records, authentic project assets, and accessibility/reduced-motion compliance.

### Visual Palette & Typography
- Backgrounds: `#06070A` (primary), `#111827` (secondary), `#1A1F2B` (cards), `#2A3441` (dividers), preserving Light Mode legibility where existing theme tokens apply while anchoring cinematic particle scenes in deep `#06070A` dark panels.
- Text: `#F8FAFC` (primary), `#94A3B8` (secondary).
- Accents: `#00E5FF` (primary cyan), `#3B82F6` (electric blue), `#8B5CF6` (restrained violet), `#F5BA42` (warm amber/gold accents where appropriate).
- Typography: Existing site fonts (Satoshi / Geist / Inter / Geist Mono).

---

## 2. Page Sequence & Modular Architecture

1. **Chapter 00 — Cinematic Opening (`JourneyHero.tsx` + `ParticleCanvas.tsx`)**
   - Full-bleed atmospheric `#06070A` canvas stage where a single center cyan particle bursts into a controlled orbit and converges into the glowing **P monogram**, revealing:
     - `THE PRASHANT EXPERIENCE`
     - `EVERY CHAPTER BUILT THE DESIGNER.`
     - `"An evolving journey through engineering, education, creativity, design and digital innovation."`
     - `10+ YEARS OF EXPERIENCE` badge & animated `SCROLL TO EXPLORE MY JOURNEY` cue.
   - Never locks or delays scrolling.

2. **Asset Pipeline (`public/images/journey/`)**
   - Five custom 16:9 3D editorial WebP illustrations generated via `nanobanana-mcp` (`gemini_generate_image` with shared session continuity for the symbolic designer silhouette):
     - `chapter-01-foundation.webp` (+ `-mobile.webp` + `chapter-01-particles.json`)
     - `chapter-02-educator.webp` (+ `-mobile.webp` + `chapter-02-particles.json`)
     - `chapter-03-creative-evolution.webp` (+ `-mobile.webp` + `chapter-03-particles.json`)
     - `chapter-04-product-thinker.webp` (+ `-mobile.webp` + `chapter-04-particles.json`)
     - `chapter-05-builder.webp` (+ `-mobile.webp` + `chapter-05-particles.json`)
   - Particle target maps precomputed via Python Pillow luminance + Sobel edge sampling (`<= 1,500` sorted coordinates + cyan/blue/violet/white colors per chapter).

3. **ParticleReveal Engine (`ParticleReveal.tsx` + `ParticleCanvas.tsx` + `ChapterIllustration.tsx`)**
   - Driven by GSAP `ScrollTrigger` (lazy-registered client-side) scrubbed smoothly to native scroll progress (`0 -> 1`):
     - `0.00–0.20` Approach: title & spine ignite, scattered particles emerge.
     - `0.20–0.50` Assembly: particles converge smoothly onto precomputed target illustration coordinates.
     - `0.50–0.75` Revelation: high-res 3D illustration blooms into full clarity alongside milestone narrative.
     - `0.75–0.90` Connection: perimeter particles stream downward along a glowing path toward the next chapter.
     - `0.90–1.00` Transition: smooth atmospheric handoff.
   - Adaptive density: Desktop (`~1,400` particles, DPR <= 2), Tablet (`~650`), Mobile (`~220` lightweight or static), auto-pausing offscreen (`IntersectionObserver`) and when `document.hidden` is true, and falling back to smooth static fades when `prefers-reduced-motion` or `preferences.motion !== "full"`.

4. **Five Documentary Chapters (`journeyData.ts` + `JourneyChapter.tsx` + `ChapterNarrative.tsx` + `MilestoneCard.tsx`)**
   - Alternating cinematic layouts:
     - **Chapter 01 — The Foundation** (`ENGINEERING THE THINKING.` — Illustration Right / Story Left): CBSE XII, B.E. Mechanical Engineering (Gujarat Univ. 2003–2007), M.Tech. Production Management (VTU 2010–2012, **Silver Medal & Rank 2**), Cosmos & MSM engineering practice.
     - **Chapter 02 — The Educator** (`KNOWLEDGE BECOMES IMPACT.` — Illustration Left / Story Right): Sigma Institute (2009–2010), Air Force School Pune (PGT Computer, 2015–2017), Red & White Multimedia (2023), Ducat Pvt. Ltd. (2024–Present), **500+ students mentored**.
     - **Chapter 03 — The Creative Evolution** (`FROM STRUCTURE TO VISUAL EXPRESSION.` — Wide Cinematic Illustration): Arena Animation craft + real portfolio artwork/motion previews from `CREATIVE_CATEGORIES` and `MotionLab` (`112 artworks`, `68 Photoshop masters`, `10 4K reels`).
     - **Chapter 04 — The Product Thinker** (`DESIGNING EXPERIENCES, NOT JUST INTERFACES.` — Illustration Right / Story Left): Google UX Design (8 courses), Azure AI/AZ-900, wireframes, design systems, and real UX case study previews.
     - **Chapter 05 — The Builder** (`TURNING IDEAS INTO DIGITAL PRODUCTS.` — Full-Width Digital Ecosystem): Real portfolio projects (`DeepAstro`, `TradeX Pro`, `PresentX`, `SecureX`, `VS VERONIXX`, `FutureMind`, `CosmosX`, `DesignOS` + `JobOS` sketch logo) with real screenshots and direct `/ux?project=...` deep links.

5. **Floating Timeline Navigator (`JourneyTimelineNavigator.tsx` + `JourneyProgress.tsx`)**
   - Desktop: Persistent right/left-side floating luminous vertical path showing `CHAPTER 0X / 05`, overall scroll progress %, active cyan glow, completed chapters in blue, muted upcoming dots, and click-to-scroll.
   - Mobile: Compact sticky top/bottom progress pill with expandable chapter jumper.

6. **Preserved Verified Archives & Counters (`AchievementCounter.tsx`, `EducationCard.tsx`, `CertificationGallery.tsx`, `JourneyProfessionalExperience.tsx`, `JourneyRoadmap.tsx`)**
   - Once-triggered animated achievement counters (`10+ YEARS OF EXPERIENCE`, `500+ STUDENTS TRAINED`, `17 VERIFIED CREDENTIALS`, `12+ UX CASE STUDIES`).
   - Preserves all 17 verified certificate/degree records (`public/certificates/*`), zoomable fullscreen certificate preview modal with keyboard `Escape` + zoom toggle, professional roles, and roadmap.

7. **Final Particle Convergence (`FinalConvergence.tsx`)**
   - Interactive canvas converging 5 colored particle streams into a unified constellation and glowing **`P` monogram**, revealing **`"NOT JUST A CAREER. A CONTINUOUS EVOLUTION."`** with **`EXPLORE MY WORK`** (`/ux`) and **`LET'S CONNECT`** (`/contact`) buttons.

8. **Navigation Integration**
   - Preserve `/journey` (`MY JOURNEY`) in `Navbar.tsx` and add direct `/journey` entry cards/links in `About.tsx` and `CareerTimeline.tsx`.
