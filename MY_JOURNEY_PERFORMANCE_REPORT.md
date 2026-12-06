# XPortfolio — My Journey Performance Report

**Audit Date:** 2026-12-06  
**Build Tool:** Next.js 16.2.9 (Turbopack)

---

## 1. Performance Engineering Measures

1. **Static Prerendering (`○ /journey`):** `src/app/journey/page.tsx` compiles cleanly as a static route alongside all existing routes (`29/29` total routes in `next build`).
2. **Hero First-Paint Optimization:** `JourneyHero` marks the hero landscape SVG as `priority` (`loading="eager"`) and keeps hero typography immediately visible (`opacity: 0.96 -> 1`) with zero blocking preloader or heavy JavaScript canvas on initial load.
3. **Below-the-Fold Lazy Loading:** All six chapter SVG illustrations (`journey-foundations.svg` through `journey-future.svg`) use `loading="lazy"` inside fixed `aspect-video` containers (`JourneyIllustration.tsx`), eliminating layout shift (CLS = 0) and deferring offscreen image decode.
4. **Lightweight Vector Assets:** Each custom illustration is a compact, pure vector SVG rather than multi-megabyte raster artwork or embedded base64 payloads.
5. **GPU-Composited Motion & Passive Scroll:** Animations only animate `transform`, `opacity`, and SVG `strokeDashoffset`; the scroll listener in `JourneyPageClient.tsx` uses `{ passive: true }` and chapter tracking uses native `IntersectionObserver`.
6. **Zero Additional Dependencies:** Reuses existing `framer-motion`, `lucide-react`, and `next/image` with zero new packages added to `package.json`.
