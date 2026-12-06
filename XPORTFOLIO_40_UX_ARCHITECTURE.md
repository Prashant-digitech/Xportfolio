# XPortfolio 4.0 — UX Architecture & Feature Map

**Model:** Unified 15-Experience Creative Universe built on Next.js App Router (`/` Hub + `/ux`, `/gallery`, `/gallery/[slug]`, `/motion`, `/photoshop`, `/about`, `/experiments`, `/recruiter`, `/contact`).

---

## 1. Unified Module Map (All 15 Experiences)

| ID | Module Name | Primary Surface | Integration Role |
| :---: | :--- | :--- | :--- |
| **01** | **Experience Lens** (`ExperienceLens.tsx` + `PortfolioContext`) | `/` Hero & Directory + `VisitorJourneyNavigator` | Adapts spotlight order & curated entry paths across 6 lenses (`Complete`, `Recruiter`, `UX Designer`, `Creative Director`, `Client`, `Technical`) without hiding routes. |
| **02** | **Creative DNA** (`SkillUniverse.tsx`) | `/about#skills` + `/` Preview | 10-node interconnected capability network (`Graphic Design`, `UI/UX`, `Product Design`, `Branding`, `Motion Design`, `VFX`, `Video Editing`, `Creative Technology`, `AI Workflows`, `Design Systems`) + accessible semantic list fallback. |
| **03** | **Decision Replay** (`CreativeProcessExplorer.tsx`) | `/ux#process-explorer` + `/` teaser | Interactive timeline with `"WHY THIS DECISION?"` reasoning drawer & side-by-side Wireframe/Before comparison across flagships. |
| **04** | **Artifact Microscope** (`CinematicCategoryGalleryModal.tsx`) | `/gallery/[slug]` & Lightbox | Rule-of-thirds/golden-ratio composition overlay, Typography & spec inspector, extracted color swatch strip, 100–300% zoom, directional pan buttons, and 6 specialized discipline modes. |
| **05** | **Impact Simulator** (`ImpactSimulator.tsx`) | `/ux#impact-simulator` & `/experiments` | Illustrative UX principle sandbox (`Navigation Complexity`, `Checkout Steps`, `Hierarchy`, `Density`, `Form Validation`, `Accessibility Contrast`, `Feedback Latency`) explicitly marked educational. |
| **06** | **Creative Time Machine** (`CreativeTimeMachine.tsx`) | `/ux#time-machine` & `/experiments` | Version scrubber across authentic archived states (`Early Concept` -> `Sketch/Lo-Fi` -> `Mid-Fi` -> `System` -> `Final` -> `Implemented`) with live comparison preview. |
| **07** | **Portfolio Constellation** (`PortfolioConstellation.tsx`) | `/#constellation` & `/gallery` | Lazy-loaded zoomable project node graph linking UX, Galleries & Motion by tools/domain/deliverables + searchable accessible directory list. |
| **08** | **Adaptive Storytelling** (`AdaptiveStorytelling.tsx`) | `/ux`, `/gallery/[slug]`, `/recruiter`, `/experiments`, `/about` | Privacy-respecting "Next In Your Exploration" recommendation strip driven by local session events & active lens, with 1-click reset. |
| **09** | **Creative Playground** (`CreativePlayground.tsx`) | `/experiments#playground` + `/` Preview | 6 interactive mini-labs (`Typography`, `Color Harmony`, `Layout Composition`, `Motion Curve`, `Microinteraction`, `Visual Hierarchy Challenge`) with Reset + PNG Canvas export. |
| **10** | **Living Case Study** (`LivingCaseStudy.tsx`) | `UXCaseStudyModal.tsx` & `/ux` | Interactive 8-question project explorer strictly grounded in verified `uxProjects.ts` data (clearly noting unavailable records) with offline deterministic fallback. |
| **11** | **Experience Command** (`CommandPalette.tsx`) | Global (`Ctrl+K` / `Cmd+K` / Button) | Natural-language intent resolution, recent session commands, keyboard arrows, focus restore, and Shortlist quick-save. |
| **12** | **Project Portals** (`ProjectPortalCard` inside `HomeDirectoryHub.tsx`) | `/` Flagship Stage | Identity-tailored portal accents per flagship (`DeepAstro`, `TradeX Pro`, `CosmosX`, `PresentX`, `FutureMind`, `SecureX`, `Veronixx`) with reduced-motion respect. |
| **13** | **Creative Timeline** (`CareerTimeline.tsx`) | `/about#timeline` & `/recruiter` | Explicit category filter tabs separating `Education`, `Employment & Consulting`, `Teaching (500+)`, `Creative & Tech Projects`, and `Certifications`. |
| **14** | **Experience Personalizer** (`ExperienceControlCenter.tsx`) | Global Settings Modal | Live controls for `Motion Intensity`, `Reading Density`, `Text Size`, `Contrast Preference`, `Visual FX`, and `Theme` syncing DOM `data-*` attributes cleanly. |
| **15** | **My Shortlist** (`MyShortlistDrawer.tsx` + `PortfolioContext`) | Global Navbar Badge / Drawer + Cards | Session-only saved collection (`?shortlist=` validation), share link copy, tailored `/contact?shortlist=...` brief builder, zero account needed. |
